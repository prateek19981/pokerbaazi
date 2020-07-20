import React, { FunctionComponent as Component } from 'react'
import {StatusBar, StyleSheet, Image, View, ViewStyle, ImageStyle} from 'react-native'
import { color } from '../theme'

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.palette.white,
  } as ViewStyle,
  Logo: {
    width: '100%',
    height: '100%',
  } as ImageStyle,
})

export const IntroScreen: Component = function IntroScreen() {
  return (
    <>
      <StatusBar hidden={true} />
      <View style={styles.Container}>
        <Image style={styles.Logo} source={require('./../../assets/splash.png')} />
      </View>
    </>
  )
}
