import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  ListContentContainer: {
    flex: 1,
    paddingBottom: 12,
    paddingHorizontal: 18,
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

  Tile: {
    marginVertical: 6,
    borderRadius: 10
  } as ViewStyle,

  PromotionalCard: {
    marginTop: 14,
    marginBottom: 29
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,
})
