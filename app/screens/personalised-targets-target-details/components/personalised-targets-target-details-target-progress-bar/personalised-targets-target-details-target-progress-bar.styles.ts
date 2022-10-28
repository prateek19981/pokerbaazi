import { StyleSheet } from 'react-native'

import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 16,
  },
  ProgressRemaining: {
    width: 8,
    borderWidth: 1,
    marginLeft: 17,
    zIndex: -2,
    borderColor: colors.palette.blue0C5,
  },
  ProgressAchieved: {
    width: 8,
    zIndex: -1,
    height: '100%',
    left: 0,
  },

  ProgressAchievedContainer: {
    width: 8,
    zIndex: -1,
    position: 'absolute',
    left: 17,
  },

  ProgressCoin: {
    height: 8,
    width: 8,
  },

  ProgressIndicator: {
    position: 'absolute',
    left: 17,
    width: 10,
    height: 10,
    borderRadius: 5,
    top: -5,
  },
})
