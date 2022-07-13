import { Dimensions, StyleSheet, ViewStyle } from "react-native";

const width = Dimensions.get('window').width

export const styles = StyleSheet.create({
  FlashListEmptyView: {
    marginVertical: '40%',
  } as ViewStyle,

  FlashListFooterView: {
    height: 50,
  } as ViewStyle,
})