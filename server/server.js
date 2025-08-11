// server.js
const WebSocket = require('ws');

// Порт, на котором будет работать сервер
const PORT = 8080;

// Создаём WebSocket-сервер
const wss = new WebSocket.Server({ port: PORT });

// Храним активные генераторы
const generators = {
  param1: null,
  param2: null
};

// Настройки по умолчанию
const settings = {
  param1: { min: 0, max: 100, frequency: 1000 },
  param2: { min: 0, max: 50, frequency: 2000 }
};

// Функция генерации случайного числа
function getRandom(min, max) {
  return Math.random() * (max - min) + min;
}

// Функция запуска генерации для параметра
function startGenerator(paramName) {
  const config = settings[paramName];

  // Останавливаем, если уже запущен
  if (generators[paramName]) {
    clearInterval(generators[paramName]);
  }

  // Запускаем интервал
  generators[paramName] = setInterval(() => {
    const value = getRandom(config.min, config.max);
    const timestamp = new Date().toISOString();

    // Отправляем всем подключённым клиентам
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(
          JSON.stringify({
            type: 'value',
            param: paramName,
            value: value.toFixed(2), // Округляем до 2 знаков
            timestamp: timestamp
          })
        );
      }
    });
  }, config.frequency);
}

// Остановка генерации
function stopGenerator(paramName) {
  if (generators[paramName]) {
    clearInterval(generators[paramName]);
    generators[paramName] = null;
  }
}

// Обработка входящих сообщений от клиентов
wss.on('connection', (ws) => {
  console.log('Клиент подключился');

  // При подключении отправим текущие настройки
  ws.send(
    JSON.stringify({
      type: 'settings',
      data: settings
    })
  );

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data);

      if (message.type === 'start') {
        const paramName = message.param;
        if (settings[paramName]) {
          Object.assign(settings[paramName], message.settings);
          startGenerator(paramName);
          console.log(`Запущена генерация: ${paramName}`, settings[paramName]);
        }
      }

      if (message.type === 'stop') {
        const paramName = message.param;
        stopGenerator(paramName);
        console.log(`Остановлена генерация: ${paramName}`);
      }
    } catch (err) {
      console.error('Ошибка обработки сообщения:', err);
    }
  });

  ws.on('close', () => {
    console.log('Клиент отключился');
  });
});

console.log(`WebSocket-сервер запущен на порту ${PORT}`);