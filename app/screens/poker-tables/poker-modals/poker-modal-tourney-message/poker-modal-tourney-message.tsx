import React, { ForwardedRef, forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'

import { CustomImageSource, GameMessage } from '@components'

import { styles } from './poker-modal-tourney-message.styles'
import { customClearTimeout, images } from '@utils'
import { TOURNEY_MESSAGES } from '@constants'
import { translate } from '@translate'
import { View } from 'react-native'
import { TourneyMessageInterface } from '@baazi-games/connector-services'
import { PokerModalCommon, PokerModalCommonRef } from '../poker-modal-common/poker-modal-common'
import { getImage } from '@assets'

export interface TourneyMessageDataInterface {
  messageId: number
  isVisible: boolean
  title: string
  message: string
  showLoader: boolean
  headerImageSource: CustomImageSource | null | undefined
  messageImageSource: CustomImageSource | null | undefined
  onTitlePress: FunctionType | undefined
  hideMessage: boolean
  time: number
  countDown: number
}

export interface PokerModalTourneyMessageRef {
  show: (data: TourneyMessageInterface) => void
  hide: (forceHide?: boolean) => void
  hideBubble: () => void
  hideRebuy: () => void
}

const InitialMessageData: TourneyMessageDataInterface = {
  messageId: 0,
  title: '',
  message: '',
  showLoader: false,
  isVisible: false,
  headerImageSource: null,
  messageImageSource: null,
  onTitlePress: undefined,
  hideMessage: true,
  time: 0,
  countDown: 0
}

const getHeaderImage = (messageId: number): CustomImageSource | null => {
  switch (messageId) {
    case TOURNEY_MESSAGES.BLINDS_UP: {
      return images.image_up_green_icon
    }
    case TOURNEY_MESSAGES.SERVER_MAINTENANCE: {
      return images.image_maintenance_icon
    }
    case TOURNEY_MESSAGES.DEAL_IN_PROGRESS: {
      return images.image_deal_icon
    }
    case TOURNEY_MESSAGES.HAND_FOR_HAND: {
      return getImage('image_info')
    }
    // removed "image_info" from Title as it indicates clickability
    // of Title which is only being supported for HAND_FOR_HAND as of now
    default: {
      return null
    }
  }
}

const getMessageImage = (messageId: number): CustomImageSource | null => {
  switch (messageId) {
    case TOURNEY_MESSAGES.HAND_STARTING: {
      return images.image_hand_starting
    }
    case TOURNEY_MESSAGES.IN_THE_MONEY:
      return images.image_in_the_money
    default: {
      return null
    }
  }
}

const PokerModalTourneyMessageComponent = forwardRef((_props, ref: ForwardedRef<PokerModalTourneyMessageRef>) => {

  const autoHideRef = useRef<Timeout>(null)
  const commonModalRef = useRef<PokerModalCommonRef>(null)
  const [tourneyMessageData, setTourneyMessageData] = useState<TourneyMessageDataInterface>(InitialMessageData)
  const tourneyMessageDataRef = useRef<TourneyMessageDataInterface>(InitialMessageData)

  const hideCommonModal = useRef(() => {
    commonModalRef.current?.hide()
  }).current

  const onPressHandStarting = useRef(() => {
    commonModalRef.current?.show({
      message: translate('tableTourneyMessages.handForHandInfoDescription'),
      buttons: [{ label: 'Okay', handler: hideCommonModal }]
    })
  }).current

  const reset = useRef(() => {
    setTourneyMessageData(InitialMessageData)
    tourneyMessageDataRef.current = InitialMessageData
    customClearTimeout(autoHideRef.current)
  }).current

  const hide = useRef((forceHide = false) => {
    const shouldReset = (forceHide || ![TOURNEY_MESSAGES.HAND_FOR_HAND, TOURNEY_MESSAGES.BLINDS_UP].includes(tourneyMessageDataRef.current?.messageId)) && tourneyMessageDataRef.current?.isVisible
    if (shouldReset) {
      reset()
    }
  }).current

  const hideBubble = useRef(() => {
    const shouldReset = tourneyMessageDataRef.current?.messageId === TOURNEY_MESSAGES.HAND_FOR_HAND && tourneyMessageDataRef.current?.isVisible
    if (shouldReset) {
      reset()
    }
  }).current

  const hideRebuy = useRef(() => {
    const shouldReset = tourneyMessageDataRef.current?.messageId === TOURNEY_MESSAGES.WAITING_FOR_REBUY && tourneyMessageDataRef.current?.isVisible
    if (shouldReset) {
      reset()
    }
  }).current

  const handleAutoHide = useRef(() => {
    if (tourneyMessageDataRef.current?.hideMessage && tourneyMessageDataRef.current?.time) {
      customClearTimeout(autoHideRef.current)
      autoHideRef.current = setTimeout(() => {
        const tableShifted = tourneyMessageDataRef.current?.messageId === TOURNEY_MESSAGES.BLINDS_UP
        hide(tableShifted)
      }, tourneyMessageDataRef.current.time)
    }
  }).current

  const show = useRef((data: TourneyMessageInterface) => {
    if (data) {
      const putData: TourneyMessageDataInterface = {
        isVisible: true,
        messageId: data.id,
        headerImageSource: getHeaderImage(data.id),
        title: data.headerLabel || '',
        messageImageSource: getMessageImage(data.id),
        message: data.message || '',
        showLoader: data.showLoader || false,
        hideMessage: data.hideMessage || false,
        time: data.time || 0,
        countDown: data.countDown || 0,
        onTitlePress: undefined
      }

      if (data.id === TOURNEY_MESSAGES.HAND_FOR_HAND) {
        putData.onTitlePress = onPressHandStarting
      }

      tourneyMessageDataRef.current = putData
      setTourneyMessageData(putData)
      handleAutoHide()
    }
  }).current

  useImperativeHandle(ref, () => ({ show, hide, hideBubble, hideRebuy }))

  useEffect(() => (): void => {
    customClearTimeout(autoHideRef.current)
  }, [])

  if (!tourneyMessageData.isVisible) {
    return null
  }

  return (
    <>
      <PokerModalCommon ref={commonModalRef} />
      <View style={[styles.Container, tourneyMessageData.messageId === TOURNEY_MESSAGES.DEAL_IN_PROGRESS ? styles.ContainerDealInProgress : {}]}>
        <GameMessage
          countDown={tourneyMessageData.countDown}
          showLoader={tourneyMessageData.showLoader}
          message={tourneyMessageData.message}
          title={tourneyMessageData.title}
          messageImageSource={tourneyMessageData.messageImageSource}
          headerImageSource={tourneyMessageData.headerImageSource}
          onTitlePress={tourneyMessageData.onTitlePress}
        />
      </View>
    </>
  )
})

export const PokerModalTourneyMessage = memo(PokerModalTourneyMessageComponent)

PokerModalTourneyMessage.displayName = 'PokerModalTourneyMessage'
