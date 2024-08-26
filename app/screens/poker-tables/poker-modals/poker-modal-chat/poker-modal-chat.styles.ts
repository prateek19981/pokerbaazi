import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { MODAL_WIDTH } from '../constants'
import { CONTAINER_TOTAL_HEIGHT as CHAT_ACTION_HEIGHT } from './components/chat-action-component/chat-action-component.styles'
import { CHAT_PHRASES_EXPAND_BUTTON_HEIGHT, CHAT_PHRASES_MIN_HEIGHT } from './components/chat-templates/chat-templates.styles'

export const styles = StyleSheet.create({
  ChatContentContainer: {
    paddingBottom: CHAT_ACTION_HEIGHT,
  } as ViewStyle,

  ChatContentContainerChatPhrases: {
    paddingTop: CHAT_PHRASES_MIN_HEIGHT + CHAT_PHRASES_EXPAND_BUTTON_HEIGHT,
  } as ViewStyle,

  FlexOne: {
    flex: 1,
  } as ViewStyle,

  MainContainer: {
    width: MODAL_WIDTH,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    height: Device.screenHeight,
  } as ViewStyle,

  Modal: {
    zIndex: Z_INDEX_MODALS.CHAT,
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

  SelfBalloon: {
    backgroundColor: colors.palette.blue,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 0,
  } as ViewStyle,

  ReplySection: {
    display: 'flex'
  } as ViewStyle,

  Row: { flexDirection: 'row' },

  AnimatedProgress: {
    backgroundColor: colors.palette.white,
    borderRadius: 20,
  },

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  MutedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.red9B2,
    paddingVertical: 10,
    paddingHorizontal: 10,
  } as ViewStyle,

  MutedContainerChatPhrases: {
    paddingBottom: CHAT_PHRASES_MIN_HEIGHT + CHAT_PHRASES_EXPAND_BUTTON_HEIGHT + 4,
  } as ViewStyle,

  MutedIconContainer: {
    marginRight: 12,
    width: 26,
    height: 26,
    borderRadius: 26 / 2,
    borderWidth: 2,
    borderColor: colors.palette.white,
    backgroundColor: colors.palette.redC5T80,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  MutedIconTextStyle: {
    color: colors.palette.white,
    fontSize: 18,
    fontFamily: fonts.bold,
  } as TextStyle,

  MutedTextStyle: {
    flex: 1,
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
  } as TextStyle
})
