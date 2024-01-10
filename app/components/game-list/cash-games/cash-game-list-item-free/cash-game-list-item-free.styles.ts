import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const CARD_MARGIN_HORIZONTAL = 16
const CARD_BORDER_RADIUS = 12

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8,
  } as ViewStyle,

  CardView: {
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    marginVertical: 12,
    backgroundColor: colors.cardViewBackgroundColor,
    flexDirection: 'row',
    borderRadius: CARD_BORDER_RADIUS,
  } as ViewStyle,

  GameTypeContainer: {
    width: 100,
    height: 80,
    borderTopLeftRadius: CARD_BORDER_RADIUS,
    borderBottomLeftRadius: CARD_BORDER_RADIUS,
    backgroundColor: isDark ? colors.palette.black2F : colors.palette.black46,
    padding: 6,
  } as ViewStyle,

  GameTypeImage: {
    width: '100%',
    height: '100%'
  } as ImageStyle,

  GameDetailsContainer: {
    flex: 1,
    paddingLeft: 16,
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: 80,
    overflow: 'visible',
    borderRadius: 8,
  } as ViewStyle,

  DataContainer: {
    flexDirection: 'row'
  },

  TopContent: {
    width: 100,
  } as ViewStyle,

  MiddleContent: {
    width: 60,
  } as ViewStyle,

  BottomContent: {
    width: 80,
  } as ViewStyle,

  ContentIconContainer: {
    position: 'absolute',
    opacity: 0.9,
    top: 8,
    left: 0,
  } as ViewStyle,

  ContentIcon: {
    width: 16,
    height: 16,
  } as ImageStyle,

  ContentValue: {
    paddingLeft: 20,
    fontSize: 16,
    lineHeight: 32,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: isDark ? colors.palette.white : colors.palette.black27,
  } as TextStyle,

  ContentValueTag: {
    paddingLeft: 20,
    fontSize: 16,
    lineHeight: 32,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: colors.palette.yellow68,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
  } as TextStyle,

  PlayingIconWrapper: {
    backgroundColor: colors.palette.green35,
    height: 18,
    flexDirection: 'row',
    paddingHorizontal: 4,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    top: 6,
    marginLeft: 8,
  } as ViewStyle,

  PlayingIcon: {
    height: 8,
    width: 8,
  } as ImageStyle,

  PlayingIconValue: {
    color: colors.palette.white,
    marginLeft: 4,
    fontFamily: fonts.medium,
    fontSize: 12,
  } as TextStyle,

  GameTypeBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    top: -10,
    left: 14,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  } as TextStyle,

  BottomContentFree: {
    // width: 80,
    flexDirection: 'column',
    marginRight: 30,
  } as ViewStyle,

  BigLabelContentValue: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 24,
    fontFamily: fonts.medium,
    opacity: 0.9,
    color: colors.palette.white
  } as TextStyle,

  BigLabelContentText: {
    textAlign: 'center',
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
  } as TextStyle,

  BigLabelContainer: {
    backgroundColor: colors.palette.green04,
    borderRadius: 4,
    marginVertical: 6,
    paddingHorizontal: 16
  } as ViewStyle,

})
