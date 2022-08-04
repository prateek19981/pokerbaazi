import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RecentlyPlayedScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  FooterContainer: {
    marginHorizontal: 16,
    height: 100,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  FooterText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    fontFamily: fonts.regular,
    marginRight: 16,
  } as TextStyle,
})
