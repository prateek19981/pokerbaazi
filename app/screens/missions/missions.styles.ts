import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  Header: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  MissionsBackground: {
    height: '25%',
  } as ViewStyle,

  ImageStyle: {
    height: '100%',
    width: '100%',
  } as ViewStyle,

  ImageContainer: {
    borderWidth: 0.2,
    borderColor: colors.palette.purple50,
    marginHorizontal: 32,
    marginVertical: 18,
    borderRadius: 16,
    overflow: 'hidden'
  } as ViewStyle,

  RewardContainer: {
    borderColor: colors.palette.purple50,
    height: 88,
    backgroundColor: colors.palette.blue1A62,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Amount: {
    fontSize: 24,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  EarnedText: {
    fontSize: 14,
    letterSpacing: 0.42,
    color: colors.palette.greyD3D,
    marginTop: 8
  } as TextStyle,

  Tabs: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 16
  },

  Button: {
    height: 32,
    marginRight: 16,
    borderWidth: 1,
    borderColor: colors.palette.gre7A7,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 7
  },

  Active: {
    backgroundColor: colors.palette.white
  },

  ButtonLabel: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    letterSpacing: 0.048
  },

  ActiveLabel: {
    color: colors.palette.blue161,
    fontFamily: fonts.medium
  },

  Items: {
    flex: 1,
    backgroundColor: colors.palette.blue191,
    marginBottom: 16,
    paddingTop: 10
  },

  SupportText: {
    fontSize: 14,
    color: colors.palette.white,
    textDecorationLine: "underline",
    position: 'absolute',
    bottom: 25,
    alignSelf: 'center',
    fontFamily: fonts.medium
  },

  NotEligibleContainer: {
    backgroundColor: colors.palette.blue724,
    flex: 1
  },

  NotEligibleHeader: {
    backgroundColor: colors.palette.transparent
  },

  ErrorDetail: {
    fontSize: 24,
    color: colors.palette.white,
    fontFamily: fonts.bold
  },

  ErrorInfo: {
    fontSize: 14,
    color: colors.palette.greyBDB
  }
})
