import { useState } from 'react';
import { CheckCircle2, Leaf, Send, MessageSquareHeart } from 'lucide-react';
import { COMMUNITY_NOTES, SITE_META } from '../data/moolamattom';
import './CommunityContact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'Travel & Route Inquiry',
  message: '',
  updatesOptIn: false,
};

export default function CommunityContact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please add at least a brief message (10+ characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form, submittedAt: new Date().toLocaleTimeString('en-IN') });
    setForm(INITIAL_FORM);
  };

  const handleChange = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="community" className="section section--earth community-section">
      <div className="container community-grid">
        <div className="community-info">
          <span className="eyebrow eyebrow--earth">Community &amp; Inquiries</span>
          <h2 className="section-title">Connect with Moolamattom</h2>
          <p className="community-intro">
            Planning a drive up the Thodupuzha–Nadukani corridor, looking for local seasonal tips,
            or interested in sharing community photographs from {SITE_META.panchayat}? Leave a note
            here.
          </p>

          <div className="community-notes">
            {COMMUNITY_NOTES.map((note) => (
              <article key={note.title} className="note-card">
                <div className="note-card__icon" aria-hidden="true">
                  <Leaf size={17} />
                </div>
                <div>
                  <h3 className="note-card__title">{note.title}</h3>
                  <p className="note-card__body">{note.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="contact-panel">
          <div className="contact-panel__header">
            <MessageSquareHeart size={20} aria-hidden="true" />
            <div>
              <h3 className="contact-panel__title">Visitor &amp; Community Form</h3>
              <p className="contact-panel__sub">
                PIN {SITE_META.pinCode} · {SITE_META.district}, {SITE_META.state}
              </p>
            </div>
          </div>

          {submittedData ? (
            <div className="form-success" role="status" aria-live="polite">
              <CheckCircle2 size={32} className="form-success__icon" aria-hidden="true" />
              <h4>Thank you, {submittedData.name}!</h4>
              <p>
                Your note regarding <strong>{submittedData.topic}</strong> has been recorded in this
                local preview form. Connect this component to Formspree, Netlify Forms, or your own
                API endpoint when deploying live.
              </p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setSubmittedData(null)}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="e.g., Arjun Nair"
                    value={form.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-topic">Inquiry Topic</label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={form.topic}
                  onChange={handleChange('topic')}
                >
                  <option value="Travel & Route Inquiry">Travel &amp; Route Inquiry</option>
                  <option value="Photo / Local Story Submission">
                    Photo / Local Story Submission
                  </option>
                  <option value="Hydro & Regional Heritage Info">
                    Hydro &amp; Regional Heritage Info
                  </option>
                  <option value="Website Feedback">Website Feedback</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message or Feedback</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Share a travel question, local memory, or suggestion for the Moolamattom guide..."
                  value={form.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <label className="form-checkbox">
                <input
                  type="checkbox"
                  checked={form.updatesOptIn}
                  onChange={handleChange('updatesOptIn')}
                />
                <span>Keep me informed about seasonal monsoon &amp; community updates</span>
              </label>

              <button type="submit" className="btn btn--primary form-submit">
                <Send size={16} aria-hidden="true" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
