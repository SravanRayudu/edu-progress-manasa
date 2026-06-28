import { Calendar, CheckCircle, Clock, PieChart } from 'lucide-react';
import ComingSoon from './ComingSoon';

const features = [
  { icon: CheckCircle, label: 'Daily Tracking' },
  { icon: Clock, label: 'Time Stamps' },
  { icon: PieChart, label: 'Analytics' },
  { icon: Calendar, label: 'Calendar View' },
];

function Attendance() {
  return (
    <ComingSoon
      icon={Calendar}
      title="Attendance Tracking"
      subtitle="Track and manage student attendance with smart analytics, real-time syncing, and comprehensive reporting tools."
      features={features}
      accentColor="blue"
    />
  );
}

export default Attendance;
