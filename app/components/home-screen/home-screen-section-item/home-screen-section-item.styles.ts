import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBanner: {
    // flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },

  SectionBannerShadow: {
    borderRadius: 20,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  } as ViewStyle,

  SectionBannerImage: {
    borderRadius: 8,
  } as ImageStyle,

  ItemTitle: {
    fontSize: 10,
    color: colors.palette.grey4F4F,
    fontFamily: fonts.regular,
    marginTop: 12
  },
})
