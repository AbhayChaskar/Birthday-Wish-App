import { motion } from 'framer-motion';
import './Polaroid.css';

/**
 * Polaroid-style photo card.
 *
 * Props:
 *  - src: image src
 *  - caption: text under photo
 *  - tilt: degrees of tilt (default -4)
 */
function Polaroid({
  src = '/images/birthday-photo.jpg',
  caption = 'Happy Birthday, my love',
  tilt = -4,
}) {
  return (
    <motion.figure
      className="polaroid"
      style={{ rotate: `${tilt}deg` }}
      initial={{ opacity: 0, y: 40, rotate: tilt - 8, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      whileHover={{
        y: -10,
        rotate: 0,
        scale: 1.03,
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <div className="polaroid__frame">
        <div className="polaroid__photo">
          <img
            src={src}
            alt={caption}
            className="polaroid__image"
            draggable="false"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentNode.classList.add('polaroid__photo--fallback');
            }}
          />
        </div>
        <figcaption className="polaroid__caption">{caption}</figcaption>
      </div>
      <div className="polaroid__tape polaroid__tape--left" aria-hidden="true" />
      <div className="polaroid__tape polaroid__tape--right" aria-hidden="true" />
    </motion.figure>
  );
}

export default Polaroid;
