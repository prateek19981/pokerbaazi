import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  WinnerInfoDetails: {
    marginBottom: 30,
    alignItems: 'center'
  } as ViewStyle,

  SubHeader: {
    paddingVertical: 4,
    paddingHorizontal: 30,
    borderRadius: 100,
    backgroundColor: colors.palette.blackT80,
    alignSelf: 'center',
    borderWidth: 0.8,
    borderColor: colors.palette.greyC2,
    marginBottom: -20,
    zIndex: 2,
    elevation: 5,
    shadowColor: colors.palette.black,
    shadowOffset: { width: 3, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 1,
  } as ViewStyle,

  SubHeaderText: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    color: colors.palette.orange505,
  } as TextStyle,

  SubHeaderText2: {
    fontSize: 20,
    fontFamily: fonts.semibold,
  } as TextStyle,

  WinnerContainer: {
    padding: 20,
    paddingVertical: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.white86,
    backgroundColor: colors.palette.black25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: 0.75 * Device.tableWidth,
    minWidth: 268,
    maxWidth: 300,
  } as ViewStyle,

  AvatarImage: {
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: colors.palette.whiteDF
  } as ImageStyle,

  WinnerInfoContainer: {
    marginLeft: 18,
    justifyContent: 'center',
  } as ViewStyle,

  Winner: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 16,
  } as TextStyle,

  FlexRow: {
    marginVertical: 3,
  } as TextStyle,

  WinnerDetailsText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.greyA6A
  } as TextStyle,

  WinnerDetailsValue: {
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  WinnerBlind: {
    marginRight: 16,
  } as TextStyle,

  GameTypeContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderBottomRightRadius: 6,
    borderTopLeftRadius: 6,
    height: 20,
    width: 70,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  GameTypeContainerSH: {
    width: 90,
  } as ViewStyle,

  GameTypeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle
})
