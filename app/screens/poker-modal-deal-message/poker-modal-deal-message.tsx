import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './poker-modal-deal-message.styles'
import { images } from '@utils'
import { colors, Icon } from '@theme'

interface PokerModalDealMessageProps {}

export const PokerModalDealMessage = memo(forwardRef((props: PokerModalDealMessageProps, ref) => {
  const containerRef = useRef(null)
  const messageRef = useRef(null)

  const onBackdropPress = useRef(() => {}).current

  const show = useRef((data) => {
    messageRef.current && messageRef.current.setNativeProps({ text: `${data.message || ''}` })
    containerRef.current && containerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
  }).current

  const hide = useRef(() => {
    containerRef.current && containerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <View ref={containerRef} style={styles.Container}>
      <CustomImage
        source={images['image_deal_icon']}
        style={styles.MessageIcon}
        resizeMode={'contain'}
      />
      <TextInput
        ref={messageRef}
        style={styles.Message}
        multiline={true}
        editable={false}
        defaultValue={''}
        underlineColorAndroid={null}
        pointerEvents={'none'}
      />
      <TouchableOpacity activeOpacity={0.6} style={styles.CrossTouchable} onPress={hide}>
        <View style={styles.CrossIcon}>
          <Icon name={'header-cross'} size={20} color={colors.palette.blue3B}/>
        </View>
      </TouchableOpacity>
    </View>
  )
}))
