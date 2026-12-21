import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import SocialLinks from '../components/SocialLinks';
import { personalInfo } from '../data/personalInfo';
import '../styles/Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    personalInfo.email
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = personalInfo.email;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'absolute';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section section--alt reveal">
      <div className="container">
        <SectionTitle
          eyebrow="Contact Me"
          title="Let's Connect"
          subtitle="Reach out directly via email, phone, or social links — always happy to discuss web development opportunities and collaborations."
        />

        <div className="contact__wrapper">
          <div className="card contact__panel">
            <div>
              <h3 className="contact__heading">Open to meaningful conversations</h3>
              <p className="contact__text">
                Whether you have a role, internship opportunity, project discussion, or just
                want to connect about MERN Stack development, feel free to send an email or
                connect on LinkedIn and GitHub.
              </p>

              <div className="contact__quick-actions">
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  download={personalInfo.resumeFileName}
                  className="btn btn--secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="contact__socials-block">
              <span className="contact__socials-label">Find me online</span>
              <SocialLinks showLabels />
            </div>
          </div>

          <div className="contact__cards">
            <div className="card contact-card">
              <div className="contact-card__main">
                <div className="contact-card__icon">
                  <Mail size={21} aria-hidden="true" />
                </div>
                <div className="contact-card__info">
                  <div className="contact-card__label">Email</div>
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card__value"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                className={`contact-card__action ${
                  copied ? 'contact-card__action--copied' : ''
                }`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="card contact-card contact-card--purple">
              <div className="contact-card__main">
                <div className="contact-card__icon">
                  <Phone size={21} aria-hidden="true" />
                </div>
                <div className="contact-card__info">
                  <div className="contact-card__label">Phone</div>
                  <a
                    href={`tel:${personalInfo.phoneHref}`}
                    className="contact-card__value"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              <a
                href={`tel:${personalInfo.phoneHref}`}
                className="contact-card__action"
              >
                Call
              </a>
            </div>

            <div className="card contact-card contact-card--emerald">
              <div className="contact-card__main">
                <div className="contact-card__icon">
                  <MapPin size={21} aria-hidden="true" />
                </div>
                <div className="contact-card__info">
                  <div className="contact-card__label">Location</div>
                  <span className="contact-card__value">{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
