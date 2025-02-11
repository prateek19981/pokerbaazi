import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  AbsoluteLoading: {
    position: 'absolute'
  } as ViewStyle,

  Container: {
    width: 32,
    height: 32,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Avatar: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  AvatarWithRing: {
    width: '90%',
    height: '90%'
  } as ImageStyle,

  AvatarFrame: {
    position: 'absolute',
    width: '100%',
    height: '100%'
  } as ImageStyle,

  DotContainer: {
    height: 10,
    width: 10,
    borderRadius: 20,
    backgroundColor: colors.palette.redD5,
    position: 'absolute',
    left: 27,
    bottom: 25,
    zIndex: 1
  } as ViewStyle,

  AicIcon: {
    width: '35%',
    height: '40%',
    position: 'absolute',
    bottom: '-15%',
    zIndex: 1
  },
  AvatarWithAic: {
    width: '93%',
    height: '93%'
  }
})
