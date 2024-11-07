import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  EventText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    width: 40,
    height: 15,
    marginVertical: 2,
    backgroundColor: colors.palette.black46,
    textAlign: 'center'
  } as TextStyle,

  FoldText: {
    color: colors.palette.black21,
    backgroundColor: colors.palette.green36
  } as TextStyle,

  MuckText: {
    backgroundColor: colors.palette.black
  } as TextStyle,

  HandTextView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    columnGap: 2,
    flexWrap: 'wrap'
  } as ViewStyle,

  WinTypeText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.yellow85
  } as TextStyle,

  LoseTypeText: {
    color: colors.palette.white
  } as TextStyle

})
