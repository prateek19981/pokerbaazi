import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const BUTTON_HEIGHT = 32
export const SHOTS_LOGO_HEIGHT = 28

export const styles = StyleSheet.create({

  Container: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
  } as ViewStyle,

  WhatAreStats: {
    height: BUTTON_HEIGHT,
    justifyContent: 'center',
    backgroundColor: colors.palette.black75,
    paddingHorizontal: 10,
    borderRadius: 100,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  WhatAreStatsPlayContainer: {
    height: 16,
    width: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blueFD5,
    paddingLeft: 2,
  },

  WhatAreStatsText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 11.5,
    marginHorizontal: 6,
    marginTop: 1,
  } as TextStyle,

  ShotsLogo: {
    height: SHOTS_LOGO_HEIGHT,
    width: SHOTS_LOGO_HEIGHT * 4.84,
  },
})
