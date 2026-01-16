import { useDevicesStore } from '@/store/devicesStore';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

type ListItem =
  | {
      type: 'device';
      id: string;
      name: string;
      place: string;
      color: string;
    }
  | {
      type: 'add';
      id: 'add';
    };

const SCREEN_WIDTH = Dimensions.get('window').width;
const TILE_SIZE = (SCREEN_WIDTH - 60) / 2;

export default function DevicesScreen() {
  const router = useRouter();
  const { devices, loadDevices } = useDevicesStore();

  useEffect(() => {
    loadDevices();
  }, [loadDevices]);

  const data: ListItem[] = [
    ...devices.map((d) => ({ ...d, type: 'device' as const })),
    { type: 'add', id: 'add' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Devices</Text>

      <FlatList
        data={data}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) =>
          item.type === 'add' ? (
            <Pressable style={styles.addTile} onPress={() => router.push('/modal')}>
              <Text style={styles.plus}>＋</Text>
            </Pressable>
          ) : (
            <View style={[styles.tile, { backgroundColor: item.color }]}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.place}>{item.place}</Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingTop: 24,
      paddingHorizontal: 20,
    },
    header: {
      fontSize: 32,
      textAlign: 'center',
      marginBottom: 24,
      color: '#9BB68D',
      fontFamily: 'Poppins_600SemiBold',
    },
    grid: {
      paddingBottom: 20,
    },
    row: {
      justifyContent: 'space-between',
      marginBottom: 24,
    },
    tile: {
      width: TILE_SIZE,
      height: TILE_SIZE,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
    },
    addTile: {
      width: TILE_SIZE,
      height: TILE_SIZE,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: '#333',
      justifyContent: 'center',
      alignItems: 'center',
    },
    plus: {
      fontSize: 64,
      fontWeight: '300',
    },
    name: {
      fontFamily: 'Poppins_600SemiBold',
      fontSize: 18,
    },
    place: {
      fontFamily: 'Poppins_400Regular',
      fontSize: 14,
    },
});
