import { StyleSheet, Text, View } from 'react-native';

export default function BoxDemoScreen() {
  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <View style={[styles.box, styles.red]} />
        <View style={[styles.box, styles.orange]} />
        <View style={[styles.box, styles.green]} />
      </View>

      <View style={styles.centerBox}>
        <Text style={styles.text}>CENTER</Text>
      </View>

      <View style={styles.bottom}>
        <View style={[styles.smallBox, { alignSelf: 'flex-start' }]} />
        <View style={[styles.smallBox, { alignSelf: 'center' }]} />
        <View style={[styles.smallBox, { alignSelf: 'flex-end' }]} />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#eee',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  box: {
    width: 70,
    height: 70,
    borderWidth: 2,
    borderColor: 'black',
  },

  red: {
    backgroundColor: 'red',
  },
  orange: {
    backgroundColor: 'orange',
  },
  green: {
    backgroundColor: 'green',
  },

  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'blue',
    marginBottom: 20,
  },

  text: {
    padding: 10,
    borderWidth: 1,
    borderColor: 'black',
  },

  bottom: {
    height: 150,
    borderWidth: 2,
    borderColor: 'purple',
    justifyContent: 'space-around',
  },

  smallBox: {
    width: 50,
    height: 50,
    backgroundColor: 'black',
  },
});