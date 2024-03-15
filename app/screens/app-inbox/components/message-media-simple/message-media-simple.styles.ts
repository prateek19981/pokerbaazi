import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { IMAGE_ASPECT_RATIO } from '@constants'

export const styles = StyleSheet.create({
  SingleMediaContainer: {
    width: '100%',
    aspectRatio: 1 / IMAGE_ASPECT_RATIO,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden'
  },

  CardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
})
