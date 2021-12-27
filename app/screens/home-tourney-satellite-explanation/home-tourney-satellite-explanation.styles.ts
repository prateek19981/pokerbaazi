import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { ImageStyle } from 'react-native-fast-image'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  Image: {
    height: 170,
    width: '100%',
  } as ImageStyle,

  IconContainer: {
    padding: 20,
  } as ViewStyle,

  ItemContainer: {
    alignItems: 'center',
    paddingVertical: 15,
  } as ViewStyle,

  Title: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.inverseBlackWhiteColor,
    marginVertical: 10,
  } as TextStyle,

  Description: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseBlackWhiteColor,
    textAlign: 'center',
    paddingHorizontal: 30,
    marginTop: 10,
    opacity: 0.6
  } as TextStyle,

})
