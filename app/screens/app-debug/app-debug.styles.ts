import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  },

  ContentContainer: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 64,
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
  },

  LogoTextSuper: {
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.medium,
    fontSize: 8,
  },

  Version: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 20,
  },

  VersionBug: {
    marginTop: 12,
    marginBottom: 8,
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
    width: '100%',
    margin: 5,
    paddingHorizontal: 10,
    paddingVertical: 24,
    borderRadius: 12,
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
