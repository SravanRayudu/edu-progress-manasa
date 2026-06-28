import { FileText, Download, Printer, Share2 } from 'lucide-react';
import ComingSoon from './ComingSoon';

const features = [
  { icon: FileText, label: 'Custom Reports' },
  { icon: Download, label: 'PDF Export' },
  { icon: Printer, label: 'Print Ready' },
  { icon: Share2, label: 'Share & Collaborate' },
];

function Reports() {
  return (
    <ComingSoon
      icon={FileText}
      title="Reports & Insights"
      subtitle="Generate comprehensive reports with export options, beautiful visualizations, and automated scheduling capabilities."
      features={features}
      accentColor="orange"
    />
  );
}

export default Reports;
