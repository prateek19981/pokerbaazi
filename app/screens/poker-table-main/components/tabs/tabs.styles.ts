import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import Reanimated from 'react-native-reanimated'
import React from 'react'

export const styles = StyleSheet.create({

  TableTabs: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingLeft: 20 * Device.tableScale,
  },
  Button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  PokerTableTabsButton: {
    marginTop: -10,
    width: 110 * Device.tableScale,
    height: 64 * Device.tableScale,
    justifyContent: 'center',
    marginStart: -20 * Device.tableScale
  },

  JoinSimilarTableTabButton: {
    marginTop: -10,
    position: 'absolute',
    width: 110 * Device.tableScale,
    height: 64 * Device.tableScale,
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
    width: 110,
    height: 64,
  },

  PokerTableTabsButtonTitle: {
    color: colors.palette.whiteFF,
    fontSize: 12 * Device.tableScale,
    includeFontPadding: false,
    position: 'absolute',
    width: '100%',
    textAlign: 'center',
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
  },

  PokerTableTabsButtonJoinIcon: {
    marginTop: -4 * Device.tableScale,
    fontSize: 12 * Device.tableScale,
  },

  Exclamation: {
    color: colors.palette.whiteFF,
    fontSize: 13 * Device.tableScale,
    fontFamily: fonts.regular,
    padding: 1,
    includeFontPadding: false
  } as TextStyle,

  UserTurnNotification: {
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    top: 10 * Device.tableScale,
    right: 10 * Device.tableScale,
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
    width: 15 * Device.tableScale,
    marginRight: -3.5 * Device.tableScale,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  LoaderBlockStyle: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  LoaderBorderStyle: {
    borderColor: colors.palette.white,
  } as ViewStyle,

})
