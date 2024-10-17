import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end',
    flex: 1
  } as ViewStyle,
  ModalContentContainer: {
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    overflow: 'hidden',
    padding: 16,
    backgroundColor: colors.palette.white
  },
  HeaderText: {
    fontSize: 16,
    fontFamily: fonts.medium
  },
  SubText: {
    fontSize: 12,
    marginTop: 4,
    fontFamily: fonts.medium,
    color: colors.palette.grey373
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
    marginBottom: Math.min(Device.insetBottom, 50)
  },
  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  }
})
