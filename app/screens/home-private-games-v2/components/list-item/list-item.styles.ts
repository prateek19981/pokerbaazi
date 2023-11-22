import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const CARD_MARGIN_HORIZONTAL = 16
export const CARD_BORDER_RADIUS = 16

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  PlaceholderGameTypeBadge: {
    width: 75,
    height: 20,
    minWidth: 64,
    position: 'absolute',
    top: -9,
    left: 16,
    borderRadius: 2,
  } as ViewStyle,

  TimerView: {
    marginLeft: 'auto',
    marginRight: 'auto',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  DeleteIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  } as ImageStyle,

  DeleteIconContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black0B : colors.palette.greyF2,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 4,
    overflow: 'hidden',
  } as ImageStyle,

  Content: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 8,
  } as ViewStyle,

  ContentWrapper: {
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 16
  } as ViewStyle,

  HiddenContent: {
    // overflow: 'hidden'
  },

  TimerWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
    // marginTop: 8
  } as ViewStyle,

  TimerText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.grey70,
    marginLeft: 3
  } as TextStyle,

  TimerIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  } as ImageStyle,

  duplicateIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
    tintColor: colors.inverseWhiteBlackColor
  } as ImageStyle,

  InviteView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 5,
  } as ViewStyle,

  GameTypeBadgeBack: {
    position: 'absolute',
    width: 'auto',
    height: 'auto',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    flexDirection: 'row',
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  CardView: {
    borderRadius: CARD_BORDER_RADIUS,
    borderCurve: 'continuous',
    marginHorizontal: CARD_MARGIN_HORIZONTAL,
    marginVertical: 12,
    backgroundColor: colors.cardViewBackgroundColor,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
  } as ViewStyle,

  ContentContainer: {
  } as ViewStyle,

  TopContent: {
  } as ViewStyle,

  MiddleContent: {
  } as ViewStyle,

  BottomContent: {
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  PlaceholderContent: {
    width: 50,
    height: 20,
  } as ViewStyle,

  ContentIconContainer: {
    position: 'absolute',
    top: 8,
    left: 0,
    opacity: 0.9,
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
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
  } as TextStyle,

  InviteText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyB3 : colors.palette.grey8B,
  } as TextStyle,

  BottomStrip: {
    flexDirection: 'row',
    backgroundColor: isDark ? colors.palette.black0B : colors.palette.blueF4,
    paddingVertical: 12,
    overflow: 'hidden',
    borderBottomLeftRadius: CARD_BORDER_RADIUS,
    borderBottomRightRadius: CARD_BORDER_RADIUS
  } as ViewStyle,

  Duplicate: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 4,
    borderRightWidth: 1,
    borderRightColor: colors.palette.black80
  } as ViewStyle,

  DuplicateTable: {
    color: isDark ? colors.palette.greyF2 : colors.palette.gre7A7
  } as TextStyle,

  IconBorder: {
    backgroundColor: isDark ? colors.palette.black212 : colors.palette.white,
    padding: 3,
    borderRadius: 4,
    overflow: 'hidden',
    marginLeft: 5
  },

  paddingTop: {
    paddingTop: 15,
    paddingBottom: 10
  } as ViewStyle,

  newFlag: {
    minWidth: 100,
    minHeight: 100,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  newFlagSuperHoldem: {
    left: 52
  } as ViewStyle,

  InviteCode: {
    color: isDark ? colors.palette.greyF2 : colors.palette.gre7A7,
    maxWidth: (Device.screenWidth / 2) - 50
  } as TextStyle,

  GameTypeBadgeSuperHoldem: {
    minWidth: 84,
  } as ViewStyle,

  Badges: {
    flexDirection: 'row',
    position: 'absolute',
    top: -10,
    left: 18,
    minWidth: 110
  } as ViewStyle,

  LottieView: {
    position: 'relative',
    top: -40,
    left: 32,
  } as ViewStyle,

  Expiry: {
    color: colors.palette.redF27,
    fontSize: 9,
    lineHeight: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  ExpiryTag: {
    position: 'relative',
    top: 2,
    left: 64,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueF4,
    minWidth: 76,
    height: 17,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderTopEndRadius: 2,
    borderBottomEndRadius: 2
  } as ViewStyle,

  SuperExpiryTag: {
    left: 84
  }
})
