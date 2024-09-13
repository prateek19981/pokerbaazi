import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config.ts'
import { POPUP_WIDTH } from '../../../constants.ts'

export const styles = StyleSheet.create({

  OuterContainer: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: Z_INDEX_MODALS.USER_INFO_NOTES_EDIT,
    justifyContent: 'center'
  } as ViewStyle,

  InnerContainer: {
    width: POPUP_WIDTH,
    marginHorizontal: (Device.screenWidth - POPUP_WIDTH) / 2
  } as ViewStyle

})
