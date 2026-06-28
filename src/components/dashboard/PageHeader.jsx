import './PageHeader.css';

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="ds-page-header">
      <div className="ds-page-header__text">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="ds-page-header__action">{action}</div>}
    </div>
  );
}

export default PageHeader;
