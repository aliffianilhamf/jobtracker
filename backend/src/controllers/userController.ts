import { Response } from "express";
import User from "../models/User";
import CoverLetter from "../models/CoverLetter";
import Job from "../models/Job";
import PDFDocument from "pdfkit";
import { AuthRequest } from "../middleware/auth";

export async function uploadCv(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const cvUrl = `/uploads/cvs/${req.file.filename}`;

    const updatedUser = await User.findByIdAndUpdate(
      req.user.userId,
      { cvUrl },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "CV uploaded successfully",
      cvUrl: updatedUser.cvUrl,
    });
  } catch (error) {
    console.error("Error uploading CV:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function getCoverLetter(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { jobId } = req.params;

    if (!jobId) {
      return res.status(400).json({ message: "Job ID is required" });
    }

    const coverLetter = await CoverLetter.findOne({
      user: req.user.userId,
      job: jobId,
    });

    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found" });
    }

    return res.status(200).json({ coverLetter });
  } catch (error) {
    console.error("Error fetching cover letter:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

export async function exportCoverLetter(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { coverLetterId } = req.params;

    const coverLetter = await CoverLetter.findById(coverLetterId).populate(
      "job"
    );

    if (!coverLetter) {
      return res.status(404).json({ message: "Cover letter not found" });
    }
    const job = await Job.findById(coverLetter.job);

    // 🔒 Ownership check
    if (coverLetter.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // 📄 Create PDF
    const doc = new PDFDocument({
      size: "A4",
      margin: 50,
    });

    // 🧾 Set response headers
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=cover-letter-${coverLetter._id}.pdf`
    );

    // Pipe PDF stream to response
    doc.pipe(res);

    // ======================
    // PDF CONTENT
    // ======================

    doc.fontSize(12).text(coverLetter.content, {
      align: "justify",
      lineGap: 4,
    });

    // Finalize PDF
    doc.end();
  } catch (error) {
    console.error("Export PDF error:", error);
    return res.status(500).json({ message: "Failed to export PDF" });
  }
}
