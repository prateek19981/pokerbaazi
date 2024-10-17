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
    paddingTop: 24,
    paddingBottom: Math.max(Device.insetBottom, 50),
    alignItems: 'center'
  },
  HeaderText: {
    color: colors.palette.white,
    marginTop: 12,
    fontSize: 16,
    fontFamily: fonts.medium,
    textAlign: 'center'
  },
  ButtonsContainer: {
    marginTop: 24,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  ButtonDark: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.white,
    height: 48,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },

  ButtonLight: {
    flex: 1,
    backgroundColor: colors.palette.white,
    borderRadius: 8,
    height: 48,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },

  ButtonTextDark: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.blue04
  },
  ButtonTextLight: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: colors.palette.white
  },
  Image: {
    height: 160,
    width: 290
  },
})
