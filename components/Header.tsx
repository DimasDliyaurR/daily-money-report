import React from "react"
import { StyleSheet, Text, View } from "react-native"

export default function Header(): React.ReactElement {
  return <>
    <View style={style.header_container}>
      <Text style={style.header_text}>Welcome Aboard !</Text>
    </View>
  </>
}

const style = StyleSheet.create({
  header_container: {
    height: 80,
    alignContent: 'center',
    alignItems: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 40,
    marginBottom: 10,
  },
  header_text: {
    color: '#000000',
    alignItems: 'center',
    fontSize: 20,
    fontWeight: 500,
  }
})
