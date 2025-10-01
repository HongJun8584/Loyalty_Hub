import PointsRing from '../PointsRing';

export default function PointsRingExample() {
  return (
    <div className="p-6">
      <PointsRing currentPoints={350} maxPoints={500} />
    </div>
  );
}
