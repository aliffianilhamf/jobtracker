import { Router } from "express";
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
} from "../controllers/jobControllers";
import requireAuth from "../middleware/auth";

const router = Router();

/**
 * @openapi
 * /api/jobs:
 *   post:
 *     summary: Create a new job
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description, company, jobType, salaryRange]
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               company:
 *                 type: string
 *               jobType:
 *                 type: string
 *               salaryRange:
 *                type: object
 *                properties:
 *                 min:
 *                  type: number
 *                 max:
 *                  type: number
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Missing fields
 *       401:
 *         description: Unauthorized
 */
router.post("/", requireAuth, createJob);

/**
 * @openapi
 * /api/jobs:
 *   get:
 *     summary: Get all jobs for the authenticated user
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 */

router.get("/", requireAuth, getJobs);

/** * @openapi
 * /api/jobs/{id}:
 *   get:
 *     summary: Get a specific job by ID
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The job ID
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Job not found
 */
router.get("/:id", requireAuth, getJobById);

/** * @openapi
 * /api/jobs/{id}:
 *   put:
 *     summary: Update a specific job by ID
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The job ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               company:
 *                 type: string
 *               jobType:
 *                 type: string
 *               salaryRange:
 *                type: object
 *                properties:
 *                 min:
 *                  type: number
 *                 max:
 *                  type: number
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Job not found
 */
router.put("/:id", requireAuth, updateJob);

/** * @openapi
 * /api/jobs/{id}:
 *   delete:
 *     summary: Delete a specific job by ID
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The job ID
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Job not found
 */
router.delete("/:id", requireAuth, deleteJob);

export default router;
