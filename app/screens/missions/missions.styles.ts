import { StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blue724,
    flex: 1
  } as ViewStyle,
  Header: {
    backgroundColor: colors.palette.transparent
  },
  ImageContainer: {
    height: 185,
    backgroundColor: colors.palette.blue191
  },
  TotalReward: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10
  },
  RewardContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  CashIcon: {
    height: 32,
    width: 32,
    marginHorizontal: 15
  },
  Amount: {
    fontSize: 28,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },
  EarnText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    marginTop: 10
  },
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
    backgroundColor: isDark ? colors.palette.blue724 : colors.palette.white,
    flex: 1
  },
  NotEligibleHeader: {
    backgroundColor: isDark ? colors.palette.transparent : colors.palette.black
  },
  ErrorDetail: {
    fontSize: 24,
    color: isDark ? colors.palette.white : colors.palette.black,
    fontFamily: fonts.bold
  },
  ErrorInfo: {
    fontSize: 14,
    color: isDark ? colors.palette.greyBDB : colors.palette.grey373
  }
})
