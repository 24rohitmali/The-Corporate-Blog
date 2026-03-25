// Category controller: CRUD for categories
import { Request, Response } from 'express';
export const getCategories = (req: Request, res: Response) => {
  // TODO: Fetch all categories
  res.json({ message: 'Get categories' });
};
