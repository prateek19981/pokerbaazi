import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ActivityIndicator: {
    marginTop: 25,
  },

  AnimatedParentView: {
    backgroundColor: colors.cardViewBackgroundColor,
    height: 123,
    width: 114,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  Progress: {
    width: 72,
    height: 72,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LoadingTextContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  } as ViewStyle,

  LoadingText: {
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.blue04,
    marginBottom: 15,
  },
})
