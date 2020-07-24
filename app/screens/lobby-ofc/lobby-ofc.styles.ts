import { TextStyle, ViewStyle, StyleSheet, ImageStyle } from 'react-native'
import { palette } from '../../theme/palette'

export default StyleSheet.create({
  HeaderCenterCenterButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  HeaderTitleText: {
    fontSize: 16,
    color: palette.white,
    paddingLeft: 4,
  } as TextStyle,

  HeaderTextTriangle: {
    marginTop: 6,
    marginLeft: 3,
    borderWidth: 5,
    borderLeftColor: palette.transparent,
    borderRightColor: palette.transparent,
    borderBottomColor: palette.transparent,
    borderTopColor: palette.white,
  } as TextStyle,

  ActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -8,
  } as ViewStyle,

  IconStyle: {
    height: 32,
    width: 32,
    marginHorizontal: 8,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  NavigationTextNormal: {
    fontSize: 16,
    color: palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  NavigationTextSelected: {
    fontSize: 20,
    color: palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  FilterButtonsPanelWrapper: {
    flex: 1,
    justifyContent: 'space-between',
  } as ViewStyle,

  FilterButtonsPanelContainer: {
    marginVertical: 6,
    zIndex: 1,
  } as ViewStyle,

  HitSlop: {
    top: 4,
    bottom: 4,
    left: 4,
    right: 4,
  },

})
