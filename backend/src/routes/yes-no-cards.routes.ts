import { Router } from "express";
import {
  createCard,
  deleteCard,
  getCardSuggestions,
  getCard,
  getCards,
  suggestCard,
  updateCardStatus,
  updateCard,
} from "../controllers";
import { authMiddleware, upload } from "../middlewares";

const router = Router();

router.get("/", getCards);
router.post("/suggestions", upload.single("image"), suggestCard);
router.get("/suggestions", authMiddleware, getCardSuggestions);
router.patch(
  "/suggestions/:id/status",
  authMiddleware,
  updateCardStatus,
);
router.get("/:id", getCard);
router.post("/", authMiddleware, upload.single("image"), createCard);
router.patch("/:id", authMiddleware, upload.single("image"), updateCard);
router.delete("/:id", authMiddleware, deleteCard);

export default router;
