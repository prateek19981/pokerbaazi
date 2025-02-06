import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FoldMuckContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 16,
    marginVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 4,
    backgroundColor: colors.palette.black46
  } as ViewStyle,

  EventText: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  HandTextView: {
    flexDirection: 'row',
    alignItems: 'flex-end'
  } as ViewStyle,

  HandTextViewMultiple: {
    alignItems: 'flex-end'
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
