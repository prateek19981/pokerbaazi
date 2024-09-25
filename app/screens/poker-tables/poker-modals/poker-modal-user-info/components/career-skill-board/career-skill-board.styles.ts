import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_MODALS } from '../../../../poker-table-view/poker-table-view.config'
import { POPUP_WIDTH } from '../../../constants'

export const styles = StyleSheet.create({
  OuterContainer: {
    width: Device.screenWidth,
    height: Device.screenHeight,
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: Z_INDEX_MODALS.USER_INFO_NOTES_EDIT,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  InnerContainer: {
    height: Math.min(Math.round(Device.screenHeight * 0.7), 700),
    alignItems: 'center',
    justifyContent: 'center',
    width: POPUP_WIDTH,
    marginHorizontal: 0
  } as ViewStyle
})
