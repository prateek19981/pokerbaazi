import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

const CONTAINER_MARGIN_TOP = Device.statusBarHeight
const MODAL_MAX_WIDTH = Device.screenWidth > 500 ? 500 : Device.screenWidth
const MODAL_WIDTH = MODAL_MAX_WIDTH - 30
const MODAL_HEIGHT = 100
const MODAL_MIN_HEIGHT = 120

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ModalContainerStyle: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: CONTAINER_MARGIN_TOP,
    height: MODAL_HEIGHT + (CONTAINER_MARGIN_TOP),
  } as ViewStyle,

  ModalStyle: {
    height: MODAL_HEIGHT + CONTAINER_MARGIN_TOP + 40
  } as ViewStyle,

  Container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: MODAL_WIDTH,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.palette.yellow42,
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
  } as ViewStyle,

  ContainerAndroid: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  ContainerPress: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.palette.white,
  } as TextStyle,

  Body: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    marginTop: 4,
  } as TextStyle,

  IconImage: {
    height: 40,
    width: 40,
  } as ImageStyle,

  IconLottie: {
    transform: [{ scale: 1.3 }]
  } as ImageStyle,

  BodyContainer: {
    paddingLeft: 10,
    paddingRight: 4,
    flex: 1,
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  } as ViewStyle,

})
