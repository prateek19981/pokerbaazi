import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end',
    flex: 1
  } as ViewStyle,

  ModalContentContainer: {
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
    overflow: 'hidden',
    alignItems: 'center',
    backgroundColor: colors.palette.white
  },

  ButtonContainer: {
    backgroundColor: colors.palette.blue04,
    height: 48,
    width: Device.windowWidth - 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: Device.isAndroid ? 30 : Math.min(Device.insetBottom, 50)
  },
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  },
  ExclusiveText: {
    color: colors.palette.black212,
    fontFamily: fonts.semibold,
    fontSize: 16,
    marginTop: 23,
    marginBottom: 4
  },
  ShowText: {
    color: colors.palette.grey909,
    fontFamily: fonts.medium,
    fontSize: 12
  },
  ImageBackgroundContainer: {
    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
    height: 98,
    width: 200,
    gap: 44,
    justifyContent: 'center',
    position: 'absolute'
  },
  ImageStyle: {
    position: 'absolute',
    height: 107,
    width: 248
  },
  IconsContainer: {
    marginTop: 32,
    flexDirection: 'row',
    alignItems: 'center',
    height: 98,
    width: 200,
    gap: 44,
    justifyContent: 'center'
  },
  SideIcons: {
    height: 77,
    width: 77
  },
  TopIcon: {
    position: 'absolute',
    height: 98,
    width: 98
  }
})
