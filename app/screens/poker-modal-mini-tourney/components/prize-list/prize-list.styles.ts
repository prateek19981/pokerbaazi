import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CardWrapper: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: colors.palette.black262D,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: colors.palette.black45,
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
