import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../screens/poker-tables/poker-modals/constants'

export const styles = StyleSheet.create({
  Container: {
    display: 'none',
    zIndex: 10,
    height: '100%',
    width: '100%',
    elevation: 5,
    overflow: 'hidden',
  } as ViewStyle,

  ContainerOpacity: {
    opacity: 1
  } as ViewStyle,

  SubContainer: {
    height: '100%',
    justifyContent: 'center',
    transform: [{ translateY: 0 }]
  } as ViewStyle,

  ModalBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    width: '100%',
  } as ViewStyle,

  CloseButtonContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    margin: 6,
    alignSelf: 'center',
  } as ViewStyle,

  ModalHeaderBorder: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    overflow: 'hidden',
  } as ViewStyle,

  ModalHeaderRoundBorder: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  } as ViewStyle,

  ModalHeaderContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ModalHeaderTitle: {
    fontSize: 16,
    color: colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,

  LoaderContainer: {
    display: 'none',
    position: 'relative',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: MODAL_WIDTH,
    backgroundColor: colors.palette.black2F,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

})
