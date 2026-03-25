// API route for posts (GET, POST, PUT)
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  // TODO: Fetch posts
  return NextResponse.json({ message: 'Get posts' });
}

export async function POST(req: NextRequest) {
  // TODO: Create post
  return NextResponse.json({ message: 'Create post' });
}

export async function PUT(req: NextRequest) {
  // TODO: Update post
  return NextResponse.json({ message: 'Update post' });
}
