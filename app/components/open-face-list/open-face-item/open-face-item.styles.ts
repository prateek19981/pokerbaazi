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

  ContainerVIP: {
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.greenF0,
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

  ContentItemContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: 60,
  } as ViewStyle,

  ContentValueContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ContentIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  } as ImageStyle,

  ContentValue: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black22,
  } as TextStyle,

  ContentLabel: {
    marginTop: 6,
    fontSize: 10,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
  } as TextStyle,

  PlayingIconWrapper: {
    flexDirection: 'row',
    height: 18,
    paddingHorizontal: 6,
    backgroundColor: colors.palette.green35,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    marginLeft: 4,
  } as ViewStyle,

  PlayingIconCount: {
    fontSize: 10,
    marginRight: 3,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
  } as TextStyle,

  PlayingIcon: {
    height: 8,
    width: 8,
  } as ImageStyle,

  FreeContainer: {
    backgroundColor: colors.palette.green04,
    borderRadius: 4,
    paddingVertical: 4,
    paddingHorizontal: 12
  } as ViewStyle,

  FreeText: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: colors.palette.white
  } as TextStyle,

  VipTagView: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
    borderTopRightRadius: CARD_BORDER_RADIUS,
    borderBottomLeftRadius: 6,
  } as ImageStyle,

})
