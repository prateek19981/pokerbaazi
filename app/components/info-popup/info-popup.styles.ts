import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { POPUP_MARGIN_HORIZONTAL, POPUP_WIDTH } from '../../screens/poker-tables/poker-modals/constants'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ParentContainer: {
    flex: 1
  } as ViewStyle,

  Container: {
    marginHorizontal: 16,
    marginBottom: Device.insetBottom || 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 16,
    flex: 1,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    overflow: 'hidden',
    alignItems: 'center'
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginVertical: 16
  } as ViewStyle,

  HeaderText: {
    textAlign: 'center',
    color: colors.sideDrawerHeaderTextColorV2,
    fontSize: 18,
    marginRight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  BottomSheetHandleIndicatorStyle: {
    backgroundColor: colors.palette.white
  } as ViewStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.sideDrawerBackgroundColorV2
  } as ViewStyle,

  BottomSheetContainerStyle: {
    width: POPUP_WIDTH,
    marginHorizontal: POPUP_MARGIN_HORIZONTAL
  } as ViewStyle
})
