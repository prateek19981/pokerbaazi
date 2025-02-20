import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    marginBottom: 16,
    shadowColor: colors.palette.black10,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 1,
    borderColor: colors.palette.white
  } as ViewStyle,

  ImageContainer: {
    height: 48,
    width: 48,
    borderRadius: 50,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Image: {
    height: 48,
    width: 48
  } as ImageStyle,

  ImageContainerBorder: {
    height: 55,
    width: 55,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  UsernameContainer: {
    marginLeft: 16,
    flexGrow: 1
  } as ViewStyle,

  PlayerNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: 200
  } as ViewStyle,

  PlayerName: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 20,
    marginRight: 3
  } as TextStyle,

  Username: {
    fontSize: 14,
    color: colors.palette.gre7A7,
    fontFamily: fonts.medium
  } as TextStyle,

  PrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: 80
  } as ViewStyle,

  Cash: {
    height: 18,
    width: 18,
    marginRight: 5
  } as ImageStyle,

  Prize: {
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    lineHeight: 20
  } as TextStyle,

  DealIconContainer: {
    position: 'absolute',
    top: 0,
    right: 0
  } as ViewStyle,

  DealIcon: {
    height: 38,
    width: 38
  } as ImageStyle,

  RankBadgeContainer: {
    position: 'absolute'
  } as ViewStyle,

  RankBadge: {
    height: 30,
    width: 24,
    position: 'absolute',
    top: -4,
    left: 10
  } as ImageStyle,

  Medal: {
    height: 30,
    width: 24
  } as ImageStyle,

  UserNamePrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    flex: 1
  } as ViewStyle
})
