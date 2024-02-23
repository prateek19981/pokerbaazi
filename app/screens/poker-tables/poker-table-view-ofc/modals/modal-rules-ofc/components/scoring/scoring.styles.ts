import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ContentContainer: {
    paddingBottom: 140,
    height: '100%',
  } as ViewStyle,

  Card: {
    paddingHorizontal: 10,
  },
  Container: {
    paddingTop: 4,
    alignItems: 'flex-start',
    flexDirection: 'row',
    marginTop: 15
  },
  Description: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB,
  },
})
