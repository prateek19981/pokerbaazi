import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FlexContainer: {
    flex: 1
  } as ViewStyle,

  Container: {
    paddingHorizontal: 10,
    paddingTop: 15,
    paddingBottom: 21,
    marginHorizontal: 16,
    marginTop: 25
  } as ViewStyle,

  RowContainer: {
    marginTop: 16
  } as ViewStyle,

  TitleText: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    textAlign: 'center',
  } as TextStyle,

  LabelText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
    textAlign: 'left',
  } as TextStyle,

  ValueText: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    textAlign: 'left',
  } as TextStyle,
})
