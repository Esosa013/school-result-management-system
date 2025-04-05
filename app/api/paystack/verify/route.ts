import { addCoins } from '@/lib/mongo/users';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function POST(req: NextApiRequest, res: NextApiResponse) {
  // Extract reference and userId from the request body
  const { reference, userId } = req.body;

  // Ensure userId is provided
  if (!userId) {
    return res
      .status(400)
      .json({ status: 'error', message: 'User ID is required' });
  }

  // Call Paystack API to verify the payment transaction
  const response = await fetch(
    `https://api.paystack.co/transaction/verify/${reference}`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer sk_test_6d0654a510268f05de73d1d1c55935e6cb79a317`, // Replace with your secret key
      },
    }
  );

  const data = await response.json();

  if (data.status && data.data.status === 'success') {
    const { success, error, newBalance } = await addCoins(userId, 200);

    if (success) {
      return res.status(200).json({
        status: 'success',
        message: 'Coins added successfully',
        newBalance,
      });
    } else {
      return res.status(500).json({
        status: 'error',
        message: error || 'Failed to add coins',
      });
    }
  } else {
    return res
      .status(400)
      .json({ status: 'error', message: 'Payment verification failed' });
  }
}
