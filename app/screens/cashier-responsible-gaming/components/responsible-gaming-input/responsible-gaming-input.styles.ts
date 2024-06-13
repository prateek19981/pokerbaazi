import { StyleSheet, TextStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  InputContainerText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.cardViewPrimaryLabelColor,
    textAlign: 'right'
  } as TextStyle,

  InputContainerStyle: {
    minWidth: 80,
    marginBottom: 0,
    marginTop: 0
  } as TextStyle,
})
