import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  Contents: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    paddingTop: 9,
  },
  ContentContainer: {
    // marginVertical: 16,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.8,
    // paddingBottom: 8
  },
  InnerContainer: {
    paddingTop: 10,
    flexDirection: 'row',
    // justifyContent: 'space-between',
    // backgroundColor: colors.palette.black11,
    // opacity: 0.5,
  },
  InnerHeader: {
    fontSize: 13,
    fontFamily: fonts.regular,
    opacity: 0.55,
    color: colors.palette.white,
  },
  LateRegButton: {
    backgroundColor: colors.palette.green4E,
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
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center',
  },
  Container: {
    // flex: 1,
    // backgroundColor: colors.palette.black11,
    // opacity: 0.3,
  } as ViewStyle,
})
