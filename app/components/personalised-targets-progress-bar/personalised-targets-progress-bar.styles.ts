import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    height: 4,
    borderRadius: 18,
    backgroundColor: colors.palette.purpleBCA,
    flexDirection: 'row'
  },
  CoinShadow: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center'
  },
  ProgressCoin: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.palette.yellowFFF9,
  },
  ProgressIndicator: {
    zIndex: 1,
    left: -11,
    top: -9,
  },
  Progress: {
    height: 4,
    borderRadius: 18,
  },
})
