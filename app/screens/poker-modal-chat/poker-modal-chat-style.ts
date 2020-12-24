import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    width: Device.screenWidth * 0.8,
    backgroundColor: colors.palette.blue112,
    height: Device.screenHeight,
    paddingTop: 20,
  } as ViewStyle,

  BottomView: {
    width: '100%',
    height: 90,
    paddingTop: 18,
    paddingLeft: Device.horizontalScale(10),
    backgroundColor: colors.palette.black1C,
    position: 'absolute',
    bottom: 0,
  } as ViewStyle,

  ChatActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  ChatActionIcon: {
    marginLeft: Device.horizontalScale(15),
  } as ViewStyle,

  ModalContainer: {
    height: Device.screenHeight,
    width: Device.screenWidth * 0.8,
    alignSelf: 'flex-end',
  } as ViewStyle,

  FlatList: {
    marginBottom: 100,
  } as ViewStyle,

  FlatListItemContainer: {
    flexDirection: 'row',
    marginLeft: 10,
    marginRight: 10,
    marginTop: 20,
    marginBottom: 20,
  } as ViewStyle,

  OpponentChatContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  ChatText: {
    paddingTop: 5,
    color: colors.palette.white,
  } as TextStyle,

  ChatPhrasesModal: {
    marginBottom: -120
  } as ViewStyle,

  CloseOptionModal: {
    justifyContent: 'flex-end',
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
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  BalloonSelf: {
    width: 240,
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    marginRight: 10,
    borderBottomLeftRadius: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.palette.blue,
  },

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
  },

  AvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    marginTop: 30,
    borderRadius: 30,
  },

  ArrowContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },

  ArrowLeftContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  ArrowLeft: {
    left: -20,
  },

  ChatPhrasesSeparator: {
    borderBottomColor: colors.palette.white60,
    borderBottomWidth: 1,
  },

  ChatPhrasesFooter: {
    borderRadius: 13,
    marginHorizontal: 25,
    marginBottom: 80,
  },

  ChatPhrasesFlatList: {
    borderRadius: 13,
    marginHorizontal: 25,
  },

  ChatPhrasesContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    alignItems: 'center',
    backgroundColor: colors.palette.black46,
  },

  ChatPhrasesText: {
    marginLeft: 20,
    flex: 1,
    fontSize: 14,
    color: colors.palette.white,
    lineHeight: 20,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },

  SendChatLogo: {
    flex: 0.5,
    marginRight: 31,
  },

  ChatPhrasesFooterContainer: {
    backgroundColor: colors.palette.black46,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13,
  },

  ChatPhrasesFooterText: {
    fontSize: 14,
    color: colors.palette.white,
    lineHeight: 20,
    fontFamily: fonts.regular,
  },

  ChatPhrasesFooterWrapper: {
    height: 63,
    justifyContent: 'flex-end',
  },

  ChatOptionsRadius: {
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
  },

  TextAlign: {
    textAlign: 'left',
  },
})
