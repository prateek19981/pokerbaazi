import { ViewStyle, StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20
  } as ViewStyle,

  Separator: {
    height: 14
  } as ViewStyle,

  List: {
    margin: 14,
    flexGrow: 1,
    paddingBottom: 48
  } as ViewStyle,

  ListContainer: {
    flex: 1,
    marginBottom: 10,
    paddingBottom: Device.isIOS ? 80 : 60
  } as ViewStyle,

  EmptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NoResults: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: colors.palette.grey5B5
  } as TextStyle

})
