import { Dimensions, StyleSheet, ViewStyle, ImageStyle } from "react-native";
const width = Dimensions.get('window').width

export default StyleSheet.create({
  CardViewContainer: { width,
    alignItems: 'center',
    borderRadius: 8
  } as ViewStyle,
  CardView: {
    marginBottom: 20,
    width: width - 30,
    borderRadius: 8,
    height: 66,
    alignItems: 'center',
    backgroundColor: 'transparent'
  } as ViewStyle,
  CardViewImage: {
    width: width - 30,
    height: 66,
    borderRadius: 8
  } as ImageStyle,
  Gradient: {
    position: 'absolute',
    flex: 1,
    zIndex: 100
  }
})
