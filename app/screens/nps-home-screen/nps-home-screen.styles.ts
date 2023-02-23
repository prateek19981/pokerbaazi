import { Device } from "@utils"
import { colors, fonts } from "@theme"
import { StyleSheet, ViewStyle } from "react-native"

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  ScrollViewContainer: {
    flex: 1,
  },

  HeaderStyle: {
    backgroundColor: colors.palette.black00,
    paddingVertical: 10
  } as ViewStyle,

  CommonContainer: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.palette.yellowC0E,
    overflow: 'hidden'
  },

  ContentContainerStyle: {
    alignItems: 'center'
  },

  VideoContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    width: Device.screenWidth,
    height: Device.screenHeight / 1.44,
    alignItems: 'flex-start',
    marginBottom: 40 * Device.tableScale
  },

  Video: {
    width: '100%',
    height: '100%',
  },

  ButtonsContainer: {
    position: 'absolute',
    top: Device.screenHeight / 1.44,
    width: Device.screenWidth,
    alignItems: 'center',
    flexDirection: 'row'
  },

  LeftCTAButtonContainer: {
    position: 'absolute',
    left: 2,
    zIndex: 1
  },

  RightCTAButtonContainer: {
    position: 'absolute',
    right: 2,
  },

  LeftCTAButton: {
    width: Device.screenWidth / 1.88,
    height: Device.screenWidth / 4,
    zIndex: 1,
  },

  RightCTAButton: {
    width: Device.screenWidth / 1.88,
    height: Device.screenWidth / 4,
  },

  BannerStyle1: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.95,
    justifyContent: 'center',
  },

  BannerStyle2: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.85,
    justifyContent: 'center',

  },

  BannerStyle3: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.79,
    justifyContent: 'center',
  },

  BannerStyle4: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2,
    justifyContent: 'center',
  },

  BannerStyle5: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2,
    justifyContent: 'center',
  },

  TnCContainer: {
    width: Device.screenWidth,
    paddingVertical: 16,
    paddingHorizontal: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15
  } as ViewStyle,

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  TnCTitle: {
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    fontSize: 14,
    marginLeft: 10
  },

  ReadMoreText: {
    fontFamily: fonts.medium,
    color: colors.palette.yellowE31,
    fontSize: 13,
  },

  ArrowRight: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 5
  }

})
