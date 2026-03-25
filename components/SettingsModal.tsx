"use client";
import { useState } from 'react';

export default function SettingsModal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="tcb-settings-modal-overlay">
      <div className="tcb-settings-modal-content">
        <button className="tcb-settings-modal-close" onClick={onClose}>✖</button>
        <h2 className="tcb-settings-modal-title">Settings</h2>
        {children}
      </div>
    </div>
  );
}
