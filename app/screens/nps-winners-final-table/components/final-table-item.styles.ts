import { StyleSheet, ViewStyle, ImageStyle, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    padding: 16,
    borderRadius: 16,
    borderColor: colors.palette.greyD3D30,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.black102,
    marginBottom: 16,
    elevation: 10
  } as ViewStyle,

  ImageContainer: {
    height: 48,
    width: 48,
    borderRadius: 50,
    zIndex: -1,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ImageContainerBorder: {
    height: 55,
    width: 55,
    alignItems: 'center',
    justifyContent: 'center'
  } as ImageStyle,

  Image: {
    height: 48,
    width: 48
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
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 20,
    marginRight: 3
  } as TextStyle,

  Username: {
    fontSize: 14,
    color: colors.palette.grey909,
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
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,

  Medal: {
    height: 30,
    width: 24
  } as ImageStyle,

  DealIconContainer: {
    position: 'absolute',
    top: 0,
    right: 0
  } as ViewStyle,

  DealIcon: {
    height: 36,
    width: 36
  } as ImageStyle,

  RankBadgeContainer: {
    position: 'absolute'
  } as ViewStyle,

  RankBadge: {
    position: 'absolute',
    top: -4,
    left: 12
  } as ImageStyle,

  UserNamePrizeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    flex: 1
  } as ViewStyle
})
