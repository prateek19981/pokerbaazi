import { ImageStyle, StyleSheet } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue04
  },
  Loader: {
    flex: 1,
    position: 'absolute',
    backgroundColor: colors.palette.blue04,
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  },

  FantasyGameLoader: {
    width: 80,
    height: 80
  },

  StatusBarContainer: {
    backgroundColor: colors.palette.blue04
  },

  FantasyWebViewContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  }
})
