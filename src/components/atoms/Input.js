import React from 'react';

export default function Input({ type = 'text', name, value, onChange, placeholder }) {
  return (
    <input 
      type={type} 
      name={name} 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder} 
      style={{ padding: '8px', fontSize: '1rem', width: '100%' }}
    />
  );
}
