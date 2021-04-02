import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SwipeModal } from '@components'
import { styles } from './poker-modal-tourney-message.styles'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'
import { colors, Icon } from '@theme'

interface PokerModalTourneyMessageProps { }

enum MESSAGE_ID {
 BLINDS_UP = 303,
 HAND_START = 309,
 HAND_FOR_HAND = 311
}

export const PokerModalTourneyMessage = memo(
  forwardRef((props: PokerModalTourneyMessageProps, ref) => {
    const tourneyMessageModalRef = useRef(null)
    const modalContainerRef = useRef<View>(null)
    const headerLabelRef = useRef<TextInput>(null)
    const messageRef = useRef<TextInput>(null)
    const hideTimerRef = useRef(null)
    const messageId = useRef<number>(null)

    const hide = useRef((isFinalBubble?: boolean | undefined) => {
      // FIXME: Confirm below logic from BE
      if (([311, 318].includes(messageId.current) && isFinalBubble) || (![311, 318].includes(messageId.current) && !isFinalBubble)) {
      // if ((messageId.current === 318 && isFinalBubble) || (messageId.current !== 318 && !isFinalBubble)) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'none' })
        tourneyMessageModalRef.current && tourneyMessageModalRef.current.hide()

        clearInterval(hideTimerRef.current)

        hideTimerRef.current = null
      }
    }).current

    const show = useRef((data) => {
      messageId.current = data.id

      if (data.id === MESSAGE_ID.BLINDS_UP || data.id === MESSAGE_ID.HAND_FOR_HAND) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: -110 } })
      } else {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: 110 } })
      }

      if (data.hideMessage) {
        if (!hideTimerRef.current && data.time) {
          hideTimerRef.current = setTimeout(() => {
            hide()
          }, data.time)
        }

      }

      headerLabelRef.current && headerLabelRef.current.setNativeProps({ text: `${data.headerLabel}` })
      messageRef.current && messageRef.current.setNativeProps({ text: `${data.message}` })

      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'flex' })
      tourneyMessageModalRef.current && tourneyMessageModalRef.current.show()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <View ref={modalContainerRef} style={styles.ModalContainer} pointerEvents={'box-none'}>
        <SwipeModal
          ref={tourneyMessageModalRef}
          showHeader={false}
          inOutAnimation={'fade'}
          animationDuration={75}
          animationOffset={-200}
          modalStyle={styles.ModalBackdropContainer}
          containerStyle={styles.Modal}
          backdropColor={colors.transparent}
        >
          <View style={styles.Container} >
            <Svg width="219" height="84">
              <Defs>
                <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor={colors.palette.black46} stopOpacity="1" />
                  <Stop offset="1" stopColor={colors.palette.black22} stopOpacity="1" />
                </LinearGradient>
              </Defs>
              <Rect rx={'4'} ry={'4'} x="0" y="0" width="219" height="84" strokeWidth="0" stroke={colors.palette.black} fill="url(#grad)" />

              <View style={styles.MessageContainer}>
                <TextInput
                  ref={messageRef}
                  style={styles.Message}
                  multiline={true}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>

            </Svg>
            <View style={styles.HeaderContainer}>

              <View style={styles.HeaderLabelContainer}>
                <Icon name={'info-icon-big'} size={13} color={colors.palette.white} />
                <TextInput
                  ref={headerLabelRef}
                  style={styles.HeaderLabel}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>

            </View>
          </View>
        </SwipeModal>
      </View>
    )
  }),
  () => true
)
