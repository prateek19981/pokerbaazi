import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
    flex: 1,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
    paddingTop: Device.isAndroid ? (30 + Device.insetTop) : 30,
    height: Device.isAndroid ? (50 + Device.insetTop) : 60,
  } as ViewStyle,

  ItemLeftHeaderContainer: {
    height: 55,
  } as ViewStyle,

  ItemCenterHeaderContainer: {
    height: 45,
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    paddingLeft: 4,
  } as TextStyle,

  JoinButton: {
    height: 50,
    backgroundColor: isDark ? colors.palette.green04 : colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5
  },

  JoinButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white
  } as TextStyle,

  CardView: {
    height: 170,
    marginHorizontal: 16,
    padding: 10,
    marginTop: 30,
    paddingVertical: 25
  } as ViewStyle,

  InfoText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey90,
    marginTop: 15
  } as TextStyle,

  TextInput: {
    margin: 0,
    padding: 0,
    paddingTop: 0,
    marginTop: 0,
  } as TextStyle,

  TextInputContainer: {
    margin: 0,
    paddingTop: 0,
    marginTop: 0,
  },

  InputWrapper: {
    flex: 1,
  } as ViewStyle
})
