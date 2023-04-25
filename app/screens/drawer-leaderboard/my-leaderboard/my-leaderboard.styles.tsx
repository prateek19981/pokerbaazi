import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const styles = StyleSheet.create({
  Container: {
    flexGrow: 1,
    backgroundColor: colors.palette.black24,
  } as ViewStyle,
  HeaderContainer: {
    backgroundColor: colors.palette.black24,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey31,
    marginBottom: 10,
  },
  FilterContainer: {
    marginTop: 20,
    marginBottom: 5,
  } as ViewStyle,
  ErrorWithoutBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: Device.screenHeight - Device.statusBarHeight - Device.tabBarHeight - 70,
    paddingHorizontal: 26
  },
  ErrorWithBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    paddingHorizontal: 26
  },
  ErrorDetailText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.text,
    marginTop: 10,
    marginBottom: 20
  } as TextStyle,
  ErrorButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green22,
    borderRadius: 4,
  } as TextStyle,
  ErrorInfoText: {
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    // paddingHorizontal: 40,
    fontSize: 16,
    textAlign: 'center'
  } as TextStyle,
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  FilterContainerBanners: {
    marginTop: 0,
  } as ViewStyle,
  BannerContainer: {
    marginTop: 16
  },
  FlatListContainer: {
    flex: 1,
    // paddingTop: 10,
  } as ViewStyle,

  CompleteBoardContainer: {
    height: 55,
    marginTop: 15,
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  } as ViewStyle,

  FlagIcon: {
    height: 24,
    width: 24,
  } as ImageStyle,

  TextContainer: {
    flex: 1,
    marginLeft: 15,
  } as ViewStyle,

  LinkText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.blue67,
    textAlign: 'center',
  } as TextStyle,

  TitleText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.greyD4D,
  } as TextStyle,

  DescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.grey70,
  } as TextStyle,
  Promotion: {
    marginRight: 10,
  },
  DoubleQuote: {
    transform: [{ rotateY: '180deg' }]
  }
})
