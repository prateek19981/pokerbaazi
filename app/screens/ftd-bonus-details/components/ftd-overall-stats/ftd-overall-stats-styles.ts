import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    margin: 32,
  },
  ImageContainer: {
    height: 56,
    width: 56
  },
  ContentContainer: {
    marginLeft: 24,
  },
  UnlockedText: {
    fontSize: 32,
    lineHeight: 40,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    marginBottom: 4
  },
  ExpiresOn: {
    color: colors.palette.greyBDB,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular
  },
  ExpiringOn: { color: colors.palette.redFE5,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.regular
  }
})
