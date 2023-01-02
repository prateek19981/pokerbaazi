import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { ImageStyle } from 'react-native-fast-image'

import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colors.palette.blue36B,
  } as ViewStyle,

  BackgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  } as ImageStyle,

  ImageBackground: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 315 * 1.2,
    width: 274 * 1.2,
    marginTop: -140
  } as ViewStyle,

  Image: {
    height: 250,
    width: 250,
  } as ImageStyle,

  TreasureChest: {
    height: 180,
    width: 180,
    position: 'absolute',
    marginTop: -40,
  },

  HeaderText: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 30,
    marginTop: 20,
  } as TextStyle,

  HandContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 10
  } as ViewStyle,

  HoleCardsContainer: {
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  CardSection: {
    flex: 1
  } as ViewStyle,

  CardsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingEnd: 20,
  } as ViewStyle,

  TableCards: {
    margin: 3
  } as ViewStyle,

  FlopContainer: {
    borderWidth: 1,
    borderColor: colors.palette.white
  } as ViewStyle,

  CardLabel: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 10,
    marginTop: 5,
  } as TextStyle,

  NormalText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

  Amount: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 46,
    marginTop: 120,
  } as TextStyle,

  HighlightedText: {
    fontFamily: fonts.bold,
    color: colors.palette.red331,
    textAlign: 'center',
    fontSize: 15,
  } as TextStyle,

})
