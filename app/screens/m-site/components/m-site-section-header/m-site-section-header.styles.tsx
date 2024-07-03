import { StyleSheet, ViewStyle, TextStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  HeaderTextContainer: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 30,
    paddingBottom: 20,
  } as ViewStyle,
  HeaderText: {
    fontSize: 18,
    fontWeight: '700',
  } as TextStyle,
  RightImageContainer: {
    marginRight: 15,
  },
  RightImage: {
    marginLeft: 12,
    width: 70,
    height: 104,
  },
  LeftImageContainer: {
    flex: 1,
  },
  LeftImage: {
    marginLeft: 12,
    width: 70,
    height: 104,
  },
})
