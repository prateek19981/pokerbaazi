import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end',
    flex: 1
  } as ViewStyle,

  ModalContentContainer: {
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    overflow: 'hidden',
    width: Device.windowWidth
  },
  Image: {
    width: Device.windowWidth,
    height: (Device.windowWidth * 323) / 360
  },
  ButtonContainer: {
    position: 'absolute',
    height: 48,
    width: Device.windowWidth - 32,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    bottom: Device.isAndroid ? 30 : Math.min(Device.insetBottom, 50 * Device.windowHeight / 780)
  },
  ButtonText: {
    color: colors.palette.blue04,
    fontFamily: fonts.medium,
    fontSize: 16
  }
})
