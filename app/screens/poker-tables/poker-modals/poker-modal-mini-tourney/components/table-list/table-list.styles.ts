import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
    flexDirection: 'row',
    height: 40,
    opacity: 1
  } as ViewStyle,

  DisabledCardWrapper: {
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
    flexDirection: 'row',
    height: 40,
    opacity: 0.5,
  } as ViewStyle,

  CardContainer: {
    flexDirection: 'row',
    height: 40,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black46,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    justifyContent: 'flex-start',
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
    flex: 0.3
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
    lineHeight: 13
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
  } as ViewStyle,

  MR5: {
    marginRight: 5,
    height: 12,
    width: 12,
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

  TableHeaderText: {
    flex: 0.3,
    alignSelf: 'center',
    marginLeft: 18
  } as TextStyle

})
