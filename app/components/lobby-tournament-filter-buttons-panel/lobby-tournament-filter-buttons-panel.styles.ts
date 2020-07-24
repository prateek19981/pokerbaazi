import { TextStyle, ViewStyle, StyleSheet } from 'react-native'
import { palette } from '../../theme/palette'

export const lobbyTournamentFilterButtonsPanelStyles = StyleSheet.create({
  Wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    width: '100%'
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

  SearchButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    justifyContent: 'center',
    marginRight: 8,
    height: 28,
    width: '100%'
  } as ViewStyle,

  SearchIconContainer: {
    width: 12,
    height: 12,
    marginHorizontal: 5
  } as ViewStyle,

  SearchIcon: {
    left: 0,
    marginRight: 6,
  } as ViewStyle,

  SearchInputText: {
    width: '90%'
  } as TextStyle,

  ScrollViewContentContainer: {
    justifyContent: 'flex-start',
    paddingRight: 0,
    marginRight: 0,
  },

  OverlayFilterButtonContainer: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    justifyContent: 'center',
    marginRight: 8,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: palette.transparent,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    borderColor: palette.blue_04,
    backgroundColor: palette.transparent,
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: palette.grey_9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: palette.blue_04,
  } as ViewStyle,

  ButtonTitle: {
    color: palette.grey_9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ButtonTitleChecked: {
    color: palette.blue_04,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  },

  Icon: {
    marginLeft: 8,
  },
})
