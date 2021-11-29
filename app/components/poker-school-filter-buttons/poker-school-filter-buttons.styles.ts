import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Header: {
    marginBottom: 4,
  },

  Row: {
    flexDirection: 'row',
  } as ViewStyle,

  ButtonContainer: {
    marginRight: 10,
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
    marginVertical: 8.5,
    marginHorizontal: 7.5
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.palette.blue04,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 0,
  },
  Container: {
    paddingBottom: 10,
    zIndex: 1,
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.palette.white,
    alignItems: 'center',
    width: '100%',
  } as ViewStyle,

  ScrollViewContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  spacing: {
    width: 25
  }
})
