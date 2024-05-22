import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

const CONTAINER_MARGIN_TOP = Device.statusBarHeight
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 30

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ModalContainerStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingTop: CONTAINER_MARGIN_TOP,
    paddingBottom: 20,
  } as ViewStyle,

  ModalStyle: {
    height: null,
  } as ViewStyle,

  ContentContainer: {
    width: MODAL_WIDTH,
    borderRadius: 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
  } as ViewStyle,

  ContentContainerAndroid: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  Border: {
    width: 1,
    height: '100%',
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  LottieContainer: {

  } as ViewStyle,

  Lottie: {
    width: 60,
    height: 60,
    transform: [
      { scale: 0.6 }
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
  } as TextStyle,

  FooterButton: {
    marginRight: 10,
    backgroundColor: colors.palette.green04,
    height: 32,
    borderRadius: 6,
    paddingHorizontal: 10,
    minWidth: 60,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FooterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,
})
