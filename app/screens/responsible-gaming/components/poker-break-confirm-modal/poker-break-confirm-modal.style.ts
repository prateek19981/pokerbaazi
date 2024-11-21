import { StyleSheet } from 'react-native'
import { Colors } from '@theme'

export const makeStyles = (colors: Colors): ReturnType<typeof StyleSheet.create> =>
  StyleSheet.create({
    DialogText: {
      fontSize: 12,
      lineHeight: 15,
      color: colors.palette.greyFC
    }
  })
