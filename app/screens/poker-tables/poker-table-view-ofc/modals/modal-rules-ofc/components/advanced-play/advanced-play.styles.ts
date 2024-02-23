import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ContentContainer: {
    paddingBottom: 140,
    height: '100%',
  } as ViewStyle,

  Card: {
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  Container: {
    paddingTop: 4,
    alignItems: 'flex-start',
  },
  Title: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    marginBottom: 10,
  },
  Heading: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.yellow955,
    marginTop: 10,
  },
  Description: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
    marginVertical: 8,
  },
})
