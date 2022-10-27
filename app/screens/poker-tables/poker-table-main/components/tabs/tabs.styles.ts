import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device, toRound } from '@utils'

const CHIP_SIZE = toRound(10 * Device.tableScale, 2)
const CHIP_HEIGHT = toRound(14 * Device.tableScale, 2)
const CHIP_WIDTH = toRound(50 * Device.tableScale, 2)

export const styles = StyleSheet.create({

  TableTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: 42,
    top: 0,
    alignItems: 'center'
  },
  Button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  PokerTableTabsButton: {
    width: 80,
    height: 34,
    justifyContent: 'center',
    marginHorizontal: 2,
    alignItems: 'center',
  },

  JoinSimilarTableTabButton: {
    position: 'absolute',
    width: 80,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    right: 0,
    elevation: 100,
  },
  JoinSimilarSubContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  PokerTableTabsButtonImage: {
    position: 'absolute',
    width: 80,
    height: 34,
  },

  PokerTableTabsButtonTitle: {
    color: colors.palette.whiteFF,
    fontSize: 14,
    includeFontPadding: false,
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    fontFamily: fonts.regular,
  },

  TabsButtonTitleWithCards: {
    position: 'absolute',
    height: 26,
    lineHeight: 30,
    color: colors.palette.whiteFF,
    fontSize: 12,
  },

  PokerTableTabsButtonJoinTitle: {
    color: colors.palette.whiteFF,
    fontSize: 10,
    fontFamily: fonts.regular,
  },

  PokerTableTabsButtonJoinIcon: {
    marginTop: -4,
    fontSize: 12,
  },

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
    borderRadius: 500,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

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
    width: 14,
    marginRight: -2.5,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  LoaderBlockStyle: {
    height: 50,
    width: 100
  } as ViewStyle,

  LoaderBorderStyle: {
    borderColor: colors.palette.white,
  } as ViewStyle,

  Touchable: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  } as ViewStyle,

  ZoomLogoImage: {
    width: 46,
    height: 30,
    opacity: 0,
  },

  ChipContainer: {
    position: 'absolute',
    bottom: (CHIP_HEIGHT / 2) * -1,
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
    borderRadius: CHIP_HEIGHT / 2,
    height: CHIP_HEIGHT,
    width: CHIP_WIDTH,
    padding: (CHIP_HEIGHT - CHIP_SIZE) / 2,
  },

  ChipAmount: {
    position: 'absolute',
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: CHIP_HEIGHT * 0.6,
    fontFamily: fonts.regular,
    paddingLeft: CHIP_SIZE,
    height: CHIP_HEIGHT,
    width: CHIP_WIDTH,
    borderRadius: CHIP_HEIGHT / 2,
    borderWidth: 1,
    borderColor: colors.palette.greyDivider,
    backgroundColor: colors.palette.blackT90,
  },

  Chip: {
    height: CHIP_SIZE,
    width: CHIP_SIZE,
    backgroundColor: colors.transparent,
  },

})
