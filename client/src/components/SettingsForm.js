import React, { useState } from 'react';
import { observer } from 'mobx-react-lite';
import store from '../store/ParameterStore';
import { sendCommand } from '../api/websocket';

export const SettingsForm = observer(() => {
  const [settings, setSettings] = useState(store.activeSettings);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSettings((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const startOrRestart = () => {
    store.updateSettings(store.currentParam, settings);
    store.setRunning(store.currentParam, true);
    sendCommand('start', store.currentParam, settings);
  };

  const stop = () => {
    store.setRunning(store.currentParam, false);
    sendCommand('stop', store.currentParam);
  };

  return (
    <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>Настройки</h3>
      <label>
        Мин: 
        <input
          type="number"
          name="min"
          value={settings.min}
          onChange={handleChange}
          step="0.1"
        />
      </label>
      <br />
      <label>
        Макс: 
        <input
          type="number"
          name="max"
          value={settings.max}
          onChange={handleChange}
          step="0.1"
        />
      </label>
      <br />
      <label>
        Частота (мс): 
        <input
          type="number"
          name="frequency"
          value={settings.frequency}
          onChange={handleChange}
          step="100"
        />
      </label>
      <br />
      <button onClick={startOrRestart} disabled={store.isActiveRunning}>
        {store.isActiveRunning ? 'Запущено' : 'Старт/Рестарт'}
      </button>
      <button onClick={stop} disabled={!store.isActiveRunning}>
        Остановить
      </button>
    </div>
  );
});