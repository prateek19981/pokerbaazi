import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    marginTop: 50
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
    paddingTop: 5,
    paddingBottom: 10,
    paddingHorizontal: 10,
    borderColor: colors.palette.greenFE0,
    borderWidth: 1,
    borderRadius: 8,
    marginLeft: 15,
    alignItems: 'center'
  },

  HeaderContainerStyle: {
    backgroundColor: colors.palette.black19,
    color: colors.palette.black18
  },

  NarrationText: {
    color: colors.palette.white,
    fontSize: 13,
    fontFamily: fonts.regular,
    marginTop: 5,
  },

  ProgressStyle: {
    position: 'absolute',
    marginLeft: 10,
  },

  NarratorImage: {
    width: Device.screenWidth / 8,
    height: Device.screenWidth / 8,
    marginTop: 5,
    marginRight: 10,
  },

  ColoredText: {
    color: colors.palette.greenFF6,
    fontSize: 13,
    fontFamily: fonts.regular,
  },

  ChipsIcon: {
    height: 13,
    width: 13
  }

})
