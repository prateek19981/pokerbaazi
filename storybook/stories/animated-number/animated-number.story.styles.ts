import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Button: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 2,
    backgroundColor: colors.palette.blueDC,
    borderRadius: 3,
    paddingVertical: 10,
  },

  ButtonTitle: {
    fontSize: 15,
    color: colors.palette.white
  },

  NumberContainer: {
    backgroundColor: colors.palette.black
  } as TextStyle,

  Number: {
    fontFamily: fonts.medium,
    color: colors.palette.white
  } as TextStyle

})
