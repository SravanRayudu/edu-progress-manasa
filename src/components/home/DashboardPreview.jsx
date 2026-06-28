import { motion } from 'framer-motion';
import { Bell, Circle, Grid3X3, Home, Search, Users } from 'lucide-react';
import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import './DashboardPreview.css';

function DashboardPreview() {
  return (
    <section className="dashboard-preview" id="solutions">
      <Container>
        <SectionTitle
          eyebrow="Live Dashboard"
          title="A calm, modern control center for every team"
          description="See how student data, attendance, and reports come together in one polished workspace."
        />
        <motion.div
          className="dashboard-preview__shell"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <aside className="dashboard-preview__sidebar">
            <div className="dashboard-preview__brand">EduTrack</div>
            <nav>
              <a className="active" href="#"><Home /> Overview</a>
              <a href="#"><Users /> Students</a>
              <a href="#"><Grid3X3 /> Reports</a>
            </nav>
          </aside>
          <div className="dashboard-preview__content">
            <div className="dashboard-preview__topbar">
              <div className="dashboard-preview__search">
                <Search />
                <span>Search students</span>
              </div>
              <div className="dashboard-preview__topbar-actions">
                <Bell />
                <div className="avatar">A</div>
              </div>
            </div>
            <div className="dashboard-preview__stats">
              <div className="stat-card">
                <span>Students</span>
                <strong>1,342</strong>
              </div>
              <div className="stat-card">
                <span>Attendance</span>
                <strong>96.4%</strong>
              </div>
              <div className="stat-card">
                <span>Growth</span>
                <strong>+14%</strong>
              </div>
            </div>
            <div className="dashboard-preview__main-grid">
              <div className="panel panel--chart">
                <div className="panel__header">Weekly Activity</div>
                <div className="chart-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="panel panel--notice">
                <div className="panel__header">Recent Students</div>
                <ul>
                  <li><Circle /> Maya Patel</li>
                  <li><Circle /> Daniel Cruz</li>
                  <li><Circle /> Nia Brooks</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default DashboardPreview;
