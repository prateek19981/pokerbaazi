import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../../app/theme'

export const inputComponentStyles = StyleSheet.create({
  Wrapper: {
    height: 50,
    marginHorizontal: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  TextInput: {
    borderBottomColor: colors.palette.transparent,
    paddingVertical: 0,
    fontSize: 14,
    height: 25,
    paddingHorizontal: 0,
    color: colors.palette.grey_36,
  } as TextStyle,

  inputStyle: {
    fontSize: 14,
    height: 25,
    paddingHorizontal: 0,
    color: colors.palette.grey_36,
  } as TextStyle,

  PhoneCode: {
    fontSize: 14,
    height: 19,
    paddingHorizontal: 0,
    color: colors.palette.grey_36,
  } as TextStyle,

  rowContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  TextInputContainer: {
    borderBottomColor: colors.palette.transparent,
    marginTop: -10,
  } as ViewStyle,

  PlaceholderContainer: {
    position: 'absolute'
  } as ViewStyle,

  InActiveTitleStyle: {
    position: 'absolute',
    left: 0,
    color: colors.palette.grey_36,
    fontSize: 14,
  } as TextStyle,

  ActiveTitleStyle: {
    color: colors.palette.blue_4A,
    position: 'absolute',
    left: 0,
    fontSize: 14,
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
    marginTop: -5,
    marginLeft: 0,
    fontSize: 10,
    color: colors.palette.grey_90,
  } as TextStyle,

  EyeIcon: {
    alignSelf: 'flex-end',
    marginRight: 12,
    marginBottom: 4,
    marginLeft: 12,
  } as ViewStyle,

  ErrorText: {
    marginTop: -5,
    marginLeft: 0,
    fontSize: 10,
    color: colors.palette.red_FF,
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
