import { Router } from "express";
import { generateCoverLetter } from "../controllers/aiControllers";
import requireAuth from "../middleware/auth";

const router = Router();

/**
 * @openapi
 * /api/ai/cover-letter/{jobId}:
 *   post:
 *     summary: Generate a cover letter for a specific job
 *     tags: [AI]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: jobId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the job to generate a cover letter for
 *     responses:
 *       200:
 *         description: Cover letter generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 coverLetter:
 *                   type: string
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Job not found
 */
router.post("/cover-letter/:jobId", requireAuth, generateCoverLetter);

export default router;
