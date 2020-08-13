import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  Container: {
    alignItems: 'center',
    width: '100%',
  },
  Text: {
    position: 'absolute',
    left: 0,
    right: 0,
    color: colors.palette.grey,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
  } as TextStyle,
})
