import React, { memo } from 'react'
import { styles } from './action-button.styles'
import { CustomFastText, CustomLinearGradient, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'

const GRADIENT_START = { x: 0, y: 0 }
const GRADIENT_END = { x: 0, y: 1 }
const GRADIENT_COLORS = [colors.palette.yellowF5C, colors.palette.orangeC86]
const GRADIENT_LOCATIONS = [0, 1]

export interface OFCActionButtonProps {
  title: string
  onPress: () => void
  showButtonOnLeft?: boolean
}

const OFCActionButton = memo((props: OFCActionButtonProps) => {
  const { title, onPress, showButtonOnLeft = false } = props
  return (
    <CustomTouchableOpacity
      style={[styles.Container, showButtonOnLeft ? styles.PositionLeft : styles.PositionRight]}
      onPress={onPress}
      hitSlop={styles.HitSlop}
    >
      <CustomLinearGradient
        colors={GRADIENT_COLORS}
        locations={GRADIENT_LOCATIONS}
        start={GRADIENT_START}
        end={GRADIENT_END}
        style={styles.ContainerGradient}
      >
        <CustomFastText style={styles.ButtonTitle}>{title}</CustomFastText>
      </CustomLinearGradient>
    </CustomTouchableOpacity>
  )
})

export default OFCActionButton
