import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  HeaderTitle: {
    fontSize: 18,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center'
  },
  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  BetaContainer: {
    paddingHorizontal: 8,
    height: 16,
    borderRadius: 20,
    backgroundColor: colors.palette.redF27,
    marginLeft: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  BetaTitle: {
    color: colors.palette.white,
    textAlign: 'center',
    fontSize: 8,
  },
})
