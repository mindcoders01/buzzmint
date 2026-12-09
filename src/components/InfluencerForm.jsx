import useEnquiryForm from '../hooks/useEnquiryForm.js';
import { validateInfluencer } from '../validation.js';
import { Input, Select, Textarea, Honeypot, FormStatus } from './Field.jsx';
import { PLATFORMS, CREATOR_SIZES, INDUSTRIES, COLLAB_TYPES } from '../data.js';

const INITIAL = { name: '', email: '', phone: '', city: '', handle: '', link: '', platform: '', size: '', niche: '', collab: '', message: '', website: '' };

export default function InfluencerForm() {
  const { values, errors, status, serverError, onChange, onSubmit, reset } = useEnquiryForm('influencer', INITIAL, validateInfluencer);

  if (status === 'success') {
    return <FormStatus status={status} onReset={reset} successTitle="Welcome aboard! Profile mil gayi." successText="Hamari team aapki profile review karke aapse contact karegi." />;
  }

  return (
    <form data-form="influencer" onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
      <Input label="Your name" name="name" value={values.name} onChange={onChange} error={errors.name} required autoComplete="name" />
      <Input label="City" name="city" value={values.city} onChange={onChange} error={errors.city} required autoComplete="address-level2" />
      <Input label="Email" name="email" type="email" value={values.email} onChange={onChange} error={errors.email} required autoComplete="email" />
      <Input label="Phone / WhatsApp" name="phone" type="tel" value={values.phone} onChange={onChange} error={errors.phone} required placeholder="10 digit number" autoComplete="tel" />
      <Select label="Main platform" name="platform" value={values.platform} onChange={onChange} error={errors.platform} required options={PLATFORMS} />
      <Input label="Handle / channel name" name="handle" value={values.handle} onChange={onChange} error={errors.handle} required placeholder="@yourhandle" />
      <Input label="Profile link" name="link" value={values.link} onChange={onChange} error={errors.link} placeholder="https://instagram.com/…" className="sm:col-span-2" />
      <Select label="Followers" name="size" value={values.size} onChange={onChange} error={errors.size} required options={CREATOR_SIZES} />
      <Select label="Content niche" name="niche" value={values.niche} onChange={onChange} error={errors.niche} required options={INDUSTRIES} />
      <Select label="Collaboration type" name="collab" value={values.collab} onChange={onChange} error={errors.collab} required options={COLLAB_TYPES} className="sm:col-span-2" />
      <Textarea label="About you (optional)" name="message" value={values.message} onChange={onChange} error={errors.message} placeholder="Apne content aur best work ke baare mein batayein." className="sm:col-span-2" />
      <Honeypot value={values.website} onChange={onChange} />
      <div className="grid gap-3 sm:col-span-2">
        <FormStatus status={status} serverError={serverError} />
        <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-fit sm:px-10">
          {status === 'loading' ? 'Sending…' : 'Join as creator'}
        </button>
      </div>
    </form>
  );
}
