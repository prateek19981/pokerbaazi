import { TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({
  Wrapper: {
    backgroundColor: palette.white,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,
  TopContainer: {
    height: 90,
    backgroundColor: palette.blue_04,
  } as ViewStyle,
  InputContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: palette.white,
    borderRadius: 4,
    margin: 20,
    height: 42,
  } as ViewStyle,
  CouponInputText: {
    height: 40,
    width: 140,
    color: palette.grey_B1,
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 20,
    alignSelf: 'center',
  } as TextStyle,
  ApplyText: {
    position: 'absolute',
    right: 17,
    color: palette.blue_04,
    fontSize: 14,
    lineHeight: 17,
    alignSelf: 'center',
  } as TextStyle,
  TabsContainer: {
    height: 43,
    backgroundColor: palette.white,
    flex: 1,
  } as ViewStyle,
  TabsShadowContainer: {
    backgroundColor: palette.white,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,
})
