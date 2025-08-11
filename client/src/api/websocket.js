import store from '../store/ParameterStore';

let ws = null;

export function connectWebSocket() {
  ws = new WebSocket('ws://localhost:8080');

  ws.onopen = () => {
    console.log('WebSocket подключён');
  };

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if (data.type === 'value') {
      store.setValue(data.param, data.value, data.timestamp);
    }

  };

  ws.onclose = () => {
    console.log('WebSocket закрыт');
    
    setTimeout(connectWebSocket, 3000);
  };

  ws.onerror = (err) => {
    console.error('Ошибка WebSocket:', err);
  };
}

export function sendCommand(type, param, settings = null) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    const message = { type, param };
    if (settings) message.settings = settings;
    ws.send(JSON.stringify(message));
  }
}