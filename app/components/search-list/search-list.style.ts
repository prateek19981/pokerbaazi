import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
  } as ViewStyle,

  SearchBoxContainer: {
    backgroundColor: colors.palette.white,
    marginVertical: 20,
    marginHorizontal: 12,
    padding: 10,
    flexDirection: 'row'
  } as ViewStyle,

  SearchInput: {
    flex: 1
  } as ViewStyle,

  LabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEB,
    alignItems: 'center',
    height: 50
  } as ViewStyle,

  ButtonContainer: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white
  } as ViewStyle,

  Button: {
    backgroundColor: colors.palette.blue67,
    borderRadius: 5,
    height: 40,
    width: 150,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    lineHeight: 20
  } as TextStyle
})
