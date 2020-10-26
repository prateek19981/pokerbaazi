import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const seatAvatarSize = 60
const spinnerImageSize = 120
const edgingSize = seatAvatarSize + 2

export const styles = StyleSheet.create({
  SpinnerContainer: {
    zIndex: 1.3,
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
    zIndex: 1.3,
  } as ViewStyle,

  ProgressImage: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  TimerContainer: {
    flexDirection: 'row',
    width: 40 * Device.tableScale,
    height: 31 * Device.tableScale,
    overflow: 'hidden',
    borderRadius: seatAvatarSize * Device.tableScale / 2,
    position: 'absolute',
    left: -13 * Device.tableScale + Device.tableWidth / 2,
    top: -15 * Device.tableScale + Device.tableHeight / 2,
    zIndex: 1.4,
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
    zIndex: 1.4,
  } as TextStyle,

  GlowImageContainer: {
    position: 'absolute',
    width: seatAvatarSize,
    height: seatAvatarSize,
    left: (-seatAvatarSize / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-seatAvatarSize / 2) * Device.tableScale + Device.tableHeight / 2,
  },
  GlowImage: {
    height: 120 * Device.tableScale,
    left: -30 * Device.tableScale,
    position: 'absolute',
    top: -30 * Device.tableScale,
    width: 120 * Device.tableScale,
    zIndex: 1.3,
  } as ImageStyle,

  Edging: {
    position: 'absolute',
    borderColor: colors.palette.black25,
    borderWidth: 1,
    width: edgingSize,
    height: edgingSize,
    left: (-edgingSize / 2) * Device.tableScale + Device.tableWidth / 2,
    top: (-edgingSize / 2) * Device.tableScale + Device.tableHeight / 2,
    borderRadius: edgingSize * Device.tableScale / 2,
    backgroundColor: colors.palette.transparent,
    zIndex: 1,
  }
})
