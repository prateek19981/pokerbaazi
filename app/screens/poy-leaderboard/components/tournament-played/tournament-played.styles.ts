import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  TournamentPlayedContainer: {
    marginVertical: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.palette.black10,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.black10,
    shadowOffset: {
      width: 4,
      height: 4
    },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 4.5,
    paddingBottom: 20
  } as ViewStyle,

  CustomLottieView: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },

  CustomLottie: {
    width: 300,
    height: 300,
    position: 'absolute',
    bottom: 14,
    zIndex: 2
  },

  TournamentGradient: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    display: 'flex',
    alignItems: 'center'
  } as ViewStyle,

  TitleText: {
    marginBottom: 30,
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle,

  MessageText: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.black212,
    fontFamily: fonts.regular
  } as TextStyle,

  MessageTextMedium: {
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 2,
    fontFamily: fonts.medium,
    color: colors.palette.black212
  },

  MessageTextBox: {
    marginHorizontal: 25,
    marginTop: 16
  } as ViewStyle,

  MessageBoxView: {
    position: 'absolute'
    // bottom: -Device.screenWidth * 0.28,
  } as ViewStyle,

  MessageBox: {
    paddingHorizontal: 4,
    paddingVertical: 6,
    width: 320,
    height: 86
  } as ViewStyle
}))
