import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ContainerIOS: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 50,
    paddingTop: 100,
  } as ViewStyle,

  Container: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.palette.black0090,
    paddingBottom: 50,
    paddingTop: 100,
  } as ViewStyle,

  AppVersionLogo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  } as ImageStyle,

  CloseButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.inverseWhiteBlackColor,
    borderColor: colors.inverseBlackWhiteColor,
    borderWidth: 1,
    borderRadius: 50,
    marginHorizontal: (Device.screenWidth - 50) / 2,
    marginTop: 10,
    paddingVertical: 10,
    width: 50,
    height: 50,
  } as ViewStyle,

  CloseButtonText: {
    fontSize: 20,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  ScrollView: {
    paddingHorizontal: 20,
  } as ViewStyle,

})
