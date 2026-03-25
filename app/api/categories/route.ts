// API route for categories
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  // TODO: Fetch categories
  return NextResponse.json({ message: 'Get categories' });
}
