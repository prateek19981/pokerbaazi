import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    height: 94,
    width: '100%',
    marginTop: 24,
  },
  LeftContainer: {
    justifyContent: 'center',
    height: '100%',
    marginHorizontal: 21,
  },
  Title: {
    fontSize: 24 * Device.tableScale,
    fontFamily: fonts.semibold,
  },
  Subtitle: {
    fontSize: 10 * Device.tableScale,
    marginRight: 6,
  },
  Image: {
    height: 98,
    width: 110,
    position: 'absolute',
    right: 10,
    bottom: 5,
  },
  LifetimeWinnings: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  Winnings: {
    borderRadius: 3,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.palette.green73E,
    padding: 2,
    paddingHorizontal: 4
  },
  WinningsShimmer: {
    height: 12,
    width: 28,
    borderRadius: 3
  },
  CashIcon: {
    height: 14,
    width: 14,
    marginRight: 4,
    marginTop: -1
  },
  WinningText: {
    fontSize: 10 * Device.tableScale,
    lineHeight: 12,
    color: colors.palette.white,
  },
})
