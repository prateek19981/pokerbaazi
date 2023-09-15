import React, { FunctionComponent, memo } from 'react'

import { ActionButtonAofProps } from './action-button-aof.props'
import { CustomImage } from '@components'
import { styles } from './action-button-aof.styles'
import { Pressable } from 'react-native'

const ActionButtonAofComponent: FunctionComponent<ActionButtonAofProps> = (props) => {
  const { onPress, imageSource, customStyle } = props

  return (
    <Pressable style={styles.AofSubContainer} onPress={onPress}>
      <CustomImage
        resizeMode={'contain'}
        source={imageSource}
        style={[styles.ButtonCommonAof, customStyle]}
      />
    </Pressable>
  )
}

export const ActionButtonAof = memo(ActionButtonAofComponent)
