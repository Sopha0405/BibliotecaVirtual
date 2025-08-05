import React from 'react';
import Input from '../atoms/Input';
import ErrorMessage from '../atoms/ErrorMessage';

export default function FormField({ label, type, name, value, onChange, error, placeholder }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <Input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      <ErrorMessage message={error} />
    </div>
  );
}
