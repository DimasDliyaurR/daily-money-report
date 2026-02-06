import { LinearGradient } from 'expo-linear-gradient'
import { StyleSheet, View, Text } from "react-native";
import Chart from './Chart';

export default function Hero() {
  return (
    <View style={styles.container}>
      <LinearGradient
        // Background Linear Gradient
        colors={['#83E1E8', '#86B5F0', '#755AE5']}
        locations={[0.0, 0.23, 1]}
        start={[1, 0]}
        style={styles.background}
      >
        <View style={{
          height: '20%',
          borderBottomWidth: 2,
          marginHorizontal: 30,
          borderStyle: 'dashed',
          borderColor: '#FFFFFF',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row'
        }}>
          <Text style={{ color: '#FFFFFF', fontSize: 20, fontWeight: '500' }}>Hi, Dimas</Text>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              padding: 5,
              height: 40,
              width: 90,
              borderRadius: 50,
            }}>
            <Text>This week</Text>
          </View>
        </View>
        <Chart />
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
  },
  background: {
    flex: 1,
    borderRadius: 20,
    marginHorizontal: 7,
    marginVertical: 5
  },
  button: {
    padding: 15,
    alignItems: 'center',
    borderRadius: 5,
  },
  text: {
    backgroundColor: 'transparent',
    fontSize: 15,
    color: '#fff',
  },
});
