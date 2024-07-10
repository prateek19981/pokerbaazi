import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ListContainer: {
    flex: 1,
  },

  FAQTitle: {
    alignSelf: 'flex-start',
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    marginLeft: 16,
    marginTop: 24,
  },

  FAQContainer:{
    paddingBottom: 16,
  }
})
