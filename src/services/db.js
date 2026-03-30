import AsyncStorage from '@react-native-async-storage/async-storage';

export const localDB = {
  async get(storeName, key) {
    try {
      const items = await this.getAll(storeName);
      return items.find(item => item.id === key);
    } catch (e) {
      return null;
    }
  },
  async getAll(storeName) {
    try {
      const jsonValue = await AsyncStorage.getItem(`@${storeName}`);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      return [];
    }
  },
  async put(storeName, val) {
    try {
      const items = await this.getAll(storeName);
      const index = items.findIndex(item => item.id === val.id);
      if (index >= 0) {
        items[index] = val;
      } else {
        items.push(val);
      }
      await AsyncStorage.setItem(`@${storeName}`, JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  },
  async delete(storeName, key) {
    try {
      let items = await this.getAll(storeName);
      items = items.filter(item => item.id !== key);
      await AsyncStorage.setItem(`@${storeName}`, JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  },
  async addSyncAction(action, storeName, data) {
    try {
      const queue = await this.getSyncQueue();
      queue.push({ id: Date.now().toString(), action, storeName, data, timestamp: Date.now() });
      await AsyncStorage.setItem('@syncQueue', JSON.stringify(queue));
    } catch (e) {
      console.error(e);
    }
  },
  async getSyncQueue() {
    try {
      const jsonValue = await AsyncStorage.getItem('@syncQueue');
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
      return [];
    }
  },
  async clearSyncQueue() {
    try {
      await AsyncStorage.removeItem('@syncQueue');
    } catch (e) {
      console.error(e);
    }
  }
};
