import { StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const CHIP_SIZE = 10
const CHIP_HEIGHT = 14
const CHIP_WIDTH = 52

export const styles = StyleSheet.create({
  TableTabs: {
    height: 42,
    position: 'absolute',
    top: Device.isAndroid ? (Device.insetTop ? Device.insetTop : StatusBar.currentHeight) : Device.insetTop || 6,
    left: 55,
    right: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent,
    zIndex: 2,
    marginTop: 3,
  },

  PokerTableTabsButtonImage: {
    width: 80,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
    paddingBottom: 6,
  } as ViewStyle,

  PokerTableTabsButtonTitle: {
    color: colors.palette.whiteFF,
    fontSize: 12,
    includeFontPadding: false,
    width: '100%',
    textAlign: 'center',
    fontFamily: fonts.medium,
  } as TextStyle,

  TabCardsContainer: {
    position: 'absolute',
    flexDirection: 'row',
    paddingEnd: 2,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabCard: {
    width: 17,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  TabCardPLO: {
    width: 14,
    marginRight: -1.5,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  TabCardPLO6: {
    width: 13.5,
    marginRight: -2.5,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  Exclamation: {
    color: colors.palette.whiteFF,
    fontSize: 13,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  UserTurnNotification: {
    position: 'absolute',
    width: 20,
    height: 20,
    top: -6,
    right: -6,
    backgroundColor: colors.palette.redCC0,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  UserFantasyTurnNotification: {
    width: 30,
    top: -8,
    right: -8,
  } as ViewStyle,

  ChipContainer: {
    position: 'absolute',
    bottom: (CHIP_HEIGHT / 2) * -1,
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
    height: CHIP_HEIGHT,
    width: CHIP_WIDTH,
    padding: (CHIP_HEIGHT - CHIP_SIZE) / 2,
    borderRadius: CHIP_HEIGHT / 2,
    borderWidth: 0.5,
    borderColor: colors.palette.blue31,
    backgroundColor: colors.palette.blackT80,
  } as ViewStyle,

  Chip: {
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    backgroundColor: colors.transparent,
  },

  ChipAmount: {
    flex: 1,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    height: CHIP_HEIGHT,
    width: CHIP_WIDTH,
  } as TextStyle,

  ChipAmountBB: {
    fontSize: 8,
    color: colors.palette.yellow6D6,
  } as TextStyle,

  PokerTableTabsButtonJoinTitle: {
    color: colors.palette.whiteFF,
    fontSize: 10.5,
    fontFamily: fonts.medium,
  },

  PokerTableTabsButtonJoinIcon: {
    marginTop: -4,
    fontSize: 12,
  },
})
