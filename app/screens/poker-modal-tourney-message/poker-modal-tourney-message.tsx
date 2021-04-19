import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './poker-modal-tourney-message.styles'
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg'
import { colors, Icon } from '@theme'
import { images } from '@utils'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { translate } from '@translate'
interface PokerModalTourneyMessageProps { }

enum MESSAGE_ID {
 BLINDS_UP = 303,
 NO_RANK = 308,
 HAND_START = 309,
 BUBBLE = 311,
 IN_THE_MONEY = 315,
}

const image = {
  [MESSAGE_ID.HAND_START]: images['image_hand_starting'],
  [MESSAGE_ID.NO_RANK]: images['image_no_money'],
  [MESSAGE_ID.IN_THE_MONEY]: images['image_in_the_money']
}

export const PokerModalTourneyMessage = memo(
  forwardRef((props: PokerModalTourneyMessageProps, ref) => {
    const tourneyMessageModalRef = useRef(null)
    const modalContainerRef = useRef<View>(null)
    const headerRef = useRef<View>(null)
    const headerLabelRef = useRef<TextInput>(null)
    const messageRef = useRef<TextInput>(null)
    const hideTimerRef = useRef(null)
    const messageId = useRef<number>(null)
    const blindsIconRef = useRef(null)
    const infoIconRef = useRef(null)
    const imageRef = useRef(null)
    const commonModalRef = useRef(null)
    const otherMsgRef = useRef<View>(null)
    const handStartMsgRef = useRef<TouchableOpacity>(null)
    const handTextRef = useRef<TextInput>(null)

    const hide = useRef((isFinalBubble?: boolean | undefined, tableShifted?: boolean | undefined) => {
      commonModalRef.current.hide()
      if ((messageId.current === 311 && isFinalBubble) || (messageId.current !== 311 && !isFinalBubble) || tableShifted) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'none' })
        tourneyMessageModalRef.current && tourneyMessageModalRef.current.hide()

        clearInterval(hideTimerRef.current)

        hideTimerRef.current = null
      }
    }).current

    const show = useRef((data) => {
      messageId.current = data.id
      // Condition for showing info icon when table is shifted
      if ((data.id === MESSAGE_ID.BLINDS_UP || data.id === MESSAGE_ID.IN_THE_MONEY) && !(data.id === MESSAGE_ID.BLINDS_UP && data.headerLabel === 'Info')) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: -110 } })
        if (data.id === MESSAGE_ID.BLINDS_UP) {
          blindsIconRef.current && blindsIconRef.current.setNativeProps({ style: { display: 'flex' } })
          infoIconRef.current && infoIconRef.current.setNativeProps({ style: { display: 'none' } })
        }
      } else {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: 110 } })
        blindsIconRef.current && blindsIconRef.current.setNativeProps({ style: { display: 'none' } })
        infoIconRef.current && infoIconRef.current.setNativeProps({ style: { display: 'flex' } })
      }

      if ([MESSAGE_ID.NO_RANK, MESSAGE_ID.IN_THE_MONEY].includes(data.id)) {
        imageRef.current && imageRef.current.setNativeProps({ source: image[data.id], style: { display: 'flex' } })
      } else {
        imageRef.current && imageRef.current.setNativeProps({ style: { display: 'none' } })
      }

      if (data.headerLabel) {
        headerRef.current && headerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
        headerLabelRef.current && headerLabelRef.current.setNativeProps({ text: `${data.headerLabel}` })
      } else {
        headerRef.current && headerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      }

      if (data.hideMessage) {
        if (!hideTimerRef.current && data.time) {
          hideTimerRef.current = setTimeout(() => {
            const tableShifted = data.id === 303 && data.headerLabel === 'Info'
            hide(undefined, tableShifted)
          }, data.time)
        }

      }

      if (data.id === MESSAGE_ID.HAND_START) {
        handTextRef.current && handTextRef.current.setNativeProps({ text: `${data.message}` })

        handStartMsgRef.current && handStartMsgRef.current.setNativeProps({ display: 'flex' })
        otherMsgRef.current && otherMsgRef.current.setNativeProps({ display: 'none' })
      } else {
        messageRef.current && messageRef.current.setNativeProps({ text: `${data.message}` })

        handStartMsgRef.current && handStartMsgRef.current.setNativeProps({ display: 'none' })
        otherMsgRef.current && otherMsgRef.current.setNativeProps({ display: 'flex' })
      }

      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'flex' })
      tourneyMessageModalRef.current && tourneyMessageModalRef.current.show()
    }).current

    const onPressHandStarting = useRef(() => {
      commonModalRef.current.show({
        message: translate('tableTourneyMessages.handStarting'),
        buttons: [{ label: 'Okay', handler: commonModalRef.current.hide }, { label: 'Cancel', handler: commonModalRef.current.hide }]
      })
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    return (
      <>
        <PokerModalCommon ref={commonModalRef}/>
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
            {/* Hand Start */}
            <TouchableOpacity style={styles.Container} onPress={onPressHandStarting} ref={handStartMsgRef} activeOpacity={0.6}>
              <View style={styles.MessageContainer}>
                <CustomImage
                  source={image[MESSAGE_ID.HAND_START]}
                  style={[styles.MessageIcon, styles.HandStartIcon]}
                  fadeDuration={0}
                  resizeMode={'contain'}/>
                <TextInput
                  ref={handTextRef}
                  style={styles.Message}
                  multiline={true}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>
            </TouchableOpacity>
            {/* All other Messages */}
            <View style={styles.Container} ref={otherMsgRef}>
              <View style={styles.MessageContainer}>
                <CustomImage
                  ref={(ref) => { imageRef.current = ref }}
                  source={image[MESSAGE_ID.NO_RANK]}
                  style={styles.MessageIcon}
                  fadeDuration={0}
                  resizeMode={'contain'}/>
                <TextInput
                  ref={messageRef}
                  style={styles.Message}
                  multiline={true}
                  editable={false}
                  underlineColorAndroid={null}
                />
              </View>

              <View style={styles.HeaderContainer} ref={headerRef}>
                <View style={styles.HeaderLabelContainer}>
                  <Icon ref={blindsIconRef} name={'blinds-up-icon'} size={13} color={colors.palette.white} style={styles.Icon} />
                  <Icon ref={infoIconRef} name = {'info-icon-big'} size={13} color={colors.palette.white} style={styles.Icon}/>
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
      </>
    )
  }),
  () => true
)
