import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'
import { HEADER_HEIGHT } from '@components'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ImageContainer: {
    flex: 1,
    width: Device.screenWidth,
  } as ImageStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  RefreshControlStyle: {
    zIndex: 999
  } as ViewStyle,

  HeaderOverflow: {
    backgroundColor: colors.palette.black00,
    position: 'absolute',
    height: HEADER_HEIGHT,
    width: Device.screenWidth,
    opacity: 1,
  } as ViewStyle,

  HeaderBackgroundContainer: {
    position: 'absolute',
    zIndex: 1,
    width: Device.screenWidth,
  } as ViewStyle,

  HeaderBackground: {
    backgroundColor: colors.palette.blackT90,
    height: HEADER_HEIGHT,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  } as ViewStyle,

  HeaderBackgroundBlur: {
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  HeaderBlurView: {
    height: '100%',
    width: '100%',
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  SectionParentContainer: {
    paddingBottom: 80,
  } as ViewStyle,

  ScrollToTopButton: {
    bottom: 140,
  } as ViewStyle,

  ChatContainerStyle: {
    bottom: 125 + Device.insetBottom / 2,
  } as ViewStyle,

  LeftContainerSmall: {
    width: 100,
  } as ViewStyle,

  LeftContainerLarge: {
    width: 200,
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ViewStyle,

  AddCashButton: {
    borderRadius: 100,
    borderWidth: 1,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.transparent,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 5,
    height: 28,
    minWidth: 100
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  AddCashAmountContainer: {
    minWidth: 0,
  } as ViewStyle,

  AmountText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.medium,
  } as TextStyle,

  AddCashText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.medium,
  } as TextStyle,

  TableRoundButton: {
    height: 24,
    width: 24,
  } as ViewStyle,

  NotificationDot: {
    position: 'absolute',
    right: 2,
    top: 2,
    backgroundColor: colors.palette.red06,
    height: 8,
    width: 8,
    borderRadius: 4,
  } as ViewStyle,

  UpdateNudgeContainer: {
    paddingRight: 10,
    bottom: Device.isIOS ? Device.insetBottom + 54 : 68
  } as ViewStyle,

  MissionNudgeContainer: {
    padding: 10,
    bottom: Device.isIOS ? Device.insetBottom + 54 : 68
  } as ViewStyle,

  LottieView: {
    height: 60,
    width: 60,
    transform: [{ scale: 0.85 }]
  } as ViewStyle,

  Timer: {
    color: colors.palette.black00,
  } as TextStyle,

})
