import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  CardViewContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.greyF2,
    padding: 1,
    justifyContent: 'flex-end',
    width: '100%',
    overflow: 'hidden'
  },
  MainInfoContainer: {
    backgroundColor: colors.palette.white,
    width: '100%',
    borderRadius: 16,
  },
})
