import { StyleSheet, ViewStyle } from 'react-native'
import { Color } from '../../../../../app/utils/colors'
import { fonts } from '../../../../../app/theme'

export const tournament = StyleSheet.create({
  Contents: {
    fontSize: 14,
    fontFamily: fonts.regular,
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
    fontFamily: fonts.regular,
    opacity: 0.55,
    color: Color.WHITE,
  },
  LateRegButton: {
    backgroundColor: '#027D4E',
    width: 105,
    height: 25,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center'
  },
  TitleLabel: {
    marginTop: 40,
    // marginBottom: 10,
    paddingBottom: 10,
    color: Color.WHITE,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  Wrapper: {
    // flex: 1,
    // backgroundColor: Color.BLACK_11,
    // opacity: 0.3,
  } as ViewStyle,
})
