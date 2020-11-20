import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  MainContainer: {
    width: Device.screenWidth * 0.8,
    backgroundColor: colors.palette.blue112,
    height: Device.screenHeight,
    paddingTop: 20 * Device.tableScale,
  } as ViewStyle,

  BottomView: {
    width: '100%',
    height: 90 * Device.tableScale,
    paddingTop: 18 * Device.tableScale,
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
    marginBottom: 100 * Device.tableScale,
  } as ViewStyle,

  FlatListItemContainer: {
    flexDirection: 'row',
    marginLeft: 10 * Device.tableScale,
    marginRight: 10 * Device.tableScale,
    marginTop: 20 * Device.tableScale,
    marginBottom: 20 * Device.tableScale,
  } as ViewStyle,

  OpponentChatContainer: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  ChatText: {
    paddingTop: 5 * Device.tableScale,
    color: colors.palette.white,
  } as TextStyle,

  ChatPhrasesModal: {
    marginBottom: -120 * Device.tableScale
  } as ViewStyle,

  CloseOptionModal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  InputContainer: {
    flexDirection: 'row',
    width: Device.horizontalScale(200),
    height: 40 * Device.tableScale,
    borderRadius: 100 * Device.tableScale,
    backgroundColor: colors.palette.grey2B,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 9 * Device.tableScale,
  } as ViewStyle,

  InputStyle: {
    flex: 1,
    paddingHorizontal: 16 * Device.tableScale,
    fontFamily: fonts.regular,
    fontSize: 12 * Device.tableScale,
    color: colors.palette.white,
  } as TextStyle,

  BalloonSelf: {
    width: 240 * Device.tableScale,
    paddingHorizontal: 15 * Device.tableScale,
    paddingTop: 10 * Device.tableScale,
    paddingBottom: 15 * Device.tableScale,
    marginLeft: 10 * Device.tableScale,
    borderBottomRightRadius: 15 * Device.tableScale,
    borderTopLeftRadius: 15 * Device.tableScale,
    borderTopRightRadius: 15 * Device.tableScale,
  },

  AvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30 * Device.tableScale,
    height: 30 * Device.tableScale,
    marginTop: 30 * Device.tableScale,
    borderRadius: 30 * Device.tableScale,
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
    left: -20 * Device.tableScale,
  },

  ChatPhrasesSeparator: {
    borderBottomColor: colors.palette.white60,
    borderBottomWidth: 1,
  },

  ChatPhrasesFooter: {
    borderRadius: 13 * Device.tableScale,
    marginHorizontal: 25 * Device.tableScale,
    marginBottom: 80 * Device.tableScale,
  },

  ChatPhrasesFlatList: {
    borderRadius: 13 * Device.tableScale,
    marginHorizontal: 25 * Device.tableScale,
  },

  ChatPhrasesContainer: {
    flex: 1,
    flexDirection: 'row',
    height: 50 * Device.tableScale,
    alignItems: 'center',
    backgroundColor: colors.palette.black46,
  },

  ChatPhrasesText: {
    marginLeft: 20 * Device.tableScale,
    flex: 1,
    fontSize: 14 * Device.tableScale,
    color: colors.palette.white,
    lineHeight: 20 * Device.tableScale,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },

  SendChatLogo: {
    flex: 0.5,
    marginRight: 31 * Device.tableScale,
  },

  ChatPhrasesFooterContainer: {
    backgroundColor: colors.palette.black46,
    height: 50 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 13 * Device.tableScale,
  },

  ChatPhrasesFooterText: {
    fontSize: 14 * Device.tableScale,
    color: colors.palette.white,
    lineHeight: 20 * Device.tableScale,
    fontFamily: fonts.regular,
  },

  ChatPhrasesFooterWrapper: {
    height: 63 * Device.tableScale,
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
