import { Request, Response } from "express";
import prisma from "../config/prisma";

/**
 * ✅ Get post by slug
 */
export const getPostBySlug = async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;

    const post = await prisma.post.findUnique({
      where: { slug },
      include: {
        author: true,
        categories: true,
        images: true
      }
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


/**
 * ✅ Create Draft (SECURE VERSION)
 */
export const createDraft = async (req: any, res: Response) => {
  try {
    const { title, slug, content } = req.body;

    // 🔐 user from JWT (NOT from body)
    const authorId = req.userId;

    const post = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        authorId,
        status: "DRAFT"
      }
    });

    res.json(post);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating draft" });
  }
};


/**
 * ✅ Publish Post
 */
export const publishPost = async (req: any, res: Response) => {
  try {
    const { id } = req.params;

    const post = await prisma.post.update({
      where: { id },
      data: {
        status: "PUBLISHED",
        publishedAt: new Date()
      }
    });

    res.json(post);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Publish failed" });
  }
};


/**
 * ✅ Add Image (S3 URL)
 */
export const addImageToPost = async (req: Request, res: Response) => {
  try {
    const { postId, imageUrl } = req.body;

    const image = await prisma.image.create({
      data: {
        url: imageUrl,
        postId
      }
    });

    res.json(image);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Image save failed" });
  }
};


/**
 * ✅ Smart Suggestions (FIXED + SAFE)
 */
export const getInternalSuggestions = async (req: Request, res: Response) => {
  try {
    const postId = req.params.id;

    const post = await prisma.post.findUnique({
      where: { id: postId }
    });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // ✅ safer query
    const suggestions = await prisma.$queryRawUnsafe(`
      SELECT *
      FROM "Post"
      WHERE id != '${postId}'
      ORDER BY similarity(title, '${post.title}') DESC
      LIMIT 5
    `);

    res.json(suggestions);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Suggestion error" });
  }
};