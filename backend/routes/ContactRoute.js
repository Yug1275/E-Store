import express from "express";
import sendEmail from "../middleware/email.js";

const router = express.Router();
router.post("/",async (req, res) => {
    try {

      const {
        name,
        email,
        subject,
        message,
      } = req.body;

      console.log(req.body);

      await sendEmail(
        subject,
        `
        Name: ${name}
        Email: ${email}
        Message: ${message}
        `
      );

      return res.status(200).json({message:"Message Received Successfully",});

    } catch (error) {

      console.log(error);

      return res.status(500).json({
        message:
          "Server Error",
      });

    }
  }
);

export default router;
