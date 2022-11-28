import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  ChatMessageBlock: {
    flexDirection: 'row',
    marginVertical: 20,
  },

  ReplyChatImg: {
    height: 20,
    width: 20,
    position: 'absolute',
  },

  FlatListItemContainer: {
    flexDirection: 'row',
    marginHorizontal: 10,
    // marginVertical: 20,
  } as ViewStyle,

  FlexReverse: {
    flexDirection: 'row-reverse',
  },

  AvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    marginTop: 30,
    borderRadius: 30,
  } as ImageStyle,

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

  GreyText: { color: colors.palette.greyCC },

  ReplyContainer: {
    height: 48,
    backgroundColor: colors.palette.blue1C,
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 4,
    display: 'none',
  } as ViewStyle,

  RepliedContainer: {
    display: 'flex',
    marginTop: 7,
    marginBottom: 5,
  },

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

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ChatText: {
    paddingTop: 5,
    color: colors.palette.white,
  } as TextStyle,

  AudioText: {
    paddingTop: 0,
  },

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

  AudioMessage: {
    left: -8,
  },

  AudioNoteSmallImg: {
    width: 20,
    height: 20,
  },

})
