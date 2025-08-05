import React from 'react';

export default function Button({ children, onClick, disabled }) {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      style={{ padding: '10px 15px', fontSize: '1rem', cursor: 'pointer' }}
    >
      {children}
    </button>
  );
}
