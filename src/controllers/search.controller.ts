import { searchPostsService } from "../services/search.service";

export const searchPosts = async (req, res) => {
  try {
    const { q, page, sort } = req.query;

    if (!q) {
      return res.status(400).json({ message: "Query required" });
    }

    const results = await searchPostsService({
      query: q,
      page: Number(page) || 1,
      sort: sort || "relevance",
    });

    res.json({ success: true, data: results });
  } catch (err) {
    console.error("Search Error:", err);
    res.status(500).json({ success: false });
  }
};