import { TextStyle, ViewStyle, StyleSheet, ImageStyle, Dimensions } from "react-native"
import { palette } from '../../theme/palette'

const { width: viewportWidth, height: viewportHeight } = Dimensions.get('window')

export default StyleSheet.create({
  MainContainer: {
    backgroundColor: palette.grey_F2,
    flex: 1,
    height: '100%',
  } as ViewStyle,

  Wrapper: {
    backgroundColor: palette.grey_F2,
    paddingHorizontal: 16,
    paddingTop: 16,
    width: '100%',
  } as ViewStyle,

  ScrollViewContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  FilterPanelContentContainer: {
    justifyContent: 'flex-start',
    paddingRight: 0,
    marginRight: 0,
  } as ViewStyle,

  OverlayFilterButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    justifyContent: 'center',
    marginRight: 16,
  } as ViewStyle,

  NumberOfFiltersContainer: {
    backgroundColor: palette.blue_04,
    width: 12,
    height: 12,
    borderRadius: 100,
    left: 7,
    position: 'absolute'
  } as ViewStyle,

  NumberOfFiltersText: {
    color: palette.white,
    lineHeight: 14,
    fontSize: 8,
    alignSelf: 'center',
    marginTop: -1
  } as TextStyle,

  FilterOverlayIconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  },

  ButtonContainer: {
    marginRight: 16,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: palette.transparent,
  } as ViewStyle,

  ButtonTitle: {
    color: palette.grey_9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  Icon: {
    marginLeft: 8,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  PanelContainer: {
    marginBottom: 10,
    paddingBottom: 10,
    zIndex: 1,
  } as ViewStyle,

  ListContainer: {
    flex: 1,
  } as ViewStyle,

  // ------------ modal-styles ----------- //

  TitleText: {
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

  HitSlop: {
    top: 4,
    bottom: 4,
    left: 4,
    right: 4,
  },

  FlatListItem: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  } as ViewStyle,

  NavigationTextSelected: {
    fontSize: 20,
    fontWeight: '600',
    color: palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,

  NavigationTextNormal: {
    fontSize: 16,
    color: palette.white,
    marginVertical: 20,
    textAlign: 'center',
  } as TextStyle,
})
