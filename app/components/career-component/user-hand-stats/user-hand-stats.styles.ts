import { fonts } from "@theme"
import { StyleSheet, TextStyle, ViewStyle } from "react-native"

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    height: 198,
    borderRadius: 16,
    marginTop: 16,
    paddingLeft: 27,
    paddingRight: 20,
    flexDirection: 'row'
  } as ViewStyle,

  BetInfoContainer: {
    flex: 1,
    paddingVertical: 41
  } as ViewStyle,

  BetInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  Progress: {
    flex: 1,
    color: colors.palette.grey92,
    fontWeight: '500',
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
  } as TextStyle,

  BulletContainer: {
    flex: 3,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  } as ViewStyle,

  Bullet: {
    width: 14,
    height: 14,
    borderRadius: 14
  } as ViewStyle,

  BetType: {
    color: colors.palette.grey92,
    fontWeight: '400',
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 15,
    marginLeft: 10
  } as TextStyle,

  BetProgressContainerVertical: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 17,
  } as ViewStyle,

  BetProgressContainerHorizontal: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 17,
  } as ViewStyle
})
