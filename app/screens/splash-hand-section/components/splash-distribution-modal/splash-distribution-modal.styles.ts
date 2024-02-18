import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32
  },

  Container: {
    backgroundColor: colors.palette.white,
    paddingBottom: 60 + Device.insetBottom / 2
  } as ViewStyle,

  SplashModalItem: {} as ViewStyle,

  HeaderContainer: {
    height: 60,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.palette.grayF6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TitleContainer: {
    height: 50,
    width: 150,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TitleText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  UserInfoContainer: {
    marginHorizontal: 20,
    marginVertical: 10,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  UserNameIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    left: 0,
    width: 250
  } as ViewStyle,

  UserIconContainer: {
    height: 42,
    width: 42
  } as ViewStyle,

  AvatarIcon: {
    height: 40,
    width: 40
  },

  UserNameContainer: {
    height: 30,
    justifyContent: 'center',
    paddingLeft: 5
  } as ViewStyle,

  UserNameText: {
    color: colors.palette.black212,
    fontSize: 15,
    fontFamily: fonts.medium,
  } as TextStyle,

  SplashAmountContainer: {
    height: 30,
    width: 80,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: 10
  } as ViewStyle,

  RupeeCoinImage: {
    width: 20,
    height: 20,
    marginRight: 8,
  },

  SplashAmountText: {
    color: colors.palette.brown04,
    fontSize: 18,
    fontFamily: fonts.semibold,
  } as TextStyle,

  LineBreakContainer: {
    height: 0.5,
    width: 340,
    marginHorizontal: 20,
    backgroundColor: colors.palette.greyE9E
  } as ViewStyle
})
