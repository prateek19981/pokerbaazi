import React, { memo } from 'react'
import { CustomImage, CustomImageSource, CustomTouchableOpacity } from '@components'
import { styles } from './rit-action-button.styles'

interface RitActionButtonProps {
  onPress: () => void
  imageSource: CustomImageSource | null
}

const RitActionButtonComponent = (props: RitActionButtonProps): React.JSX.Element => {
  const { onPress, imageSource } = props

  return (
    <CustomTouchableOpacity onPress={onPress}>
      <CustomImage contentFit={'contain'} source={imageSource} style={styles.RitCommonBtn} />
    </CustomTouchableOpacity>
  )
}

export const RitActionButton = memo(RitActionButtonComponent)
