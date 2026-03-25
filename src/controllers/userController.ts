// User controller: CRUD for users
import { Request, Response } from 'express';
export const getUsers = (req: Request, res: Response) => {
  // TODO: Fetch all users
  res.json({ message: 'Get users' });
};
