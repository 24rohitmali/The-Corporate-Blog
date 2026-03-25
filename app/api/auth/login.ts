// API route for login
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Handle login
  return NextResponse.json({ message: 'Login' });
}
