// API route for token refresh
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  // TODO: Refresh token
  return NextResponse.json({ message: 'Refresh token' });
}
