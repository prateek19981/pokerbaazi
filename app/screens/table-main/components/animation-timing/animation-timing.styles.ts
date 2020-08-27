import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native'
import { colors } from '@theme'

const seatAvatarRadius = 60

export const styles = StyleSheet.create({
  AvatarFilter: {
    backgroundColor: colors.palette.black,
    borderRadius: 30,
    height: 48,
    opacity: 0.4,
    position: 'absolute',
    width: 48,
  } as ViewStyle,

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 30,
    fontWeight: '700',
    position: 'absolute',
    zIndex: 100,
  } as TextStyle,

  SpinnerContainer: {
    alignItems: 'center',
    borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    justifyContent: 'center',
    position: 'absolute',
    width: seatAvatarRadius,
  } as ViewStyle,

  Progress: {
    height: 60,
    position: 'absolute',
    width: 60,
  } as ViewStyle,

  ProgressContainer: {
    position: 'absolute',
    right: 5,
    top: 70,
  } as ImageStyle,

  ProgressImage: {
    height: 120,
    left: -30,
    position: 'absolute',
    top: -30,
    width: 120,
  } as ImageStyle,
})
