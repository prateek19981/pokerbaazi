import {ImageStyle, StyleSheet, ViewStyle} from 'react-native'

export const HeaderStyles = StyleSheet.create({
  // GOOD: Place shared style at the top
  Wrapper: {} as ViewStyle,

  HeaderTwoIconContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: 70,
  } as ViewStyle,

  // GOOD: Place shared style at the top (e.g. IconStyle used in both left/right containers)
  IconStyle: {
    height: 24,
    width: 24,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  HeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  } as ViewStyle,

  HeaderTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  } as ViewStyle,

})
