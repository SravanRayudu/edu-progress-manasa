import { Settings, User, Shield, Bell } from 'lucide-react';
import ComingSoon from './ComingSoon';

const features = [
  { icon: User, label: 'Profile Mgmt' },
  { icon: Shield, label: 'Security' },
  { icon: Bell, label: 'Notifications' },
  { icon: Settings, label: 'Preferences' },
];

function Settings() {
  return (
    <ComingSoon
      icon={Settings}
      title="Settings & Preferences"
      subtitle="Customize your experience with profile management, notification preferences, security settings, and theme customization."
      features={features}
      accentColor="emerald"
    />
  );
}

export default Settings;
