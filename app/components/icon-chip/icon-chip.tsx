import React, { memo } from 'react'
import { SvgProps } from 'react-native-svg'
import { View, Animated } from 'react-native'
import { images } from '@utils'
import { styles } from './icon-chip.styles'
import { IconChipProps } from './icon-chip.props'
import { CustomImage } from '../custom-image/custom-image'
export { IconChipTypes } from './icon-chip.props'

export const IconChip: React.FunctionComponent<IconChipProps> = memo((props: IconChipProps) => {
  const { type, animated, style } = props
  const Tag: any = animated ? Animated.View : View
  const img = images[type] || images.image_chip_default

  return (
    <Tag {...props} style={[styles.Container, style]}>
      {/* <Icon/> */}
      <CustomImage
        source={img}
        style={styles.Chip}
      />
    </Tag>
  )
})
