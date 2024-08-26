import { Device } from '@baazi-games/rn-utils-device'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH, POPUP_WIDTH } from '../../../constants.ts'

export const styles = StyleSheet.create({

  ModalSheetStyle: {
    zIndex: Z_INDEX_MODALS.CHAT + 1,
  } as ViewStyle,

  ListContentContainer: {
    backgroundColor: colors.modalContentBackgroundColorV2,
    borderRadius: 16
  } as ViewStyle,

  CloseOptionModal: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2,
    justifyContent: 'flex-end',
    paddingBottom: 20,
    paddingHorizontal: 25,
  } as ViewStyle,

  ChatPhrasesText: {
    fontSize: 14,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    textAlign: 'left',
    includeFontPadding: false,
  } as TextStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue01,
    height: 20,
    width: 20,
    marginRight: 24,
  } as ImageStyle,

  CheckBoxImage: {
    tintColor: colors.palette.grey57,
    height: 20,
    width: 20,
    marginRight: 24,
  } as ImageStyle,

  ChatOptionText: {
    marginLeft: 0,
  },

  ChatPhrasesTextWidth: {
    width: '90%',
  },

  TextAlign: {
    textAlign: 'left',
  } as TextStyle,

  SendChatLogo: {
    height: 16,
    width: 16,
  } as ViewStyle,

  ChatPhrasesSeparator: {
    borderBottomColor: colors.palette.grey3C,
    borderBottomWidth: 1,
  } as ViewStyle,

  ChatPhrasesFooter: {
    borderRadius: 15,
  } as ViewStyle,

  ChatPhrasesContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    alignItems: 'center',
    backgroundColor: colors.modalContentBackgroundColorV2,
    paddingRight: 12,
    paddingLeft: 10,
    justifyContent: 'space-between',
  } as ViewStyle,

  ChatOptionsBottomRadius: {
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  } as ViewStyle,

  ChatOptionsTopRadius: {
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  } as ViewStyle,

  UserListContainer: {
    justifyContent: 'flex-start',
  },

  UserListAvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    borderRadius: 32,
  },

  UserNameText: {
    marginLeft: 16,
  },
})
