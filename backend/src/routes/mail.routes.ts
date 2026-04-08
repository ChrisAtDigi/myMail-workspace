import { Router } from "express";
import {
  getFolders,
  getMessages,
  getMessage,
  sendMail,
  replyMail,
} from "../controllers/mail.controller";

const router = Router();

router.get("/folders", getFolders);
router.get("/messages", getMessages);
router.get("/message/:id", getMessage);
router.post("/send", sendMail);
router.post("/reply", replyMail);

export default router;
