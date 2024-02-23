import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  Foul: {
    position: 'absolute',
    alignSelf: 'center',
    height: 130 * Device.tableScale,
    width: 159 * Device.tableScale,
    zIndex: 15
  },

  FoulBottom: {
    height: 200 * Device.tableScale,
    width: 244 * Device.tableScale,
  },

  OFCFoulEmojiContainer: {
    zIndex: 20,
  } as ViewStyle,

  OFCFoulEmojiStyle: {
    height: 150,
    width: 150,
    transform: [{ translateY: -50 * Device.tableScale }],
  }

})
