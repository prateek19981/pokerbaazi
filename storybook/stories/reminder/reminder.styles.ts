import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    padding: 20,
    paddingBottom: 50
  },

  Header: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    marginBottom: 50
  },

  Button: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 7
  },

  ButtonTitle: {
    fontSize: 12,
    color: colors.palette.white
  }
})
