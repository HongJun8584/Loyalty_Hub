import { useState } from 'react';
import RewardModal from '../RewardModal';
import { Button } from '@/components/ui/button';

export default function RewardModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Show Reward Modal</Button>
      <RewardModal
        open={open}
        onOpenChange={setOpen}
        rewardTitle="Free Coffee"
        rewardDetails="Enjoy a complimentary coffee of your choice!"
        customerToken="ABC123"
        onRedeem={() => console.log('Redeemed')}
        onSaveLater={() => console.log('Saved for later')}
      />
    </div>
  );
}
