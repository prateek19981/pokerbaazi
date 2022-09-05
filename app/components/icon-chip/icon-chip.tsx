import React, { memo } from 'react'
import { Animated, View } from 'react-native'

import { images } from '@utils'

import { CustomImage } from '../custom-native-components'

import { IconChipProps } from './icon-chip.props'
import { styles } from './icon-chip.styles'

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
