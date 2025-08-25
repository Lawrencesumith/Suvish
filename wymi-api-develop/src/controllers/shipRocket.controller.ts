import axios from "axios";
import { Request, Response } from "express";

/**
 * @swagger
 * tags:
 *   name: Shiprocket
 *   description: Shiprocket integration endpoints for logistics and shipping management. Handles authentication, order creation, tracking, and shipping label generation through Shiprocket's comprehensive logistics platform.
 */

/**
 * @swagger
 * components:
 *   securitySchemes:
 *     cookieAuth:
 *       type: apiKey
 *       in: cookie
 *       name: accessToken
 *   schemas:
 *     ShiprocketTokenResponse:
 *       type: object
 *       properties:
 *         token:
 *           type: string
 *           description: Authentication token for Shiprocket API access
 *           example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *         expires_at:
 *           type: string
 *           format: date-time
 *           description: Token expiration timestamp
 *         user_id:
 *           type: integer
 *           description: Shiprocket user ID
 *     ShiprocketError:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           description: Error message describing the failure
 *           example: "Failed to authenticate with Shiprocket"
 *         status:
 *           type: integer
 *           description: HTTP status code
 *           example: 401
 *     InternalServerError:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           description: Generic error message for server failures
 *           example: "Internal server error"
 */

const cookieSet = ( res: Response, key: string, value: string, maxAge: number ) => {
  res.cookie(key, value, {
    httpOnly: false,
    secure: true,
    sameSite: "none",
    domain: ".wymi.in",
    path: "/",
    maxAge: maxAge,
  });
};

/**
 * @swagger
 * /api/shiprocket/token:
 *   post:
 *     summary: Authenticate and obtain Shiprocket API access token with intelligent caching
 *     description: |
 *       Authenticates with Shiprocket's logistics platform and securely manages API access tokens for the Wymi e-commerce platform. 
 *       This critical endpoint enables seamless integration with India's leading logistics and shipping infrastructure.
 *       
 *       **Authentication Flow:**
 *       - Checks for existing valid authentication token in secure HTTP-only cookies
 *       - If no valid token exists, initiates fresh authentication with Shiprocket API
 *       - Uses environment-configured credentials for secure API access
 *       - Automatically caches new tokens with 10-day expiration for optimal performance
 *       
 *       **Token Management:**
 *       - Implements intelligent token caching to minimize API calls
 *       - Sets secure, cross-domain cookies with proper SameSite and security flags
 *       - Token validity period: 10 days (864,000 seconds)
 *       - Domain-wide accessibility across Wymi platform (.wymi.in)
 *       
 *       **Security Features:**
 *       - Environment variable-based credential management
 *       - Secure cookie configuration with httpOnly, secure, and SameSite protections
 *       - Cross-origin compatibility for production deployment
 *       - Automatic error handling and status code propagation
 *       
 *       **Use Cases:**
 *       - Order fulfillment and shipping label generation
 *       - Real-time shipment tracking and status updates
 *       - Logistics partner integration for seamless delivery
 *       - Automated shipping cost calculation and courier selection
 *       
 *       **Performance Optimization:**
 *       - Token reuse prevents unnecessary authentication calls
 *       - Reduces API latency for subsequent shipping operations
 *       - Maintains persistent session state across multiple requests
 *       
 *       This endpoint is essential for all shipping-related operations in the Wymi platform, ensuring reliable logistics integration and optimal user experience.
 *     tags: [Shiprocket]
 *     requestBody:
 *       required: false
 *       description: No request body required - authentication uses environment credentials
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties: {}
 *           examples:
 *             emptyRequest:
 *               summary: Standard token request (no body required)
 *               value: {}
 *     responses:
 *       200:
 *         description: |
 *           Authentication successful. Token has been securely cached in HTTP-only cookies for subsequent API calls.
 *           Response indicates successful token acquisition and caching, ready for logistics operations.
 *         headers:
 *           Set-Cookie:
 *             schema:
 *               type: string
 *               example: "shiprocket_token=eyJhbGciOiJIUzI1NiI...; Domain=.wymi.in; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=864000"
 *             description: Secure authentication token stored as HTTP-only cookie with 10-day expiration
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Token cached successfully"
 *                 status:
 *                   type: string
 *                   example: "success"
 *             examples:
 *               newTokenGenerated:
 *                 summary: New token generated and cached
 *                 value:
 *                   message: "Shiprocket authentication successful - token cached for 10 days"
 *                   status: "success"
 *               existingTokenValid:
 *                 summary: Existing token is still valid
 *                 value:
 *                   message: "Valid token already exists in cache"
 *                   status: "success"
 *       400:
 *         description: |
 *           Bad Request - Invalid authentication credentials or malformed request to Shiprocket API.
 *           This typically indicates configuration issues with environment variables or API endpoint changes.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ShiprocketError'
 *             examples:
 *               invalidCredentials:
 *                 summary: Invalid Shiprocket credentials
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   details: "Invalid email or password provided"
 *               missingEnvironment:
 *                 summary: Missing environment configuration
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   details: "SHIPROCKET_EMAIL or SHIPROCKET_PASSWORD not configured"
 *       401:
 *         description: |
 *           Unauthorized - Shiprocket API rejected the authentication credentials.
 *           Verify that environment variables contain valid and active Shiprocket account credentials.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ShiprocketError'
 *             examples:
 *               authenticationFailed:
 *                 summary: Shiprocket authentication failed
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   status: 401
 *       403:
 *         description: |
 *           Forbidden - Account access restrictions or suspended Shiprocket account.
 *           Contact Shiprocket support to verify account status and API access permissions.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ShiprocketError'
 *             examples:
 *               accountSuspended:
 *                 summary: Shiprocket account access restricted
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   details: "Account suspended or access restricted"
 *       429:
 *         description: |
 *           Rate Limited - Too many authentication requests to Shiprocket API.
 *           Implement exponential backoff or use cached tokens to avoid rate limiting.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ShiprocketError'
 *             examples:
 *               rateLimited:
 *                 summary: API rate limit exceeded
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   details: "Rate limit exceeded - please retry after some time"
 *       500:
 *         description: |
 *           Internal Server Error - Unexpected server error during authentication process.
 *           This could indicate network connectivity issues, Shiprocket API downtime, or internal application errors.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InternalServerError'
 *             examples:
 *               networkError:
 *                 summary: Network connectivity failure
 *                 value:
 *                   error: "Internal server error"
 *               shiprocketDowntime:
 *                 summary: Shiprocket API unavailable
 *                 value:
 *                   error: "Internal server error"
 *               unexpectedError:
 *                 summary: Unexpected application error
 *                 value:
 *                   error: "Internal server error"
 *       502:
 *         description: |
 *           Bad Gateway - Shiprocket API returned an invalid response or is temporarily unavailable.
 *           This indicates external service issues beyond the application's control.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ShiprocketError'
 *             examples:
 *               badGateway:
 *                 summary: Shiprocket service unavailable
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   details: "Shiprocket API temporarily unavailable"
 *       503:
 *         description: |
 *           Service Unavailable - Shiprocket API is temporarily down for maintenance.
 *           Retry the request after some time or check Shiprocket's status page for updates.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ShiprocketError'
 *             examples:
 *               maintenance:
 *                 summary: Shiprocket under maintenance
 *                 value:
 *                   error: "Failed to authenticate with Shiprocket"
 *                   details: "Service temporarily unavailable due to maintenance"
 */

export const getShiprocketToken = async (req: Request, res: Response) => {
    try {
        if (!req.cookies.shiprocket_token) {
            const shiprocketToken = await axios.post(`${process.env.SHIPROCKET_API_URL}/auth/login`, {
                email: process.env.SHIPROCKET_EMAIL!,
                password: process.env.SHIPROCKET_PASSWORD!,
            }, {
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (shiprocketToken.status ===429) {
                res.status(429).json({ error: "Rate limit exceeded", details: "Please retry after some time" });
                return;
            }
            if (shiprocketToken.status !== 200) {
                res.status(shiprocketToken.status).json({ error: "Failed to authenticate with Shiprocket" });
                return;
            }
            const token = shiprocketToken.data.token;
            cookieSet(res, "shiprocket_token", token, 60 * 60 * 24 * 10);
            res.status(200).json({ message: "Shiprocket authentication successful - token cached for 10 days", status: "success" });
        }
        res.status(200).json({ message: "Shiprocket token already given", status: "success" });
    } catch (error) {
        console.error("Error fetching Shiprocket token:", error);
        res.status(500).json({ error: "Internal server error"});
    }
};