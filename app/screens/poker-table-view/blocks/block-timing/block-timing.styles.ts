import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const seatAvatarSize = 60
const spinnerImageSize = 120

export const styles = StyleSheet.create({
  SpinnerContainer: {
    zIndex: 1.2,
    alignItems: 'center',
    borderRadius: seatAvatarSize / 2,
    height: seatAvatarSize,
    justifyContent: 'center',
    position: 'absolute',
    width: seatAvatarSize,
    left: -(seatAvatarSize - 6) / 2 * Device.tableScale + Device.tableWidth / 2,
    top: -(seatAvatarSize - 6) / 2 * Device.tableScale + Device.tableHeight / 2,
  } as ViewStyle,

  SpinnerOverlay: {
    width: seatAvatarSize - 2,
    height: seatAvatarSize - 2,
    backgroundColor: colors.palette.black,
    borderRadius: seatAvatarSize / 2,
    opacity: 0.5,
    margin: 2,
  } as ViewStyle,

  Progress: {
    width: spinnerImageSize * Device.tableScale,
    height: spinnerImageSize * Device.tableScale,
    position: 'absolute',
    left: -spinnerImageSize / 2 * Device.tableScale + Device.tableWidth / 2,
    top: -spinnerImageSize / 2 * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1.2,
  } as ViewStyle,

  ProgressImage: {
    width: '100%',
    height: '100%',
    // position: 'absolute',
    // left: -seatAvatarRadius / 2,
    // top: -seatAvatarRadius / 2,
  } as ImageStyle,

  TimerContainer: {
    flexDirection: 'row',
    width: 40,
    height: 31,
    overflow: 'hidden',
    borderRadius: seatAvatarSize / 2,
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
