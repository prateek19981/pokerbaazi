import React, { FunctionComponent, memo } from 'react'

import { ActionButtonAofProps } from './action-button-aof.props'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { styles } from './action-button-aof.styles'

const ActionButtonAofComponent: FunctionComponent<ActionButtonAofProps> = (props) => {
  const { onPress, imageSource, customStyle } = props

  return (
    <CustomTouchableOpacity withoutFeedback={true} style={styles.AofSubContainer} onPress={onPress}>
      <CustomImage
        resizeMode={'contain'}
        source={imageSource}
        style={[styles.ButtonCommonAof, customStyle]}
      />
    </CustomTouchableOpacity>
  )
}

export const ActionButtonAof = memo(ActionButtonAofComponent)
