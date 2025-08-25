import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { getUserId } from "../utils/getUserId";
import { createUserActivityLogSchema } from "../validators/recommendation.validator";
import { ZodError } from "zod";
import { v4 as uuidv4 } from "uuid";

/**
 * @swagger
 * tags:
 *   name: Recommendations
 *   description: Recommendation APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateUserActivityLogRequest:
 *       type: object
 *       required:
 *         - productId
 *         - activityType
 *       properties:
 *         productId:
 *           type: string
 *           format: uuid
 *           description: Unique identifier of the product
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         activityType:
 *           type: string
 *           enum:
 *             - VIEW
 *             - CLICK
 *             - ADD_TO_CART
 *             - PURCHASE
 *           description: Type of user activity
 *           example: VIEW
 *     UserActivityLogResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Unique identifier of the activity log
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         userId:
 *           type: string
 *           description: Unique identifier of the user
 *           example: "user-123"
 *         productId:
 *           type: string
 *           format: uuid
 *           description: Unique identifier of the product
 *           example: "123e4567-e89b-12d3-a456-426614174000"
 *         activityType:
 *           type: string
 *           enum:
 *             - VIEW
 *             - CLICK
 *             - ADD_TO_CART
 *             - PURCHASE
 *           description: Type of user activity
 *           example: VIEW
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           description: Error message
 *           example: "Invalid input"
 *   securitySchemes:
 *     cookieAuth:
 *       type: apiKey
 *       in: cookie
 *       name: accessToken
 */


/**
 * @swagger
 * paths:
 *   /api/recommendations/user-activity-log:
 *     post:
 *       tags:
 *         - Recommendations
 *       summary: Create a user activity log
 *       security:
 *         - cookieAuth: []
 *       requestBody:
 *         required: true
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateUserActivityLogRequest'
 *       responses:
 *         '201':
 *           description: User activity log created successfully
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/UserActivityLogResponse'
 *         '400':
 *           description: Bad request due to invalid input
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/ErrorResponse'
 *         '401':
 *           description: Unauthorized access
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/ErrorResponse'
 *         '500':
 *           description: Internal server error
 *           content:
 *             application/json:
 *               schema:
 *                 $ref: '#/components/schemas/ErrorResponse'
 */
export const createUserActivityLog = async (req: Request, res: Response) => {
    try {
        let userId: string | null = null;
        if (req.cookies.accessToken) {
            userId = getUserId(req.cookies.accessToken);
        }
        if (!userId) {
            res.status(401).json({ error: "Unauthorized" });
            return;
        }
        const data = createUserActivityLogSchema.parse(req.body);
        const userActivityLog = await prisma.userActivityLog.create({
            data: {
                id: uuidv4(),
                userId: userId,
                productId: data.productId,
                activityType: data.activityType,
            },
        });
        res.status(201).json(userActivityLog);
    } catch (error) {
        if (error instanceof ZodError) {
            res.status(400).json({ error: error.message });
            return;
        }
        res.status(500).json({ error: "Internal server error" });
    }
};

export const recommendationModel = async (req: Request, res: Response) => {
    try {
        let userId: string | null = null;
        if (req.cookies.accessToken) {
            userId = getUserId(req.cookies.accessToken);
        }
        if (!userId) {
            res.status(401).json({ error: "Unauthorized" });
            return;
        }
        const response = await fetch("http://localhost:8000/recommendations", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                user_id: userId,
            }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            res.status(response.status).json({ error: errorData.error || "Failed to fetch recommendations" });
            return;
        }
        const recommendations = await response.json();
        res.status(200).json(recommendations);
    } catch (error) {
        console.error("Error in recommendationModel:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};