import KPICard from '../KPICard';
import { Users, Gift, Stamp, TrendingUp } from 'lucide-react';

export default function KPICardExample() {
  return (
    <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
      <KPICard
        title="Total Members"
        value="1,234"
        icon={Users}
        trend={{ value: 12, isPositive: true }}
      />
      <KPICard
        title="Rewards Issued"
        value="456"
        icon={Gift}
        trend={{ value: 8, isPositive: true }}
      />
      <KPICard
        title="Stamps Issued"
        value="3,890"
        icon={Stamp}
        trend={{ value: 15, isPositive: true }}
      />
      <KPICard
        title="Redemption Rate"
        value="78%"
        icon={TrendingUp}
        trend={{ value: 5, isPositive: true }}
      />
    </div>
  );
}
