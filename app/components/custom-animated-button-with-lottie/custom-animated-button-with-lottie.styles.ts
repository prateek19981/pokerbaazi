import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ButtonContainer: {
    width: '82%',
    backgroundColor: colors.palette.green536,
    borderRadius: 4,
    paddingVertical: 15,
    alignSelf: 'center',
    marginTop: 40,
  },

  ButtonText: {
    fontSize: 15,
    fontFamily: fonts.bold,
    color: colors.palette.white,
    textAlign: 'center',
  },

  RibbonImage: {
    position: 'absolute',
    top: -4,
    right: 10,
    width: 25,
    height: 30,
  },

  DownArrowLottie: {
    marginTop: 10,
    width: 85,
    height: 85,
    alignSelf: 'center',
  },

  Progress: {
    position: 'absolute',
    width: 0,
    height: Device.isAndroid ? 54 : 48,
    backgroundColor: colors.palette.green623,
    borderRadius: 4,
  },

  LoadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },

  LoadingText: {
    fontSize: 15,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    marginRight: 5
  }
})
