import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1
  } as ViewStyle,

  HeaderStyle: {
    backgroundColor: colors.palette.transparent
  } as ViewStyle,

  EmptyListContainer: {
    backgroundColor: colors.palette.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 150,
  } as ViewStyle,

  EmptyListImage: {
    height: 202,
    width: 270,
  } as ImageStyle,

  EmptyListHeading: {
    marginTop: 20,
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7,
    textAlign: 'center'
  } as TextStyle,

  EmptyListSubHeading: {
    fontSize: 14,
    fontFamily: fonts.regular,
    paddingTop: 4,
    color: colors.palette.greyA6A,
    textAlign: 'center',
  } as TextStyle,

  ViewExpiredTargetsButton: {
    paddingVertical: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ViewExpiredTargetText: {
    fontSize: 14,
    color: colors.palette.white,
    marginRight: 5
  } as TextStyle,

  NoActiveTargetContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  } as ViewStyle,

  NoActiveTargetIcon: {
    width: Device.screenWidth - 32,
    height: 134,
  } as ViewStyle,

  ActiveTargetsContainer: {
    marginBottom: 24,
  } as ViewStyle,

  ViewClaimContainer: {
    backgroundColor: isDark ? colors.palette.black : colors.palette.white,
    paddingTop: 24,
    paddingBottom: 100
  } as ViewStyle,

  ViewClaimButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ViewClaimText: {
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.black,
    fontFamily: fonts.medium,
    marginHorizontal: 6,
  } as TextStyle,

  //
  // ListFooter: {
  //   top: -1,
  //   backgroundColor: isDark ? colors.palette.black : colors.palette.white,
  // } as ViewStyle,
  //
  // ViewClaimText: {
  //   fontSize: 14,
  //   color: isDark ? colors.palette.white : colors.palette.black,
  //   fontFamily: fonts.medium,
  // } as TextStyle,
  //
  //
  //
  //
  // ClaimItemContainer: {
  //   minHeight: 77,
  //   alignItems: 'center',
  //   borderColor: colors.palette.grey,
  // } as ViewStyle,

})
