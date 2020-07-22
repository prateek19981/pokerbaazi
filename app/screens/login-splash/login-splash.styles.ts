import {ImageStyle, StyleSheet, TextStyle, ViewStyle} from 'react-native'
import {Color} from '../../../utils/colors'

export default StyleSheet.create({
  FooterContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 15
  } as ViewStyle,

  FooterText: {
    fontSize: 8,
    lineHeight: 9,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_47,
  } as TextStyle,

  LogoContainer: {
    flex: 3,
    justifyContent: 'center',
    width: '100%'
  } as ViewStyle,

  MiddleContainer: {
    flex: 4,
    margin: '-12%',
    justifyContent: 'center',
  } as ViewStyle,

  PokerDarkerText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'FiraSans-Bold',
    color: Color.BLACK_30,
    overflow: 'visible'
  } as TextStyle,

  PokerText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: 'FiraSans-Regular',
    color: Color.GREY_70,
    overflow: 'visible'
  } as TextStyle,

  Wrapper: {
    backgroundColor: Color.WHITE,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  bgImage: {
    position: 'absolute',
    left: 30,
    top: '-10%',
    width: '90%',
    height: '90%',
  } as ImageStyle,

  certifiedLogoChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  certifiedLogoContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%'
  },

  certifiedTextContainer: {
    alignSelf: 'center',
    marginTop: 10
  },

  cleanGameplayIconChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  cleanGameplayIconContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%'
  },

  cleanGameplayTextContainer: {
    alignSelf: 'center',
    marginTop: 10
  },

  fastWithdrawelIconChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  fastWithdrawelIconContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%'
  },

  fastWithdrawelTextContainer: {
    alignSelf: 'center',
    marginTop: 10
  },

  flexDirectionRow: {
    flexDirection: 'row'
  },

  logo: {
    alignSelf: 'center'
  },

  logoSuperscriptText: {
    fontSize: 8,
    color: Color.GREY_47,
    lineHeight: 12,
  } as TextStyle,

  logoText: {
    fontSize: 24,
    color: Color.GREY_47,
    lineHeight: 36,
  } as TextStyle,

  logoTextChildContainer: {
    alignSelf: 'center',
    flexDirection: 'row',
    width: '100%'
  },

  logoTextContainer: {
    alignSelf: 'center',
    justifyContent: 'center'
  },

  pokerTextContainer: {
    alignSelf: 'center',
    justifyContent: 'center'
  },

  secureAppIconChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  secureAppIconContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%'
  },

  secureAppTextContainer: {
    alignSelf: 'center',
    marginTop: 10
  }
})
