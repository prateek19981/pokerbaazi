import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../theme'

export const amountInputStyles = StyleSheet.create({
  PasswordIcon: {
    top: 15,
    right: 15,
    bottom: 15,
    left: 15,
  },
  Row: {
    flexDirection: 'row',
  },
  PlaceholderContainer: {
    position: 'absolute',
  },
  AnimatedView: {
    flex: 1,
    alignSelf: 'flex-end',
  } as ViewStyle,

  DescriptiveText: {
    fontFamily: fonts.regular,
    marginHorizontal: 10,
    fontSize: 10,
    color: colors.palette.grey_90,
  } as TextStyle,

  ErrorText: {
    fontFamily: fonts.regular,
    marginHorizontal: 10,
    fontSize: 10,
    color: colors.palette.red_FF,
  } as TextStyle,

  EyeIcon: {
    alignSelf: 'flex-end',
    marginRight: 12,
    marginBottom: 4,
    marginLeft: 12,
  } as ViewStyle,

  MobilePrefix: {
    flex: 0.05,
    justifyContent: 'center',
  } as ViewStyle,

  StaticText: {
    fontFamily: fonts.regular,
    fontSize: 22,
    lineHeight: 30,
  } as TextStyle,
  TextInput: {
    fontFamily: fonts.regular,
    paddingVertical: 0,
    fontSize: 22,
    height: 30,
    paddingHorizontal: 0,
    color: colors.palette.blue_04,
    flex: 1,
  } as TextStyle,
  GreyText: {
    color: colors.palette.grey_B3,
  },
  BlueText: {
    color: colors.palette.blue_4A,
  },
  TitleStyle: {
    position: 'absolute',
    fontFamily: fonts.regular,
    left: 0,
    fontSize: 22,
  } as TextStyle,
  Wrapper: {
    height: 50,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,
})
