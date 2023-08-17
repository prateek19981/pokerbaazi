import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: !(Device.isIphoneX || Device.isAndroid) ? 10 * Device.tableScale : 50 * Device.tableScale,
    height: Device.screenHeight / 4,
    zIndex: 13,
  } as ViewStyle,

  Container: {
    justifyContent: "flex-start"
  },

  Flex: {
    flex: 1
  },

  TextContainer: {
    width: Device.screenWidth - 65,
    flexDirection: 'row',
    paddingTop: 5 * Device.tableScale,
    paddingBottom: 10 * Device.tableScale,
    paddingHorizontal: 10 * Device.tableScale,
    borderColor: colors.palette.yellow875,
    borderWidth: 1,
    borderRadius: 8,
    marginLeft: 15 * Device.tableScale,
    alignItems: 'center'
  },

  HeaderContainerStyle: {
    backgroundColor: colors.palette.black19,
    color: colors.palette.black18
  },

  NarrationText: {
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.regular,
    marginTop: 5 * Device.tableScale,
  },

  ProgressStyle: {
    position: 'absolute',
    marginLeft: 10 * Device.tableScale,
  },

  NarratorImage: {
    width: Device.screenWidth / 8,
    height: Device.screenWidth / 8,
    marginTop: 5 * Device.tableScale,
    marginRight: 10 * Device.tableScale,
  },

  ColoredText: {
    color: colors.palette.yellow875,
    fontSize: 12 * Device.tableScale,
    fontFamily: fonts.bold,
  },

  ChipsIcon: {
    height: 15 * Device.tableScale,
    width: 15 * Device.tableScale,
    marginBottom: -2
  }

})
