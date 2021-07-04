import { images } from '@utils'
import React, { memo } from 'react'
import { Animated, View } from 'react-native'
import { CustomImage } from '../custom-image/custom-image'
import { IconChipProps } from './icon-chip.props'
import { styles } from './icon-chip.styles'
export { IconChipTypes } from './icon-chip.props'

export const IconChip: React.FunctionComponent<IconChipProps> = memo((props: IconChipProps) => {
  const { type, animated, style } = props
  const img = images[type] || images.image_chip_default

  if (animated) {
    return (
      <Animated.View {...props} style={[styles.Container, style]}>
        <CustomImage source={img} style={styles.Chip} />
      </Animated.View>
    )
  } else {
    return (
      <View {...props} style={[styles.Container, style]}>
        <CustomImage source={img} style={styles.Chip} />
      </View>
    )
  }
})
