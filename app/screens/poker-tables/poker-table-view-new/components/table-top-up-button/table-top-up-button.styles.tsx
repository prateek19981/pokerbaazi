import { ImageStyle, StatusBar, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'
import { colors } from '@theme'

export const styles = StyleSheet.create({

  TableTopUpButton: {
    height: 44,
    width: 58,
    justifyContent: 'center',
    paddingLeft: 8,
    alignItems: 'flex-start',
    position: 'absolute',
    bottom: 48,
    right: -2,
    zIndex: Z_INDEX_BLOCKS.TOP_UP,
    borderWidth: 2,
    borderColor: colors.palette.blue48,
    backgroundColor: colors.palette.black0E,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100,
  } as ViewStyle,

  TopUpIcon: {
    height: 26,
    width: 26
  } as ImageStyle,

})
