import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  SupportButtonContainer: {
    height: 50,
    borderRadius: 25,
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderWidth: 1.25,
    borderColor: colors.palette.blue04T40,
    backgroundColor: isDark ? colors.palette.whiteT85 : colors.palette.blackT85,
    position: 'absolute',
    bottom: 100,
    right: 10,
  } as ViewStyle,

  IconContainer: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  } as ViewStyle,

  SupportLabel: {
    position: 'absolute',
    right: 10,
    top: 16,
    width: 75,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.inverseWhiteBlackColor,
    textAlign: 'left'
  } as TextStyle,

  CallUsImage: {
    width: 117,
    height: 52
  } as ImageStyle,

  ChatWithUsImage: {
    width: 129,
    height: 52
  } as ImageStyle,

  SupportMenuContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 18,
    backgroundColor: colors.palette.transparent,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingBottom: 100,
  } as ViewStyle,

  MenuItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  MenuItemContainerView: {
    backgroundColor: isDark ? colors.palette.whiteT85 : colors.palette.blackT85,
    borderRadius: 25,
    left: 10,
    marginTop: 20,
  } as ViewStyle,

  Icon: {
    height: 50,
    width: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  CrossIcon: {
    minWidth: 0,
  } as ViewStyle,

  MenuTitle: {
    marginLeft: 20,
    color: colors.inverseWhiteBlackColor,
    fontFamily: fonts.medium
  } as TextStyle,

  HandleIndicatorStyle: {
    display: 'none'
  } as ViewStyle,

})
