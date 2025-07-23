import React, { memo } from 'react'
import { CustomFastText, CustomImage, CustomImageSource, CustomPressable, CustomTouchableOpacity, CustomView, InnerShadowButtonType } from '@components'
import { styles } from './interactive-action-button.styles'
import LinearGradient from 'react-native-linear-gradient'
import { colors } from '@theme'

interface InteractiveActionButtonProps {
  onPress: () => void
  action: string
  imageSource?: CustomImageSource | null
  isAof: boolean
  isNew?: boolean
  color?: string
  shadowColor?: string
}

const RIT_GRADIENT_START = { x: 0, y: 0 }
const RIT_GRADIENT_END = { x: 0, y: 1 }

const RIT_GRADIENT_COLOR_SCHEME = [
  colors.palette.white20,
  colors.palette.transparent,
  colors.palette.transparent
]

const InteractiveActionButtonComponent = (props: InteractiveActionButtonProps): React.JSX.Element => {
  const { action, onPress, color, shadowColor, imageSource, isAof, isNew } = props

  if (isNew) {
    return (
      <CustomPressable style={styles.NewCommonButtonContainer} onPress={onPress}>
        <CustomView style={[styles.NewCommonButton, styles.NewCommonButtonShadow, color ? { backgroundColor: shadowColor } : {}]} />
        <LinearGradient
          start={RIT_GRADIENT_START}
          end={RIT_GRADIENT_END}
          colors={RIT_GRADIENT_COLOR_SCHEME}
          style={[styles.NewCommonButton, color ? { backgroundColor: color } : {}]}
        >
          <CustomFastText style={styles.NewActionText}>{action}</CustomFastText>
        </LinearGradient>
      </CustomPressable>
    )
  }
  return (
    <CustomTouchableOpacity style={styles.CommonBtnContainer} onPress={onPress}>
      {imageSource ? <CustomImage contentFit={'contain'} source={imageSource} style={[styles.CommonBtn, isAof ? styles.AofBtn : {}]} /> : null}
      <CustomFastText style={styles.ActionText}>{action}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

export const InteractiveActionButton = memo(InteractiveActionButtonComponent)
