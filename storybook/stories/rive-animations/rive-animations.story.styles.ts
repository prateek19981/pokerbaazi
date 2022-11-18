import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  RiveContainer: {
    backgroundColor: colors.palette.redAE,
    flex: 1,
  } as ViewStyle,

  RiveUrl: {
    width: 400,
    height: 400,
    backgroundColor: colors.palette.black00
  },

  UseCaseContainer: {
    paddingHorizontal: 0,
    alignItems: 'center',
  },

  RiveButtonsContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  } as ViewStyle,

  RiveButton: {
    width: 100,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.palette.green04,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10
  } as ViewStyle,

  RiveButtonText: {
    fontSize: 14,
    color: colors.palette.white
  } as ViewStyle,
})
