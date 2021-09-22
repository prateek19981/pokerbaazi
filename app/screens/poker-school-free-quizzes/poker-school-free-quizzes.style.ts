import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  ListContentContainer: {
    flexGrow: 1,
    paddingTop: 12,
    paddingHorizontal: 18,
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Tile: {
    marginVertical: 6
  } as ViewStyle,

  PromotionalCardContainer: {
    marginTop: 14,
    marginBottom: 36
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,
})
