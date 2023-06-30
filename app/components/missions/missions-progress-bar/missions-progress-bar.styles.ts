import { colors } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    height: 12,
    borderRadius: 35,
    backgroundColor: colors.palette.blue2A2,
    flexDirection: 'row',
  },
  ProgressIndicator: {
    height: 18,
    width: 25,
    backgroundColor: colors.palette.white,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 3,
  },
  ProgressIndicatorText: {
    fontSize: 10
  },
  Progress: {
    height: 12,
    borderRadius: 18,
  },
  ProgressIndicatorMargin: {
    right: 12.5
  },
  ProgressIndicatorLeftMargin: {
    right: 5
  }
})
