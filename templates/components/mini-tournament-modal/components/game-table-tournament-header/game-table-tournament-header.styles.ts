import { StyleSheet, ViewStyle } from 'react-native'
import { Color } from '../../../../../app/utils/colors'

const font: { [key: string]: string } = {
  regular: 'FiraSans-Regular',
  medium: 'FiraSans-Medium',
  light: 'FiraSans-Light',
}

export const grid = StyleSheet.create({
  row: { flexDirection: 'row' },
  col: { flex: 1 },
  wrapper: { paddingLeft: 20, paddingRight: 20 },
  start: { justifyContent: 'flex-start' },
  center: { justifyContent: 'center' },
  end: { justifyContent: 'flex-end' },
  spaceAround: { justifyContent: 'space-around' },
  spacBetween: { justifyContent: 'space-between' },
  spaceEvenly: { justifyContent: 'space-evenly' },
  middle: { alignItems: 'center' },
  top: { alignItems: 'flex-start' },
  bottom: { alignItems: 'flex-end' },
})

export const tournament = StyleSheet.create({
  Contents: {
    fontSize: 14,
    fontFamily: font.regular,
    color: Color.WHITE,
    paddingTop: 9,
  },
  Container: {
    // marginVertical: 16,
    // backgroundColor: Color.BLACK_11,
    // opacity: 0.8,
    // paddingBottom: 8
  },
  InnerContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    // justifyContent: 'space-between',
    // backgroundColor: Color.BLACK_11,
    // opacity: 0.5,
  },
  InnerHeader: {
    fontSize: 13,
    fontFamily: font.regular,
    opacity: 0.55,
    color: Color.WHITE,
  },
  LateRegButton: {
    backgroundColor: '#027D4E',
    width: 105,
    height: 25,
    borderRadius: 4,
  },
  TitleLabel: {
    marginTop: 40,
    // marginBottom: 10,
    paddingBottom: 10,
    color: Color.WHITE,
    fontSize: 13,
    fontFamily: font.regular,
    textAlign: 'center',
  },
  Wrapper: {
    // flex: 1,
    // backgroundColor: Color.BLACK_11,
    // opacity: 0.3,
  } as ViewStyle,
})
