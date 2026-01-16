import { useDevicesStore } from '@/store/devicesStore';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export const options = {
  headerShown: false,
};

const PASTEL_COLORS = [
  '#fde2e2',
  '#e2f0cb',
  '#dbeafe',
  '#fef9c3',
  '#e0e7ff',
  '#cffafe',
  '#ffe4c7',
];

export default function ModalScreen() {
  const router = useRouter();
  const addDevice = useDevicesStore((state) => state.addDevice);

  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [command, setCommand] = useState('');
  const [color, setColor] = useState(PASTEL_COLORS[0]);

  const save = async () => {
    if (!name || !place) return;

    await addDevice({
      id: Date.now().toString(),
      name,
      place,
      command,
      color,
    });

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>New device</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Place"
        value={place}
        onChangeText={setPlace}
        placeholderTextColor="#999"
      />

      <TextInput
        style={styles.input}
        placeholder="Command"
        value={command}
        onChangeText={setCommand}
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Color</Text>

      <View style={styles.colors}>
        {PASTEL_COLORS.map((c) => (
          <Pressable
            key={c}
            onPress={() => setColor(c)}
            style={[
              styles.colorBox,
              { backgroundColor: c },
              color === c && styles.selected,
            ]}
          />
        ))}
      </View>

      <View style={styles.buttons}>
        <Pressable style={[styles.button, styles.cancel]} onPress={() => router.back()}>
          <Text style={styles.buttonTextDark}>Cancel</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.save]} onPress={save}>
          <Text style={styles.buttonText}>Save</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    fontSize: 32,
    paddingTop: 24,
    padding: 20,
    backgroundColor: '#fff',
    flex: 1,
  },

  header: {
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 24,
    color: '#9BB68D',
    fontFamily: 'Poppins_600SemiBold',
  },

  input: {
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 14,
    fontFamily: 'Poppins_400Regular',
    fontSize: 15,
  },

  label: {
    marginBottom: 10,
    marginTop: 8,
    fontFamily: 'Poppins_600SemiBold',
  },

  colors: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    paddingLeft: 10,
    marginBottom: 30,
  },

  colorBox: {
    width: 44,
    height: 44,
    borderRadius: 999,
  },

  selected: {
    borderWidth: 3,
    borderColor: '#333',
  },

  buttons: {
    flexDirection: 'row',
    gap: 12,
  },

  button: {
    flex: 1,
    height: 54,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cancel: {
    backgroundColor: '#9BB68D',
  },

  save: {
    backgroundColor: '#9BB68D',
  },

  buttonText: {
    color: '#fff',
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
  },

  buttonTextDark: {
    color: '#fff',
    fontFamily: 'Poppins_600SemiBold',
    fontSize: 16,
  },
});
