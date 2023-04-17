import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  NudgeContainer: {
    height: 56,
    bottom: 0,
    width: '100%',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderColor: colors.palette.black,
    elevation: 2,
    shadowColor: colors.palette.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 5,
  } as ViewStyle,

  NudgeWrapper: {
    flex: 1,
    zIndex: 9,
    flexDirection: 'row'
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

  RetryButtonContainer: {
    paddingHorizontal: 4,
    paddingVertical: 6,
    marginRight: 8
  } as ViewStyle,

  RetryButtonText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67
  } as TextStyle,
  Timer: {
    color: colors.palette.black00,
  } as TextStyle,

  PaymentNudgeTitle: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    marginBottom: 2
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
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey
  } as TextStyle,

  CloseIcon: {
    height: 20,
    width: 20,
    // backgroundColor: colors.palette.white,
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  CenteredRow: {
    flexDirection: 'row',
    alignItems: 'center'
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
    marginHorizontal: 15
  } as ImageStyle,

  NudgeTimerPlaceholder: {
    height: 24,
    width: 48,
  } as ViewStyle,

})
