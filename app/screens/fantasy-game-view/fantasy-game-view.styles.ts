import { StyleSheet, StatusBar } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue04
  },
  Loader: {
    flex: 1,
    position: 'absolute',
    backgroundColor: colors.palette.white,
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
    backgroundColor: colors.palette.blue04,
    height: StatusBar.currentHeight
  },

  FantasyWebViewContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  }
})
