
import PropTypes from "prop-types";
import "./Hero.css";
import arrow_btn from "../../assets/arrow_btn.png";
import play_icon from "../../assets/play_icon.png";
import pause_icon from "../../assets/pause_icon.png";

const Hero = ({
  heroData,
  setHeroCount,
  heroCount,
  setPlayStatus,
  playStatus,
}) => {
  const handleDotClick = (index) => setHeroCount(index);

  return (
    <div className="hero">
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>

      <div className="hero-explore">
        <p>Explore the features</p>
        <img src={arrow_btn} alt="Explore features arrow" />
      </div>

      <div className="hero-dot-play">
        <ul className="hero-dots">
          {[0, 1, 2].map((index) => (
            <li
              key={index}
              onClick={() => handleDotClick(index)}
              className={heroCount === index ? "hero-dot orange" : "hero-dot"}
            ></li>
          ))}
        </ul>
        <div className="hero-play">
          <img
            onClick={() => setPlayStatus(!playStatus)}
            src={playStatus ? pause_icon : play_icon}
            alt={playStatus ? "Pause video" : "Play video"}
          />
          <p>See the video</p>
        </div>
      </div>
    </div>
  );
};

// Add PropTypes for validation
Hero.propTypes = {
  heroData: PropTypes.shape({
    text1: PropTypes.string.isRequired,
    text2: PropTypes.string.isRequired,
  }).isRequired,
  setHeroCount: PropTypes.func.isRequired,
  heroCount: PropTypes.number.isRequired, // Validate heroCount as a required number
  setPlayStatus: PropTypes.func.isRequired,
  playStatus: PropTypes.bool.isRequired,
};

export default Hero;
