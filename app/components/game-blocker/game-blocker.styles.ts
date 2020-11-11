import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    // position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    // paddingTop: '25%',
    alignItems: 'center',
    // backgroundColor: colors.palette.black50,
    zIndex: 2,
  } as ViewStyle,

  RowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  LoadingText: {
    width: '80%',
    fontSize: 16,
    color: colors.palette.white,
    marginTop: 20,
    textAlign: 'center',
  } as TextStyle,

  PokerBaaziImage: {
    height: 63,
    width: 72,
  } as ImageStyle,
  Modal: {
    justifyContent: 'center',
    flex: 1,
    backgroundColor: colors.palette.black,
  },
  ButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  Button: {
    margin: 10,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 10,
    paddingRight: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  }
})
