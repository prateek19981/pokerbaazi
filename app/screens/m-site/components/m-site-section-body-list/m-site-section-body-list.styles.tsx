import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  BodyListContainer: {
    flex: 1,
  } as ViewStyle,
  BodyListItem: {
    flexDirection: 'row',
  } as ViewStyle,
  BodyListLeftAndTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  ItemTextContainer: {} as ViewStyle,
  ItemLeftComponentContainer: {
    width: 56,
    height: 56,
    marginHorizontal: 15,
    marginVertical: 3,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  ItemLeftComponentImage: {
    height: 44,
    width: 44,
  },
  ItemRightComponentIcon: {},
})
