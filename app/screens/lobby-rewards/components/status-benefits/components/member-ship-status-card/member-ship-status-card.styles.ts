import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    paddingTop: 18,
  } as ViewStyle,

  MemberShipStatus: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.blackFF,
    lineHeight: 17,
  } as TextStyle,

  MemberShipStatusInfo: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.palette.black5F,
    lineHeight: 15,
  } as TextStyle,

  MemberShipStatusCardContainer: {
    marginTop: 14,
    borderRadius: 18,
    height: 180,
    overflow: 'hidden',
  } as ViewStyle,

  MemberShipStatusBGImage: {
    flex: 1,
    // resizeMode: 'contain',
    justifyContent: 'center',
  } as ImageStyle,

  MemberShipStatusCard: {
    flex: 1,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 20,
  } as ViewStyle,

  MemberShipStatusValidity: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  UserMemberShipStatusText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 19,
    color: colors.palette.blackFF,
  } as TextStyle,

  MemberShipValidity: {
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 16,
    color: colors.palette.blackFF,
  } as TextStyle,

  MemberShipSeparator: {
    height: 1,
    backgroundColor: colors.palette.blackFF,
    marginVertical: 6,
  } as ViewStyle,

  MemberName: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 17,
    color: colors.palette.blackFF,
  } as TextStyle,

  MemberShipShareContainer: {} as ViewStyle,

  ShareTextContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  ShareText1: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.blackFF,
  } as TextStyle,

  ShareText2: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.blackFF,
  } as TextStyle,

  SocialIconContainer: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  SocialIcons: {
    flexDirection: 'row'
  } as ViewStyle,

  MH5: {
    marginHorizontal: 5
  } as ViewStyle,

  InvertedDiamondIconRotate: {
    position: 'absolute',
    right: -5,
    bottom: -20,
  } as unknown,

  InvertedDiamondIcon: {
    width: 32,
    height: 32,
    transform: [{ rotate: '-45deg' }],
  } as ImageStyle,

  UserNameContainer: {
    borderBottomWidth: 2,
    borderBottomColor: colors.palette.grey79,
    marginVertical: 14,
  } as ViewStyle,

  HorizontalLine: {
    color: colors.palette.grey79,
    height: 1,
    flex: 1,
  } as ViewStyle,

  MemberShipStatusCardImage: {
    flex: 1,
  } as ViewStyle,

  BaseCardTextStyle: {
    color: colors.palette.royalBlue
  },

  SilverCardTextStyle: {
    color: colors.palette.silver
  },
  GoldCardTextStyle: {
    color: colors.palette.golden
  },

  BlackCardTextStyle: {
    color: colors.palette.white
  },

  PlatinumCardStyle: {
    color: colors.palette.platinum
  }

})
