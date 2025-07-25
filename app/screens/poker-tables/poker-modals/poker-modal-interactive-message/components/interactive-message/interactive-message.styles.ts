import { StyleSheet, ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'
import { actionBottomPlacement } from '../../../constants'

const TIME_CONTAINER_HEIGHT = 22
const TIME_CONTAINER_WIDTH = TIME_CONTAINER_HEIGHT * 7.2

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    bottom: Device.screenHeight / 3,
    zIndex: Z_INDEX_MODALS.CHAT
  } as ViewStyle,

  HoleCardsRevealInfoContainer: {
    bottom: actionBottomPlacement
  } as ViewStyle,

  InteractiveMessageContainer: {
    minWidth: '90%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 9
  } as ViewStyle,

  HoleCardsMessageContainer: {
    paddingVertical: 20
  } as ViewStyle,

  MessageText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  MessageTextWithTime: {
    marginTop: 5
  } as TextStyle,

  TimeInfoContainer: {
    position: 'absolute',
    flexDirection: 'row',
    height: TIME_CONTAINER_HEIGHT,
    minWidth: TIME_CONTAINER_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    top: -TIME_CONTAINER_HEIGHT / 1.7,
    zIndex: Z_INDEX_MODALS.CHAT + 1
  } as ImageStyle,

  RitInfo: {
    height: 14,
    width: 14,
    left: -3
  } as ImageStyle,

  TimeLeft: {
    fontFamily: fonts.semibold,
    color: colors.palette.green48,
    fontSize: 11
  } as TextStyle,

  TimeLeftRIT: {
    right: -3
  } as TextStyle,

  TimeLeftWarning: {
    color: colors.palette.yellow0B
  } as TextStyle,

  TimeLeftHazard: {
    color: colors.palette.red
  } as TextStyle

})
