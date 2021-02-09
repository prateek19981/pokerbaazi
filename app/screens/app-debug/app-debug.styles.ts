import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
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
    color: colors.palette.black,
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
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    width: '100%',
    height: 70,
    margin: 10,
    padding: 20,

    // shadowColor: colors.palette.black,
    // shadowOffset: {
    //   width: 0,
    //   height: 1,
    // },
    // shadowOpacity: 0.22,
    // shadowRadius: 2.22,
    // elevation: 2,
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
    color: colors.palette.black,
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

  ClearStore: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 16,
  },

  Button: {
    marginTop: 16,
    flexDirection: 'row',
  },

  ClearStoreIcon: {
    marginRight: 6,
  },

  ButtonText: {
    color: colors.palette.blue,
  },

  ClearStoreAlert: {
    position: 'absolute',
    padding: 16,
    top: 48,
    flexDirection: 'row',
  },

  ClearStoreAlertIcon: {
    width: 32,
    height: 32,
    marginRight: 8,
  },

  ClearStoreAlertText: {
    fontSize: 20,
    lineHeight: 32,
    color: colors.palette.green22
  },

})
