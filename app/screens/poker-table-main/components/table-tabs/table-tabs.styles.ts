import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  TableTabs: {
    position: 'absolute',
    top: -9 * Device.tableScale + Device.insetTop,
    left: '50%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent,
    width: 260 * Device.tableScale,
    height: 72 * Device.tableScale,
    marginLeft: (-1 / 2) * 260 * Device.tableScale,
    zIndex: 100,
    margin: 0,
    padding: 0,
  },
  Button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  PokerTableTabsButton: {
    width: 104 * Device.tableScale,
    height: 72 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -13 * Device.tableScale,
  },

  JoinSimilarTableTabButton: {
    position: 'absolute',
    width: 104 * Device.tableScale,
    height: 72 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    right: 0,
  },
  JoinSimilarSubContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  PokerTableTabsButtonImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  PokerTableTabsButtonTitle: {
    height: 26 * Device.tableScale,
    lineHeight: 30 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 12 * Device.tableScale,
  },

  TabsButtonTitleWithCards: {
    position: 'absolute',
    height: 26 * Device.tableScale,
    lineHeight: 30 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 12 * Device.tableScale,
  },

  PokerTableTabsButtonJoinTitle: {
    lineHeight: 10 * Device.tableScale,
    color: colors.palette.whiteFF,
    fontSize: 10 * Device.tableScale,
    paddingLeft: 6 * Device.tableScale,
  },

  PokerTableTabsButtonJoinIcon: {
    color: colors.palette.whiteFF,
    lineHeight: 14 * Device.tableScale,
    fontSize: 14 * Device.tableScale,
  },

  Exclamation: {
    color: colors.palette.whiteFF,
    fontSize: 13 * Device.tableScale,
    fontFamily: fonts.regular,
    padding: 1,
  } as TextStyle,

  UserTurnNotification: {
    position: 'absolute',
    left: 75 * Device.tableScale,
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    top: 20 * Device.tableScale,
    backgroundColor: colors.palette.redCC0,
    borderRadius: 500,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4 * Device.tableScale,
    paddingTop: 4 * Device.tableScale,
    marginLeft: -6 * Device.tableScale,
  } as ViewStyle,

  TabCard: {
    width: 16 * Device.tableScale,
    borderRadius: 2 * Device.tableScale,
    // marginHorizontal: 1.5 * Device.tableScale,
    marginRight: -6 * Device.tableScale,
    borderWidth: Device.tableScale,
    borderColor: colors.palette.greyDivider,
  } as ViewStyle,

  LoaderBlockStyle: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  LoaderBorderStyle: {
    borderColor: colors.palette.white,
    marginTop: 5
  } as ViewStyle,

})
