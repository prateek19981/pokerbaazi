import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

const NUDGE_WIDTH = Device.screenWidth - 32
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  NudgeContainer: {
    height: 60,
    width: NUDGE_WIDTH,
    marginLeft: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    borderColor: isDark ? colors.palette.black00 : colors.palette.greyC9,
    borderWidth: 0.8,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ShadowStyle: {
    shadowOpacity: Device.isIOS ? 0.1 : 0.05,
  } as ViewStyle,

  NudgeWrapper: {
    flex: 1,
    flexDirection: 'row',
  } as ViewStyle,

  NudgeWrapperPlaceholder: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  } as ViewStyle,

  CardViewGradient: {
    width: '100%',
    height: 60,
    resizeMode: "center",
    flex: 1,
    zIndex: 1,
    position: 'absolute'
  } as ViewStyle,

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
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    marginBottom: 4
  } as TextStyle,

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
    fontSize: 11,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey33
  } as TextStyle,

  CloseIcon: {
    height: 24,
    width: 24,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.grey : colors.palette.greyD2,
    borderRadius: 20,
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
  } as ViewStyle,

  NudgeTextContainer: {
    justifyContent: 'center',
    flex: 1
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
