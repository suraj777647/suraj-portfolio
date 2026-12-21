import { useState } from 'react';
import { personalInfo } from '../data/personalInfo';

const profileImages = import.meta.glob(
  '../assets/images/suraj-profile.{jpg,jpeg,png,webp}',
  {
    eager: true,
    import: 'default',
  }
);

const profileSrc = Object.values(profileImages)[0] || null;

export default function ProfileAvatar({ size = 'lg', showRing = true }) {
  const [imageError, setImageError] = useState(false);
  const hasPhoto = Boolean(profileSrc) && !imageError;

  return (
    <div
      className={`profile-avatar profile-avatar--${size} ${
        showRing ? 'profile-avatar--ring' : ''
      }`}
      aria-label={`${personalInfo.name} profile avatar`}
    >
      <div className="profile-avatar__inner">
        {hasPhoto ? (
          <img
            src={profileSrc}
            alt={personalInfo.name}
            className="profile-avatar__img"
            onError={() => setImageError(true)}
            loading="eager"
          />
        ) : (
          <div className="profile-avatar__placeholder" aria-hidden="true">
            <span className="profile-avatar__initials">
              {personalInfo.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
