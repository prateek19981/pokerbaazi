import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  ModalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    overflow: 'hidden'
  } as ViewStyle,
  FlatlistContainer: {
    maxHeight: Device.screenHeight * 0.4
  },
  FlatlistContentContainer: {
    backgroundColor: colors.palette.black0F,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden',
    paddingBottom: 40
  } as ViewStyle,
  ModalOptionList: {
    width: Device.windowWidth - 16
  } as ViewStyle,
  ModalListContainer: {
    paddingHorizontal: 16,
    alignItems: 'center',
    height: 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 0.5,
    borderColor: colors.palette.grey373
  } as ViewStyle,
  ModalListContainerText: {
    color: colors.palette.greyA6A,
    flex: 1,
    fontSize: 14,
    fontWeight: '400',
    fontFamily: fonts.regular,
    paddingRight: 20
  } as TextStyle,
  ModalListContainerSelectedText: {
    flex: 1,
    color: colors.palette.white,
    fontSize: 14,
    fontWeight: '400',
    fontFamily: fonts.regular,
    paddingRight: 20
  } as TextStyle,
  HeaderContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden'
  },
  ModalHeader: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 21,
    padding: 16,
    backgroundColor: palette.black0F
  } as TextStyle
})
