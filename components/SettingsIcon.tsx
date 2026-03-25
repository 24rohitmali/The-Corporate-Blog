"use client";
import { useState } from 'react';

export default function SettingsIcon({ onClick }: { onClick: () => void }) {
  return (
    <button
      aria-label="Open settings"
      onClick={onClick}
      className="tcb-settings-icon"
    >
      <span className="tcb-settings-icon-emoji">⚙️</span>
    </button>
  );
}
