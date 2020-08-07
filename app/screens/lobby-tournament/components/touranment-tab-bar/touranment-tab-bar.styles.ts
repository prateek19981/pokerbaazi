import { StyleSheet, ViewStyle, TextStyle } from "react-native"
import { colors } from '../../../../theme'

export const styles = StyleSheet.create({
  TabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  ButtonContainer: {
    flex: 1,
    height: 70,
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  TextStyle: {
    fontSize: 10,
    marginVertical: 5,
  } as TextStyle,

  IndicatorStyle: {
    height: 3,
    width: 52,
    marginTop: 3,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,
})
