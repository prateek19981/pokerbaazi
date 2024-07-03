import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 7,
    marginTop: -20,
  } as ViewStyle,

  ShadowContainer: {
    zIndex: 100,
    backgroundColor: colors.palette.whiteFF,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.palette.greyE6,
  } as ViewStyle,

  TableHeaderRowContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 40,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    alignItems: 'center',
    backgroundColor: colors.palette.black05,
  } as ViewStyle,

  TableRowContainer: {
    flexDirection: 'row',
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyEC,
    height: 40,
    alignItems: 'center',
  } as ViewStyle,

  TableHeaderRowText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.black00,
    textAlign: 'center',
  } as TextStyle,

  TableRowText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.black212,
    textAlign: 'center',
  } as TextStyle,
})
