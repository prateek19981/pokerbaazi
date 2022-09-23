import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 128,
    paddingVertical: 64,
    backgroundColor: colors.screenBackgroundColorHigh
  },

  Header: {
    marginBottom: 30,
  },

  Logo: {
    height: 32,
    flexDirection: 'row',
    justifyContent: 'center',
  },

  LogoText: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium,
    fontSize: 24,
    lineHeight: 32,
  },

  LogoTextSuper: {
    color: colors.palette.black,
    fontFamily: fonts.medium,
    fontSize: 8,
  },

  Version: {
    flexDirection: 'column',
    alignItems: 'center',
  },

  VersionBug: {
    marginTop: 24,
    marginBottom: 16,
    height: 48,
    width: 48,
  },

  VersionLabel: {
    color: colors.palette.lightGrey,
    fontFamily: fonts.regular,
    lineHeight: 24,
  },

  VersionValue: {
    color: colors.palette.orangeDarker,
    fontFamily: fonts.medium,
    lineHeight: 32,
    fontSize: 18,
  },

  Card: {
    flexDirection: 'row',
    borderRadius: 8,
    width: '100%',
    height: 70,
    margin: 10,
    padding: 20,
  },

  CardImage: {
    width: 24,
    height: 24,
    marginTop: 4,
    marginRight: 24,
  },

  CardContent: {
    flex: 1,
    marginTop: -2,
  },

  CardContentTitle: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 18,
  },

  CardContentDescription: {
    color: colors.palette.lightGrey,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 16,
  },

  CardContentArrow: {
    marginTop: 4,
    marginLeft: 24,
  },

})
