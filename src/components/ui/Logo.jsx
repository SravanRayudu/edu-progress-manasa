import mainLogo from '../../assets/logos/mainlogo.png';
import './Logo.css';

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="EduTrack home">
      <img src={mainLogo} alt="EduTrack logo" className="logo__mark" />
      <span className="logo__text">EduTrack</span>
    </a>
  );
}

export default Logo;
