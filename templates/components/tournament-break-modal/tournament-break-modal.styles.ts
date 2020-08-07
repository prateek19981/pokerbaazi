import { StyleSheet, ViewStyle } from 'react-native'
// import { Color } from '../../../app/utils/colors'
import { colors, fonts } from '../../../app/theme'

export const styles = StyleSheet.create({
  AddOnButton: {
    backgroundColor: colors.palette.green_4e,
    height: 35,
    width: 115,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  AddOnButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
  },
  BreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
    marginTop: 3,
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
    color: 'white',
    textAlign: 'center',
    marginLeft: 3,
  },
  BreakModal: {
    height: 74,
    width: 219,
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  SVGLabel: {
    marginLeft: 3,
  },
  TimerLabel: {
    fontFamily: 'FiraSans-Regular',
    fontSize: 29,
    textAlign: 'center',
    color: colors.palette.black,
    lineHeight: 39,
  },
  Modal: {
    // backgroundColor: 'green',
    justifyContent: 'center',
    margin: 0,
    // flex: 1,
  },
  TimerContainer: {
    // flex: 1,
    alignItems: 'center',
  },
  AddOnButtonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    // flex: 0.5,
    alignItems: 'center',
    // justifyContent: 'flex-end',
    paddingBottom: 34,
  },
})
