import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const styles = StyleSheet.create({
  BodyListContainer: {
    flex: 1
  } as ViewStyle,

  BodyListItem: {
    flexDirection: 'row'
  } as ViewStyle,

  BodyListLeftAndTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  BodyListTextContainer: {
    justifyContent: 'center',
    flex: 1
  } as ViewStyle,

  ItemTextContainer: {

  } as TextStyle,

  ItemHeaderContainerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4
  } as ViewStyle,

  ItemTextHeaderContainer: {
    fontSize: 14,
    fontFamily: fonts.semibold
  } as TextStyle,

  ItemTextHeaderRightContainer: {
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,

  ItemLeftComponentContainer: {
    width: 56,
    height: 56,
    marginHorizontal: 15,
    marginVertical: 3,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ItemLeftComponentImage: {
    height: 44,
    width: 44
  },

  ItemRightComponentIcon: {

  }
})
