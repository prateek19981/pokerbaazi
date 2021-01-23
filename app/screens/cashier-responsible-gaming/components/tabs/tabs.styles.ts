import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
    borderRadius: 0,
    marginBottom: 20
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 12,
    lineHeight: 17,
    marginVertical: 5,
    fontFamily: fonts.medium
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 52,
    marginTop: 3,
    backgroundColor: colors.palette.blue67,
  } as ViewStyle,

  HeaderRight: {
    flexDirection: 'row',
  } as ViewStyle,

  HeaderRightIcon: {
    marginLeft: 8,
  } as ViewStyle,

  HeaderView: {
    backgroundColor: colors.palette.blue67,
    borderBottomWidth: 0,
    paddingHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  IconBack: {
    height: 40,
    width: 40
  },

  UpperInnerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  } as ViewStyle,

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  CareImage: {
    height: 24,
    width: 24,
  } as ImageStyle,

  HaederText: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: fonts.regular,
    color: colors.palette.black933,
    marginRight: 8,
  } as TextStyle,

  BazeCareText: {
    color: colors.palette.blue67,
    marginLeft: 9
  } as TextStyle,
})
