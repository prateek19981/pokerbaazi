import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view-tutorial/poker-table-view-tutorial.config'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: 0,
    alignItems: 'center',
    backgroundColor: colors.palette.black55,
    zIndex: Z_INDEX_MODALS.COMMON_MODAL
  } as ViewStyle,

  ModalContainer: {
    justifyContent: "center"
  },

  UpperContainer: {
    width: Device.screenWidth - 50,
    padding: 18,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: 'center',
    backgroundColor: colors.palette.black13,
  },

  CloseButtonContainer: {
    padding: 3,
    paddingRight: 0,
    alignSelf: 'flex-end',
  },

  CloseButton: {
    height: 15,
    width: 15,
    alignSelf: 'flex-end',
  } as ImageStyle,

  QuitText: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.regular,
  },

  WatchTips: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 20,
    color: colors.palette.white70,
    fontFamily: fonts.regular,
  },

  LowerContainer: {
    paddingTop: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: colors.palette.black13,
  },

  ButtonContainer: {
    backgroundColor: colors.palette.black46,
    width: 140,
    height: 46,
    paddingVertical: 12,
    marginHorizontal: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center'
  } as ViewStyle,

  ButtonContainerSkip: {
    backgroundColor: colors.palette.redAE3,
  } as ViewStyle,

  ButtonContainerResume: {
    backgroundColor: colors.palette.green04,
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 15,
    fontFamily: fonts.regular,
  },

})
