import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ServiceIcon, IconPhone } from './Icons';

const lanes = [
  { id: 'home-relocation', label: 'Domestic Moving', icon: 'home' },
  { id: 'car-transport', label: 'Car Moving', icon: 'car' },
  { id: 'warehousing', label: 'Secure Storage', icon: 'warehouse' },
  { id: 'parcel', label: 'Parcel & Part-Load', icon: 'parcel' },
  { id: 'international', label: 'International Moving', icon: 'globe' },
  { id: 'office-shifting', label: 'Office Moving', icon: 'office' },
  { id: 'fine-arts', label: 'Fine Arts', icon: 'art' },
];

const laneAliases = {
  'self-storage': 'warehousing',
  'bulk-carrier': 'parcel',
  'supply-chain': 'office-shifting',
  'fleet-moves': 'car-transport',
  'exim-cargo': 'international',
};

function resolveLane(value) {
  if (!value) return null;
  const mapped = laneAliases[value] || value;
  return lanes.find((item) => item.id === mapped)?.id || null;
}

function makeCaptcha() {
  const a = 10 + Math.floor(Math.random() * 89);
  const b = 1 + Math.floor(Math.random() * 9);
  return { prompt: `${a} + ${b}`, answer: String(a + b) };
}

const blank = {
  name: '',
  phone: '',
  fromCity: '',
  toCity: '',
  callback: 'now',
  scheduleAt: '',
  captcha: '',
  agree: true,
};

export default function QuoteDesk() {
  const [searchParams] = useSearchParams();
  const [lane, setLane] = useState(lanes[0].id);
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');
  const [captcha, setCaptcha] = useState(() => makeCaptcha());

  const active = useMemo(() => lanes.find((item) => item.id === lane) || lanes[0], [lane]);

  useEffect(() => {
    const next = resolveLane(searchParams.get('service'));
    if (next) {
      setLane(next);
      setSubmitted(false);
    }
  }, [searchParams]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) next.phone = 'Valid 10-digit mobile';
    if (!form.fromCity.trim()) next.fromCity = 'Required';
    if (!form.toCity.trim()) next.toCity = 'Required';
    if (form.callback === 'schedule' && !form.scheduleAt) next.scheduleAt = 'Pick a time';
    if (form.captcha.trim() !== captcha.answer) next.captcha = 'Incorrect captcha';
    if (!form.agree) next.agree = 'Please accept terms';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    const id = `MV-${Date.now().toString().slice(-8)}`;
    setRefId(id);
    setSubmitted(true);
    setForm(blank);
    setCaptcha(makeCaptcha());
  }

  return (
    <section className="quote-desk" id="quote-desk">
      <div className="quote-desk-band">
        <div className="container quote-desk-band-inner">
          <div className="quote-desk-tabs" role="tablist" aria-label="Quote service">
            {lanes.map((item) => {
              const selected = item.id === lane;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`quote-desk-tab ${selected ? 'is-active' : ''}`}
                  onClick={() => {
                    setLane(item.id);
                    setSubmitted(false);
                  }}
                >
                  <span className="quote-desk-tab-icon">
                    <ServiceIcon name={item.icon} />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <a href="tel:18002248800" className="quote-desk-phone">
            <span className="quote-desk-phone-icon">
              <IconPhone />
            </span>
            <span>
              <strong>1800 224 8800</strong>
              <small>Shifting Domestic & International</small>
            </span>
          </a>
        </div>
      </div>

      <div className="container">
        <div className="quote-desk-panel">
          <div className="quote-desk-head">
            <h2>
              Get a free <em>{active.label}</em> quote
            </h2>
            <p>Share the route. A coordinator confirms scope and calls back fast.</p>
          </div>

          {submitted && (
            <div className="form-success" role="status">
              Quote request received. Reference <strong>{refId}</strong> for {active.label}. We’ll call shortly.
            </div>
          )}

          <form className="quote-desk-form" onSubmit={handleSubmit} noValidate>
            <div className="quote-desk-grid">
              <label className="quote-desk-field">
                <span>Full Name*</span>
                <input
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
                {errors.name && <small className="form-error">{errors.name}</small>}
              </label>

              <label className="quote-desk-field">
                <span>Mobile No*</span>
                <input
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit number"
                  inputMode="numeric"
                  autoComplete="tel"
                />
                {errors.phone && <small className="form-error">{errors.phone}</small>}
              </label>

              <label className="quote-desk-field">
                <span>From*</span>
                <input
                  value={form.fromCity}
                  onChange={(e) => update('fromCity', e.target.value)}
                  placeholder="Origin city"
                />
                {errors.fromCity && <small className="form-error">{errors.fromCity}</small>}
              </label>

              <label className="quote-desk-field">
                <span>To*</span>
                <input
                  value={form.toCity}
                  onChange={(e) => update('toCity', e.target.value)}
                  placeholder="Destination city"
                />
                {errors.toCity && <small className="form-error">{errors.toCity}</small>}
              </label>
            </div>

            <div className="quote-desk-callback">
              <div>
                <strong>Preferred call back time</strong>
                <p>Choose when you’d like our moving expert to call you.</p>
              </div>
              <div className="quote-desk-radios" role="radiogroup" aria-label="Callback preference">
                <label className={`quote-desk-radio ${form.callback === 'now' ? 'is-active' : ''}`}>
                  <input
                    type="radio"
                    name="callback"
                    checked={form.callback === 'now'}
                    onChange={() => update('callback', 'now')}
                  />
                  Call Me Now
                </label>
                <label className={`quote-desk-radio ${form.callback === 'schedule' ? 'is-active' : ''}`}>
                  <input
                    type="radio"
                    name="callback"
                    checked={form.callback === 'schedule'}
                    onChange={() => update('callback', 'schedule')}
                  />
                  Schedule a Callback
                </label>
              </div>
              {form.callback === 'schedule' && (
                <label className="quote-desk-field quote-desk-schedule">
                  <span>Callback slot*</span>
                  <input
                    type="datetime-local"
                    value={form.scheduleAt}
                    onChange={(e) => update('scheduleAt', e.target.value)}
                  />
                  {errors.scheduleAt && <small className="form-error">{errors.scheduleAt}</small>}
                </label>
              )}
            </div>

            <div className="quote-desk-submit-row">
              <label className="quote-desk-field quote-desk-captcha">
                <span>Captcha*</span>
                <div className="quote-desk-captcha-row">
                  <input
                    value={form.captcha}
                    onChange={(e) => update('captcha', e.target.value)}
                    placeholder="Answer"
                    inputMode="numeric"
                  />
                  <button
                    type="button"
                    className="quote-desk-captcha-code"
                    onClick={() => {
                      setCaptcha(makeCaptcha());
                      update('captcha', '');
                    }}
                    aria-label="Refresh captcha"
                  >
                    {captcha.prompt}
                  </button>
                </div>
                {errors.captcha && <small className="form-error">{errors.captcha}</small>}
              </label>

              <button type="submit" className="btn btn-primary quote-desk-submit">
                Submit
              </button>
            </div>

            <label className="quote-desk-agree">
              <input
                type="checkbox"
                checked={form.agree}
                onChange={(e) => update('agree', e.target.checked)}
              />
              <span>
                By proceeding, you agree to Movers{' '}
                <Link to="/contact">Privacy Policy</Link>, <Link to="/contact">User Agreement</Link> and{' '}
                <Link to="/contact">Terms of Service</Link>.
              </span>
            </label>
            {errors.agree && <small className="form-error">{errors.agree}</small>}
          </form>
        </div>
      </div>
    </section>
  );
}
