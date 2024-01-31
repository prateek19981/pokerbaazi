import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  } as ViewStyle,

  ActivityIndicator: {
    marginTop: 25,
  },

  AnimatedParentView: {
    backgroundColor: isDark ? colors.cardViewBackgroundColor : colors.palette.white,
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
