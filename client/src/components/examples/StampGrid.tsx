import StampGrid from '../StampGrid';

export default function StampGridExample() {
  return (
    <div className="p-6 max-w-md">
      <StampGrid totalStamps={10} currentStamps={6} />
    </div>
  );
}
