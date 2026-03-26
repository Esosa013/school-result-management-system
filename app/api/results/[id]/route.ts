import { NextResponse } from 'next/server';
import { getResultById } from '@/lib/mongo/results';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const result = await getResultById(params.id);

    if (!result) {
      return NextResponse.json(
        { error: 'Result not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch result' },
      { status: 500 }
    );
  }
}