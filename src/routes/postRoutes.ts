import express from 'express';
import { getPostBySlug, createDraft } from '../controllers/postController';
const router = express.Router();
router.get('/slug/:slug', getPostBySlug);
router.post('/', createDraft);
export default router;

import { createPost, getPosts } from "../controllers/postController";
import { authMiddleware } from "../middleware/auth";

router.get("/", getPosts);
router.post("/", authMiddleware, createPost);
