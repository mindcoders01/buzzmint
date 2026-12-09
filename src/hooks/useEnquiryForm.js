import { useState } from 'react';
import { submitEnquiry } from '../api.js';

/**
 * Form state + validation + submit (loading / error / success) ek jagah.
 */
export default function useEnquiryForm(type, initial, validate) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setServerError('');

    const found = validate(values);
    if (Object.keys(found).length) {
      setErrors(found);
      const first = document.querySelector(`[data-form="${type}"] [name="${Object.keys(found)[0]}"]`);
      if (first) first.focus();
      return;
    }

    setStatus('loading');
    try {
      await submitEnquiry(type, values);
      setStatus('success');
      setValues(initial);
      setErrors({});
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      setServerError(err.message);
      setStatus('error');
    }
  };

  const reset = () => { setStatus('idle'); setServerError(''); };

  return { values, errors, status, serverError, onChange, onSubmit, reset };
}
