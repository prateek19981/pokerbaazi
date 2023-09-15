import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'
import { CARD_HEIGHT_WITH_FOOTER } from '../game-list/cash-games/cash-game-list-item/cash-game-list-item.styles'

const CONTAINER_WIDTH = 320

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
    width: Device.screenWidth - 40,
    height: CARD_HEIGHT_WITH_FOOTER,
    borderRadius: 16,
    marginHorizontal: 20,
  } as ViewStyle,
})
