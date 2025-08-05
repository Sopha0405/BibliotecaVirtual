import React from 'react';

export default function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <div style={{ color: 'red', marginTop: '5px' }}>
      {message}
    </div>
  );
}
