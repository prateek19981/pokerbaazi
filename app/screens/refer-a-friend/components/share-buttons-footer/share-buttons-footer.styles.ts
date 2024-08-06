import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const gradientColors = ['rgba(0, 8, 53, 1)', 'rgba(1, 20, 106, 1)']
export const styles = StyleSheet.create({
  BottomButtons: {
    elevation: 10,
    shadowColor: colors.palette.black,
    shadowOffset: {
      width: 0,
      height: -5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    width: Device.windowWidth,
    padding: 16,
    flexDirection: 'row',
    paddingBottom: Device.isIOS ? 36 : 16,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  WhatsappText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24,
    marginLeft: 8,
  } as ViewStyle,

  WhatsAppButton: {
    marginLeft: 16,
    height: 48,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    backgroundColor: colors.palette.green0F,
  } as ViewStyle,

  ShareButton: {
    height: 48,
    width: 48,
    justifyContent: 'center',
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    borderColor: colors.palette.blue04,
    borderWidth: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,
})
