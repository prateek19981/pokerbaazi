import React, { FunctionComponent, memo } from 'react'

import { ActionButtonProps } from './action-button.props'
import { CustomText, CustomTouchableOpacity } from '@components'
import { styles } from './action-button.styles'

const ActionButtonComponent: FunctionComponent<ActionButtonProps> = (props) => {
  const { title, onPress, customStyle } = props

  return (
    <CustomTouchableOpacity testID={`game-table-action-button-${title.toLocaleLowerCase()}`} style={[styles.ButtonCommon, customStyle]} onPress={onPress}>
      <CustomText style={styles.TableButtonTitle}>{title}</CustomText>
    </CustomTouchableOpacity>
  )
}

export const ActionButton = memo(ActionButtonComponent)
