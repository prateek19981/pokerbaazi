import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { ImageStyle } from 'react-native-fast-image'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: isDark ? colors.headerColor : colors.palette.white,
  } as ViewStyle,

  HeaderRightComponentContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end'
  } as ViewStyle,

  AddCashButtonFree: {
    backgroundColor: colors.palette.transparent,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.palette.greyB3,
    flexDirection: 'row',
  } as ViewStyle,

  LeftContainerLarge: {
    width: 300
  } as ViewStyle,

  CardView: {
    marginTop: 18,
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'row',
    marginHorizontal: 16,
  },

  OtherBalanceCardView: {
    marginTop: 18,
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 16
  },

  TotalBalanceContainer: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TotalBalanceLabel: {
    fontSize: 14,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  TotalBalance: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  BuyInIcon: {
    width: 24,
    height: 24,
    marginRight: 9,
  },

  PaddingBottom: {
    height: 100,
  } as ViewStyle,

  FreeWithdrawButton: {
    height: 40,
    // width: 120,
    minWidth: 120,
    paddingHorizontal: 16,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
  },

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  FooterImage: {
    width: 222,
    height: 47,
    alignSelf: 'center',
    marginVertical: 50,
  } as ImageStyle,

  ProfileCardContainer: {
    marginHorizontal: 16
  } as ViewStyle

})
