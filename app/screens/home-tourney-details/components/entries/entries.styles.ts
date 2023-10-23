import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FlatListContentContainer: {
    paddingTop: 10,
    paddingBottom: 100,
  } as ViewStyle,

  TextPrimaryBlack: {
    fontSize: 14,
    lineHeight: 20,
    color: isDark ? colors.palette.whiteEA : colors.palette.black27,
    fontFamily: fonts.regular,
  } as TextStyle,

  HeaderContainer: {
    padding: 20,
  } as ViewStyle,

  HeaderContentContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  } as ViewStyle,

  RankContainer: {
    flex: 1,
  } as ViewStyle,

  EmptyList: {
    flex: 1,
    alignItems: 'center'
  } as ViewStyle,

  ChipsContainer: {
    flex: 1,
    alignItems: 'flex-end',
  } as ViewStyle,

  TextCaption: {
    fontSize: 12,
    color: colors.palette.grey9D,
    fontFamily: fonts.regular,
  } as TextStyle,

  ErrorlottieTopMargin: {
    justifyContent: 'center',
    marginTop: 100
  } as ViewStyle,

  NoPlayerImageStyle: {
    height: 172,
    width: 172
  }
})
