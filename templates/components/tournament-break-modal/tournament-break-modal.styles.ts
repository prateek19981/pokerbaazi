import { StyleSheet, ViewStyle } from 'react-native'
import { Color } from '../../../app/utils/colors'

const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  light: 'FiraSans-Light',
}

export const styles = StyleSheet.create({
  AddOnButton: {
    backgroundColor: Color.GREEN_02,
    height: 35,
    width: 115,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  AddOnButtonText: {
    color: Color.WHITE,
    fontSize: 14,
    fontFamily: font.medium,
  },
  BreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 7,
    marginTop: 3,
    justifyContent: 'center',
  },
  BreakLabel: {
    color: Color.WHITE,
    fontSize: 10,
    fontFamily: font.regular,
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
    color: Color.BLACK,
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
