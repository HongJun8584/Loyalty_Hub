import RewardCard from '../RewardCard';

export default function RewardCardExample() {
  return (
    <div className="p-6 max-w-md space-y-3">
      <RewardCard
        title="Free Coffee"
        details="Enjoy a complimentary coffee of your choice!"
        isRedeemable={true}
        isRedeemed={false}
        issuedAt="2 days ago"
        onRedeem={() => console.log('Redeemed')}
      />
      <RewardCard
        title="10% Off Next Purchase"
        details="Get 10% discount on your next order"
        isRedeemable={false}
        isRedeemed={true}
        issuedAt="1 week ago"
        redeemedAt="5 days ago"
      />
    </div>
  );
}
