import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const inputHeight = 25

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    margin: 10,
    marginTop: 15,
  } as ViewStyle,

  Underline: {
    borderBottomWidth: 1,
  } as ViewStyle,

  ContentContainer: {
    borderBottomColor: colors.palette.transparent,
    paddingVertical: 0,
    paddingHorizontal: 0,
    height: inputHeight,
  } as TextStyle,

  Input: {
    fontSize: 14,
    height: inputHeight,
    paddingHorizontal: 0,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey36,
    fontFamily: fonts.regular,
  } as TextStyle,

  InputContainer: {
    height: inputHeight,
    borderBottomColor: colors.palette.transparent,
  } as ViewStyle,

  PhoneCode: {
    fontSize: 14,
    paddingHorizontal: 0,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey36,
    fontFamily: fonts.regular,
  } as TextStyle,

  PlaceholderContainer: {
    position: 'absolute'
  } as ViewStyle,

  InActiveTitleStyle: {
    position: 'absolute',
    left: 0,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey36,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  ActiveTitleStyle: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    position: 'absolute',
    left: 0,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  StaticText: {
    fontSize: 14,
  } as TextStyle,

  MobilePrefix: {
    position: 'absolute',
    left: -15,
    top: 4,
    justifyContent: 'center',
  } as ViewStyle,

  DescriptiveText: {
    marginTop: 2,
    margin: 0,
    fontSize: 10,
    color: colors.palette.grey90,
    fontFamily: fonts.regular,
  } as TextStyle,

  EyeIcon: {
    alignSelf: 'flex-end',
    marginRight: 12,
    marginBottom: 4,
    marginLeft: 12,
  } as ViewStyle,

  ErrorText: {
    marginTop: 2,
    marginLeft: 0,
    fontSize: 10,
    color: colors.palette.redFF,
    fontFamily: fonts.regular,
  } as TextStyle,

  AnimatedView: {
    flex: 1,
    alignSelf: 'flex-end',
  } as ViewStyle,

  HitSlop: {
    top: 15,
    right: 15,
    bottom: 15,
    left: 15,
  },

})
