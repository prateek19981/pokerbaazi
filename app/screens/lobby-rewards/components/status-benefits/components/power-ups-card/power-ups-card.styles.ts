import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  WeeklyBonusHeadingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  } as ViewStyle,

  WeeklyBonusClaimedInfoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.blueE8,
    opacity: 0.6,
  } as ViewStyle,

  PowerUPSContainer: {
    marginBottom: 14,
  } as ViewStyle,

  PowerUPSText1: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blackFF,
  } as TextStyle,

  PowerUPSInfo: {
    width: 97,
    height: 16,
    borderRadius: 2,
    borderWidth: 0.5,
    borderColor: colors.palette.blue0C,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  PowerUPSText2: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 11,
    color: colors.palette.blue0C,
  } as TextStyle,

  PowerUPSPrize: {
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 15,
    color: colors.palette.black5F,
  } as TextStyle,

  PowerUPSDetailContainer: {
    marginTop: 11,
    backgroundColor: colors.palette.blue04,
    borderRadius: 4,
    paddingBottom: 15,
  } as ViewStyle,

  PowerUPSAlertTextContainer: {
    backgroundColor: colors.palette.blue2E,
    borderRadius: 4,
    flexDirection: 'row',
    marginHorizontal: 14,
    paddingVertical: 6,
    marginTop: 14,
    zIndex: 1,
  } as ViewStyle,

  PowerUPSAlert: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  } as ViewStyle,

  PowerUPSAlertText: {
    alignItems: 'center',
    marginLeft: 22,
    flexDirection: 'row',
  } as ViewStyle,

  PowerUPSAlertText1: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.yellowEA,
  } as TextStyle,

  PowerUPSAlertText2: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  PowerUPSCardContainer: {
    flexDirection: 'row',
    marginTop: 18,
    justifyContent: 'space-between',
    paddingRight: 23,
    paddingLeft: 14
  } as ViewStyle,

  PowerUpIconContainer: {
    width: 111,
    height: 111,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  PowerUpIcon: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  PowerUpLockIconContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    left: 6
  } as ViewStyle,

  PowerUPSCardProgressButtonContainer: {
    alignItems: 'center',
  } as ViewStyle,

  PowerUPSCardHeadings: {
    // alignSelf: 'flex-start'
    width: "68%",
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  PowerUPSTotalDetailText1: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.palette.white,
    // lineHeight: 10,
    marginBottom: 2,
  } as TextStyle,

  PowerUPSTotalDetailText2: {
    fontFamily: fonts.regular,
    fontSize: 29,
    color: colors.palette.white,
  } as TextStyle,

  PowerUPSCardProgressContainer: {
    flexDirection: 'row',
    marginBottom: 13,
    marginTop: 2,
    width: "70%"
  } as ViewStyle,

  PowerUPSProgressLeftBorder: {
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
  } as ViewStyle,

  PowerUPSProgressRightBorder: {
    borderTopRightRadius: 15,
    borderBottomRightRadius: 15,
  } as ViewStyle,

  PowerUPSProgressBar: {
    width: 36,
    height: 4,
    marginRight: 2,
  } as ViewStyle,

  PowerUPSButtonContainer: {
    marginTop: 26,
    marginBottom: 63,
  } as ViewStyle,

  PowerUPSButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderRadius: 16,
    width: 186,
    height: 36,
    borderColor: colors.palette.blue67,
    borderWidth: 1,
    backgroundColor: colors.palette.blueC7,
  } as ViewStyle,

  HindPowerUpButton: {
    // backgroundColor: colors.palette.blueE1,
    // opacity: 0.6,
  } as ViewStyle,

  PowerUPSButtonText: {
    fontSize: 13,
    lineHeight: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  } as TextStyle,

  PowerUPSConditionsText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.yellowFFC,
    marginTop: 7,
  } as TextStyle,

  PowerUPSOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.palette.blueE1,
    opacity: 0.3,
  } as ViewStyle,

  PowerUpTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  PowerUpTimer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 0.5
  } as ViewStyle,

  SubContainer: {
    flex: 1,
    flexDirection: 'column'
  } as ViewStyle,

  TimerText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12
  } as TextStyle,

  AlarmClock: {
    width: 13,
    height: 13
  }

})
