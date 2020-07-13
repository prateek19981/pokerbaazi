import React, {FunctionComponent as Component} from "react"
import {StatusBar, StyleSheet, Text, View, ViewStyle} from "react-native"
import {color} from "../theme"

const style = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.palette.white,
  } as ViewStyle,
})

export const DebugScreen: Component = function DebugScreen() {
  return (
    <>
      <StatusBar hidden={true}/>
      <View style={style.Container}>
        <Text>Debug Screen</Text>
      </View>
    </>
  )
}
