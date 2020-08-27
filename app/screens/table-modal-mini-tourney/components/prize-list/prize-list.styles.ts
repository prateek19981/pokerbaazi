import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create(Device.screenHeight === 667 ? {
  CardWrapper: {
    borderBottomWidth: 0.3,
    borderColor: colors.palette.black45,
    flexDirection: 'row',
    height: 25,
    backgroundColor: colors.palette.black2D,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TableDetails: {
    flex: 1,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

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
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black2D,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black46,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  TableDetails: {
    flex: 1,
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
  } as TextStyle,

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
