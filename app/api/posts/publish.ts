// API route to publish a post
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Publish post
  return NextResponse.json({ message: 'Publish post' });
}
