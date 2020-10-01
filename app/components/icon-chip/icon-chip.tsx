import React, { memo } from 'react'
import { SvgProps } from 'react-native-svg'
import { View, Animated } from 'react-native'
import images from './icon-chip.images'
import { styles } from './icon-chip.styles'
import { IconChipProps } from './icon-chip.props'
export { IconChipTypes } from './icon-chip.props'

export const IconChip: React.FunctionComponent<IconChipProps> = memo((props: IconChipProps) => {
  const { type, animated, style } = props
  const Tag: any = animated ? Animated.View : View
  const Icon: React.FC<SvgProps> = images[type] || images.default

  return (
    <Tag {...props} style={[styles.Container, style]}>
      <Icon/>
    </Tag>
  )
})
