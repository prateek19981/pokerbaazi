import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.black1A,
  } as ViewStyle,

  TableTopMenuButtonMenu: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 10 * Device.tableScale + Device.insetTop,
    left: 10 * Device.tableScale,
    zIndex: 1,
  },

  TableTopMenuButtonStat: {
    height: 40 * Device.tableScale,
    width: 40 * Device.tableScale,
    borderRadius: 40 * Device.tableScale,
    borderWidth: 2 * Device.tableScale,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 10 * Device.tableScale + Device.insetTop,
    right: 10 * Device.tableScale,
    zIndex: 1,
  },

  PokerTableTabs: {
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

  PokerTableTabsButton: {
    width: 104 * Device.tableScale,
    height: 72 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: -13,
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
    paddingLeft: 6,
  },

  PokerTableTabsButtonJoinIcon: {
    color: colors.palette.whiteFF,
    lineHeight: 14 * Device.tableScale,
    fontSize: 14 * Device.tableScale,
  },

  Exclamation: {
    color: colors.palette.whiteFF,
    fontSize: 13,
    fontFamily: fonts.regular,
    padding: 1,
  } as TextStyle,

  UserTurnNotification: {
    position: 'absolute',
    left: 80,
    width: 16,
    height: 16,
    top: 20,
    backgroundColor: colors.palette.redCC0,
    borderRadius: 500,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TabCardsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingTop: 4,
  } as ViewStyle,

  TabCards: {
    width: 16 * Device.tableScale,
    borderRadius: 2 * Device.tableScale,
    marginHorizontal: 1.5 * Device.tableScale,
  } as ViewStyle,
})
