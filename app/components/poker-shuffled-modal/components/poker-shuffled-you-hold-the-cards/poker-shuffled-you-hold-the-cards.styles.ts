import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.red6AB,
    paddingVertical: 90
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ImageStyle,

  AvatarBackgroundContainer: {
    position: 'absolute',
    height: 130,
    width: 130,
    transform: [{ scaleX: 0.9 }]
  } as ViewStyle,

  AvatarBackground: {
    position: 'absolute',
    height: 130,
    width: 130,
    backgroundColor: colors.palette.red891,
    transform: [{ rotate: '45deg' }]
  } as ViewStyle,

  Avatar: {
    flex: 1,
    width: 298,
    marginBottom: 10,
    alignSelf: 'center',
  } as ImageStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.black282,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.red891,
    textAlign: 'center',
    fontSize: 30,
  } as TextStyle,
})
