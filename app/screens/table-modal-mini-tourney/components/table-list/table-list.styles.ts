import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create(Device.screenHeight === 667 ? {
  CardWrapper: {
    borderBottomWidth: 0.3,
    borderColor: colors.palette.black45,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.palette.black2D,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: 25,
    backgroundColor: colors.palette.black46,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    backgroundColor: colors.palette.black2D,
    paddingBottom: 25,
  } as ViewStyle,

  TableCircle: {
    backgroundColor: colors.palette.black2A,
    borderRadius: 12,
    height: 15,
    width: 32,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TablesTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableContentIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TableDetailsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.3,
  } as ViewStyle,

  TableDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as ViewStyle,

  Arrow: {
    color: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
    borderBottomColor: colors.palette.white,
    borderRightColor: colors.palette.white,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black2D,
  } as ViewStyle,

  MR5: {
    marginRight: 3,
  } as ImageStyle,

  Flex01: {
    flex: 0.1,
  } as ViewStyle,

  H30: {
    height: 30,
  } as ViewStyle,

  EmptyList: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
    marginVertical: 30,
  } as TextStyle,

  ListContainer: {
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,
} : {
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black2D,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black46,
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    backgroundColor: colors.palette.black2D,
    paddingBottom: 35,
  } as ViewStyle,

  TableCircle: {
    backgroundColor: colors.palette.black2A,
    borderRadius: 15,
    height: 18,
    width: 38,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TablesTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TableContentIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  TableDetailsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.3,
  } as ViewStyle,

  TableDetails: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  TableDetailsValues: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as ViewStyle,

  Arrow: {
    color: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
    borderBottomColor: colors.palette.white,
    borderRightColor: colors.palette.white,
  } as ViewStyle,

  Container: {
    flex: 1,
    backgroundColor: colors.palette.black2D,
  } as ViewStyle,

  MR5: {
    marginRight: 5,
  } as ImageStyle,

  Flex01: {
    flex: 0.1,
  } as ViewStyle,

  H30: {
    height: 30,
  } as ViewStyle,

  EmptyList: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.white,
    marginVertical: 30,
  } as TextStyle,

  ListContainer: {
    backgroundColor: colors.palette.black2F,
  } as ViewStyle,
})
