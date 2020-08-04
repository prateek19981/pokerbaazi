import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'
import device from '../../../../utils/device'

const viewportWidth = device.screenWidth
const viewportHeight = device.screenHeight

export default StyleSheet.create({
  Wrapper: {
    backgroundColor: colors.palette.greyF2,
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
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    justifyContent: 'center',
    marginRight: 16,
  } as ViewStyle,

  NumberOfFiltersContainer: {
    backgroundColor: colors.palette.blue04,
    width: 12,
    height: 12,
    borderRadius: 100,
    left: 7,
    position: 'absolute',
  } as ViewStyle,

  NumberOfFiltersText: {
    color: colors.palette.white,
    lineHeight: 14,
    fontSize: 8,
    alignSelf: 'center',
    marginTop: -1,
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
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonTitle: {
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  // Icon: {
  //   marginLeft: 8,
  // },

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  PanelContainer: {
    marginBottom: 10,
    paddingBottom: 10,
    zIndex: 1,
  } as ViewStyle,
})
