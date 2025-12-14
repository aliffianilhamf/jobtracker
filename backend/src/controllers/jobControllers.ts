import { Response } from "express";
import Job from "../models/Job";
import { AuthRequest } from "../middleware/auth";

// Create a new job
export async function createJob(req: AuthRequest, res: Response) {
  try {
    const { title, description, company, jobType, salaryRange } = req.body as {
      title: string;
      description: string;
      company: string;
      jobType: string;
      salaryRange: { min: number; max: number };
    };

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const newJob = await Job.create({
      user: req.user.userId,
      title,
      description,
      company,
      jobType,
      salaryRange,
    });

    return res.status(201).json(newJob);
  } catch (error) {
    console.error("Error creating job:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

// Get all jobs for the authenticated user
export async function getJobs(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const jobs = await Job.find({ user: req.user.userId });
    return res.status(200).json(jobs);
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

// Get a specific job by ID
export async function getJobById(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const job = await Job.findById({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    return res.status(200).json(job);
  } catch (error) {
    console.error("Error fetching job:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

// Update a job by ID
export async function updateJob(req: AuthRequest, res: Response) {
  try {
    const { title, description, company, jobType, salaryRange } = req.body as {
      title?: string;
      description?: string;
      company?: string;
      jobType?: string;
      salaryRange?: { min: number; max: number };
    };
    const { id } = req.params;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (title) job.title = title;
    if (description) job.description = description;
    if (company) job.company = company;
    if (jobType) job.jobType = jobType;
    if (salaryRange) job.salaryRange = salaryRange;

    const updatedJob = await job.save();

    return res.status(200).json(updatedJob);
  } catch (error) {
    console.error("Error updating job:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

// Delete a job by ID
export async function deleteJob(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;

    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    if (job.user.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    await job.deleteOne();

    return res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error("Error deleting job:", error);
    return res.status(500).json({ message: "Server error" });
  }
}
