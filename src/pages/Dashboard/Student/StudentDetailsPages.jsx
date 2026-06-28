import { Award, CheckCircle, FileText } from 'lucide-react';
import ComingSoon from '../ComingSoon';

export function StudentResultsPlaceholder() {
  return (
    <ComingSoon
      title="Unified Report Cards & Results"
      desc="Inspect grade statements, transcript audits, and cumulative GPA tracking across all your enrolled institutions."
      accent="violet"
      features={[
        { icon: Award, label: 'Official Transcripts' },
        { icon: Award, label: 'Grade Trends' },
        { icon: Award, label: 'Syllabus Progress' },
      ]}
    />
  );
}

export function StudentAttendancePlaceholder() {
  return (
    <ComingSoon
      title="Attendance Tracking & Sync"
      desc="Verify lecture stamps, morning roll calls, and submit absence reports directly."
      accent="blue"
      features={[
        { icon: CheckCircle, label: 'Daily Analytics' },
        { icon: CheckCircle, label: 'Absence Excuses' },
        { icon: CheckCircle, label: 'Leave Requests' },
      ]}
    />
  );
}

export function StudentAssignmentsPlaceholder() {
  return (
    <ComingSoon
      title="Assignment Planner & Submissions"
      desc="Submit code homeworks, verify grading rubrics, and coordinate team repositories directly."
      accent="orange"
      features={[
        { icon: FileText, label: 'Deliverable Hub' },
        { icon: FileText, label: 'Automatic Grading' },
        { icon: FileText, label: 'Team Workspace' },
      ]}
    />
  );
}
