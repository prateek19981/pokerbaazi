import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ContentContainer: {
    backgroundColor: colors.screenBackgroundColorHigh,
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
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    justifyContent: 'center',
    marginRight: 16,
  } as ViewStyle,

  NumberOfFiltersContainer: {
    backgroundColor: colors.numberOfFiltersBackgroundColor,
    width: 12,
    height: 12,
    borderRadius: 100,
    left: 7,
    position: 'absolute',
  } as ViewStyle,

  NumberOfFiltersText: {
    color: colors.numberOfFiltersTextColor,
    lineHeight: 14,
    fontSize: 8,
    alignSelf: 'center',
    marginTop: -1,
    fontFamily: fonts.regular,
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
    backgroundColor: colors.filterBackgroundColor,
  } as ViewStyle,

  TableButtonTitle: {
    color: colors.filterInactiveTextColor,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
    fontFamily: fonts.regular,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 3,
  },

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.filterInactiveBorderColor,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  Container: {
    paddingBottom: 10,
    zIndex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  FilterButtonsWrapper: {
    width: 16
  }
})
