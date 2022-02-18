import { colors } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    margin: 16
  } as ViewStyle,
  ImageBackground: {
    width: 81,
    height: 81,
    marginLeft: 270,
  },
  BackgroundImage: {
    height: 330,
    backgroundColor: colors.palette.blue03,
    borderRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 4.5,
  } as ViewStyle,
  TitleIcon: {
    width: 35,
    height: 35
  },
  TitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 25,
    marginLeft: 24
  },
  TextContainer: {
    backgroundColor: colors.palette.blue5E,
    paddingLeft: 10,
    paddingRight: 20,
    paddingTop: 6,
    paddingBottom: 6,
    borderTopEndRadius: 16,
    borderBottomEndRadius: 16,
  } as ViewStyle,
  Title: {
    color: colors.palette.white,
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 20,
    letterSpacing: 0.005,
    // padding: 6,
    paddingRight: 40,
    borderRadius: 30
  } as TextStyle,
  LeftRow: {
    flexDirection: 'column',
    marginLeft: 30
  } as ViewStyle,
  RightRow: {
  } as ViewStyle,
  Content: {
    flexDirection: 'row',
    marginTop: 20,
    width: 280
  } as ViewStyle,
  Icon: {
    padding: 10,
    width: 30,
    height: 30
  } as ImageStyle,
  TitleText: {
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17,
    fontWeight: '500'
  } as TextStyle,
  SubTitleText: {
    color: colors.palette.greyD3,
    fontWeight: '400',
    fontSize: 12,
    lineHeight: 16,
    marginTop: 3
  } as TextStyle,
  TileContainer: {
    // width: 300
    marginLeft: 15,
    marginBottom: 15
  } as ViewStyle,
  Divider: {
    borderColor: colors.palette.blue12,
    borderLeftWidth: 2,
    height: 38,
    marginLeft: 15
  },
  Button: {
    color: colors.palette.blue68,
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 16
  }
})
