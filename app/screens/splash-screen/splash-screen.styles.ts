import { ImageStyle, TextStyle, ViewStyle, Dimensions, StyleSheet } from 'react-native'
const win = Dimensions.get('window')

const absolute = {
  position: 'absolute',
  justifyContent: 'center',
  bottom: 0,
  left: 0,
  right: 0,
  top: 0,
}

export const color = {
  // PURPLE_F0: '#F0EFF4',
  // GREY_AD: '#ADADAD',
  WHITE: '#ffffff',
  BLACK: '#000000',
  BLACK_30: '#303030',
  CYAN_07: '#0C7BE3',
  CYAN_38: '#38ABFF',
  GREY_48: '#48484A',
  GREY_47: '#474747',
  GREY_70: '#707070',
}

const paddingTop = (win.height / 2 - 100)

export const styles = StyleSheet.create({
  paddingTop,
  Wrapper: {
    backgroundColor: color.WHITE,
    flex: 1,
    ...absolute,
  } as ViewStyle,
  Container: {
    alignItems: 'center',
    ...absolute,
  },
  Button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.CYAN_07,
    borderRadius: 4,
    shadowColor: color.BLACK,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 10,
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 10,
  },
  ButtonText: {
    // color: '#83DAEA',
    color: color.WHITE,
    fontSize: 16,
  },
  ConfirmButton: {
    position: 'absolute',
    top: 210
  },
  Logo: {
    height: 100,
    width: 100,
  } as ViewStyle,
  Title: {
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 140,
  } as ViewStyle,
  Progress: {
    position: 'absolute',
    top: 200,
  } as ViewStyle,
  Carousel: {
    position: 'absolute',
    top: 240,
  } as ViewStyle,
  logoText: {
    fontSize: 24,
    color: color.GREY_47,
    lineHeight: 36,
  } as TextStyle,
  logoSuperscriptText: {
    fontSize: 8,
    color: color.GREY_47,
    lineHeight: 12,
  } as TextStyle,
  BGContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,
  BGImage: {
    width: win.width,
    height: 642 * (win.width / 563),
  } as ImageStyle,
  FooterContainer: {
    height: 80,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 15
  } as ViewStyle,
  FooterText: {
    fontSize: 8,
    lineHeight: 9,
    fontFamily: 'FiraSans-Regular',
    color: color.GREY_47,
  } as TextStyle,
  PokerText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'FiraSans-Regular',
    color: color.GREY_70,
    overflow: 'visible'
  } as TextStyle,
  PokerDarkerText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'FiraSans-Bold',
    color: color.BLACK_30,
    overflow: 'visible'
  } as TextStyle,
})
