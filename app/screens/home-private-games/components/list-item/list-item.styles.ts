import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8,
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
    width: 18,
    height: 18,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  } as ImageStyle,

  Content: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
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

  shareIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  } as ImageStyle,

  InviteView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.grey3E3,
    height: 30,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingHorizontal: 16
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
    position: 'absolute',
    top: -10,
    left: 18,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  CardView: {
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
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
})
