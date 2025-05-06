import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { Device } from '@utils'
import { colors, fonts } from '@theme'

import { CONTAINER_TOTAL_HEIGHT as CHAT_ACTION_HEIGHT } from '../chat-action-component/chat-action-component.styles'

export const EXPAND_BUTTON_WIDTH = 46
export const EXPAND_BUTTON_HEIGHT = 40
export const CHAT_PHRASES_MIN_HEIGHT = 70
export const CHAT_PHRASES_EXPAND_BUTTON_HEIGHT = 24
export const HEIGHT_SNAP_POINTS = [-300, 0]

export const styles = StyleSheet.create({
  BackDrop: {
    width: '100%',
    height: Device.screenHeight,
    position: 'absolute',
    bottom: CHAT_ACTION_HEIGHT
  } as ViewStyle,

  Container: {
    width: '100%',
    position: 'absolute',
    bottom: CHAT_ACTION_HEIGHT,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  ExpandButton: {
    position: 'absolute',
    height: EXPAND_BUTTON_HEIGHT,
    width: EXPAND_BUTTON_WIDTH,
    top: -EXPAND_BUTTON_HEIGHT / 2,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    zIndex: 99
  } as ViewStyle,

  ExpandIcon: {
    color: colors.palette.white
  } as ViewStyle,

  ListContainer: {
    marginTop: 20
  } as ViewStyle,

  ListContentContainer: {
    paddingHorizontal: 6,
    paddingBottom: 10
  } as ViewStyle,

  ChatItemContainerParent: {
    alignItems: 'flex-start'
  } as ViewStyle,

  ChatItemContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4
  } as ViewStyle,

  ChatItemVertical: {
    marginVertical: 8
  } as ViewStyle,

  ChatItemText: {
    color: colors.palette.white,
    fontSize: 14,
    letterSpacing: 0.5,
    fontFamily: fonts.medium
  } as TextStyle
})
