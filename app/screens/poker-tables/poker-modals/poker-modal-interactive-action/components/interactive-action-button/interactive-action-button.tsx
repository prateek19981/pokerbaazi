import React, { memo } from 'react'
import { CustomFastText, CustomImage, CustomImageSource, CustomTouchableOpacity } from '@components'
import { styles } from './interactive-action-button.styles'

interface InteractiveActionButtonProps {
  onPress: () => void
  action: string
  imageSource: CustomImageSource | null
  isAof: boolean
}

const InteractiveActionButtonComponent = (props: InteractiveActionButtonProps): React.JSX.Element => {
  const { action, onPress, imageSource, isAof } = props

  return (
    <CustomTouchableOpacity style={styles.CommonBtnContainer} onPress={onPress}>
      <CustomImage contentFit={'contain'} source={imageSource} style={[styles.CommonBtn, isAof ? styles.AofBtn : {}]} />
      <CustomFastText style={styles.ActionText}>{action}</CustomFastText>
    </CustomTouchableOpacity>
  )
}

export const InteractiveActionButton = memo(InteractiveActionButtonComponent)
