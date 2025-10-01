import CustomerHeader from '../CustomerHeader';

export default function CustomerHeaderExample() {
  return (
    <CustomerHeader 
      outletName="Coffee House"
      logoUrl="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&h=100&fit=crop"
      isLive={true}
      onMenuClick={() => console.log('Menu clicked')}
    />
  );
}
