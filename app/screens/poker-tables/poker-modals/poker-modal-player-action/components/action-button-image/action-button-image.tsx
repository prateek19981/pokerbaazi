import React, { FunctionComponent, memo } from 'react'

import { ActionButtonImageProps } from './action-button-image.props'
import { CustomImageBackground, CustomText, CustomTouchableOpacity } from '@components'
import { styles } from './action-button-image.styles'

const ActionButtonImageComponent: FunctionComponent<ActionButtonImageProps> = (props) => {
  const { onPress, imageSource, customStyle, title, subtitle } = props

  return (
    <CustomTouchableOpacity style={styles.SubContainer} onPress={onPress}>
      <CustomImageBackground
        resizeMode={'contain'}
        source={imageSource}
        style={[styles.ButtonCommon, customStyle]}
      >
      <CustomText style={styles.TableButtonTitle}>{title}</CustomText>
      {subtitle && <CustomText style={styles.TableButtonSubtitle}>{subtitle}</CustomText>}
      </CustomImageBackground>
    </CustomTouchableOpacity>
  )
}

export const ActionButtonImage = memo(ActionButtonImageComponent)
