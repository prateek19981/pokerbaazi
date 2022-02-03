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
    top: 2,
    left: 28,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  ZoomGameTypeBadge: {
    position: 'absolute',
    top: 2,
    left: 100,
    overflow: 'hidden',
    elevation: 1000,
    zIndex: 100,
    alignItems: "center",
  } as ViewStyle,

  Badge: {
    position: 'absolute',
    top: 2,
    left: 105,
    overflow: 'hidden',
    elevation: 1000,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 1
  },

  ZoomBadgeText: {
    position: "absolute",
    left: 124,
    top: 2,
    overflow: 'hidden',
    elevation: 1000,
    zIndex: 100

  } as TextStyle,

  CardView: {
    marginHorizontal: 16,
    marginVertical: 12,
    backgroundColor: colors.cardViewBackgroundColor,
  } as ViewStyle,

  ContentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,

    height: 84,
    overflow: 'visible',
    borderRadius: 8,
  } as ViewStyle,

  TopContent: {
    width: 100,
  } as ViewStyle,

  MiddleContent: {
    width: 60,
  } as ViewStyle,

  BottomContent: {
    width: 80,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  PlaceholderContent: {
    width: 50,
    height: 20,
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

  ContentText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.greyC1 : colors.palette.grey9E,
  } as TextStyle,

  ZoomListBackgroundImg: {
    position: 'absolute',
    top: 17,
    right: -3,
    width: 34,
    height: "60%",
  } as ImageStyle,

  RITBlock: {
    borderTopWidth: 1,
    borderColor: colors.palette.greyEB,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 3
  } as ViewStyle,

  RITText: {
    fontSize: 11,
    color: colors.palette.grayBD,
    marginLeft: 3
  } as TextStyle,

  TestLabel: {
    fontSize: 6,
    position: 'absolute',
    top: 15,
    left: 8
  } as TextStyle

})
