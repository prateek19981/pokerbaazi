import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { CARD_HEIGHT, CARD_MARGIN_HORIZONTAL } from '../game-list/cash-games/cash-game-list-item/cash-game-list-item.styles'

const CONTAINER_WIDTH = 300

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RecentlyPlayedScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

  CashGameItemContainer: {
    width: CONTAINER_WIDTH
  } as ViewStyle,

  FooterContainer: {
    marginHorizontal: 32,
    height: 100,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  FooterText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  FooterTextButton: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  FooterContainerButton: {
    backgroundColor: colors.palette.green04,
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    borderRadius: 4,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 4,
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    marginTop: 22,
    marginBottom: 22,
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: CONTAINER_WIDTH,
    height: CARD_HEIGHT,
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    marginVertical: 12,
    borderRadius: 16,
  } as ViewStyle,
})
