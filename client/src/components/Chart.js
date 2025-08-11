import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { observer } from 'mobx-react-lite';
import store from '../store/ParameterStore';

export const Chart = observer(() => {
  const data = store.activeValues.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString(),
    value: item.value
  }));

  return (
    <div style={{ width: '100%', height: 400 }}>
      <h3>График</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
});