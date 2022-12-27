import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    zIndex: Z_INDEX_MODALS.DEAL_LIST
  } as ViewStyle,

  Container: {
    width: Device.windowWidth,
    backgroundColor: colors.palette.black18,
    borderWidth: 2,
    borderColor: colors.palette.black4E
  } as ViewStyle,

  Header: {
    height: 53,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.DEAL_ACTION
  } as ViewStyle,

  TableHeaderContainer: {
    height: 30,
    flexDirection: 'row',
    backgroundColor: colors.palette.black46
  } as ViewStyle,

  FieldContainer: {
    height: 40,
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.palette.grey,
  } as ViewStyle,

  FieldCell: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  DoubleWidth: {
    flex: 2.5,
    alignItems: 'flex-start'
  } as ViewStyle,

  ButtonContainer: {
    marginBottom: 20,
    marginTop: 36,
    alignItems: 'center'
  } as ViewStyle,

  GlowButtonContainer: {
    flex: 0,
    height: 35,
    width: 150,
  } as ViewStyle,

  RejectButtonContainer: {
    alignItems: 'center'
  } as ViewStyle,

  ButtonReject: {
    borderRadius: 4,
    backgroundColor: colors.palette.redAE3,
    width: 115,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  RejectButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12
  } as TextStyle,

  DealInfoText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginTop: 5,
  } as ViewStyle,

  HeaderSpace: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginRight: 16
  } as ViewStyle,

  TimerContainer: {
    alignItems: 'flex-start',
    paddingLeft: 16
  } as ViewStyle,

  AnimatedBg: {
    width: '100%',
    position: 'absolute',
    top: 0,
    height: 40,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  MovementIconContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  MovementIcon: {
    height: 8,
    width: 8,
    marginRight: 4,
    display: 'none'
  } as ImageStyle,

  ProgressNumber: {
    color: colors.palette.white,
    fontSize: 18,
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
    padding: 0,
    includeFontPadding: false
  } as TextStyle,

  HeaderText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 23,
  } as TextStyle,

  QuestionMark: {
    color: colors.palette.white,
  },

  CheckIcon: {
    color: colors.palette.green48,
  },

  CrossIcon: {
    color: colors.palette.red4E,
  },

  TitleText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
  } as TextStyle,

  RowInfoText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 12,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
  } as TextStyle,

  H30: {
    height: 30
  }
})
