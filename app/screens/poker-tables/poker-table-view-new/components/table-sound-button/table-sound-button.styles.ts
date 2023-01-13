import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Z_INDEX_BLOCKS } from '../../poker-table-view-new.config'

export const styles = StyleSheet.create({
  TableSoundButton: {
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: 145,
    right: 10,
    zIndex: 11,
    padding: 15,
  } as ViewStyle,

  SoundButton: {
    height: 45,
    width: 45,
    zIndex: 11,
  } as ImageStyle,

})
