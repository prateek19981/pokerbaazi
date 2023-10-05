import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    width: 32,
    height: 32,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  Avatar: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  AvatarWithRing: {
    width: '90%',
    height: '90%',
  } as ImageStyle,

  AvatarFrame: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  } as ImageStyle
})
