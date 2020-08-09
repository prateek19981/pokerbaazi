import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '../../../app/theme'

export const lobbyLoaderStyles = StyleSheet.create({

  ParentView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ActivityIndicator: {
    marginTop: 25,
  },

  AnimatedParentView: {
    backgroundColor: colors.palette.white,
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
    color: colors.palette.blue04,
    marginBottom: 15,
  },
})
