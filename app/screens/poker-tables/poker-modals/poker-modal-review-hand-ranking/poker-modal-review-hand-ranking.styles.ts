import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const barHeight = Math.ceil(12 * Device.tableScale)

export const styles = StyleSheet.create({
  Modal: {
    top: Device.tableHeight + Device.tableShift + 4 * Device.tableScale - barHeight,
    position: 'absolute',
    left: Device.screenWidth / 5,
  } as ViewStyle,

  Container: {
    justifyContent: "flex-start"
  },

  TextContainer: {
    width: Device.screenWidth / 2.1,
    height: Device.screenHeight / 10,
    paddingTop: 5,
    paddingHorizontal: 15,
    marginLeft: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  HandRankingText: {
    color: colors.palette.white,
    fontSize: 15 * Device.tableScale,
    fontFamily: fonts.regular,
    marginTop: 5 * Device.tableScale,
    textAlignVertical: 'center',
  },

})
