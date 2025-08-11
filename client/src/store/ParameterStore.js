// src/store/ParameterStore.js
import { makeAutoObservable } from 'mobx';

class ParameterStore {
  currentParam = 'param1'; // активный параметр
  settings = {
    param1: { min: 0, max: 100, frequency: 1000 },
    param2: { min: 0, max: 50, frequency: 2000 }
  };
  values = { param1: [], param2: [] }; // история значений
  currentValue = { param1: null, param2: null };
  isRunning = { param1: false, param2: false };

  constructor() {
    makeAutoObservable(this);
  }

  setCurrentParam(param) {
    this.currentParam = param;
  }

  updateSettings(param, newSettings) {
    this.settings[param] = { ...this.settings[param], ...newSettings };
  }

  setValue(param, value, timestamp) {
    const data = { value: parseFloat(value), timestamp };

    // Добавляем значение
    this.values[param].push(data);
    this.currentValue[param] = value;

    // Удаляем старые значения (старше 10 минут)
    const tenMinutesAgo = Date.now() - 10 * 60 * 1000;
    this.values[param] = this.values[param].filter(
      (item) => new Date(item.timestamp).getTime() > tenMinutesAgo
    );
  }

  setRunning(param, isRunning) {
    this.isRunning[param] = isRunning;
  }

  get activeValues() {
    return this.values[this.currentParam];
  }

  get activeSettings() {
    return this.settings[this.currentParam];
  }

  get activeCurrent() {
    return this.currentValue[this.currentParam];
  }

  get isActiveRunning() {
    return this.isRunning[this.currentParam];
  }
}

const store = new ParameterStore();
export default store;