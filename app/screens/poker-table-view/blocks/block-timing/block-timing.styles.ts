import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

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
    left: -30 * Device.tableScale + Device.tableWidth / 2,
    top: -30 * Device.tableScale + Device.tableHeight / 2,
  } as ViewStyle,

  Progress: {
    height: 60,
    position: 'absolute',
    width: 60,
    left: -30 * Device.tableScale + Device.tableWidth / 2,
    top: -30 * Device.tableScale + Device.tableHeight / 2,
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

  TimerContainer: {
    flexDirection: 'row',
    width: 40,
    height: 30,
    overflow: 'hidden',
    borderRadius: seatAvatarRadius / 2,
    position: 'absolute',
    left: -17 * Device.tableScale + Device.tableWidth / 2,
    top: -15 * Device.tableScale + Device.tableHeight / 2,
  },
  TimerNumber: {
    height: 30,
    width: 20,
    justifyContent: 'center' 
  }
})
