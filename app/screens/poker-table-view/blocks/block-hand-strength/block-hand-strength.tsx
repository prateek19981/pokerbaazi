import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, View } from 'react-native'
import { styles } from './block-hand-strength.styles'
import { BlockHandStrengthProps, BlockHandStrengthRef } from './block-hand-strength.props'

export const BlockHandStrength: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockHandStrengthProps, ref: Ref<BlockHandStrengthRef>) => {

    const handStrengthContainerRef = useRef<View>(null)
    const handStrengthInputRef = useRef<TextInput>(null)

    const hide = useRef(() => {
      handStrengthContainerRef.current && handStrengthContainerRef.current.setNativeProps({ display: 'none' })
    }).current

    const show = useRef((handStrength: string) => {
      handStrengthInputRef.current.setNativeProps({ text: `${handStrength}` })
      handStrengthContainerRef.current.setNativeProps({ display: 'flex' })
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <View
        ref={handStrengthContainerRef}
        style={styles.Container}>

        <TextInput
          ref={handStrengthInputRef}
          style={styles.HandStrengthInput}
          editable={false}
          underlineColorAndroid={null}
        />

      </View>
    )
  })
)
