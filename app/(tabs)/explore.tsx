import { StyleSheet, Text, View } from 'react-native';

export default function ConnectionScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connection</Text>
      <Text style={styles.text}>Connection settings coming soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
    },
    title: {
      fontSize: 22,
      marginBottom: 8,
      fontFamily: 'Poppins_600SemiBold',
    },
    text: {
      fontSize: 14,
      fontFamily: 'Poppins_400Regular',
    },
});
