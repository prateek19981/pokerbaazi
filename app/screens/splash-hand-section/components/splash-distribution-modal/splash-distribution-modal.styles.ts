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
    paddingBottom: 30 + Device.insetBottom / 2
  } as ViewStyle,

  HeaderContainer: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    backgroundColor: colors.palette.grayF6,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TitleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20
  } as ViewStyle,

  TitleText: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,

  UserInfoContainer: {
    marginHorizontal: 20,
    marginVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  UserNameIconContainer: {
    flexDirection: 'row',
    alignItems: 'center'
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
    justifyContent: 'center',
    marginLeft: 8
  } as ViewStyle,

  UserNameText: {
    color: colors.palette.black212,
    fontSize: 15,
    fontFamily: fonts.medium
  } as TextStyle,

  SplashAmountContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  RupeeCoinImage: {
    width: 20,
    height: 20,
    marginRight: 8
  },

  SplashAmountText: {
    color: colors.palette.brown04,
    fontSize: 18,
    fontFamily: fonts.semibold
  } as TextStyle,

  LineBreakContainer: {
    height: 0.7,
    marginHorizontal: 20,
    backgroundColor: colors.palette.greyE9E
  } as ViewStyle,

  SplashSharedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 5
  } as ViewStyle,

  SplashSharedInfo: {
    color: colors.palette.brown04,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  SplashSharedAmount: {
    fontFamily: fonts.bold
  } as TextStyle
})
