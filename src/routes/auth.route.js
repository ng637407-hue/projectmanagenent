import { Router } from "express";
import { changeCurrentPassword, forgotPasswordRequest, getCurrentUser, login, logoutUser, refreshAccessToken, registerUser, resendEmailverification, resetForgotPassword, verifyEmail } from "../controllers/auth.controller.js";
import { validator } from "../middlewares/validator.middleware.js";
import {userchangeCurrentPasswordValidator, userForgotPasswordValidator, userLoginValidator, userRegisterValidator } from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js"; 
import { userResetForgotPasswordValidator } from "../validators/index.js";

const router = Router();

// unsecured route
router.route("/register").post(userRegisterValidator(), validator, registerUser);
router.route("/login").post(userLoginValidator(), validator , login);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/verify-email/:verificationToken").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/forgot-password").post(userForgotPasswordValidator(), forgotPasswordRequest);
router
  .route("/reset-password/:resetToken")
  .post(userResetForgotPasswordValidator(), validator, resetForgotPassword);

//secure routes
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/current-user").post(verifyJWT, getCurrentUser);
router.route("/change-password").post(verifyJWT, userchangeCurrentPasswordValidator(), validator, changeCurrentPassword,
);
router.route("/resend-email-verification").post(verifyJWT, resendEmailverification);

export default router;
