import { colors } from "@theme"
import { StyleSheet, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Header: {
    backgroundColor: 'transparent'
  },
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.blue092
  },
  ExpiredTargetListContainer: {
    flex: 1,
    marginBottom: 16
  }, 
  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

})
