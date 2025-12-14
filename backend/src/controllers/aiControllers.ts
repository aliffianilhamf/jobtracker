import { Response } from "express";
import path from "path";
import {
  createPartFromUri,
  createUserContent,
  GoogleGenAI,
} from "@google/genai";
import { AuthRequest } from "../middleware/auth";
import Job from "../models/Job";
import User from "../models/User";
import CoverLetter from "../models/CoverLetter";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const generateCoverLetter = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { jobId } = req.params;
    // get CV user
    const userCv = await User.findById(req.user.userId).select("cvUrl");
    console.log("userCv", userCv);

    let warning = "";
    // just warning if no cv,
    if (!userCv || !userCv.cvUrl) {
      warning =
        "You have not uploaded a CV. The generated cover letter may be less personalized.";
      console.log(warning);
    }

    let cvUrl: any = "";
    if (userCv && userCv.cvUrl) {
      // make prompt to generate cover letter based on job and cv
      const filePath = path.join(__dirname, "..", userCv.cvUrl);
      const uploadedFile: any = await genAI.files.upload({
        file: filePath,
        config: { mimeType: "application/pdf" },
      });
      // console.log("uploadedFile:", uploadedFile);
      cvUrl = uploadedFile.uri;
    }
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    const prompt = `
Write a complete, professional, and ready-to-send cover letter in English for a job application.

Job Title:
${job.title}

Company:
${job.company}

Job Description:
${job.description}

ABSOLUTE RULES (MUST FOLLOW):
- Do NOT include a date unless it is explicitly provided.
- Do NOT include placeholders, brackets, or template text of any kind.
- Do NOT include instructional or conditional phrases.
- Do NOT assume or invent missing information.
- Do NOT mention LinkedIn, GitHub, portfolio, or personal website unless an explicit URL is provided.
- If any information is missing, omit it entirely.
- The output must be a final submission-ready document, not a draft or template.
- Do not mention AI, generation process, or instructions.

CONTENT REQUIREMENTS:
- Start directly with the cover letter content or applicant identity only if explicitly provided.
- Use a formal, professional tone suitable for corporate job applications.
- Highlight relevant skills, experience, and projects that match the job description
- Emphasize impact, problem-solving ability, and technical competence.
- Maintain logical flow and clear paragraph structure.
- Keep the length within one page.
- Ensure the letter reads naturally and coherently without placeholders.

The result must look exactly like a finalized cover letter that can be sent immediately without any editing.
`;

    let response;
    if (cvUrl) {
      response = await genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          createUserContent([
            {
              text: `Use the information from the CV to tailor the cover letter. ${prompt}`,
            },
            {
              fileData: {
                mimeType: "application/pdf",
                fileUri: cvUrl,
              },
            },
          ]),
        ],
      });
    } else {
      response = await genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
    }

    const coverLetter = response.text ?? "";
    // save cover letter to db
    // if exists, update
    const existingCoverLetter = await CoverLetter.findOne({
      user: req.user.userId,
      job: jobId!,
    });
    let newCoverLetter: any = null;
    if (existingCoverLetter) {
      existingCoverLetter.content = coverLetter;
      await existingCoverLetter.save();
      console.log("existing cover letter updated", existingCoverLetter);
    } else {
      newCoverLetter = new CoverLetter({
        user: req.user.userId,
        job: jobId,
        content: coverLetter,
      });

      await newCoverLetter.save();
      console.log("new cover letter saved", newCoverLetter);
    }

    console.log("Generated cover letter:", coverLetter);

    return res.status(200).json({ coverLetter });
  } catch (error) {
    console.error("Error generating cover letter:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
