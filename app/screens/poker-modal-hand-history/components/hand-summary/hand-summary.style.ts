import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ScrollView: {
    backgroundColor: colors.palette.black18,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black18,
    borderTopWidth: 1,
    borderColor: colors.palette.grey
  } as ViewStyle,

  ItemContainer: {
    marginTop: 11,
    height: 65,
    paddingLeft: 14,
    borderBottomWidth: 1,
    borderColor: colors.palette.grey,
    flexDirection: 'row'
  } as ViewStyle,

  ItemLeftBox: {
    width: 122
  } as ViewStyle,

  ItemRightBox: {
    flex: 1
  } as ViewStyle,

  ItemRightBoxTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  RightBoxCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  PlayerNameContainer: {
    width: 62
  } as ViewStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.white
  } as TextStyle,

  RedText: {
    color: colors.palette.redE85
  } as TextStyle,

  GreenText: {
    color: colors.palette.green8B
  } as TextStyle,

  PointText: {
    textAlign: 'center',
    width: 36
  } as TextStyle,

  cardIcon: {
    width: 23.5,
    height: 32.5,
    borderRadius: 3,
    marginRight: 3
  } as ViewStyle,

  LastCardsMargin: {
    marginLeft: 8
  } as ViewStyle,

  AbsolutePosition: {
    position: 'absolute',
  } as ViewStyle,

  BackCardContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  HandTypeContainer: {
    marginTop: 6,
    marginRight: 3,
    width: 32,
    height: 20,
    backgroundColor: colors.palette.black46,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftBoxDataContainer: {
    flexDirection: 'row',
    flex: 1
  },
})
