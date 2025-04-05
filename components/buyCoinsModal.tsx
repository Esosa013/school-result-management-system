import { useState } from 'react';
import { Modal, Box, TextField, CircularProgress } from '@mui/material';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useUser } from '@/hooks/useUser';

interface BuyCoinsModalProps {
  coin: boolean;
  setcoin: (coin: boolean) => void;
  userCoins: number;
  //   onCoinsAdded: (newCoins: number) => void; // Callback to update the coins
}

const BuyCoinsModal = ({ coin, setcoin, userCoins }: BuyCoinsModalProps) => {
  const [amount, setAmount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [transactionSuccessful, setTransactionSuccessful] = useState(false);
  const { user } = useUser();

  const conversionRate = 200 / 10;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(e.target.value));
  };

  const handleBuyCoins = async () => {
    if (amount <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    try {
      setLoading(true);

      const res = await fetch('/api/paystack/initialize', {
        method: 'POST',
        body: JSON.stringify({ amount, email: user?.email }),
        headers: { 'Content-Type': 'application/json' },
      });
      const data = await res.json();

      if (data.status === 'success') {
        const paystackData = data.data;
        const handler = window.PaystackPop.setup({
          key: paystackData.key,
          email: data.email,
          amount: amount * 100,
          currency: 'NGN',
          ref: paystackData.reference,
          callback: async (response) => {
            const verificationRes = await fetch('/api/paystack/verify', {
              method: 'POST',
              body: JSON.stringify({ reference: response.reference }),
              headers: { 'Content-Type': 'application/json' },
            });
            const verificationData = await verificationRes.json();

            if (
              verificationData.status === 'success' &&
              verificationData.data.status === 'success'
            ) {
              const coinsToAdd = amount * conversionRate;
              //   onCoinsAdded(userCoins + coinsToAdd);,
              setTransactionSuccessful(true);
              alert('Transaction Successful! Coins have been added.');
            } else {
              setTransactionSuccessful(false);
              alert('Payment verification failed.');
            }
          },
          onClose: () => {
            alert('Payment popup closed');
          },
        });
        handler.openIframe();
      }
    } catch (error) {
      setTransactionSuccessful(false);
      alert('An error occurred while processing payment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={!!coin}
      onClose={() => setcoin(false)}
      aria-labelledby="buy-coins"
    >
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          height: '90%',
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
        }}
      >
        <div className="h-full w-full flex flex-col">
          <div className="flex justify-between items-center mb-4 bg-gray-800 p-2 rounded">
            <div className="flex gap-2">
              <span className="text-white font-semibold">Buy Coins</span>
            </div>
            <Button
              onClick={() => setcoin(false)}
              className="bg-gray-700 hover:bg-gray-600"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="mb-4">
            <TextField
              label="Enter Amount in Naira"
              type="number"
              value={amount}
              onChange={handleAmountChange}
              fullWidth
              variant="outlined"
              className="mb-2"
            />
            <div className="text-sm text-gray-400">
              Conversion Rate: 10 Naira = 200 Coins
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center items-center">
              <CircularProgress />
            </div>
          ) : (
            <>
              {transactionSuccessful ? (
                <div className="text-green-500 font-bold text-center">
                  Transaction Successful!
                </div>
              ) : (
                <Button
                  onClick={handleBuyCoins}
                  className="bg-purple-600 hover:bg-purple-700 transition-colors duration-200 shadow-md hover:shadow-lg"
                >
                  Confirm Payment
                </Button>
              )}
            </>
          )}
        </div>
      </Box>
    </Modal>
  );
};

export default BuyCoinsModal;
