import useEnquiryForm from '../hooks/useEnquiryForm.js';
import { validateClient } from '../validation.js';
import { Input, Select, Textarea, Honeypot, FormStatus } from './Field.jsx';
import { SERVICE_OPTIONS, BUDGET_OPTIONS } from '../data.js';

const INITIAL = { name: '', company: '', email: '', phone: '', city: '', service: '', budget: '', message: '', website: '' };

export default function ClientForm() {
  const { values, errors, status, serverError, onChange, onSubmit, reset } = useEnquiryForm('client', INITIAL, validateClient);

  if (status === 'success') {
    return <FormStatus status={status} onReset={reset} successTitle="Thank you! Enquiry mil gayi." successText="Hamari team 24 ghante ke andar aapse contact karegi." />;
  }

  return (
    <form data-form="client" onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Input label="Your name" name="name" value={values.name} onChange={onChange} error={errors.name} required autoComplete="name" />
      <Input label="Company / brand" name="company" value={values.company} onChange={onChange} error={errors.company} required autoComplete="organization" />
      <Input label="Email" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} required autoComplete="email" />
      <Input label="Phone / WhatsApp" name="phone" type="tel" value={values.phone} onChange={onChange} error={errors.phone} required placeholder="10 digit number" autoComplete="tel" />
      <Input label="City" name="city" value={values.city} onChange={onChange} error={errors.city} autoComplete="address-level2" />
      <Select label="Service you need" name="service" value={values.service} onChange={onChange} error={errors.service} required options={SERVICE_OPTIONS} />
      <Select label="Monthly budget" name="budget" value={values.budget} onChange={onChange} error={errors.budget} required options={BUDGET_OPTIONS} className="sm:col-span-2" />
      <Textarea label="Tell us about your brand and goals" name="message" value={values.message} onChange={onChange} error={errors.message} placeholder="Kya promote karna hai, kis audience ko, kab tak?" className="sm:col-span-2" />
      <Honeypot value={values.website} onChange={onChange} />
      <div className="grid gap-3 sm:col-span-2">
        <FormStatus status={status} serverError={serverError} />
        <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-fit sm:px-10">
          {status === 'loading' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
    </form>
  );
}
