import prisma from "../config/prisma";

export const searchPostsService = async ({
  query,
  page = 1,
  limit = 10,
  sort = "relevance",
}) => {
  const offset = (page - 1) * limit;

  const orderBy =
    sort === "date"
      ? `ORDER BY "published_at" DESC`
      : `ORDER BY rank DESC`;

  const results = await prisma.$queryRawUnsafe(`
    SELECT 
      id,
      title,
      slug,
      excerpt,
      published_at,
      ts_rank(search_vector, plainto_tsquery($1)) AS rank,
      ts_headline(
        'english',
        content,
        plainto_tsquery($1),
        'StartSel=<mark>, StopSel=</mark>'
      ) AS snippet
    FROM "Post"
    WHERE 
      search_vector @@ plainto_tsquery($1)
      AND status = 'PUBLISHED'
      AND published_at IS NOT NULL
    ${orderBy}
    LIMIT $2 OFFSET $3
  `, query, limit, offset);

  return results;
};