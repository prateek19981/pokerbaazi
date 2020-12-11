import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  AddOnButton: {
    backgroundColor: colors.palette.green4E,
    height: 35,
    width: 115,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  AddOnButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  },

  BreakFE: {
    justifyContent: 'flex-end',
  },

  BreakCR: {
    justifyContent: 'center',
  },

  Colon: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  MR120: {
    marginBottom: 120,
  },

  MR150: {
    marginBottom: 150,
  },

  BreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
    marginTop: 8,
    justifyContent: 'center',
  },

  BreakLabel: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginLeft: 5,
    marginTop: 5,
  },

  TimerColon: {
    fontSize: 17,
    color: colors.palette.white,
    textAlign: 'center',
    marginLeft: 3,
  },

  BreakModal: {
    height: 84,
    width: 219,
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: colors.palette.transparent,
  },

  SVGLabel: {
    marginLeft: 3,
  },

  TimerLabel: {
    fontFamily: fonts.regular,
    fontSize: 29,
    textAlign: 'center',
    color: colors.palette.black,
    height: 39,
  },

  TimerContainer: {
    flex: 0.95,
    justifyContent: 'center',
    alignItems: 'center',
  },

  AddOnButtonContainer: {
    display: 'none',
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: Device.insetBottom + 12,
  },

  FlexRow: {
    flexDirection: 'row',
  },

  Modal: {
    justifyContent: 'center',
    alignItems: 'center',
  },

})
