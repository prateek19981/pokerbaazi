import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../app/theme'

export const lobbyTournamentFilterButtonsPanelStyles = StyleSheet.create({
  Wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    width: '100%',
  } as ViewStyle,
  TopRowContainer: {
    flexDirection: 'row',
  } as ViewStyle,
  BottomRowContainer: {
    flexDirection: 'row',
    marginTop: 10,
  } as ViewStyle,
  ButtonContainer: {
    marginRight: 8,
  } as ViewStyle,

  FiltersWrapper: {
    flexDirection: 'row',
  } as ViewStyle,

  scrollContainerStyle: {
    justifyContent: 'flex-start',
    paddingRight: 0,
    marginRight: 0,
  } as ViewStyle,

  SearchButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    justifyContent: 'center',
    marginRight: 8,
    height: 28,
    width: '100%',
  } as ViewStyle,

  SearchIconContainer: {
    width: 12,
    height: 12,
    marginHorizontal: 5,
  } as ViewStyle,

  SearchIcon: {
    left: 0,
    marginRight: 6,
  } as ViewStyle,

  SearchInputText: {
    width: '90%',
  } as TextStyle,

  OverlayFilterButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    justifyContent: 'center',
    marginRight: 8,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    borderColor: colors.palette.blue_04,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.palette.blue_04,
  } as ViewStyle,

  ButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey_9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.palette.blue_04,
  } as TextStyle,

  IconContainer: {
    width: 12 + 4,
  } as ViewStyle,

  FilterOverlayIconContainer: {
    width: 12 + 4,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  },

  Icon: {
    marginLeft: 8,
  },
})
