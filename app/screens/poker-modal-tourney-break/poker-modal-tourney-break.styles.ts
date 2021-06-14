import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  BreakFE: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  BreakCR: {
    justifyContent: 'center',
  } as ViewStyle,

  Colon: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  MR120: {
    marginBottom: 120,
  } as ViewStyle,

  MR150: {
    marginBottom: 150,
  } as ViewStyle,

  BreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    marginTop: 8,
    justifyContent: 'center',
  } as ViewStyle,

  BreakLabel: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginLeft: 5,
    marginTop: 5,
    padding: 0,
    height: 13
  } as TextStyle,

  TimerColon: {
    fontSize: 17,
    color: colors.palette.white,
    textAlign: 'center',
    marginLeft: 3,
  } as TextStyle,

  BreakModal: {
    height: 84,
    width: 219,
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  SVGLabel: {
    marginLeft: 3,
  } as ViewStyle,

  TimerLabel: {
    fontFamily: fonts.regular,
    fontSize: 29,
    textAlign: 'center',
    color: colors.palette.black,
    height: 39,
    padding: 0,
  } as TextStyle,

  TimerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 77,
    width: 219,
    backgroundColor: colors.palette.blue3B,
    borderRadius: 8,
    borderBottomWidth: 3,
    borderColor: colors.palette.black00,
  } as ViewStyle,

  FlexRow: {
    flexDirection: 'row',
  } as ViewStyle,

  Modal: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ModalContainer: {
    display: 'none',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 110,
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: Z_INDEX_MODALS.TOURNEY_BREAK
  } as ViewStyle,

  ModalBackdropContainer: {
    height: 84,
    width: 219,
  } as ViewStyle

})
