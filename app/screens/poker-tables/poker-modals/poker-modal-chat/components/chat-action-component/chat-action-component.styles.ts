import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { MODAL_WIDTH } from '../../../constants'

const PADDING_TOP = 16
const PADDING_BOTTOM = Device.insetBottom || 16
const CONTAINER_INNER_HEIGHT = 44
const CONTAINER_FULL_INNER_HEIGHT = 440
export const CONTAINER_TOTAL_HEIGHT = CONTAINER_INNER_HEIGHT + PADDING_TOP + PADDING_BOTTOM
export const CONTAINER_FULL_TOTAL_HEIGHT = CONTAINER_FULL_INNER_HEIGHT + PADDING_TOP + PADDING_BOTTOM

export const styles = StyleSheet.create({
  MessageOptionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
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

  ChatActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    paddingHorizontal: 10,
    paddingBottom: PADDING_BOTTOM,
    paddingTop: PADDING_TOP,
    height: CONTAINER_TOTAL_HEIGHT,
  } as ViewStyle,

  InputContainer: {
    height: CONTAINER_INNER_HEIGHT,
    width: MODAL_WIDTH - 20,
    display: 'flex',
    flexDirection: 'row',
    flex: 1,
  } as ViewStyle,

  InputContainerGradient: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    borderRadius: CONTAINER_INNER_HEIGHT / 2,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 9,
  } as ViewStyle,

  AudioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  BinImage: {
    width: 40,
    height: 40,
  },

  SendButton: {
    height: 28,
    width: 28,
  },

  SendAudioImage: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },

  RowCentred: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  TagUserContainer: {
    marginLeft: 10,
  },

  TagText: {
    marginTop: -4,
    color: colors.palette.greyCC,
    fontSize: 16,
    fontFamily: fonts.regular,
  } as TextStyle,

  InputStyle: {
    flex: 1,
    paddingLeft: 9,
    paddingRight: 8,
    paddingVertical: 6,
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white,
    maxWidth: MODAL_WIDTH - 50,
    marginRight: 30,
  } as TextStyle,

  SendMsgIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 0,
  },

  StartRecordButtonContainer: {
    position: 'absolute',
    right: -2,
  },

  StartRecordButton: {
    width: 36,
    height: 36,
  },

  SendButtonContainer: {
    position: 'absolute',
    right: 2,
  },

  TimerText: {
    padding: 0,
    color: colors.palette.blue82,
    fontSize: 12,
    width: 55,
    textAlign: 'center',
  },
})
