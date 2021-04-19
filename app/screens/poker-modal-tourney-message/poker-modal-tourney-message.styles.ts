import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    height: 77,
    width: 219,
    backgroundColor: colors.palette.blue3B,
    borderRadius: 8,
    borderBottomWidth: 3,
    borderColor: colors.palette.black00,
  } as ViewStyle,

  HeaderContainer: {
    display: 'none',
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 25,
    top: 0,
    // bottom: 0,
    left: 0,
    right: 0,
  } as ViewStyle,

  HeaderLabel: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginLeft: 9,
    padding: 0
  } as TextStyle,

  Message: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 13,
    textAlign: 'center',
    marginHorizontal: 14,
  } as TextStyle,

  MessageContainer: {
    // height: 90,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MessageIcon: {
    height: 33,
    width: 33,
    display: 'none'
  },

  HandStartIcon: {
    display: 'flex'
  },

  HeaderLabelContainer: {
    flex: 0.9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CrossIconContainer: {
    flex: 0.1,
    justifyContent: 'flex-end',
    flexDirection: 'row',
    marginRight: 4,
    display: 'none'
  } as ViewStyle,

  ModalBackdropContainer: {
    height: 84,
    width: 219,
    zIndex: 9
  } as ViewStyle,

  ModalContainer: {
    display: 'none',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 110,
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Icon: {
    display: 'none'
  }

})
