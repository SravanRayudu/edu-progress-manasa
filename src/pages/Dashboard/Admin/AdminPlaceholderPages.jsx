import { User, Settings, Shield, BookOpen, Layers, CheckCircle } from 'lucide-react';
import ComingSoon from '../ComingSoon';

export function AdminTeachersPlaceholder() {
  return (
    <ComingSoon
      title="Faculty & Teachers Management"
      desc="Monitor teacher assignments, class registrations, and assign course leads dynamically."
      accent="blue"
      features={[
        { icon: User, label: 'Faculty Directory' },
        { icon: BookOpen, label: 'Course Assignments' },
        { icon: User, label: 'Credential Audits' },
      ]}
    />
  );
}

export function AdminClassesPlaceholder() {
  return (
    <ComingSoon
      title="Class Schedules & Room Configurator"
      desc="Map department schedules, lecture halls, and exam rooms with automated conflict checks."
      accent="orange"
      features={[
        { icon: Layers, label: 'Time Table Sync' },
        { icon: BookOpen, label: 'Course Catalog' },
        { icon: CheckCircle, label: 'Conflict Auditing' },
      ]}
    />
  );
}

export function AdminInstitutionsPlaceholder() {
  return (
    <ComingSoon
      title="Institution Console"
      desc="Register new schools, configure department levels, and inspect academic semesters."
      accent="violet"
      features={[
        { icon: Layers, label: 'Multi-campus Setup' },
        { icon: Settings, label: 'Campus Domains' },
        { icon: Shield, label: 'SaaS SLA Sync' },
      ]}
    />
  );
}
