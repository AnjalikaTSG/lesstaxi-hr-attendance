import { useState } from 'react';

// Reusable form state, submit, loading and error handling
export function useForm(initialValues, onSubmit, validate = () => ({})) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err.message);
      setErrors(err.fields ?? {});
    } finally {
      setSubmitting(false);
    }
  };

  return { values, setValues, errors, error, submitting, handleChange, handleSubmit };
}
