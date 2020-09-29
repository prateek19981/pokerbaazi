import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const seatAvatarRadius = 60

export const styles = StyleSheet.create({
  AvatarFilter: {
    backgroundColor: colors.palette.black,
    borderRadius: 30,
    height: 52,
    opacity: 0.4,
    position: 'absolute',
    width: 52,
    zIndex: 1.2,
  } as ViewStyle,

  SpinnerContainer: {
    zIndex: 1.2,
    alignItems: 'center',
    borderRadius: seatAvatarRadius / 2,
    height: seatAvatarRadius,
    justifyContent: 'center',
    position: 'absolute',
    width: seatAvatarRadius,
    left: -31 * Device.tableScale + Device.tableWidth / 2,
    top: -31 * Device.tableScale + Device.tableHeight / 2,
  } as ViewStyle,

  Progress: {
    height: 62 * Device.tableScale,
    position: 'absolute',
    width: 62 * Device.tableScale,
    left: -31 * Device.tableScale + Device.tableWidth / 2,
    top: -31 * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1.2,
  } as ViewStyle,

  ProgressImage: {
    height: 120,
    left: -31,
    position: 'absolute',
    top: -31,
    width: 120,
  } as ImageStyle,

  TimerContainer: {
    flexDirection: 'row',
    width: 40,
    height: 31,
    overflow: 'hidden',
    borderRadius: seatAvatarRadius / 2,
    position: 'absolute',
    left: -13 * Device.tableScale + Device.tableWidth / 2,
    top: -15 * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1.3,
  },
  TimerNumber: {
    height: 30,
    width: 13,
    justifyContent: 'center'
  },
  TimerText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 25,
    fontWeight: 'normal',
    position: 'absolute',
    zIndex: 1.3,
  } as TextStyle,
})
