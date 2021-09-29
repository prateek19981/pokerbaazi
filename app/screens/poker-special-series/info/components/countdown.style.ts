import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: { marginTop: 10 },
  timeCont: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  timeTxt: {
    color: colors.palette.white,
    marginVertical: 6,
    fontSize: 10,
  },
  timeInnerCont: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  digitCont: {
    borderRadius: 10,
    marginHorizontal: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.yellowE2,
  },
  doubleDigitCont: {
    justifyContent: 'center',
    alignItems: 'center',
    color: colors.palette.white,
  },
  digitTxt: {
    color: colors.palette.white,
    fontFamily: fonts.bold,
    fontSize: 30,
    includeFontPadding: false,
  },
  Seperator: {
    width: 20, 
    height: 60
  },
  SeparatorTxt: {
    backgroundColor: colors.palette.transparent,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    fontSize: 40,
    includeFontPadding: false,
    position: 'absolute',
    top: -6,
    left: 5,
  },
})
