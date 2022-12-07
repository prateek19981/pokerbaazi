import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.tabBarBackgroundColor,
    borderRadius: 0,
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 10,
    marginVertical: 5,
    textAlign: "center",
    color: colors.tabBarActiveTextColor,
    fontFamily: fonts.regular,
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 52,
    marginTop: 3,
    backgroundColor: colors.tabBarActiveIndicatorColor,
    opacity: 1,
  } as ViewStyle,

  IndicatorStyleHidden: {
    opacity: 0
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  HeaderRightIcon: {
    marginLeft: 8,
  } as ViewStyle,

  HeaderView: {
    backgroundColor: colors.palette.blue04,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 40,
    width: 40
  },

  TabImage: {
    width: 24,
    height: 24,
  } as ImageStyle,

  TabView: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
