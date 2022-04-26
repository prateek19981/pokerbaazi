import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Row: {
    flexDirection: 'row',
  },
  ButtonContainer: {
    margin: 8,
    zIndex: 3,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.palette.blue04,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    paddingVertical: 5,
  } as TextStyle,

  IconContainer: {
    width: 30,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3,
  }
})
