import { TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { Color } from '../../utils/colors'

export default StyleSheet.create({
  Wrapper: {
    backgroundColor: Color.WHITE,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,
  TopContainer: {
    height: 90,
    backgroundColor: Color.BLUE_04,
  } as ViewStyle,
  InputContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Color.WHITE,
    borderRadius: 4,
    margin: 20,
    height: 42,
  } as ViewStyle,
  CouponInputText: {
    height: 40,
    width: 140,
    color: Color.GREY_B1,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: 'FiraSans-Regular',
    marginLeft: 20,
    alignSelf: 'center',
  } as TextStyle,
  ApplyText: {
    position: 'absolute',
    right: 17,
    color: Color.BLUE_04,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: 'FiraSans-Regular',
    alignSelf: 'center',
  } as TextStyle,
  TabsContainer: {
    height: 43,
    backgroundColor: Color.WHITE,
    flex: 1,
  } as ViewStyle,
  TabsShadowContainer: {
    backgroundColor: Color.WHITE,
    height: 43,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,
})
