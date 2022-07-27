import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SwipeContentStyle: {
    paddingTop: 40,
  },

  SwipeContainerStyle: {
    flex: 0.9
  } as ViewStyle,

  Container: {

  } as ViewStyle,

  ContainerLock: {
    alignItems: 'center',
    position: 'absolute',
    right: 0,
    left: 0,
    zIndex: 1,
    marginHorizontal: 16,
  } as ViewStyle,

  CrossIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    marginRight: 10,
    marginBottom: -6,
  } as ImageStyle,

  AlertInfoContainer: {
    paddingTop: 50,
    marginTop: 33,
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
    marginHorizontal: 16,
    borderRadius: 16
  } as ViewStyle,

  mt50: {
    marginTop: 50,
  },
  mb20: {
    marginBottom: 20,
  },
  OTPText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    alignSelf: 'center',
  },
  EmailMobileText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    alignSelf: 'center',
    marginTop: 3,
    textAlign: 'center',
    paddingHorizontal: 10
  },
  OTPTextContainer: {
    marginTop: 19,
    flexDirection: 'row',
    justifyContent: 'center',
  } as ViewStyle,

  TimerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  NoOtpText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey8B,
    textAlign: 'center',
  } as TextStyle,

  TimerText: {
    color: colors.palette.redC2,
    fontFamily: fonts.regular,
    fontSize: 12,
    width: 70
  } as TextStyle,

  TimerView: {
    width: 70,
    flexDirection: 'row',
  } as ViewStyle,

  ResendOtpText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.blueD4 : colors.palette.blue04,
  } as TextStyle,

  ContainerSubmitButton: {
    paddingVertical: 20,
    paddingHorizontal: 24,
  } as ViewStyle,

  ContainerButton: {
    height: 40,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.palette.blue04,
    borderWidth: 0
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16
  } as TextStyle,

})
