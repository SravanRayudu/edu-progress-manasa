import Modal from './Modal';
import './ConfirmDialog.css';

const VARIANTS = {
  danger: { iconBg: 'rgba(239, 68, 68, 0.1)', iconColor: '#ef4444', btnBg: '#ef4444' },
  warning: { iconBg: 'rgba(249, 115, 22, 0.1)', iconColor: 'var(--accent-orange)', btnBg: 'var(--accent-orange)' },
  info: { iconBg: 'rgba(37, 99, 235, 0.1)', iconColor: 'var(--accent-blue)', btnBg: 'var(--accent-blue)' },
};

function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
}) {
  const v = VARIANTS[variant] || VARIANTS.danger;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      size="sm"
      footer={
        <div className="ds-confirm-dialog__actions">
          <button className="ds-confirm-dialog__cancel" onClick={onClose}>
            {cancelLabel}
          </button>
          <button
            className="ds-confirm-dialog__confirm"
            style={{ background: v.btnBg }}
            onClick={() => { onConfirm(); onClose(); }}
          >
            {confirmLabel}
          </button>
        </div>
      }
    >
      <div className="ds-confirm-dialog">
        <div
          className="ds-confirm-dialog__icon"
          style={{ background: v.iconBg, color: v.iconColor }}
        >
          {variant === 'danger' && (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 9v4m0 4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
          {variant === 'warning' && (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 8v4m0 4h.01M12 3a9 9 0 100 18 9 9 0 000-18z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
          {variant === 'info' && (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 11v5m0-8h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </div>
        <h3 className="ds-confirm-dialog__title">{title}</h3>
        {message && <p className="ds-confirm-dialog__message">{message}</p>}
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
