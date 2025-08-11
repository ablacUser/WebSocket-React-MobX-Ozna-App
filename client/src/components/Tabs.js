import React from 'react';
import { observer } from 'mobx-react-lite';
import store from '../store/ParameterStore';

export const Tabs = () => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <button
        onClick={() => store.setCurrentParam('param1')}
        style={{
          fontWeight: store.currentParam === 'param1' ? 'bold' : 'normal',
          marginRight: '10px'
        }}
      >
        Параметр 1
      </button>
      <button
        onClick={() => store.setCurrentParam('param2')}
        style={{
          fontWeight: store.currentParam === 'param2' ? 'bold' : 'normal'
        }}
      >
        Параметр 2
      </button>
    </div>
  );
};