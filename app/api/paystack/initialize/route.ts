import { NextApiRequest, NextApiResponse } from 'next';

export default async function GET(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { amount, email } = req.body;

    const reference = `txn_${new Date().getTime()}`;

    const payload = {
      email: email,
      amount: amount * 100,
      reference: reference,
    };

    const response = await fetch(
      'https://api.paystack.co/transaction/initialize',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer sk_test_6d0654a510268f05de73d1d1c55935e6cb79a317`,
        },
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();

    if (data.status) {
      res.status(200).json({
        status: 'success',
        data: {
          key: 'pk_test_2f12b4a31eddac0765612b45d76f51ab51611323',
          reference: reference,
          email: email,
        },
      });
    } else {
      res
        .status(500)
        .json({ status: 'error', message: 'Payment initialization failed' });
    }
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
