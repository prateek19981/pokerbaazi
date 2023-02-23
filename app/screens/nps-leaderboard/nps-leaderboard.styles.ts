import { colors } from "@theme"
import { StyleSheet, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  HeaderStyle: {
    backgroundColor: colors.palette.black00,
    paddingVertical: 10
  } as ViewStyle,

  ScrollViewContainer: {
    flex: 1,
    marginTop: 10,
    marginBottom: 20
  },

  Margin: {
    marginVertical: 10
  }

})
