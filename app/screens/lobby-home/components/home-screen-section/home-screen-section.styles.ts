import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const HOME_BANNERS_MARGIN_H = 16

export const styles = StyleSheet.create({
  SectionContainer: {
    marginBottom: 14,
    flex: 1,
  } as ViewStyle,

  SectionContainerRecentlyPlayed: {
    backgroundColor: colors.palette.white,
    paddingTop: 16,
  } as ViewStyle,

  SectionContainerLeaderboard: {
    paddingVertical: 16,
    backgroundColor: colors.palette.greyF7
  } as ViewStyle,
})
