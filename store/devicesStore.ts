import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

export type Device = {
  id: string;
  name: string;
  place: string;
  command: string;
  color: string;
};

type DevicesState = {
  devices: Device[];
  loadDevices: () => Promise<void>;
  addDevice: (device: Device) => Promise<void>;
};

export const useDevicesStore = create<DevicesState>((set, get) => ({
  devices: [],

  loadDevices: async () => {
    const data = await AsyncStorage.getItem('devices');
    if (data !== null) {
      set({ devices: JSON.parse(data) as Device[] });
    }
  },

  addDevice: async (device: Device) => {
    const updated = [...get().devices, device];
    set({ devices: updated });
    await AsyncStorage.setItem('devices', JSON.stringify(updated));
  },
}));
