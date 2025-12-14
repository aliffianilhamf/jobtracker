import { Router } from "express";
import {
  uploadCv,
  getCoverLetter,
  exportCoverLetter,
} from "../controllers/userController";
import { requireAuth } from "../middleware/auth";
import upload from "../utils/upload";

const router = Router();

/**
 * @openapi
 * /api/users/upload-cv:
 *   post:
 *     summary: Upload a CV for the authenticated user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               cv:
 *                 type: string
 *                 format: binary
 *                 description: The CV file to upload (PDF only)
 *     responses:
 *       200:
 *         description: CV uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 cvUrl:
 *                   type: string
 *                   description: URL of the uploaded CV
 *       400:
 *         description: No file uploaded or invalid file type
 */
router.post("/upload-cv", requireAuth, upload.single("cv"), uploadCv);

/**
 * @openapi
 * /api/users/cover-letter/{jobId}:
 *   get:
 *     summary: Get the generated cover letter for a specific job
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: jobId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the job
 *     responses:
 *       200:
 *         description: Cover letter retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 coverLetter:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: string
 *                     job:
 *                       type: string
 *                     content:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Job ID is required
 *       404:
 *         description: Cover letter not found
 */
router.get("/cover-letter/:jobId", requireAuth, getCoverLetter);

/**
 * @openapi
 * /api/users/cover-letters/{coverLetterId}/export/pdf:
 *   get:
 *     summary: Export a cover letter as a PDF file
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: coverLetterId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the cover letter to export
 *     responses:
 *       200:
 *         description: PDF file generated successfully
 *         content:
 *           application/pdf:
 *             schema:
 *               type: string
 *               format: binary
 *       404:
 *         description: Cover letter not found
 */
router.get(
  "/cover-letters/:coverLetterId/export/pdf",
  requireAuth,
  exportCoverLetter
);
export default router;
