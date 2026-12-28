import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import heroLuxuryAtelier from '../assets/images/hero-luxury-atelier.jpg';

const INQUIRY_TOPICS = [
  'General Inquiry',
  'Bridal Trousseau',
  'Custom Weave',
  'Order Support',
];

const WEAVE_INTERESTS = [
  'Paithani Silk',
  'Banarasi Katan',
  'Kanjivaram Pattu',
  'Patan Patola',
  'Maheshwari Tissue',
  'Not Sure — Need Guidance',
];

const CONTACT_FAQS = [
  {
    q: 'Are all Ahilya sarees certified pure handloom?',
    a: 'Yes. Every saree comes with a Silk Mark India tag and an Ahilya Loom Provenance card noting the weaver cluster, zari grade, and weave hours.',
  },
  {
    q: 'Do you offer private bridal trousseau appointments?',
    a: 'Yes, we offer private live video consultations and curated email styling with our senior saree stylists.',
  },
  {
    q: 'Is fall, pico, and custom blouse tailoring included?',
    a: 'Complimentary hand-stitched fall and pico are included on request. Custom hand-embroidered blouse tailoring takes 7–10 working days.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'We ship insured worldwide via DHL Express (5–8 business days) and offer complimentary insured delivery across India.',
  },
];

export default function ContactPage() {
  const { showToast } = useStore();
  const [topic, setTopic] = useState('General Inquiry');
  const [form, setForm] = useState({
    name: '',
    email: '',
    weave: 'Paithani Silk',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in your name, email, and message.');
      return;
    }
    setSubmitted(true);
    showToast('Inquiry received! Our concierge will reach out within 24 hours.');
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      weave: 'Paithani Silk',
      message: '',
    });
  };

  return (
    <div className="ahilya-contact-page">
      {/* Royal Atelier Hero Banner (Behind Transparent Header) */}
      <section className="ahilya-contact-hero">
        <img
          src={heroLuxuryAtelier}
          alt=""
          aria-hidden="true"
          className="ahilya-contact-hero-bg"
        />
        <div className="ahilya-contact-hero-scrim" aria-hidden="true" />
        <div className="ahilya-container ahilya-contact-hero-content text-center">
          <p className="ahilya-contact-eyebrow ahilya-contact-eyebrow--hero mb-2">CONCIERGE &amp; CLIENT CARE</p>
          <h1 className="ahilya-contact-title ahilya-contact-title--hero mb-3">
            Write to <em>Ahilya</em>
          </h1>
          <div className="ahilya-contact-ornament" aria-hidden="true">
            <span className="ahilya-contact-ornament-line" />
            <span className="ahilya-contact-ornament-dot" />
            <span className="ahilya-contact-ornament-line" />
          </div>
          <p className="ahilya-contact-subtitle ahilya-contact-subtitle--hero mx-auto mb-0">
            Private bridal consultations, bespoke loom commissions, and personal saree care from our dedicated email concierge.
          </p>
        </div>
      </section>

      {/* Main Form + Royal Dark Atelier Card */}
      <section className="ahilya-container ahilya-contact-main-section mt-4 mt-lg-5">
        <div className="row g-4 align-items-stretch">
          {/* Left: Inquiry Form */}
          <div className="col-lg-7">
            <div className="ahilya-contact-form-card h-100">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <div>
                  <p className="ahilya-contact-section-kicker mb-1">PERSONAL ASSISTANCE</p>
                  <h2 className="ahilya-contact-section-heading mb-0">Send an Inquiry</h2>
                </div>
              </div>

              {submitted ? (
                <div className="ahilya-contact-success text-center py-5 px-3">
                  <div className="ahilya-contact-success-icon mx-auto mb-3" aria-hidden="true">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <h3 className="ahilya-contact-section-heading mb-2">
                    Thank You, {form.name}
                  </h3>
                  <p className="ahilya-contact-card-text mx-auto mb-4" style={{ maxWidth: '420px' }}>
                    Your <strong>{topic}</strong> note has been shared with our Ahilya concierge. We will write back to{' '}
                    <strong>{form.email}</strong> within 24 hours.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-ahilya-outline-gold"
                    >
                      Send Another Message
                    </button>
                    <Link to="/shop-all" className="btn-ahilya-primary">
                      Explore Sarees
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" noValidate>
                  {/* Topic Selector Pills */}
                  <div>
                    <span className="ahilya-contact-field-label d-block mb-2">
                      How may we assist you?
                    </span>
                    <div className="d-flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          aria-pressed={topic === item}
                          className={`ahilya-contact-topic-pill ${topic === item ? 'is-active' : ''}`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="contact-name" className="ahilya-contact-field-label">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="e.g., Meera Deshmukh"
                        value={form.name}
                        onChange={handleChange('name')}
                        className="ahilya-input"
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="contact-email" className="ahilya-contact-field-label">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="meera@example.com"
                        value={form.email}
                        onChange={handleChange('email')}
                        className="ahilya-input"
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="contact-weave" className="ahilya-contact-field-label">
                        Preferred Weave
                      </label>
                      <select
                        id="contact-weave"
                        value={form.weave}
                        onChange={handleChange('weave')}
                        className="ahilya-select"
                      >
                        {WEAVE_INTERESTS.map((w) => (
                          <option key={w} value={w}>
                            {w}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="ahilya-contact-field-label">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Share your occasion, preferred colours, or order number..."
                      value={form.message}
                      onChange={handleChange('message')}
                      className="ahilya-input ahilya-contact-textarea"
                    />
                  </div>

                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-1">
                    <span className="ahilya-contact-privacy-note">
                      Protected by Ahilya Client Confidentiality.
                    </span>
                    <button type="submit" className="btn-ahilya-primary">
                      <span>Send Inquiry</span>
                      <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Royal Dark Atelier Card */}
          <div className="col-lg-5">
            <aside className="ahilya-contact-atelier-card h-100 d-flex flex-column justify-content-between">
              <div>
                <p className="ahilya-contact-atelier-kicker mb-1">HERITAGE APPOINTMENTS</p>
                <h2 className="ahilya-contact-atelier-title mb-3">
                  Private Bridal &amp; Styling Salon
                </h2>
                <p className="ahilya-contact-atelier-copy mb-4">
                  Experience heirloom Paithani, Katan Banarasi, and temple Kanjivaram drapes in a quiet, curated setting with our master drapers.
                </p>

                <div className="ahilya-contact-atelier-list">
                  <div className="ahilya-contact-atelier-row">
                    <span className="material-symbols-outlined" aria-hidden="true">mail</span>
                    <div>
                      <strong>Concierge Email Desk</strong>
                      <p className="mb-0">care@ahilyasarees.in<br />bridal@ahilyasarees.in</p>
                    </div>
                  </div>

                  <div className="ahilya-contact-atelier-row">
                    <span className="material-symbols-outlined" aria-hidden="true">schedule</span>
                    <div>
                      <strong>Concierge Response Hours</strong>
                      <p className="mb-0">Monday – Saturday: 10:30 AM – 8:00 PM IST<br />Guaranteed reply within 24 hours</p>
                    </div>
                  </div>

                  <div className="ahilya-contact-atelier-row">
                    <span className="material-symbols-outlined" aria-hidden="true">video_call</span>
                    <div>
                      <strong>Live Video Saree Viewing</strong>
                      <p className="mb-0">30-minute close-up zari &amp; drape showcase arranged via email.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ahilya-contact-atelier-actions pt-4 mt-4">
                <a href="mailto:care@ahilyasarees.in" className="ahilya-contact-gold-btn">
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
                    mail
                  </span>
                  <span>Email Concierge</span>
                </a>
                <Link to="/collections" className="ahilya-contact-outline-ivory-btn">
                  <span>View Collections</span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Concise FAQ Section */}
      <section className="ahilya-container ahilya-contact-faq-section">
        <div className="text-center mb-4">
          <p className="ahilya-contact-eyebrow mb-1">CLIENT CARE</p>
          <h2 className="ahilya-contact-section-heading mb-0">Frequently Asked Questions</h2>
        </div>

        <div className="ahilya-contact-faq-list mx-auto">
          {CONTACT_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className={`ahilya-contact-faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="ahilya-contact-faq-btn"
                >
                  <span>{faq.q}</span>
                  <span className="material-symbols-outlined ahilya-contact-faq-icon" aria-hidden="true">
                    {isOpen ? 'remove' : 'add'}
                  </span>
                </button>
                {isOpen && <p className="ahilya-contact-faq-ans mb-0">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
