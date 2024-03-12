import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Timer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.redF27,
    backgroundColor: colors.palette.redFFF,
    // paddingHorizontal: 12,
    paddingVertical: 5,
    marginLeft: 16,
    // width: 69,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13
  },

  TimerText: {
    color: colors.palette.redF27,
    fontSize: 12
  },
  ResolutionTimeContainer: {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
})
