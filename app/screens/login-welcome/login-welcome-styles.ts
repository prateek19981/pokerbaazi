import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  Root: {
    flex: 1,
    backgroundColor: Color.GREY_FE,
  } as ViewStyle,

  ParentContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  } as ViewStyle,

  TopContainer: {
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  LogoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
  } as ViewStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,

  PokerBaaziText: {
    color: Color.GREY_47,
    fontSize: 21,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  IndiaKhelgaText: {
    color: Color.GREY_70,
    fontSize: 16,
    fontFamily: 'FiraSans-Italic',
    marginTop: 26,
  } as TextStyle,

  MiddleContainer: {
    flexGrow: 1,
    height: null,
    width: '100%',
    alignItems: 'center',
  } as ViewStyle,

  Gradient: {
    height: 48,
    zIndex: 100,
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  PlayerIcon: {
    resizeMode: 'contain',
    height: '66%',
    width: '100%',
    marginLeft: 10,
  } as ImageStyle,

  BottomContainer: {
    height: 120,
    position: 'absolute',
    bottom: 14,
    right: 0,
    left: 0,
    // backgroundColor: 'green',
  } as ViewStyle,

  ButtonStyle: {
    alignItems: 'center',
    backgroundColor: Color.BLUE_04,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 5,
  } as TextStyle,

  RegisterText: {
    color: Color.WHITE,
    fontSize: 16,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  ParentTextView: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  } as ViewStyle,

  FriendText: {
    fontSize: 13,
    color: Color.BLACK_27,
    marginLeft: 20,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  UserText: {
    fontSize: 13,
    color: Color.BLACK_27,
    marginRight: 20,
    fontFamily: 'FiraSans-Regular',
  } as TextStyle,

  CodeText: {
    fontSize: 14,
    color: Color.BLACK_27,
    marginLeft: 20,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  LoginText: {
    fontSize: 14,
    color: Color.BLACK_27,
    marginRight: 20,
    fontFamily: 'FiraSans-Medium',
  } as TextStyle,

  LoginContainer: {
    flex: 1,
    marginHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  } as ViewStyle,
  LoginTextOne: {
    fontSize: 13,
    fontFamily: 'FiraSans-Regular',
    color: '#575757',
  } as TextStyle,
  LoginTextTwo: {
    fontSize: 14,
    fontFamily: 'FiraSans-Medium',
    color: Color.BLACK_27,
  } as TextStyle,

  // logoContainer: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   marginTop: 50
  // },

  hitSlop: {
    top: 5,
    bottom: 5,
    right: 5,
    left: 5
  }
})
