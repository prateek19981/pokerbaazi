import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const CONTAINER_MARGIN_TOP = Device.statusBarHeight
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 30
const MODAL_HEIGHT = 60

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ModalContainerStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: MODAL_HEIGHT + (CONTAINER_MARGIN_TOP),
  } as ViewStyle,

  ModalStyle: {
    height: MODAL_HEIGHT + CONTAINER_MARGIN_TOP + 40
  } as ViewStyle,

  Container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: MODAL_WIDTH,
    borderRadius: 12,
    height: MODAL_HEIGHT,
    borderWidth: 1,
    flexDirection: 'row',
  } as ViewStyle,

  ContainerAndroid: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  Border: {
    width: 1,
    height: MODAL_HEIGHT - 2,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  LottieContainer: {

  } as ViewStyle,

  Lottie: {
    width: MODAL_HEIGHT,
    height: MODAL_HEIGHT,
    transform: [
      { scale: 0.75 }
    ]
  } as ViewStyle,

  Message: {
    paddingHorizontal: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'center',
    flex: 1,
  } as TextStyle
})
