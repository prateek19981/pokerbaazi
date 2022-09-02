import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  TableTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    top: -4,
  },
  Button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  PokerTableTabsButton: {
    width: 80 * Device.tableScale,
    height: 34 * Device.tableScale,
    justifyContent: 'center',
    marginStart: 3 * Device.tableScale,
  },

  JoinSimilarTableTabButton: {
    position: 'absolute',
    width: 80 * Device.tableScale,
    height: 34 * Device.tableScale,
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
    fontSize: 12 * Device.tableScale,
    includeFontPadding: false,
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
    fontFamily: fonts.regular,
  },

  TabsButtonTitleWithCards: {
    position: 'absolute',
    height: 26 * Device.tableScale,
    lineHeight: 30 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 12 * Device.tableScale,
  },

  PokerTableTabsButtonJoinTitle: {
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    fontFamily: fonts.regular,
  },

  PokerTableTabsButtonJoinIcon: {
    marginTop: -4 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
  },

  Exclamation: {
    color: colors.palette.whiteFF,
    fontSize: 13 * Device.tableScale,
    fontFamily: fonts.regular,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,

  UserTurnNotification: {
    position: 'absolute',
    width: 19 * Device.tableScale,
    height: 19 * Device.tableScale,
    top: -5 * Device.tableScale,
    right: -5 * Device.tableScale,
    backgroundColor: colors.palette.redCC0,
    borderRadius: 500,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabCardsContainer: {
    position: 'absolute',
    flexDirection: 'row',
    paddingEnd: 2 * Device.tableScale,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabCard: {
    width: 15 * Device.tableScale,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  TabCardPLO: {
    width: 14 * Device.tableScale,
    marginRight: -1.5 * Device.tableScale,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  TabCardPLO6: {
    width: 14 * Device.tableScale,
    marginRight: -4 * Device.tableScale,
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

})
