import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const HOME_BANNERS_MARGIN_H = 16

export const styles = StyleSheet.create({
  SectionContainer: {
    flex: 1,
    paddingVertical: 16,
  } as ViewStyle,

  SectionContainerRecentlyPlayed: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  SectionContainerLeaderboard: {
    backgroundColor: colors.palette.greyF7
  } as ViewStyle,
})
