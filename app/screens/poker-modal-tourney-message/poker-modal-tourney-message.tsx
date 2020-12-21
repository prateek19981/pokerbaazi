import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SwipeModal } from '@components'
import { styles } from './poker-modal-tourney-message.styles'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'
import { colors, Icon } from '@theme'

interface PokerModalTourneyMessageProps {
  table
}

enum MESSAGE_ID {
 BLINDS_UP = 303,
 HAND_START = 309,
 HAND_FOR_HAND = 313
}

export const PokerModalTourneyMessage = memo(
  forwardRef((props: PokerModalTourneyMessageProps, ref) => {
    const { table } = props
    const tourneyMessageModalRef = useRef(null)
    const modalContainerRef = useRef<View>(null)
    const crossIconContainerRef = useRef<TouchableOpacity>(null)
    const headerLabelRef = useRef<TextInput>(null)
    const messageRef = useRef<TextInput>(null)
    const hideTimerRef = useRef(null)
    const intervalRef = useRef(null)

    const hide = useRef(() => {
      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'none' })
      tourneyMessageModalRef.current && tourneyMessageModalRef.current.hide()

      clearInterval(hideTimerRef.current)
      clearInterval(intervalRef.current)

      table && table.setTableMessagesDetails(false)
    }).current

    const show = useRef((data) => {

      if (data.id === MESSAGE_ID.BLINDS_UP || data.id === MESSAGE_ID.HAND_FOR_HAND) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: -110 } })
      } else {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: 110 } })
      }

      if (data.hideMessage) {
        crossIconContainerRef.current && crossIconContainerRef.current.setNativeProps({ display: 'flex' })
        hideTimerRef.current = setTimeout(() => {
          hide()
        }, data.time)

      } else {
        crossIconContainerRef.current && crossIconContainerRef.current.setNativeProps({ display: 'none' })
      }

      headerLabelRef.current && headerLabelRef.current.setNativeProps({ text: `${data.headerLabel}` })
      messageRef.current && messageRef.current.setNativeProps({ text: `${data.message}` })

      if (data.id === MESSAGE_ID.HAND_START) {

        let time = data.time * 1000
        const index = data.message.search('seconds')
        const withoutTimeMesage = data.message.replace(/[0-9]/g, '')

        intervalRef.current = setInterval(() => {
          if (time <= 0) {
            clearInterval(intervalRef.current)
          } else {
            const message = withoutTimeMesage.substring(0, index - 3) + time / 1000 + data.message.substring(index - 1, withoutTimeMesage.length)
            messageRef.current && messageRef.current.setNativeProps({ text: `${message}` })
          }

          time -= 1000
        }, 1000)
      }

      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'flex' })
      tourneyMessageModalRef.current && tourneyMessageModalRef.current.show()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <View ref={modalContainerRef} style={styles.ModalContainer} pointerEvents={'box-none'}>
        {/* <View ref={modalContainerRef} style={{ height: 84, width: 219, }} pointerEvents={'box-none'}> */}
        <SwipeModal
          ref={tourneyMessageModalRef}
          // onModalHide={hide}
          showHeader={false}
          inOutAnimation={'fade'}
          animationDuration={75}
          animationOffset={-200}
          style={styles.ModalBackdropContainer}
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

              <TouchableOpacity ref={crossIconContainerRef} style={styles.CrossIconContainer} onPress={hide}>
                <Icon name={'header-cross'} size={16} color={colors.palette.white} />
              </TouchableOpacity>

            </View>
          </View>
        </SwipeModal>
        {/* </View> */}
      </View>
    )
  }))
