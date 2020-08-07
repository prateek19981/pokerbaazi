
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const ModalStyles = StyleSheet.create({
  ModalStyle: {
    flex: 1,
    justifyContent: 'flex-end',
    margin: 0,
    backgroundColor: colors.palette.transparent,
    zIndex: 3,
  } as ViewStyle,
  ModalBackground: {
    flex: 1,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0
  },
  ModalContainer: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,
  ModalWrapper: {
    flex: 1,
  } as ViewStyle,
  CloseButtonContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    margin: 6,
    alignSelf: 'center',
  } as ViewStyle,
  HitSlop: {
    top: 20,
    bottom: 20,
    left: 50,
    right: 50,
  },
  ModalHeaderContainer: {
    height: 31,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  } as ViewStyle,

  ModalHeaderTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,

})
