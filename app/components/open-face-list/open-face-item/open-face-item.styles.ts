import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const CARD_HEIGHT = 84
export const CARD_MARGIN_HORIZONTAL = 16
export const CARD_BORDER_RADIUS = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ShadowContainer: {
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.025,
  } as ViewStyle,

  Container: {
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: 'continuous',
    height: CARD_HEIGHT,
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    marginVertical: 8,
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'column',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
  } as ViewStyle,

  TestLabel: {
    position: 'absolute',
    top: 3,
    width: '100%',
    textAlign: 'center',
    fontSize: 8,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium
  } as TextStyle,

  DetailsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    width: '100%',
    height: CARD_HEIGHT,
    overflow: 'visible',
  } as ViewStyle,

  OFCTypeImage: {
    width: 132,
    height: 60,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ContentItemContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: 60,
  } as ViewStyle,

  ContentItemContainerPoints: {
    alignItems: 'center',
    width: '100%',
    marginLeft: 10,
  } as ViewStyle,

  ContentValueContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentValueContainerPoints: {

  } as ViewStyle,

  ContentIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  ContentIconPoints: {
    width: 12,
    height: 12,
    marginRight: 4,
  } as ImageStyle,

  ContentValue: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black22,
  } as TextStyle,

  ContentValuePoints: {
    fontFamily: fonts.semibold,
    color: colors.palette.white,
    textShadowColor: colors.palette.black00,
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 0,
  } as TextStyle,

  ContentLabel: {
    marginTop: 6,
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
  } as TextStyle,

  PlayingIconWrapper: {
    position: 'absolute',
    right: 0,
    top: 0,
    height: 24,
    width: 24,
    backgroundColor: colors.palette.green35,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopRightRadius: CARD_BORDER_RADIUS,
    borderBottomLeftRadius: 10,
  } as ViewStyle,

  PlayingIcon: {
    height: 8,
    width: 8,
  } as ImageStyle,

})
