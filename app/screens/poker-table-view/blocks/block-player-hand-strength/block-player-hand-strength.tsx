import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, View } from 'react-native'
import { styles } from './block-player-hand-strength.styles'
import { BlockPlayerHandStrengthProps, BlockPlayerHandStrengthRef } from './block-player-hand-strength.props'

export const BlockPlayerHandStrength: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockPlayerHandStrengthProps, ref: Ref<BlockPlayerHandStrengthRef>) => {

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
