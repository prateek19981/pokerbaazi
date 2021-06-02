import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { TextInput, TouchableOpacity, View } from 'react-native'
import { CustomImage, SwipeModal, Timer } from '@components'
import { styles } from './poker-modal-tourney-message.styles'
import { colors, Icon } from '@theme'
import { images } from '@utils'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { translate } from '@translate'
import { Sentry } from '@services'

interface PokerModalTourneyMessageProps { }

enum MESSAGE_ID {
 BLINDS_UP = 303,
 NO_RANK = 308,
 HAND_START = 309,
 BUBBLE = 311,
 IN_THE_MONEY = 315,
 DEAL_IN_PROGRESS = 322,
 DEAL_SUCCESSFUL_TOURNEY_FINISH = 323,
 DEAL_UNSUCCESSFUL = 324,
 DEAL_SUCCESSFUL = 325,
 SERVER_MAINTENANCE = 1
}

const image = {
  [MESSAGE_ID.HAND_START]: images['image_hand_starting'],
  [MESSAGE_ID.NO_RANK]: images['image_no_money'],
  [MESSAGE_ID.IN_THE_MONEY]: images['image_in_the_money'],
  [MESSAGE_ID.DEAL_IN_PROGRESS]: images['image_deal_icon'],
  [MESSAGE_ID.DEAL_SUCCESSFUL]: images['image_deal_icon'],
  [MESSAGE_ID.DEAL_UNSUCCESSFUL]: images['image_deal_icon'],
  [MESSAGE_ID.DEAL_SUCCESSFUL_TOURNEY_FINISH]: images['image_deal_icon']
}

export const PokerModalTourneyMessage = memo(
  forwardRef((props: PokerModalTourneyMessageProps, ref) => {
    const tourneyMessageModalRef = useRef(null)
    const modalContainerRef = useRef<View>(null)
    const messageBlockRef = useRef(null)
    const headerRef = useRef<View>(null)
    const headerLabelRef = useRef<TextInput>(null)
    const messageRef = useRef<TextInput>(null)
    const hideTimerRef = useRef(null)
    const messageId = useRef<number>(null)
    const blindsIconRef = useRef(null)
    const infoIconRef = useRef(null)
    const imageRef = useRef(null)
    const commonModalRef = useRef(null)
    const timerRef = useRef(null)
    const timerContainerRef = useRef(null)
    const messageContainerRef = useRef(null)
    const maintenanceIconRef = useRef(null)

    const startTimer = (time) => {
      if (time) {
        timerContainerRef.current && timerContainerRef.current.setNativeProps({ display: 'flex' })
        timerRef.current && timerRef.current.startTimer(time)
      }
    }

    const onFinishCountDown = () => {
      timerContainerRef.current && timerContainerRef.current.setNativeProps({ display: 'none' })
    }

    const styleUpdates = (messageId) => {
      if ([MESSAGE_ID.DEAL_IN_PROGRESS, MESSAGE_ID.DEAL_SUCCESSFUL, MESSAGE_ID.DEAL_UNSUCCESSFUL, MESSAGE_ID.SERVER_MAINTENANCE, MESSAGE_ID.DEAL_SUCCESSFUL_TOURNEY_FINISH].includes(messageId)) {
        imageRef.current && imageRef.current.setNativeProps({ style: { height: 50, width: 50 } })
        messageRef.current && messageRef.current.setNativeProps({ style: { fontSize: 10 } })
        messageContainerRef.current && messageContainerRef.current.setNativeProps({ style: { marginTop: 10 } })
      } else {
        imageRef.current && imageRef.current.setNativeProps({ style: { height: 33, width: 33 } })
        messageRef.current && messageRef.current.setNativeProps({ style: { fontSize: 13 } })
        messageContainerRef.current && messageContainerRef.current.setNativeProps({ style: { marginTop: 20 } })
      }
    }

    const hide = useRef((isFinalBubble?: boolean | undefined, tableShifted?: boolean | undefined) => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-tourney-message, method: hide, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()

      if ((messageId.current === 311 && isFinalBubble) || (messageId.current !== 311 && !isFinalBubble) || tableShifted) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'none' })

        if (!tourneyMessageModalRef?.current) {
          Sentry.log(`Screen: poker-modal-tourney-message, method: hide, ref: tourneyMessageModalRef, refValue: ${tourneyMessageModalRef}`)
        }
        tourneyMessageModalRef.current && tourneyMessageModalRef.current.hide()

        clearInterval(hideTimerRef.current)

        hideTimerRef.current = null
      }
    }).current

    const setHeaderIcon = (messageId) => {
      blindsIconRef.current && blindsIconRef.current.setNativeProps({ style: { display: 'none' } })
      infoIconRef.current && infoIconRef.current.setNativeProps({ style: { display: 'none' } })
      maintenanceIconRef.current && maintenanceIconRef.current.setNativeProps({ style: { display: 'none' } })
      headerLabelRef.current && headerLabelRef.current.setNativeProps({ style: { marginLeft: 9 } })

      switch (messageId) {
        case MESSAGE_ID.BLINDS_UP: {
          blindsIconRef.current && blindsIconRef.current.setNativeProps({ style: { display: 'flex' } })
          break
        }
        case MESSAGE_ID.SERVER_MAINTENANCE: {
          headerLabelRef.current && headerLabelRef.current.setNativeProps({ style: { marginLeft: 6 } })
          maintenanceIconRef.current && maintenanceIconRef.current.setNativeProps({ style: { display: 'flex' } })
          break
        }
        case MESSAGE_ID.DEAL_IN_PROGRESS:
        case MESSAGE_ID.DEAL_SUCCESSFUL:
        case MESSAGE_ID.DEAL_SUCCESSFUL_TOURNEY_FINISH:
        case MESSAGE_ID.DEAL_UNSUCCESSFUL: {
          break
        }
        default: {
          infoIconRef.current && infoIconRef.current.setNativeProps({ style: { display: 'flex' } })
        }
      }
    }

    const show = useRef((data) => {
      messageId.current = data.id
      styleUpdates(data.id)
      setHeaderIcon(data.id)
      // Second half of Condition is for showing info icon when table is shifted
      if ((data.id === MESSAGE_ID.BLINDS_UP || data.id === MESSAGE_ID.IN_THE_MONEY) && !(data.id === MESSAGE_ID.BLINDS_UP && data.headerLabel === 'Info')) {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: -110 } })
      } else {
        modalContainerRef.current && modalContainerRef.current.setNativeProps({ style: { bottom: 110 } })
      }

      if ([MESSAGE_ID.HAND_START, MESSAGE_ID.NO_RANK, MESSAGE_ID.IN_THE_MONEY, MESSAGE_ID.DEAL_IN_PROGRESS, MESSAGE_ID.DEAL_SUCCESSFUL, MESSAGE_ID.DEAL_UNSUCCESSFUL, MESSAGE_ID.DEAL_SUCCESSFUL_TOURNEY_FINISH].includes(data.id)) {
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

      if (data.countDown) {
        startTimer(data.countDown)
      } else {
        timerContainerRef.current && timerContainerRef.current.setNativeProps({ display: 'none' })
      }

      if (data.id === MESSAGE_ID.BUBBLE) { // Make only Hand for Hand message clickable
        messageBlockRef.current && messageBlockRef.current.setNativeProps({ pointerEvents: 'auto' })
      } else {
        messageBlockRef.current && messageBlockRef.current.setNativeProps({ pointerEvents: 'none' })
      }

      messageRef.current && messageRef.current.setNativeProps({ text: `${data.message || ''}` })

      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'flex' })

      if (!tourneyMessageModalRef?.current) {
        Sentry.log(`Screen: poker-modal-tourney-mesage, method: show, ref: tourneyMessageModalRef, refValue: ${tourneyMessageModalRef}`)
      }
      tourneyMessageModalRef.current && tourneyMessageModalRef.current.show()
    }).current

    const hideCommonModal = () => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-tourney-message, method: hideCommonModal, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.hide()
    }

    const onPressHandStarting = useRef(() => {
      if (!commonModalRef?.current) {
        Sentry.log(`Screen: poker-modal-tourney-message, method: onPressHandStarting, ref: commonModalRef, refValue: ${commonModalRef}`)
      }
      commonModalRef.current && commonModalRef.current.show({
        message: translate('tableTourneyMessages.handForHandInfoDescription'),
        buttons: [{ label: 'Okay', handler: hideCommonModal }]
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
            <View pointerEvents={'none'} ref={messageBlockRef}>
              <TouchableOpacity style={styles.Container} onPress={onPressHandStarting} activeOpacity={0.6} >
                <View ref={messageContainerRef} style={styles.MessageContainer}>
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
                    pointerEvents={'none'}
                  />
                </View>
                <View ref={timerContainerRef} style={styles.TimerContainer}>
                  <Timer ref={timerRef} onTimeFinish={onFinishCountDown}/>
                </View>
                <View style={styles.HeaderContainer} ref={headerRef}>
                  <View style={styles.HeaderLabelContainer}>
                    <Icon ref={blindsIconRef} name={'blinds-up-icon'} size={13} color={colors.palette.white} style={styles.Icon} />
                    <Icon ref={infoIconRef} name = {'info-icon-big'} size={13} color={colors.palette.white} style={styles.Icon}/>
                    <CustomImage
                      ref={(ref) => { maintenanceIconRef.current = ref }}
                      source={images['image_maintenance_icon']}
                      style={styles.MaintenanceHeaderIcon}
                      fadeDuration={0}
                      resizeMode={'contain'}
                    />
                    <TextInput
                      ref={headerLabelRef}
                      style={styles.HeaderLabel}
                      editable={false}
                      underlineColorAndroid={null}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            </View>
          </SwipeModal>
        </View>
      </>
    )
  }),
  () => true
)
