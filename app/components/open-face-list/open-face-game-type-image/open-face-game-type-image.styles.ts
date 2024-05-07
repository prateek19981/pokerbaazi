import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  OFCTypeImage: {
    width: 132,
    height: 60,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ContentItemContainerPoints: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginLeft: 10,
  } as ViewStyle,

  ContentValueContainerPoints: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentIconPoints: {
    width: 12,
    height: 12,
    marginRight: 4,
  } as ImageStyle,

  ContentValuePoints: {
    fontSize: 15,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 0,
  } as TextStyle,
})
