import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'

const chatContainerHeight = Device.isIOS ? 105 : 85

export const styles = StyleSheet.create({
  FlexOne: {
    flex: 1,
  },
  MainContainer: {
    width: MODAL_WIDTH,
    backgroundColor: colors.palette.blue112,
    height: Device.screenHeight,
    paddingTop: 20,
  } as ViewStyle,

  ChatActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.black1C,
    paddingLeft: Device.horizontalScale(10),
    minHeight: Device.isIOS ? 85 : 65,
    maxHeight: Device.isIOS ? 135 : 115,
    paddingVertical: 10,
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.CHAT,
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
    width: MODAL_WIDTH,
    alignSelf: 'flex-end',
  } as ViewStyle,

  FlatListItemContainer: {
    flexDirection: 'row',
    marginHorizontal: 10,
    // marginVertical: 20,
  } as ViewStyle,

  ChatText: {
    paddingTop: 5,
    color: colors.palette.white,
  } as TextStyle,

  ModalSheetStyle: {
    width: Device.screenWidth * 0.8,
    height: Device.screenHeight - chatContainerHeight,
  } as ViewStyle,

  CloseOptionModal: {
    justifyContent: 'flex-end',
    height: Device.screenHeight - chatContainerHeight,
    paddingHorizontal: 25,
  } as ViewStyle,

  InputContainer: {
    // width: Device.horizontalScale(200),z/
    minHeight: 40,
    display: 'flex',
    flexDirection: 'row',
  } as ViewStyle,

  InputContainerGradient: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    borderRadius: 20,
    backgroundColor: colors.palette.grey2B,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 9,
  },

  InputStyle: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 6,
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
    maxWidth: Device.horizontalScale(230),
    marginRight: 30,
  } as TextStyle,

  ChatMessageBlock: {
    flexDirection: 'row',
    marginVertical: 20,
  },

  BalloonOpponent: {
    width: 240,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginLeft: 10,
    borderBottomRightRadius: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.palette.gray39,
    justifyContent: 'center',
  } as ViewStyle,

  SelfBalloon: {
    backgroundColor: colors.palette.blue,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 0,
  } as ViewStyle,

  FlexReverse: {
    flexDirection: 'row-reverse',
  },

  AudioMessage: {
    left: -8,
  },

  AudioText: {
    paddingTop: 0,
  },

  ReplyChatImg: {
    height: 20,
    width: 20,
    position: 'absolute',
  },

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
    backgroundColor: colors.palette.blue0F3,
    paddingRight: 12,
    paddingLeft: 10,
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

  ChatPhrasesTextWidth: {
    width: '90%',
  },

  SendChatLogo: {
    height: 16,
    width: 16,
  } as ViewStyle,

  SendButtonContainer: {
    position: 'absolute',
    right: 2,
  },

  SendButton: {
    height: 28,
    width: 28,
  },

  ChatPhrasesFooterContainer: {
    backgroundColor: colors.palette.blue53,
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
    fontSize: 16,
    fontFamily: fonts.regular,
  } as TextStyle,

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

  UserListContainer: {
    justifyContent: 'flex-start',
  },

  ChatOptionText: {
    marginLeft: 0,
  },

  ReplySection: {
    // position: 'absolute',
    // bottom: 0,
    display: 'none'
  },

  ChatBlock: {
    height: 84,
    display: 'none',
    backgroundColor: colors.palette.black00,
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 24
  },

  BlockSignImage: {
    height: 24,
    width: 24,
    marginHorizontal: 14
  },

  ChatBlockContainer: {
  },

  BlockTitle: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    marginBottom: 3
  },

  BlockDescription: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white,
  },

  ReplyContainer: {
    height: 48,
    backgroundColor: colors.palette.blue1C,
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 4,
    display: 'none',
  } as ViewStyle,

  ReplyInnerContainer: {
    borderLeftWidth: 1,
    borderLeftColor: colors.palette.blue09,
    paddingLeft: 10,
    width: '100%',
  } as ViewStyle,

  ReplyUserNameText: {
    fontSize: 10,
    marginBottom: 4,
    color: colors.palette.blue82,
    padding: 0,
  },

  ReplyMessageText: {
    fontSize: 10,
    color: colors.palette.greyCC,
    padding: 0,
    width: '80%',
  },

  Row: { flexDirection: 'row' },

  JustifyContentSB: {
    justifyContent: 'space-between',
  },

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  MessageOptionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    display: 'none',
  },

  MessageOptionBlock: { alignItems: 'center' },

  MessageOptionText: {
    color: colors.palette.greyCC,
    fontSize: 10,
  },
  MessageOptionIcon: {
    width: 33,
    height: 33,
  },

  RepliedContainer: {
    display: 'flex',
    marginTop: 7,
    marginBottom: 5,
  },

  GreyText: { color: colors.palette.greyCC },

  CircularWrapper: {
    position: 'relative',
    overflow: 'hidden',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MusicControlIcon: {
    height: 10,
    width: 10,
    resizeMode: 'contain',
  } as ImageStyle,

  MusicControlButton: {
    position: 'absolute',
    zIndex: 100,
    justifyContent: 'center',
    alignItems: 'center',
    width: 40,
    height: 40,
  } as ViewStyle,

  AnimatedProgress: {
    backgroundColor: colors.palette.white,
    borderRadius: 20,
  },

  TimerText: {
    padding: 0,
    color: colors.palette.blue82,
    fontSize: 12,
    width: Device.tableScale * 55,
    textAlign: 'center',
  },

  SendAudioImage: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  DurationContainer: {
    height: 16,
    width: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 16,
    marginLeft: 10,
  },

  DurationText: { fontSize: 10 },

  AudioContainer: {
    display: 'none',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  SendMsgIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 0,
  },

  AudioNoteSmallImg: {
    width: 20,
    height: 20,
  },

  WaveBar: {
    height: 1,
    width: Device.tableScale * 4,
    backgroundColor: colors.palette.blue82,
    marginHorizontal: 2,
  },

  BinImage: {
    width: 40,
    height: 40,
  },

  CopyOption: {
    display: 'none',
  },

  TagUserContainer: {
    marginLeft: 10,
  },

  StartRecordButtonContainer: {
    position: 'absolute',
    right: -2,
  },

  StartRecordButton: {
    width: 36,
    height: 36,
  },
})
