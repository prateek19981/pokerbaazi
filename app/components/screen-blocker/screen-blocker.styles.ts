import { APP_LOGO_RATIO } from '@components'
import { colors, fonts } from '@theme'

import { Device } from '@utils'
import { TABS_BUTTON_SIZE } from '../../screens/poker-tables/poker-table-main/poker-table-main.styles.ts'
import { Z_INDEX_MODALS } from '../../screens/poker-tables/poker-table-view/poker-table-view.config'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

const MARGIN_HORIZONTAL = 16
const MARGIN_TOP = 30
const APP_LOGO_WIDTH = 130
const FAIR_PLAY_IMAGE_WIDTH = 84
const FAIR_PLAY_IMAGE_HEIGHT = FAIR_PLAY_IMAGE_WIDTH * (35 / 102)
const LOADER_SIZE = 70

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    height: Device.screenHeight,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.BLOCKER_MODAL,
    opacity: 1
  } as ViewStyle,

  BlurView: {
    width: '100%',
    height: '100%',
    position: 'absolute'
  } as ViewStyle,

  AppLogo: {
    width: APP_LOGO_WIDTH,
    height: APP_LOGO_WIDTH / APP_LOGO_RATIO
  } as ImageStyle,

  LoaderLottie: {
    marginTop: 20,
    width: LOADER_SIZE,
    height: LOADER_SIZE
  } as ViewStyle,

  MessageText: {
    fontSize: 16,
    color: colors.palette.white,
    marginTop: 24,
    fontFamily: fonts.medium,
    textAlign: 'center',
    width: '70%'
  } as TextStyle,

  ButtonContainer: {
    height: 40,
    marginTop: MARGIN_TOP
  } as ViewStyle,

  Button: {
    height: '100%',
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  TopViewContainer: {
    paddingTop: Device.tableTabsTop + TABS_BUTTON_SIZE + 10,
    paddingHorizontal: MARGIN_HORIZONTAL,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MiddleViewContainer: {
    flex: 1,
    paddingHorizontal: MARGIN_HORIZONTAL,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BottomViewContainer: {
    paddingHorizontal: MARGIN_HORIZONTAL,
    width: '100%',
    paddingBottom: (Device.insetBottom || 20) + 40,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SecuredByParentContainer: {
    marginTop: MARGIN_TOP,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SecuredByContainer: {
    flexDirection: 'row',
    paddingHorizontal: 30,
    alignItems: 'center'
  } as ViewStyle,

  TickIcon: {
    height: 10,
    width: 10,
    marginEnd: 5
  } as ImageStyle,

  SecuredByText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    opacity: 0.7
  } as TextStyle,

  FairPlayContainer: {
    width: '100%',
    maxWidth: 320,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  BulbImage: {
    marginTop: -10,
    height: 36,
    width: 36
  } as ImageStyle,

  FairPlayImage: {
    height: FAIR_PLAY_IMAGE_HEIGHT,
    width: FAIR_PLAY_IMAGE_WIDTH,
    marginTop: 8
  } as ImageStyle,

  FairPlayText: {
    fontSize: 11,
    marginLeft: 8,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle
})
