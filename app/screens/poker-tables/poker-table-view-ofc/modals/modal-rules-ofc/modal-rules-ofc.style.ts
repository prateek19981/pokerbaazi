import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../../../poker-modals/constants'

export const OFC_RULES_MODAL_HEIGHT = Math.max(Device.screenHeight / 1.4, 500)

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.COMMON_MODAL,
    alignItems: 'center',
  } as ViewStyle,

  Container: {
    backgroundColor: colors.modalBackgroundColor,
    width: POPUP_WIDTH,
    height: OFC_RULES_MODAL_HEIGHT,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  } as ViewStyle,

  ModalContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Header: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    alignItems: 'center',
    backgroundColor: colors.modalHeaderBackgroundColor
  } as ViewStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 10,
    lineHeight: 24,
    includeFontPadding: false
  } as TextStyle,

  TabContainer: {
    flexDirection: 'row',
    height: 43,
    backgroundColor: colors.modalHeaderBackgroundColor,
  },

  Tabs: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  TabItems: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  },

  BlueBarView: {
    backgroundColor: colors.palette.blueE7,
    width: 53,
    height: 3,
    position: 'absolute',
    bottom: 0,
  },

  TabComponentContainer: {
    marginTop: 8,
    alignItems: 'center',
  },

  TabComponent: {
    flexDirection: 'row',
    overflow: 'hidden'
  },

})
