import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

const scale = 1

export const styles = StyleSheet.create({
  CardDealingAvatar: {
    position: 'absolute',
    backgroundColor: colors.palette.redAE,
    borderColor: colors.palette.white,
    borderRadius: 2 * scale,
    borderWidth: 1 * scale,
    height: 20 * scale,
    width: 14 * scale,
  },
  buttonStyle: {
    marginTop: 5,
  }
})
