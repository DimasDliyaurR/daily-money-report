import React from "react";
import { StyleSheet, View } from "react-native";

interface ContainerProps {
  children: React.ReactNode
}

export default function Container({ children }: ContainerProps): React.ReactElement {
  return (
    <View style={style.container}>
      {children}
    </View>)
}


const style = StyleSheet.create({
  container: {
    flex: 1,
    height: '50%',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginVertical: 20,
    marginHorizontal: 15
    // borderWidth: 1
  }
})
