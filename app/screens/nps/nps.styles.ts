import { colors } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  HeaderTitle: {
    fontSize: 16
  } as TextStyle,

  ContentContainer: {
    flexGrow: 1,
    paddingBottom: 60
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  NPSBanner: {
    height: 198
  } as ViewStyle,

  CarouselContainer: {
    height: 186
  } as ViewStyle,

  SpacePaginationContainer: {
    bottom: 0
  } as ViewStyle

})
