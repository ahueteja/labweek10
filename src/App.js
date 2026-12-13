import { useState } from 'react';
import './App.css';

const provinces = ['Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador', 'Nova Scotia', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan'];
const initialForm = { email: '', fullName: '', address: '', address2: '', city: '', province: '', postalCode: '', agreed: false };

function App() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(null);
  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm(current => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted({ ...form });
  }
  return (
    <main className="form-container">
      <h1>Data Entry Form</h1>
      <form onSubmit={handleSubmit}>
        <div className="row two-columns">
          <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" placeholder="Enter email" value={form.email} onChange={handleChange} required /></div>
          <div className="field"><label htmlFor="fullName">Name</label><input id="fullName" name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required /></div>
        </div>
        <div className="field"><label htmlFor="address">Address</label><input id="address" name="address" placeholder="1234 Main St" value={form.address} onChange={handleChange} required /></div>
        <div className="field"><label htmlFor="address2">Address 2</label><input id="address2" name="address2" placeholder="Apartment, studio, or floor" value={form.address2} onChange={handleChange} /></div>
        <div className="row three-columns">
          <div className="field"><label htmlFor="city">City</label><input id="city" name="city" value={form.city} onChange={handleChange} required /></div>
          <div className="field"><label htmlFor="province">Province</label><select id="province" name="province" value={form.province} onChange={handleChange} required><option value="">Choose...</option>{provinces.map(province => <option key={province}>{province}</option>)}</select></div>
          <div className="field"><label htmlFor="postalCode">Postal Code</label><input id="postalCode" name="postalCode" value={form.postalCode} onChange={handleChange} required /></div>
        </div>
        <label className="agreement"><input name="agreed" type="checkbox" checked={form.agreed} onChange={handleChange} required /> Agree Terms &amp; Condition?</label>
        <button type="submit">Submit</button>
      </form>
      {submitted && <section className="results" aria-label="Submitted information" aria-live="polite"><dl>
        <dt>Email:</dt><dd>{submitted.email}</dd>
        <dt>Full Name:</dt><dd>{submitted.fullName}</dd>
        <dt>Address:</dt><dd>{submitted.address}</dd>
        {submitted.address2 && <><dt>Address 2:</dt><dd>{submitted.address2}</dd></>}
        <dt>City:</dt><dd>{submitted.city}</dd>
        <dt>Province:</dt><dd>{submitted.province}</dd>
        <dt>Postal Code:</dt><dd>{submitted.postalCode}</dd>
      </dl></section>}
    </main>
  );
}

export default App;
