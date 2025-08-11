import React from 'react';
import { Tabs } from './components/Tabs';
import { CurrentValue } from './components/CurrentValue';
import { SettingsForm } from './components/SettingsForm';
import { ValueTable } from './components/ValueTable';
import { Chart } from './components/Chart';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>WebSocket Генератор значений</h1>
      <Tabs />
      <CurrentValue />
      <SettingsForm />
      <ValueTable />
      <Chart />
    </div>
  );
}

export default App;