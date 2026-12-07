import { useState } from 'react';
import { services } from '../data/services';

const initial = {
  name: '',
  phone: '',
  email: '',
  fromCity: '',
  toCity: '',
  moveDate: '',
  service: 'home-relocation',
  notes: '',
};

export default function QuoteForm({ compact = false, defaultService, onSubmitted }) {
  const blankForm = {
    ...initial,
    service: defaultService || initial.service,
  };
  const [form, setForm] = useState(blankForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) next.phone = 'Enter a valid 10-digit mobile number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email';
    }
    if (!form.fromCity.trim()) next.fromCity = 'Origin city is required';
    if (!form.toCity.trim()) next.toCity = 'Destination city is required';
    if (!form.moveDate) next.moveDate = 'Select a preferred move date';
    else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (new Date(form.moveDate) < today) next.moveDate = 'Move date cannot be in the past';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    const id = `MV-${Date.now().toString().slice(-8)}`;
    setRefId(id);
    setSubmitted(true);
    setForm({
      ...initial,
      service: defaultService || initial.service,
    });
    onSubmitted?.(id);
  }

  return (
    <form className={`form-panel${compact ? ' form-panel-compact' : ''}`} onSubmit={handleSubmit} noValidate>
      {submitted && (
        <div className="form-success" role="status">
          Quote request received. Reference <strong>{refId}</strong>. Our coordinator will call within 30 minutes during business hours.
        </div>
      )}

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="quote-name">Full name</label>
          <input
            id="quote-name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Your name"
            autoComplete="name"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="quote-phone">Mobile</label>
          <input
            id="quote-phone"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
            placeholder="10-digit number"
            inputMode="numeric"
            autoComplete="tel"
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        {!compact && (
          <div className="form-field full">
            <label htmlFor="quote-email">Email (optional)</label>
            <input
              id="quote-email"
              type="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>
        )}

        <div className="form-field">
          <label htmlFor="quote-from">Moving from</label>
          <input
            id="quote-from"
            value={form.fromCity}
            onChange={(e) => update('fromCity', e.target.value)}
            placeholder="Origin city"
          />
          {errors.fromCity && <span className="form-error">{errors.fromCity}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="quote-to">Moving to</label>
          <input
            id="quote-to"
            value={form.toCity}
            onChange={(e) => update('toCity', e.target.value)}
            placeholder="Destination city"
          />
          {errors.toCity && <span className="form-error">{errors.toCity}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="quote-date">Preferred date</label>
          <input
            id="quote-date"
            type="date"
            value={form.moveDate}
            onChange={(e) => update('moveDate', e.target.value)}
          />
          {errors.moveDate && <span className="form-error">{errors.moveDate}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="quote-service">Service</label>
          <select
            id="quote-service"
            value={form.service}
            onChange={(e) => update('service', e.target.value)}
          >
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        {!compact && (
          <div className="form-field full">
            <label htmlFor="quote-notes">Notes</label>
            <textarea
              id="quote-notes"
              value={form.notes}
              onChange={(e) => update('notes', e.target.value)}
              placeholder="Apartment size, specialty items, preferred time window…"
            />
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary form-submit">
          Request free quote
        </button>
        <span className="form-actions-note">No spam. One coordinator. Clear scope.</span>
      </div>
    </form>
  );
}
