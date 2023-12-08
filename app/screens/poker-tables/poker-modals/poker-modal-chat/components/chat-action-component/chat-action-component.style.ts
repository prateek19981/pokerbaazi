import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { MODAL_WIDTH } from '../../../constants'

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
    backgroundColor: colors.modalHeaderBackgroundColor,
    paddingLeft: 10,
    minHeight: Device.isIOS ? 85 : 65,
    maxHeight: Device.isIOS ? 135 : 115,
    paddingVertical: 10,
  } as ViewStyle,

  InputContainer: {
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
    fontFamily: fonts.regular,
    fontSize: 11,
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

  ChatActionIcon: {
    marginLeft: 10,
  } as ViewStyle,

  Row: { flexDirection: 'row' },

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
