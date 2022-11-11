import React, { FunctionComponent, memo } from 'react'

import { ActionButtonProps } from './action-button.props'
import { CustomPressable, CustomText } from '@components'
import { styles } from './action-button.styles'

const ActionButtonComponent: FunctionComponent<ActionButtonProps> = (props) => {
  const { title, onPress, customStyle } = props

  return (
    <CustomPressable animated={true} style={[styles.ButtonCommon, customStyle]} onPress={onPress}>
      <CustomText style={styles.TableButtonTitle}>{title}</CustomText>
    </CustomPressable>
  )
}

export const ActionButton = memo(ActionButtonComponent)
