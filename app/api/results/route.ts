import { getResultsByQuery } from '@/lib/mongo/results';
import { parseQueryString } from '@/utils/utils';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const queryString = url.search.slice(1);

    const filters = parseQueryString(queryString);

    const { results, error } = await getResultsByQuery(filters);

    if (error) {
      console.error('Error fetching results:', error);
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json(results);
  } catch (error) {
    console.error('Unexpected server error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch results' },
      { status: 500 }
    );
  }
}