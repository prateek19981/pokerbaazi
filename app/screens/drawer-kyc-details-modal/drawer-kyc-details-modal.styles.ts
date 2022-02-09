import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.blue04,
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

  Loader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Fields: {
    marginTop: 5,
    marginHorizontal: 16
  } as ViewStyle,

  PersonalInfoContainers: {
    marginTop: 16,
  } as ViewStyle,

  Label: {
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.greyB3,
    fontFamily: fonts.regular,
  } as TextStyle,

  InfoText: {
    fontSize: 15,
    lineHeight: 21,
    color: colors.palette.greyFC,
    fontFamily: fonts.regular,
  } as TextStyle,

})
