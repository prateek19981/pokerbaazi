import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'

import { CustomTextInput } from '@components'

import { styles } from './poker-modal-hand-id.styles'
import { PokerModalHandIdProps } from './poker-modal-hand-id.props'

export const PokerModalHandId: React.FunctionComponent<PokerModalHandIdProps> = memo(forwardRef((props, ref) => {
  const textInputRef = useRef(null)

  const updateHandId = useRef((data) => {
    textInputRef.current?.setNativeProps({ text: `${data}` })
  }).current

  useImperativeHandle(ref, () => ({ updateHandId }))

  return (
      <CustomTextInput
        style={styles.HandIdText}
        ref={textInputRef}
        focusable={false}
        editable={false}
        underlineColorAndroid={null}
    />
  )
}), () => true)
