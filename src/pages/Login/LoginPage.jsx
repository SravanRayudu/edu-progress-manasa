import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Mail, Lock, Loader2, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../../components/ui/Logo';
import Button from '../../components/ui/Button';
import heroIllustration from '../../assets/images/hero-illustration.png';
import { useAuth } from '../../context/AuthContext';
import './LoginPage.css';

function LoginPage() {
  const navigate = useNavigate();
  const { login, register, isAuthenticated, isReady } = useAuth();
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('success');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
  });

  useEffect(() => {
    if (isReady && isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, isReady, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) {
      setStatusMessage('');
    }
  };

  const handleDemoLogin = (email, password) => {
    setFormData((prev) => ({ ...prev, email, password }));
    setMode('signin');
    setStatusMessage('Demo credentials loaded. Click Sign In to continue.');
    setStatusType('success');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    if (mode === 'signup' && formData.password !== formData.confirmPassword) {
      setIsSubmitting(false);
      setStatusMessage('Passwords do not match. Please try again.');
      setStatusType('error');
      return;
    }

    window.setTimeout(() => {
      if (mode === 'signup') {
        const result = register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        });

        setIsSubmitting(false);
        if (result.success) {
          setFormData({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
          setStatusMessage(result.message);
          setStatusType('success');
          navigate('/dashboard', { replace: true });
        } else {
          setStatusMessage(result.message);
          setStatusType('error');
        }
        return;
      }

      const result = login(formData.email, formData.password);
      setIsSubmitting(false);
      if (result.success) {
        setStatusMessage(result.message);
        setStatusType('success');
        navigate('/dashboard', { replace: true });
      } else {
        setStatusMessage(result.message);
        setStatusType('error');
      }
    }, 1200);
  };

  return (
    <div className="login-page">
      <motion.div
        className="login-page__blob login-page__blob--one"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      />
      <motion.div
        className="login-page__blob login-page__blob--two"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      />
      <motion.div
        className="login-page__blob login-page__blob--three"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />
      <motion.img
        src={heroIllustration}
        alt="EduTrack illustration"
        className="login-page__illustration"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      />
      <motion.div
        className="login-page__floating-card login-page__floating-card--top"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <span>Students</span>
        <strong>1,342</strong>
      </motion.div>
      <motion.div
        className="login-page__floating-card login-page__floating-card--bottom"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <span>Attendance</span>
        <strong>96.4%</strong>
      </motion.div>

      <motion.div
        className="login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="login-card__header">
          <Logo />
          <div className="auth-toggle" role="tablist" aria-label="Authentication mode">
            <button
              type="button"
              className={`auth-toggle__button ${mode === 'signin' ? 'auth-toggle__button--active' : ''}`}
              onClick={() => {
                setMode('signin');
                setStatusMessage('');
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={`auth-toggle__button ${mode === 'signup' ? 'auth-toggle__button--active' : ''}`}
              onClick={() => {
                setMode('signup');
                setStatusMessage('');
              }}
            >
              Create Account
            </button>
          </div>
          <h1>{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h1>
          <p>
            {mode === 'signup'
              ? 'Set up your EduTrack workspace in a few simple steps.'
              : 'Sign in to continue managing your institution with clarity.'}
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="input-group">
              <span className="input-group__icon"><User size={18} strokeWidth={1.5} /></span>
              <input id="name" name="name" type="text" placeholder=" " value={formData.name} onChange={handleChange} required />
              <label className="input-group__label" htmlFor="name">Full name</label>
            </div>
          )}

          <div className="input-group">
            <span className="input-group__icon"><Mail size={18} strokeWidth={1.5} /></span>
            <input id="email" name="email" type="email" placeholder=" " value={formData.email} onChange={handleChange} required />
            <label className="input-group__label" htmlFor="email">Email address</label>
          </div>

          <div className="input-group">
            <span className="input-group__icon"><Lock size={18} strokeWidth={1.5} /></span>
            <input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder=" " value={formData.password} onChange={handleChange} required />
            <label className="input-group__label" htmlFor="password">Password</label>
            <button
              type="button"
              className="input-group__toggle"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
            </button>
          </div>

          {mode === 'signup' && (
            <>
              <div className="input-group">
                <span className="input-group__icon"><Lock size={18} strokeWidth={1.5} /></span>
                <input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder=" " value={formData.confirmPassword} onChange={handleChange} required />
                <label className="input-group__label" htmlFor="confirmPassword">Confirm password</label>
                <button
                  type="button"
                  className="input-group__toggle"
                  aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                >
                  {showConfirmPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
                </button>
              </div>

              <div className="role-picker" role="radiogroup" aria-label="Select account role">
                <p className="role-picker__title">I am signing up as</p>
                <div className="role-picker__options">
                  <label className={`role-option ${formData.role === 'admin' ? 'role-option--active' : ''}`}>
                    <input
                      type="radio"
                      name="role"
                      value="admin"
                      checked={formData.role === 'admin'}
                      onChange={handleChange}
                    />
                    <span>Admin</span>
                  </label>
                  <label className={`role-option ${formData.role === 'student' ? 'role-option--active' : ''}`}>
                    <input
                      type="radio"
                      name="role"
                      value="student"
                      checked={formData.role === 'student'}
                      onChange={handleChange}
                    />
                    <span>Student</span>
                  </label>
                </div>
              </div>
            </>
          )}

          {statusMessage && (
            <div className={`form-message ${statusType === 'error' ? 'form-message--error' : 'form-message--success'}`}>
              {statusMessage}
            </div>
          )}

          {mode === 'signin' ? (
            <div className="login-form__meta">
              <label className="checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#">Forgot password?</a>
            </div>
          ) : (
            <p className="form-helper">By creating an account, you agree to our simple onboarding setup.</p>
          )}

          <Button type="submit" variant="primary" size="lg" className="login-form__submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="login-form__spinner" size={18} strokeWidth={2} />
                {mode === 'signup' ? 'Creating Account...' : 'Signing In...'}
              </>
            ) : (
              <>
                {mode === 'signup' ? 'Create Account' : 'Sign In'} <ArrowRight size={18} strokeWidth={2} />
              </>
            )}
          </Button>
        </form>

        <div className="demo-credentials" role="note">
          <p>Demo Credentials</p>
          <div className="demo-credentials__group">
            <strong>Admin</strong>
            <div><strong>Email:</strong> admin@edutrack.com</div>
            <div><strong>Password:</strong> admin123</div>
            <button type="button" className="demo-credentials__button" onClick={() => handleDemoLogin('admin@edutrack.com', 'admin123')}>
              Use Admin Demo
            </button>
          </div>
          <div className="demo-credentials__group">
            <strong>Student</strong>
            <div><strong>Email:</strong> student@edutrack.com</div>
            <div><strong>Password:</strong> student123</div>
            <button type="button" className="demo-credentials__button" onClick={() => handleDemoLogin('student@edutrack.com', 'student123')}>
              Use Student Demo
            </button>
          </div>
        </div>

        <Link to="/" className="back-link">← Back to Home</Link>
      </motion.div>
    </div>
  );
}

export default LoginPage;
