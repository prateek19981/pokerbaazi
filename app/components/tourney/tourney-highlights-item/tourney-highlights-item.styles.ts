import { colors } from '@theme'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  HighlightsItemContainer: {
    margin: 16,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: colors.palette.blue7C,
  } as ViewStyle,

  HighlightsItemBanner: {
    height: 40,
    width: 280,
    marginLeft: 16,
  } as ImageStyle,

})
