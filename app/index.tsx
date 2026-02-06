import Hero from "@/components/Hero";
import Container from "@/components/Container";
import { StyleSheet, View, Text } from "react-native";
import Calculation from "@/components/Calculation";

export default function Home() {
  return <>
    <View style={style.root}>
      <Container>
        <Calculation />
      </Container>
      <Hero />

    </View>
  </>
}

const style = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F6F6F6',
  },
  container: {
    flex: 1,
    height: '50%',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginVertical: 20,
    marginHorizontal: 15
  }
})
