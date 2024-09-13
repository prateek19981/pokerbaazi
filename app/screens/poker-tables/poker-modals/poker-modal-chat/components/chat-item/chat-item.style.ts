import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { MODAL_WIDTH } from '../../../constants'

const BALLOON_BORDER_RADIUS = 24
export const styles = StyleSheet.create({

  ChatMessageContainer: {
    flexDirection: 'row',
    marginVertical: 20,
    width: MODAL_WIDTH,
    paddingHorizontal: 10,
    alignItems: 'flex-start',
    justifyContent: 'flex-start'
  } as ViewStyle,

  ReplyChatImgContainer: {
    backgroundColor: colors.palette.whiteEA,
    position: 'absolute',
    left: 10,
    top: 20,
    borderRadius: 20,
    padding: 6,
    marginTop: 8
  } as ViewStyle,

  ReplyChatImg: {
    height: 20,
    width: 20
  },

  FlexReverse: {
    flexDirection: 'row-reverse'
  } as ViewStyle,

  AvatarStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    borderRadius: 30
  } as ImageStyle,

  BalloonOpponent: {
    minWidth: 150,
    maxWidth: MODAL_WIDTH - 70,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginLeft: 10,
    borderBottomRightRadius: BALLOON_BORDER_RADIUS,
    borderBottomLeftRadius: BALLOON_BORDER_RADIUS,
    borderTopLeftRadius: 0,
    borderTopRightRadius: BALLOON_BORDER_RADIUS,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    justifyContent: 'center'
  } as ViewStyle,

  BalloonSelf: {
    borderTopLeftRadius: BALLOON_BORDER_RADIUS,
    borderTopRightRadius: 0,
    marginRight: 10,
    backgroundColor: colors.palette.blueAFF
  } as ViewStyle,

  BalloonOpponentEmoji: {
    backgroundColor: colors.palette.transparent,
    alignItems: 'flex-start',
    paddingTop: 0,
    paddingHorizontal: 0
  } as ViewStyle,

  BalloonSelfEmoji: {
    alignItems: 'flex-end'
  } as ViewStyle,

  Emoji: {
    height: 60,
    width: 60,
    // backgroundColor: 'green',
    marginVertical: 8
  },

  UsernameText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold
  },

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  ChatText: {
    marginVertical: 2,
    fontSize: 14,
    color: colors.palette.white
  } as TextStyle,

  TagText: {
    color: colors.palette.orange05,
    fontFamily: fonts.medium
  } as TextStyle,

  AudioText: {
    paddingTop: 0
  },

  TimestampContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  TimeStamp: {
    fontSize: 9,
    color: colors.palette.white
  } as TextStyle

})
