import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Layers,
  Users,
  BookOpen,
  Star,
  MapPin,
  Calendar,
  Globe,
  Pencil,
  Trash2,
  Mail,
  Phone,
  MoreVertical,
} from 'lucide-react';
import { institutions, teachers } from '../../../data/mockData';
import { departments } from '../../../data/enterpriseData';
import PageHeader from '../../../components/dashboard/PageHeader';
import StatsCard from '../../../components/dashboard/StatsCard';
import FilterBar from '../../../components/ui/enterprise/FilterBar';
import Modal from '../../../components/ui/enterprise/Modal';
import Badge from '../../../components/ui/enterprise/Badge';
import EmptyState from '../../../components/ui/enterprise/EmptyState';
import ConfirmDialog from '../../../components/ui/enterprise/ConfirmDialog';
import './InstitutionManagement.css';

const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
};

const ACCENT_COLORS = ['#0F172A', '#334155', '#10B981', '#F59E0B', '#DC2626'];

const defaultForm = {
  name: '',
  location: '',
  email: '',
  phone: '',
  website: '',
  established: '',
  departments: '',
  description: '',
  status: 'Active',
  color: '#0F172A',
};

function InstitutionManagement() {
  const navigate = useNavigate();
  const [instList, setInstList] = useState(institutions);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingInst, setEditingInst] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formData, setFormData] = useState(defaultForm);

  const filteredInstitutions = useMemo(() => {
    return instList.filter((inst) => {
      const matchesSearch =
        inst.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inst.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' || inst.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [instList, searchTerm, statusFilter]);

  const totalStudents = instList.reduce((a, i) => a + i.students, 0);
  const totalTeachers = instList.reduce((a, i) => a + i.teachers, 0);
  const avgRating = instList.length
    ? (instList.reduce((a, i) => a + i.rating, 0) / instList.length).toFixed(1)
    : '0.0';

  const stats = [
    { label: 'Total Institutions', value: instList.length, change: `${filteredInstitutions.length} shown`, accent: 'violet', icon: Layers },
    { label: 'Total Students', value: totalStudents.toLocaleString(), change: 'Across all campuses', accent: 'blue', icon: Users },
    { label: 'Total Teachers', value: totalTeachers, change: 'Faculty members', accent: 'emerald', icon: BookOpen },
    { label: 'Avg Rating', value: avgRating, change: 'Student feedback', accent: 'orange', icon: Star },
  ];

  const filters = [
    {
      key: 'status',
      label: 'All Statuses',
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
        { value: 'Pending', label: 'Pending' },
      ],
    },
  ];

  const handleOpenAdd = () => {
    setEditingInst(null);
    setFormData({ ...defaultForm, color: ACCENT_COLORS[instList.length % ACCENT_COLORS.length] });
    setModalOpen(true);
  };

  const handleOpenEdit = (inst) => {
    setEditingInst(inst);
    setFormData({
      name: inst.name,
      location: inst.location,
      email: `${inst.name.toLowerCase().replace(/\s+/g, '.')}@edu.com`,
      phone: '+1 (555) 000-0000',
      website: `https://${inst.name.toLowerCase().replace(/\s+/g, '')}.edu`,
      established: inst.established,
      departments: inst.departments,
      description: `${inst.name} is a leading educational institution located in ${inst.location}.`,
      status: inst.status,
      color: inst.color,
    });
    setModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.location) return;

    if (editingInst) {
      setInstList((prev) =>
        prev.map((inst) =>
          inst.id === editingInst.id
            ? {
                ...inst,
                name: formData.name,
                location: formData.location,
                established: Number(formData.established) || inst.established,
                departments: Number(formData.departments) || inst.departments,
                status: formData.status,
                color: formData.color,
              }
            : inst
        )
      );
    } else {
      const newInst = {
        id: `inst-${Date.now()}`,
        name: formData.name,
        location: formData.location,
        students: 0,
        teachers: 0,
        departments: Number(formData.departments) || 1,
        established: Number(formData.established) || new Date().getFullYear(),
        rating: 0,
        status: formData.status,
        color: formData.color,
      };
      setInstList((prev) => [...prev, newInst]);
    }
    setModalOpen(false);
    setEditingInst(null);
    setFormData(defaultForm);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      setInstList((prev) => prev.filter((inst) => inst.id !== deleteTarget.id));
      setDeleteTarget(null);
    }
  };

  const handleCardClick = (inst) => {
    navigate(`/dashboard/admin/institutions/${inst.id}`, { state: { institution: inst } });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <motion.div
      className="inst-mgmt"
      initial="hidden"
      animate="show"
      variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
    >
      <motion.div variants={fadeUp}>
        <PageHeader
          title="Institution Management"
          subtitle="Manage all registered institutions, their departments, and campus details."
          action={
            <button className="inst-mgmt__add-btn" onClick={handleOpenAdd}>
              <Plus size={18} strokeWidth={2} /> Add Institution
            </button>
          }
        />
      </motion.div>

      <motion.div className="inst-mgmt__stats" variants={fadeUp}>
        {stats.map((stat, i) => (
          <StatsCard key={i} {...stat} delay={i * 0.05} />
        ))}
      </motion.div>

      <motion.div variants={fadeUp}>
        <FilterBar
          filters={filters}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onFilterChange={(f) => setStatusFilter(f.status || 'All')}
          onClear={() => {
            setSearchTerm('');
            setStatusFilter('All');
          }}
        />
      </motion.div>

      {filteredInstitutions.length === 0 ? (
        <motion.div variants={fadeUp}>
          <EmptyState
            icon={Layers}
            title="No institutions found"
            description="Try adjusting your search or filter criteria."
            actionLabel="Add Institution"
            onAction={handleOpenAdd}
          />
        </motion.div>
      ) : (
        <motion.div className="inst-mgmt__grid" variants={fadeUp}>
          {filteredInstitutions.map((inst, index) => (
            <motion.div
              key={inst.id}
              className="inst-mgmt__card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.01 }}
              onClick={() => handleCardClick(inst)}
            >
              <div className="inst-mgmt__card-accent" style={{ background: inst.color }} />
              <div className="inst-mgmt__card-top">
                <div
                  className="inst-mgmt__card-icon"
                  style={{ background: `${inst.color}15`, color: inst.color }}
                >
                  <BookOpen size={22} strokeWidth={2} />
                </div>
                <div className="inst-mgmt__card-actions">
                  <Badge variant={inst.status === 'Active' ? 'success' : inst.status === 'Pending' ? 'warning' : 'neutral'} dot>
                    {inst.status}
                  </Badge>
                  <button
                    className="inst-mgmt__card-action"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenEdit(inst);
                    }}
                  >
                    <Pencil size={14} strokeWidth={2} />
                  </button>
                  <button
                    className="inst-mgmt__card-action inst-mgmt__card-action--danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(inst);
                    }}
                  >
                    <Trash2 size={14} strokeWidth={2} />
                  </button>
                </div>
              </div>

              <h3 className="inst-mgmt__card-name">{inst.name}</h3>
              <p className="inst-mgmt__card-location">
                <MapPin size={14} strokeWidth={2} /> {inst.location}
              </p>

              <div className="inst-mgmt__card-stats">
                <div>
                  <Users size={14} strokeWidth={2} />
                  <span>{inst.students.toLocaleString()} Students</span>
                </div>
                <div>
                  <BookOpen size={14} strokeWidth={2} />
                  <span>{inst.teachers} Teachers</span>
                </div>
                <div>
                  <Layers size={14} strokeWidth={2} />
                  <span>{inst.departments} Depts</span>
                </div>
              </div>

              <div className="inst-mgmt__card-footer">
                <div className="inst-mgmt__card-rating">
                  <Star size={14} strokeWidth={2} /> {inst.rating}
                </div>
                <span className="inst-mgmt__card-est">
                  <Calendar size={14} strokeWidth={2} /> Est. {inst.established}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingInst(null);
          setFormData(defaultForm);
        }}
        title={editingInst ? 'Edit Institution' : 'Add New Institution'}
        size="lg"
        footer={
          <div className="inst-mgmt__modal-footer">
            <button
              className="inst-mgmt__btn inst-mgmt__btn--outline"
              onClick={() => {
                setModalOpen(false);
                setEditingInst(null);
                setFormData(defaultForm);
              }}
            >
              Cancel
            </button>
            <button className="inst-mgmt__btn inst-mgmt__btn--primary" onClick={handleFormSubmit}>
              {editingInst ? 'Save Changes' : 'Create Institution'}
            </button>
          </div>
        }
      >
        <form className="inst-mgmt__form" onSubmit={handleFormSubmit}>
          <div className="inst-mgmt__form-row">
            <div className="inst-mgmt__form-group">
              <label>Institution Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. ABC University"
                required
              />
            </div>
            <div className="inst-mgmt__form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="e.g. San Francisco, CA"
                required
              />
            </div>
          </div>

          <div className="inst-mgmt__form-row">
            <div className="inst-mgmt__form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="contact@institution.edu"
              />
            </div>
            <div className="inst-mgmt__form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className="inst-mgmt__form-row">
            <div className="inst-mgmt__form-group">
              <label>Website</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleInputChange}
                placeholder="https://institution.edu"
              />
            </div>
            <div className="inst-mgmt__form-group">
              <label>Established Year</label>
              <input
                type="number"
                name="established"
                value={formData.established}
                onChange={handleInputChange}
                placeholder="e.g. 1985"
                min="1800"
                max={new Date().getFullYear()}
              />
            </div>
          </div>

          <div className="inst-mgmt__form-row">
            <div className="inst-mgmt__form-group">
              <label>Number of Departments</label>
              <input
                type="number"
                name="departments"
                value={formData.departments}
                onChange={handleInputChange}
                placeholder="e.g. 12"
                min="1"
              />
            </div>
            <div className="inst-mgmt__form-group">
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleInputChange}>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
          </div>

          <div className="inst-mgmt__form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Brief description of the institution..."
              rows={3}
            />
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Institution"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone and will remove all associated data.`}
        confirmLabel="Delete Institution"
        variant="danger"
      />
    </motion.div>
  );
}

export default InstitutionManagement;
