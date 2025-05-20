import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  ScrollContainer: {
    padding: 16,
    paddingBottom: Device.insetBottom + 24
  } as ViewStyle,

  ScrollView: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Title: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.black00,
    marginBottom: 8
  } as TextStyle,

  PointerIndex: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.grey5B5,
    minWidth: 16
  } as ViewStyle,

  Pointer: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.grey7C
  } as TextStyle,

  ItemContainer: {
    marginBottom: 8
  } as ViewStyle,

  ItemView: {
    flexDirection: 'row',
    paddingRight: 20,
    marginBottom: 2,
    width: '100%'
  } as ViewStyle,

  ItemSubView: {
    flexDirection: 'row',
    marginHorizontal: 12
  } as ViewStyle
})
