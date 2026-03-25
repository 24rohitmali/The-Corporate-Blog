// Image controller: CRUD for images
import { Request, Response } from 'express';

export const uploadImage = (req: Request, res: Response) => {
  // TODO: Upload image to Cloudinary
  res.json({ message: 'Upload image' });
};
