import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) =>
  StyleSheet.create({
    TransferButtonSuccessBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 8,
      backgroundColor: colors.palette.green036,
    } as ViewStyle,

    TransferButtonSuccessImage: {
      height: 25,
      width: 25,
    },
  })
