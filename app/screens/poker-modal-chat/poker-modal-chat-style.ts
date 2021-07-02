import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

const chatContainerHeight = Device.isIOS ? 105 : 85

export const styles = StyleSheet.create({
  MainContainer: {
    width: Device.screenWidth * 0.8,
    backgroundColor: colors.palette.blue112,
    height: Device.screenHeight,
    paddingTop: 20,
  } as ViewStyle,

  ChatActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.black1C,
    paddingLeft: Device.horizontalScale(10),
    height: Device.isIOS ? 85 : 65,
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.CHAT
  } as ViewStyle,

  ChatActionIcon: {
    marginLeft: Device.horizontalScale(15),
  } as ViewStyle,

  FlatListContainerStyle: {
    justifyContent: 'flex-end',
    flex: 1,
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth * 0.8,
    alignSelf: 'flex-end',
  } as ViewStyle,

  FlatListItemContainer: {
    flexDirection: 'row',
    marginHorizontal: 10,
    marginVertical: 20,
  } as ViewStyle,

  ChatText: {
    paddingTop: 5,
    color: colors.palette.white,
  } as TextStyle,

  ModalSheetStyle: {
    width: Device.screenWidth * 0.8,
    height: Device.screenHeight - chatContainerHeight,
  }as ViewStyle,

  CloseOptionModal: {
    justifyContent: 'flex-end',
    height: Device.screenHeight - chatContainerHeight,
    paddingHorizontal: 25,
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    width: Device.horizontalScale(200),
    height: 40,
    borderRadius: 100,
    backgroundColor: colors.palette.grey2B,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 9,
  } as ViewStyle,

  InputStyle: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  BalloonOpponent: {
    width: 240,
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    marginLeft: 10,
    borderBottomRightRadius: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.palette.gray39,
  } as ViewStyle,

  AvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    marginTop: 30,
    borderRadius: 30,
  } as ImageStyle,

  ChatPhrasesSeparator: {
    borderBottomColor: colors.palette.white60,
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
    backgroundColor: colors.palette.blue012,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  } as ViewStyle,

  ChatPhrasesText: {
    fontSize: 14,
    color: colors.palette.white,
    lineHeight: 20,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false,
  } as TextStyle,

  SendChatLogo: {
    height: 16,
    width: 16,
  } as ViewStyle,

  SendButton: {
    height: 28,
    width: 28,
  } as ViewStyle,

  ChatPhrasesFooterContainer: {
    backgroundColor: colors.palette.blue012,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
  } as ViewStyle,

  ChatPhrasesFooterText: {
    fontSize: 14,
    color: colors.palette.white,
    lineHeight: 20,
    fontFamily: fonts.regular,
  } as TextStyle,

  ChatPhrasesFooterWrapper: {
    height: 63,
    justifyContent: 'flex-end',
  } as ViewStyle,

  ChatOptionsBottomRadius: {
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  } as ViewStyle,

  ChatOptionsTopRadius: {
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
  } as ViewStyle,

  TextAlign: {
    textAlign: 'left',
  } as TextStyle,

  CheckBoxImage: {
    tintColor: colors.palette.grey57,
    height: 20,
    width: 20,
    marginRight: 24,
  } as ImageStyle,

  CheckBoxActiveImage: {
    tintColor: colors.palette.blue01,
    height: 20,
    width: 20,
    marginRight: 24,
  } as ImageStyle,

  InvertedEmptyListComponent: {
    transform: [{ scaleY: -1 }],
  } as ViewStyle,

  TagText: {
    color: colors.palette.greyCC,
    marginLeft: 10,
    fontSize: 16,
    fontFamily: fonts.regular
  } as TextStyle,

  UserListAvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    borderRadius: 32,
  },

  UserNameText: {
    marginLeft: 16
  },

  UserListContainer: {
    justifyContent: 'flex-start',
  },

  ChatOptionText: {
    marginLeft: 0
  }
})
