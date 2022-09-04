import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'

import { CustomTextInput } from '@components'

import { BlockHandStrengthProps, BlockHandStrengthRef } from './block-hand-strength.props'
import { styles } from './block-hand-strength.styles'

export const BlockHandStrength: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockHandStrengthProps, ref: Ref<BlockHandStrengthRef>) => {

    const handStrengthInputRef = useRef(null)

    const hide = useRef(() => {
      handStrengthInputRef.current && handStrengthInputRef.current.setNativeProps({ opacity: 0 })
    }).current

    const show = useRef((handStrength: string) => {
      handStrengthInputRef.current.setNativeProps({ text: `${handStrength}`, opacity: 1 })
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <CustomTextInput
        ref={handStrengthInputRef}
        style={styles.HandStrengthInput}
        editable={false}
        underlineColorAndroid={null}
      />
    )
  })
)
