import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { TextInput, View } from 'react-native'
import { styles } from './block-winning-hand.styles'
import { BlockWinningHandProps, BlockWinningHandRef } from './block-winning-hand.props'
import { Device, images } from '@utils'
import { CustomImageBackground } from '@components'

const topRITStyle = Device.tableHeight / 2 + 50 * Device.tableScale
const topNonRITStyle = Device.tableHeight / 2 - 8 * Device.tableScale

export const BlockWinningHand: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockWinningHandProps, ref: Ref<BlockWinningHandRef>) => {

    const winningHandContainerRef = useRef(null)
    const winningHandInputRef = useRef<TextInput>(null)

    const hide = useRef(() => {
      winningHandContainerRef.current && winningHandContainerRef.current.setNativeProps({ display: 'none' })
    }).current

    const show = useRef((winningHand: string, isRITCardsOpen = false) => {

      winningHandContainerRef.current.setNativeProps({ style: { top: isRITCardsOpen ? topRITStyle : topNonRITStyle } })
      winningHandInputRef.current.setNativeProps({ text: `${winningHand}` })
      winningHandContainerRef.current.setNativeProps({ display: 'flex' })

    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <View style={styles.Container}>
        <CustomImageBackground
          viewRef={winningHandContainerRef}
          source={images['image_winning_hand_background'] }
          style={styles.ImageBackground}
          resizeMode={'stretch'}
        >

          <TextInput
            ref={winningHandInputRef}
            style={styles.HandStrengthInput}
            editable={false}
            underlineColorAndroid={null}
          />

        </CustomImageBackground>
      </View>
    )
  })
)
