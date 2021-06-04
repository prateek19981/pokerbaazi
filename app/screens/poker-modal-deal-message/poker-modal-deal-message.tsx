import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './poker-modal-deal-message.styles'
import { images } from '@utils'
import { colors, Icon } from '@theme'

interface PokerModalDealMessageProps {}

export const PokerModalDealMessage = memo(forwardRef((props: PokerModalDealMessageProps, ref) => {
  const swipeModalRef = useRef(null)
  const messageRef = useRef(null)

  const onBackdropPress = useRef(() => {}).current

  const show = useRef((data) => {
    messageRef.current && messageRef.current.setNativeProps({ text: `${data.message || ''}` })
    swipeModalRef.current && swipeModalRef.current.show()
  }).current

  const hide = useRef(() => {
    swipeModalRef.current && swipeModalRef.current.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      ref={swipeModalRef}
      animationDuration={400}
      onBackdropPress={onBackdropPress}
      showHeader={false}
      inOutAnimation={'fade'}
      animationInDuration={75}
      animationOutDuration={75}
      tag={'PokerModalDealMessage'}
      containerStyle={styles.SwipeModalContainer}
    >
      <View style={styles.Container}>
        <CustomImage
          source={images['image_deal_icon']}
          style={styles.MessageIcon}
          fadeDuration={0}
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
    </SwipeModal>
  )
}))
