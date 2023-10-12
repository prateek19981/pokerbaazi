import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  ErrorDetail: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  Button: {
    width: 268,
    backgroundColor: colors.palette.green0F,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center'
  },
  ButtonText: {
    fontSize: 14,
  },
  EmptyListComponent: {
    paddingBottom: 0
  },
})
