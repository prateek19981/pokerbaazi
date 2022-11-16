import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Modal: {
    position: 'absolute',
    top: Device.tableHeight + 25 * Device.tableScale,
    left: 15 * Device.tableScale,
  } as ViewStyle,

  Container: {
    justifyContent: "flex-start"
  },

  TextContainer: {
    width: Device.screenWidth / 2.1,
    height: Device.screenHeight / 10,
    paddingTop: 5,
    paddingBottom: 10,
    paddingHorizontal: 10,
    marginLeft: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  HandRankingText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    marginTop: 5,
    textAlignVertical: 'center'
  },

})
