import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'

const NUDGE_WIDTH = Device.screenWidth - 32
export const makeStyles = (carousalVisible:boolean, colors: any, isDark: boolean, revertTab: boolean, instant: boolean) => StyleSheet.create({
  ParentContainer: {
    flex: 1,
    paddingBottom: 4,
    marginBottom: carousalVisible ? 0 : 13
  }as ViewStyle,
  NudgeContainer: {
    marginTop: 20,
    height: 60,
    width: NUDGE_WIDTH,
    marginLeft: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderColor: colors.palette.white,
    borderWidth: 0.8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ShadowStyle: {
    shadowOpacity: Device.isIOS ? 0.1 : 0.02,
  } as ViewStyle,
  GreenAmount: { color: colors.palette.green0F, } as TextStyle,

  NudgeWrapper: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
  } as ViewStyle,

  NudgeWrapperPlaceholder: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.whiteD3,
    marginRight: 3
  } as ViewStyle,

  RevertContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
    paddingVertical: 6,
    backgroundColor: colors.palette.blueF4,
    borderWidth: 0.8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderColor: isDark ? colors.palette.black00 : colors.palette.greyC9,

  } as ViewStyle,

  RevertParentContainer: {
    width: '100%'
  } as ViewStyle,

  RevertIcon: {
    width: 16,
    height: 16
  } as ViewStyle,

  RevertText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.blue04,
    marginLeft: 2,
  } as TextStyle,

  CardViewGradient: {
    width: '100%',
    height: 60,
    resizeMode: "center",
    flex: 1,
    zIndex: 1,
    position: 'absolute'
  } as ViewStyle,

  TimerContainer: {
    top: -10,
    flex: 1,
    zIndex: 1,
    position: 'absolute'
  } as ViewStyle,

  TimerTextStyle: {
    top: Device.isIOS ? -7 : -8,
    flex: 1,
    zIndex: 1,
    position: 'absolute',
    fontSize: 8,
    fontFamily: fonts.regular,
    color: instant ? colors.palette.redF27 : colors.palette.black80,
  } as TextStyle,

  ActionButtonContainer: {
    paddingHorizontal: 10,
    minWidth: 60,
    paddingVertical: 6,
    marginRight: 10,
    backgroundColor: colors.palette.green04,
    borderRadius: 10,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ActionButtonText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  PaymentNudgeTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    paddingEnd: 2
  } as TextStyle,

  PaymentAmount: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    paddingRight: 8,
  }as TextStyle,
  NudgeTitlePlaceholder: {
    height: 12,
    width: 120,
  } as ViewStyle,

  NudgeDescPlaceholder: {
    height: 10,
    width: 80,
    marginTop: 4,
  } as ViewStyle,

  PaymentNudgeDesc: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey33
  } as TextStyle,

  CloseIcon: {
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  IconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 24,
    marginHorizontal: 15
  } as ViewStyle,

  CenteredRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4

  } as ViewStyle,

  NudgeTextContainer: {
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 15,
    // marginTop: 2
  } as ViewStyle,

  NudgeTextContainerPlaceholder: {
    justifyContent: 'center',
  } as ViewStyle,

  NudgeImage: {
    height: 24,
    width: 24,
  } as ImageStyle,

  NudgeTimerPlaceholder: {
    height: 24,
    width: 48,
  } as ViewStyle,

})
