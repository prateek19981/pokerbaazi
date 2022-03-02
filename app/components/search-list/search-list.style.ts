import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  SearchBoxContainer: {
    backgroundColor: colors.cardViewBackgroundColor,
    marginVertical: 20,
    marginHorizontal: 12,
    padding: 15,
    flexDirection: 'row',
    borderRadius: 12,
  } as ViewStyle,

  SearchInput: {
    flex: 1,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  LabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.black27 : colors.palette.greyEB,
    alignItems: 'center',
    height: 50
  } as ViewStyle,

  LabelContainerText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  } as TextStyle,

  ButtonContainer: {
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.white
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
