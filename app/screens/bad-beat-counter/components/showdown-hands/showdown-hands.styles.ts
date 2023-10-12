import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

const IMAGE_WIDTH = Device.screenWidth
const IMAGE_HEIGHT = Device.screenWidth + 16 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.blueF31,
    width: Device.screenWidth - 40 * Device.tableScale,
    alignSelf: 'center',
    borderRadius: 8,
    overflow: 'hidden',
  },
  ImgBackgroundPattern: {
    position: 'absolute',
    width: Device.screenWidth - 40 * Device.tableScale,
    height: 110 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center'
  },

  TotalHands: {
    width: 70 * Device.tableScale,
    height: 70 * Device.tableScale,
    marginHorizontal: 12 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
  },

  ShowDownHandsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  Flex: {
    flex: 1,
  },

  ShowdownHandText: {
    fontSize: 16 * Device.tableScale,
    fontFamily: fonts.medium,
    color: colors.palette.greyD3D,
  },

  Description: {
    fontSize: 10.5 * Device.tableScale,
    fontFamily: fonts.regular,
    color: colors.palette.greyF2,
    marginTop: 6 * Device.tableScale,
    lineHeight: 16,
    flexWrap: 'wrap',
    marginRight: 15
  },

  ShowdownTextContainer: {
    position: 'absolute',
    width: 70 * Device.tableScale,
    height: 70 * Device.tableScale,
    marginHorizontal: 12 * Device.tableScale,
    justifyContent: 'center',
    alignItems: 'center',
  },

  NumOfShowdowns: {
    fontFamily: fonts.bold,
    color: colors.palette.white,
  },
  ShowDownHandsFontSize: {
    fontSize: 23 * Device.tableScale,
  },
  ShowDownHandsSmallFontSize: {
    fontSize: 14 * Device.tableScale,
  }

})
