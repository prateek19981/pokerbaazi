import { TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { palette } from '../../theme/palette'

export const loginInputStyles = StyleSheet.create({
  Wrapper: {
    height: 50,
    marginHorizontal: 10,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  TextInput: {
    flex: 1,
    paddingVertical: 0,
    fontSize: 14,
    height: 25,
    paddingHorizontal: 0,
    color: palette.grey_36,
  } as TextStyle,

  TitleStyle: {
    position: 'absolute',
    left: 0,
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
    marginHorizontal: 10,
    fontSize: 10,
    color: palette.grey_90,
  } as TextStyle,

  EyeIcon: {
    alignSelf: 'flex-end',
    marginRight: 12,
    marginBottom: 4,
    marginLeft: 12,
  } as ViewStyle,

  ErrorText: {
    marginHorizontal: 10,
    fontSize: 10,
    color: palette.red_FF,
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
