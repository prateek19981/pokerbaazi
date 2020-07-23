import { StyleSheet } from 'react-native'
import { color, font } from '../../theme'

export default StyleSheet.create({

  Wrapper: {
    flex: 1,
    flexDirection: 'column',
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
    color: color.palette.black,
    fontFamily: font.medium,
    fontSize: 24,
    lineHeight: 32,
  },
  LogoTextSuper: {
    color: color.palette.black,
    fontFamily: font.medium,
    fontSize: 8,
  },


  Version: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  VersionBug: {
    marginTop: 24,
    marginBottom: 16,
  },
  VersionLabel: {
    color: color.palette.lightGrey,
    fontFamily: font.regular,
    lineHeight: 24,
  },
  VersionValue: {
    color: color.palette.orangeDarker,
    fontFamily: font.medium,
    lineHeight: 32,
    fontSize: 18,
  },

  Card: {
    flexDirection: 'row',
    backgroundColor: color.palette.white,
    borderRadius: 8,
    width: '100%',
    height: 70,
    margin: 10,
    padding: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 2,
  },

  CardImage: {
    marginTop: 4,
    marginRight: 24,
  },

  CardContent: {
    flex: 1,
    marginTop: -2,
  },

  CardContentTitle: {
    color: color.palette.black,
    fontFamily: font.medium,
    fontSize: 12,
    lineHeight: 18,
  },

  CardContentDescription: {
    color: color.palette.lightGrey,
    fontFamily: font.regular,
    fontSize: 10,
    lineHeight: 16,
  },

  CardContentArrow: {
    marginTop: 4,
    marginLeft: 24,
  },


})
