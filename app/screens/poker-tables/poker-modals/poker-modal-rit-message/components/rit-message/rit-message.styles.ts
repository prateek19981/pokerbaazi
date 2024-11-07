import { StyleSheet, ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../../../poker-table-view/poker-table-view.config'

const TIME_CONTAINER_HEIGHT = 20
const TIME_CONTAINER_WIDTH = TIME_CONTAINER_HEIGHT * 7.2

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: Device.screenHeight / 3,
    zIndex: Z_INDEX_BLOCKS.COMMON_MODAL
  } as ViewStyle,

  RitMessageContainer: {
    minWidth: '80%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8
  } as ViewStyle,

  MessageText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle,

  TimeInfoContainer: {
    position: 'absolute',
    flexDirection: 'row',
    height: TIME_CONTAINER_HEIGHT,
    width: TIME_CONTAINER_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    top: -TIME_CONTAINER_HEIGHT / 1.7,
    zIndex: Z_INDEX_BLOCKS.COMMON_MODAL + 1
  } as ImageStyle,

  TimeLeft: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 10
  } as TextStyle

})
