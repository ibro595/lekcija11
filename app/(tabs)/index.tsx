import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
     
      <Text style={styles.title}>Menu</Text>

      <Pressable
        style={styles.button}
        onPress={() => router.push('/box')}
      >
        <Text style={styles.buttonText}>Go to Box Demo</Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 24,
    marginBottom: 20
  },
  button: {
    backgroundColor: 'black',
    padding: 15,
    borderRadius: 10
  },
  buttonText: {
    color: 'white'
  }
});