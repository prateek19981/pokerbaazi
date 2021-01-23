import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FooterContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 15,
  } as ViewStyle,

  FooterText: {
    fontSize: 8,
    fontFamily: fonts.regular,
    lineHeight: 9,
    color: colors.palette.grey47,
  } as TextStyle,

  LogoContainer: {
    flex: 3,
    justifyContent: 'center',
    width: '100%',
  } as ViewStyle,

  MiddleContainer: {
    flex: 4,
    margin: '-12%',
    justifyContent: 'center',
  } as ViewStyle,

  PokerDarkerText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.black30,
    overflow: 'visible',
  } as TextStyle,

  PokerText: {
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.regular,
    color: colors.palette.grey70,
    overflow: 'visible',
  } as TextStyle,

  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  BgImage: {
    position: 'absolute',
    left: 30,
    top: '-10%',
    width: '90%',
    height: '90%',
  } as ImageStyle,

  CertifiedLogoChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  CertifiedLogoContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%',
  },

  CertifiedTextContainer: {
    alignSelf: 'center',
    marginTop: 10,
  },

  CleanGameplayIconChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  CleanGameplayIconContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%',
  },

  CleanGameplayTextContainer: {
    alignSelf: 'center',
    marginTop: 10,
  },

  FastWithdrawelIconChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  FastWithdrawelIconContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%',
  },

  FastWithdrawelTextContainer: {
    alignSelf: 'center',
    marginTop: 10,
  },

  FlexDirectionRow: {
    flexDirection: 'row',
  },

  Logo: {
    alignSelf: 'center',
    height: 144,
    width: 144,
  },

  LogoSuperscriptText: {
    fontSize: 8,
    color: colors.palette.grey47,
    lineHeight: 12,
  } as TextStyle,

  LogoText: {
    fontSize: 24,
    color: colors.palette.grey47,
    lineHeight: 36,
  } as TextStyle,

  LogoTextChildContainer: {
    alignSelf: 'center',
    flexDirection: 'row',
    width: '100%',
  },

  LogoTextContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
  },

  PokerTextContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
  },

  SecureAppIconChildContainer: {
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: '25%',
    width: '80%',
  },

  SecureAppIconContainer: {
    flex: 1,
    justifyContent: 'center',
    marginTop: '3%',
    paddingHorizontal: '2%',
  },

  SecureAppTextContainer: {
    alignSelf: 'center',
    marginTop: 10,
  },
})
