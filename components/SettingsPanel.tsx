"use client";
import "../styles/components/blog.css";
import React, { useState, useEffect } from "react";

type Props = {
  onChange: (settings: any) => void;
};

export default function SettingsPanel({ onChange }: Props) {

  const defaultSettings = {
    theme: "light",
    font: "Arial",
    fontSize: "16px",

    primaryColor: "#1e90ff",
    backgroundColor: "#ffffff",
    textColor: "#000000",

    viewType: "grid",
    cardStyle: "shadow",
    postWidth: "normal",

    sidebar: "right",
    stickyHeader: true,

    showAuthor: true,
    showDate: true,
    showReadingTime: true,
    showViews: true,

    darkMode: false
  };

  const [settings, setSettings] = useState(defaultSettings);

  /* LOAD SAVED SETTINGS */

  useEffect(() => {
    const saved = localStorage.getItem("blogSettings");

    if (saved) {
      const parsed = JSON.parse(saved);
      setSettings(parsed);
      onChange(parsed);
    }
  }, []);

  /* UPDATE FORM VALUE */

  function updateSetting(key: string, value: any) {
    setSettings({
      ...settings,
      [key]: value
    });
  }

  /* SAVE SETTINGS */

  function saveSettings() {

    localStorage.setItem("blogSettings", JSON.stringify(settings));

    onChange(settings); // APPLY TO PAGE

    alert("Settings saved successfully!");
  }

  return (
    <div className="settings-floating">

      <h3 className="settings-title">⚙ Blog Settings</h3>

      {/* THEME */}

      <div className="setting-row">
        <label>Theme</label>
        <select
          value={settings.theme}
          onChange={(e) => updateSetting("theme", e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="blue">Blue</option>
        </select>
      </div>

      {/* FONT */}

      <div className="setting-row">
        <label>Font</label>
        <select
          value={settings.font}
          onChange={(e) => updateSetting("font", e.target.value)}
        >
          <option>Arial</option>
          <option>Georgia</option>
          <option>Roboto</option>
          <option>Times New Roman</option>
        </select>
      </div>

      {/* FONT SIZE */}

      <div className="setting-row">
        <label>Font Size</label>

        <select
          value={settings.fontSize}
          onChange={(e) => updateSetting("fontSize", e.target.value)}
        >
          <option value="14px">Small</option>
          <option value="16px">Medium</option>
          <option value="20px">Large</option>
        </select>
      </div>

      {/* COLORS */}

      <h4>Colors</h4>

      <div className="setting-row">
        <label>Primary</label>
        <input
          type="color"
          value={settings.primaryColor}
          onChange={(e) => updateSetting("primaryColor", e.target.value)}
        />
      </div>

      <div className="setting-row">
        <label>Background</label>
        <input
          type="color"
          value={settings.backgroundColor}
          onChange={(e) => updateSetting("backgroundColor", e.target.value)}
        />
      </div>

      <div className="setting-row">
        <label>Text</label>
        <input
          type="color"
          value={settings.textColor}
          onChange={(e) => updateSetting("textColor", e.target.value)}
        />
      </div>

      {/* VIEW TYPE */}

      <h4>View Type</h4>

      <div className="setting-row">
        <label>Blog Layout</label>
        <select
          value={settings.viewType}
          onChange={(e) => updateSetting("viewType", e.target.value)}
        >
          <option value="grid">Grid</option>
          <option value="list">List</option>
          <option value="compact">Compact</option>
          <option value="magazine">Magazine</option>
        </select>
      </div>

      {/* POST WIDTH */}

      <div className="setting-row">
        <label>Post Width</label>
        <select
          value={settings.postWidth}
          onChange={(e) => updateSetting("postWidth", e.target.value)}
        >
          <option value="narrow">Narrow</option>
          <option value="normal">Normal</option>
          <option value="wide">Wide</option>
          <option value="full">Full Width</option>
        </select>
      </div>

      {/* SIDEBAR */}

      <div className="setting-row">
        <label>Sidebar</label>
        <select
          value={settings.sidebar}
          onChange={(e) => updateSetting("sidebar", e.target.value)}
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
          <option value="none">None</option>
        </select>
      </div>

      {/* DARK MODE */}

      <div className="setting-row">
        <label>
          <input
            type="checkbox"
            checked={settings.darkMode}
            onChange={(e) => updateSetting("darkMode", e.target.checked)}
          />
          Dark Mode
        </label>
      </div>

      {/* SAVE BUTTON */}

      <button
        className="tcb-settings-save-btn"
        onClick={saveSettings}
      >
        Save Settings
      </button>

    </div>
  );
}