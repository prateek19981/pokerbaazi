import { ViewStyle, StyleSheet } from "react-native"
import { palette } from "../../theme/palette"

export const lobbyLoaderStyles = StyleSheet.create({

  ParentView: {
     justifyContent: 'center',
     alignItems: 'center',
  } as ViewStyle,

  ActivityIndicator: {
    marginTop: 25,
  },

  AnimatedParentView: {
    backgroundColor: palette.white,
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
    color: palette.blue_04,
    marginBottom: 15,
  },
})
