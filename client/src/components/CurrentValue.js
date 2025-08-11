import React from 'react';
import { observer } from 'mobx-react-lite';
import store from '../store/ParameterStore';

export const CurrentValue = observer(() => {
  return (
    <div style={{ fontSize: '24px', marginBottom: '20px' }}>
      Текущее значение: <strong>{store.activeCurrent || '—'}</strong>
    </div>
  );
});