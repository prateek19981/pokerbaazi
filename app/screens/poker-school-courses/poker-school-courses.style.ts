import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  MainContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  HeaderContainer: {
    zIndex: 2,
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  Filter: {
    paddingVertical: 15
  } as ViewStyle,

  DataContainer: {
    flexGrow: 1,
    alignContent: 'center',
    paddingHorizontal: 25
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,

  PromotionalCard: {
    marginBottom: 29,
    marginTop: 34
  } as ViewStyle,

  AbsoluteLoader: {
    zIndex: 1,
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,

})
