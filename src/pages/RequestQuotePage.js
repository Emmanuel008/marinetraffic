import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/QuoteRequestModal.css';
import '../styles/QuotePage.css';

function RequestQuotePage() {
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [subject, setSubject] = useState('');
  const [cargoDescription, setCargoDescription] = useState('');
  const [shippingInstruction, setShippingInstruction] = useState(null);
  const [invoicePackingList, setInvoicePackingList] = useState(null);
  const [otherDoc, setOtherDoc] = useState(null);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const resetForm = () => {
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setOrigin('');
    setDestination('');
    setSubject('');
    setCargoDescription('');
    setShippingInstruction(null);
    setInvoicePackingList(null);
    setOtherDoc(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', message: '' });

    try {
      const form = new FormData();
      form.append('fullName', fullName);
      form.append('companyName', companyName);
      form.append('email', email);
      form.append('phone', phone);
      form.append('origin', origin);
      form.append('destination', destination);
      form.append('subject', subject);
      form.append('cargoDescription', cargoDescription);
      if (shippingInstruction) form.append('shippingInstruction', shippingInstruction);
      if (invoicePackingList) form.append('invoicePackingList', invoicePackingList);
      if (otherDoc) form.append('otherDoc', otherDoc);

      const res = await fetch('https://marinetraffic.co.tz/api/send-quote.php', {
        method: 'POST',
        body: form,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to send');
      }

      resetForm();
      setStatus({ state: 'sent', message: 'Quote sent successfully. We will get back to you shortly.' });
    } catch (err) {
      setStatus({ state: 'error', message: 'Failed to send quote. Please try again.' });
    }
  };

  return (
    <div className="quote-page">
      <Navbar />
      <main className="quote-page-main">
        <motion.div
          className="quote-form-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="quote-modal-header quote-form-header">
            <h1 className="quote-modal-title">Air/Ocean Freight Rates Request</h1>
          </div>
          <p className="quote-modal-intro">
            Provide shipment details and our team will prepare a quotation for you.
          </p>
          <form className="quote-modal-form" onSubmit={handleSubmit}>
            {status.state !== 'idle' && (
              <div className={`quote-form-alert quote-form-alert--${status.state}`}>
                {status.message || (status.state === 'sending' ? 'Sending...' : '')}
              </div>
            )}
            <div className="quote-modal-row">
              <label className="quote-field" aria-label="Client Details">
                <span className="quote-field-caption">Client Details</span>
                <input
                  type="text"
                  className="quote-field-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Company Name / Individual Full Name"
                  required
                />
              </label>
            </div>
            <div className="quote-modal-row">
              <label className="quote-field" aria-label="Email">
                <span className="quote-field-caption">Email</span>
                <input
                  type="email"
                  className="quote-field-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </label>
              <label className="quote-field" aria-label="Phone">
                <span className="quote-field-caption">Phone</span>
                <input
                  type="tel"
                  className="quote-field-input"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                />
              </label>
            </div>
            <div className="quote-modal-row">
              <label className="quote-field" aria-label="Port of Loading (POL)">
                <span className="quote-field-caption">Port of Loading (POL)</span>
                <input
                  type="text"
                  className="quote-field-input"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  placeholder="e.g. Dar es Salaam Port (TZ)"
                />
              </label>
              <label className="quote-field" aria-label="Port of Destination (POD)">
                <span className="quote-field-caption">Port of Destination (POD)</span>
                <input
                  type="text"
                  className="quote-field-input"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Hamburg Port (DE)"
                />
              </label>
            </div>
            <label className="quote-field" aria-label="Subject">
              <span className="quote-field-caption">Subject</span>
              <input
                type="text"
                className="quote-field-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Ex Dar es Salaam Port (Tanzania) to Hamburg Port (Germany)"
              />
            </label>
            <label className="quote-field quote-field--textarea" aria-label="Cargo Description">
              <span className="quote-field-caption">Cargo Description</span>
              <textarea
                className="quote-field-input quote-field-textarea"
                value={cargoDescription}
                onChange={(e) => setCargoDescription(e.target.value)}
                placeholder="Item Description / HS Code, Volume or any specific details"
                rows={5}
                required
              />
            </label>

            <div className="quote-form-attachments">
              <p className="quote-form-attachments-title">Attachments</p>
              <label className="quote-field" aria-label="Shipping Instruction">
                <span className="quote-field-caption">1. Shipping Instruction</span>
                <input
                  type="file"
                  className="quote-field-input quote-field-file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                  onChange={(e) => setShippingInstruction(e.target.files?.[0] ?? null)}
                />
              </label>
              <label className="quote-field" aria-label="Invoice / Packing List">
                <span className="quote-field-caption">2. Invoice / Packing List</span>
                <input
                  type="file"
                  className="quote-field-input quote-field-file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                  onChange={(e) => setInvoicePackingList(e.target.files?.[0] ?? null)}
                />
              </label>
              <label className="quote-field" aria-label="Other documentation">
                <span className="quote-field-caption">3. Other (e.g. Import/Export Permit)</span>
                <input
                  type="file"
                  className="quote-field-input quote-field-file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
                  onChange={(e) => setOtherDoc(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <div className="quote-modal-actions">
              <button type="submit" className="quote-modal-btn quote-modal-btn--primary" disabled={status.state === 'sending'}>
                Request Quote
              </button>
            </div>
          </form>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

export default RequestQuotePage;
