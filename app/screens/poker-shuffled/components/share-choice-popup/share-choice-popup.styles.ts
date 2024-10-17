import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  },
  Container: {
    backgroundColor: colors.palette.black1D2,
    borderTopRightRadius: 16,
    borderTopLeftRadius: 16,
    padding: 16,
    paddingBottom: Math.max(Device.insetBottom, 50)
  },
  HeaderText: {
    color: colors.palette.greyF2,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  ButtonsContainer: {
    marginTop: 18,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16
  },
  Button: {
    flex: 1,
    backgroundColor: colors.palette.black2F3,
    borderRadius: 8,
    padding: 2,
    paddingBottom: 12,
    alignItems: 'center'
  },
  IconContainer: {
    height: 94,
    width: '100%',
    marginBottom: 12,
    padding: 15,
    backgroundColor: colors.palette.black171,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderColor: colors.palette.black2F3
  },
  Icon: {
    height: 64,
    width: 64
  },
  ButtonText: {
    color: colors.palette.greyF2
  }
})
