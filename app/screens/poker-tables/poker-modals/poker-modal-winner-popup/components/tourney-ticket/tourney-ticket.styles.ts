import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({

  TicketDetails: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 0.75 * Device.tableWidth,
    marginVertical: -10,
  } as ViewStyle,

  TicketImage: {
    resizeMode: 'contain',
    height: 80,
    width: '100%',
  } as ImageStyle,

  TicketContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    width: 0.65 * Device.tableWidth,
  } as ViewStyle,

  TicketIconContainer: {
    alignItems: 'center',
  } as ViewStyle,

  TicketIcon: {
    width: 35 * Device.tableScale,
    height: 31 * Device.tableScale,
    marginBottom: 5,
  } as ImageStyle,

  TicketTextContainer: {
    backgroundColor: colors.palette.yellowF2,
    borderRadius: 3,
    paddingHorizontal: 6,
    paddingVertical: 3,
  } as ViewStyle,

  TicketText: {
    fontSize: 9,
    fontFamily: fonts.bold,
    color: colors.palette.yellowFFE7
  } as TextStyle,

  TicketInfoContainer: {
    flex: 1,
    marginHorizontal: 10,
    justifyContent: 'space-around',
  } as ViewStyle,

  TicketName: {
    color: colors.palette.yellowFFE7,
    fontSize: 12,
    letterSpacing: 0.25,
    fontFamily: fonts.semibold,
  } as TextStyle,

  TicketDate: {
    color: colors.palette.orangeF7C,
    lineHeight: 16,
    fontSize: 11,
    letterSpacing: 0.45,
    fontFamily: fonts.medium,
  } as TextStyle,

  TicketArrowIcon: {
    width: 18,
    height: 18,
  } as ImageStyle,

})
