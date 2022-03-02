import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FilterContainer: {
    marginVertical: 10,
  } as ViewStyle,

  CardContainer: {
    paddingTop: 25,
    paddingHorizontal: 0,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    height: 134,
    justifyContent: 'space-between'
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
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
    fontFamily: fonts.medium,
  } as TextStyle,

  TitleText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.black00,
    marginLeft: 15
  } as TextStyle,

  DescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey70,
    marginTop: 6,
    marginLeft: 15
  } as TextStyle,

  StatContainer: {
    height: 56,
    borderBottomEndRadius: 6,
    borderBottomLeftRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15
  } as ViewStyle,

  StatDescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.grey79,
  } as TextStyle,

  StatText: {
    fontFamily: fonts.regular,
    fontSize: 18,
    color: colors.palette.black00,
  } as TextStyle,

  StatDataWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  StatIcon: {
    height: 16,
    width: 16,
    marginRight: 4
  } as ImageStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

})
