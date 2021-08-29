import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.palette.white,
    borderBottomColor: colors.palette.grey4E4,
    borderBottomWidth: 1,
  } as ViewStyle,

  AbsoluteLoader: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
  } as ViewStyle,

  EmptyStateMessage: {
    flex: 1
  } as ViewStyle,

  BackButton: {
    marginLeft: 20,
    marginTop: 20
  } as ImageStyle
})
