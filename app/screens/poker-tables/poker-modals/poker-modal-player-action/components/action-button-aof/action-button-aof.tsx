import React, { FunctionComponent, memo } from 'react'

import { ActionButtonAofProps } from './action-button-aof.props'
import { CustomImage, CustomPressable } from '@components'
import { styles } from './action-button-aof.styles'

const ActionButtonAofComponent: FunctionComponent<ActionButtonAofProps> = (props) => {
  const { customRef, onPress, onPressIn, onPressOut, imageSource, customStyle } = props

  return (
    <CustomPressable animated={false} style={styles.AofSubContainer} onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      <CustomImage
        ref={customRef}
        resizeMode={'contain'}
        source={imageSource}
        style={[styles.ButtonCommonAof, customStyle]}
      />
    </CustomPressable>
  )
}

export const ActionButtonAof = memo(ActionButtonAofComponent)
