import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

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
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 12,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderColor: colors.palette.yellow42,
    flexDirection: 'row',
  } as ViewStyle,

  ContentContainerAndroid: {
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  InnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  } as ViewStyle,

  ContainerPress: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  } as ViewStyle,

  ActionButtonContainer: {
    padding: 8,
    backgroundColor: colors.palette.brown32,
    borderRadius: 4,
  } as ViewStyle,

  ActionButtonText: {
    fontSize: 10 * Device.tableScale,
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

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
