import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view-new/poker-table-view-new.config'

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
    backgroundColor: colors.palette.blue969,
    padding: 18,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    alignItems: 'center'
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
    paddingTop: 15,
    paddingBottom: 10,
    color: colors.palette.white70,
    fontFamily: fonts.regular,
  },

  LowerContainer: {
    paddingTop: 20,
    paddingBottom: 25,
    paddingHorizontal: 28,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: colors.palette.blue232,
    alignItems: 'center'
  },

  ButtonContainer: {
    paddingVertical: 12,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    backgroundColor: colors.palette.blue18B,
  },

  ContinueLaterText: {
    color: colors.palette.whiteD3,
    fontSize: 18,
    fontFamily: fonts.regular,
    paddingTop: 18,
  },

  TakeMeBackText: {
    color: colors.palette.whiteD3,
    fontSize: 18,
    fontFamily: fonts.regular,
  }

})
