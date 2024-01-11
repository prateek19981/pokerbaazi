import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    width: Device.screenWidth,
    height: Device.screenWidth - 47 * Device.tableScale,
    paddingHorizontal: 16 * Device.tableScale,
    paddingVertical: 15 * Device.tableScale
  },
  Title: {
    fontFamily: fonts.bold,
    color: colors.palette.greyF2,
    fontSize: 18 * Device.tableScale,
  },
  Flex: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  IconContainer: {
    padding: 5,
  },
  Icon: {
    width: 27 * Device.tableScale,
    height: 27 * Device.tableScale,
    marginLeft: 5 * Device.tableScale,
  },
  RunMeterTextBackground: {
    position: 'absolute',
    bottom: 20 * Device.tableScale,
    alignSelf: 'center',
    width: Device.screenWidth / 1.1,
    height: 85 * Device.tableScale,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 80 * Device.tableScale
  },
  RunMeterText: {
    fontFamily: fonts.medium,
    color: colors.palette.white,
    fontSize: 13 * Device.tableScale,
    flexWrap: 'wrap',
    textAlign: 'center',
    marginVertical: 2 * Device.tableScale
  },
  ColoredText: {
    fontFamily: fonts.bold,
    fontSize: 13 * Device.tableScale,
  },
  RunMeterHint: {
    color: colors.palette.white,
    fontSize: 10.5 * Device.tableScale,
  },
  TitleContainer: {
    height: 50,
    width: Device.screenWidth,
    backgroundColor: colors.palette.black60D,
    paddingHorizontal: 16 * Device.tableScale,
    paddingTop: 15
  }
})
