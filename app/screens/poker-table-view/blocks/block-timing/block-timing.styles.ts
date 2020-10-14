import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const seatAvatarSize = 60
const spinnerImageSize = 120

export const styles = StyleSheet.create({
  SpinnerContainer: {
    zIndex: 1.2,
    alignItems: 'center',
    // borderRadius: seatAvatarSize / 2,
    width: (seatAvatarSize - 7) * Device.tableScale,
    height: (seatAvatarSize - 7) * Device.tableScale,
    justifyContent: 'center',
    position: 'absolute',
    left: -(seatAvatarSize - 7) / 2 * Device.tableScale + Device.tableWidth / 2,
    top: -(seatAvatarSize - 7) / 2 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.black50,
    borderRadius: seatAvatarSize * Device.tableScale / 2,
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
    borderRadius: seatAvatarSize * Device.tableScale / 2,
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

  GlowImageContainer: {
    position: 'absolute',
    left: (-60 / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-60 / 2) * Device.tableScale + Device.tableHeight / 2,
    width: 60,
    height: 60,
  },
  GlowImage: {
    height: 120 * Device.tableScale,
    left: -30 * Device.tableScale,
    position: 'absolute',
    top: -30 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: 1,
  } as ImageStyle,
})
