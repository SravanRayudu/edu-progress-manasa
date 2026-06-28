import { BarChart3, TrendingUp, Target, Activity } from 'lucide-react';
import ComingSoon from './ComingSoon';

const features = [
  { icon: BarChart3, label: 'Visual Charts' },
  { icon: TrendingUp, label: 'Trend Analysis' },
  { icon: Target, label: 'Goal Tracking' },
  { icon: Activity, label: 'Live Metrics' },
];

function Analytics() {
  return (
    <ComingSoon
      icon={BarChart3}
      title="Advanced Analytics"
      subtitle="Unlock powerful insights with interactive dashboards, predictive analytics, and data-driven decision-making tools."
      features={features}
      accentColor="violet"
    />
  );
}

export default Analytics;
