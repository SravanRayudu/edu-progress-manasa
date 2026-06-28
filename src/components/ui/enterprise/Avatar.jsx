import './Avatar.css';

function Avatar({ src, name = '', size = 'md', online, badge }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeMap = { sm: 32, md: 40, lg: 56, xl: 72 };
  const px = sizeMap[size] || 40;

  return (
    <div className={`ds-avatar ds-avatar--${size}`}>
      {src ? (
        <img
          className="ds-avatar__img"
          src={src}
          alt={name}
          style={{ width: px, height: px }}
        />
      ) : (
        <div className="ds-avatar__fallback" style={{ width: px, height: px }}>
          {initials || '?'}
        </div>
      )}
      {online !== undefined && (
        <span className={`ds-avatar__online ${online ? 'ds-avatar__online--active' : ''}`} />
      )}
      {badge && <span className="ds-avatar__badge">{badge}</span>}
    </div>
  );
}

export default Avatar;
