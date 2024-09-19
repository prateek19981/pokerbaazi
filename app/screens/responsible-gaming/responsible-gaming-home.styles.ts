import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ToolsText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.grey373,
    marginBottom: 20
  },
  ToolsContainer: {
    marginTop: 24,
    paddingBottom: 20,
    marginHorizontal: 16
  },
  MainContainer: {
    backgroundColor: colors.palette.white
  }
})
