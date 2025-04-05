import { getFeesByQuery } from '@/lib/mongo/fees';
import { getUsersByQuery, updateUser } from '@/lib/mongo/users';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { userId, feeId } = await req.json();
    console.log('Received data:', { userId, feeId }); // Debug log

    if (!userId || !feeId) {
      console.error('Invalid input parameters:', { userId, feeId });
      return NextResponse.json(
        { error: 'Invalid input parameters' },
        { status: 400 }
      );
    }

    const { users, error: userError } = await getUsersByQuery({ _id: userId });
    console.log('User query result:', { users, userError }); // Debug log
    const { fees, error: feeError } = await getFeesByQuery({ _id: feeId });
    console.log('Fee query result:', { fees, feeError }); // Debug log

    if (userError || feeError) {
      console.error('Error fetching user or fee:', { userError, feeError });
      return NextResponse.json(
        { error: 'Failed to fetch user or fee data' },
        { status: 500 }
      );
    }

    const user = users?.[0];
    const fee = fees?.[0];

    if (!user || !fee) {
      console.error('User or fee not found:', { user, fee });
      return NextResponse.json(
        { error: 'User or fee not found' },
        { status: 404 }
      );
    }

    const { success, error } = await updateUser(userId, {
      paidFees: [...user.paidFees, feeId],
    });
    console.log('Update user result:', { success, error }); // Debug log

    if (!success || error) {
      console.error('Error updating user:', { error });
      return NextResponse.json(
        { error: error || 'Failed to update user data' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Unexpected server error:', error); // Debug log
    return NextResponse.json(
      { error: 'Failed to process purchase' },
      { status: 500 }
    );
  }
}
