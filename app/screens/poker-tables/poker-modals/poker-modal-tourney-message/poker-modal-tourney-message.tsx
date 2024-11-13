import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'

import { GameMessage } from '@components'

import { styles } from './poker-modal-tourney-message.styles'
import { images } from '@utils'
import { TOURNEY_MESSAGES } from '@constants'
import { translate } from '@translate'
import { View } from 'react-native'
import { TourneyMessageInterface } from '@baazi-games/connector-services'
import { PokerModalCommon } from '../poker-modal-common/poker-modal-common'
import { getImage } from '@assets'

export interface TourneyMessageDataInterface {
  messageId: number
  isVisible: boolean
  title: string
  message: string
  showLoader: boolean
  headerImageSource: any
  messageImageSource: any
  onTitlePress: FunctionType
  hideMessage: boolean
  time: number
  countDown: number
}

export interface PokerModalTourneyMessageRef {
  show: (data: TourneyMessageInterface) => void
  hide: (forceHide?: boolean) => void
  hideBubble: () => void
}
interface PokerModalTourneyMessageProps {
  ref: PokerModalTourneyMessageRef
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

const getHeaderImage = (messageId: number) => {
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
    default: {
      return getImage('image_info')
    }
  }
}

const getMessageImage = (messageId: number): string | null => {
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

const PokerModalTourneyMessageComponent = forwardRef((props: PokerModalTourneyMessageProps, ref: Ref<PokerModalTourneyMessageRef>) => {

  const autoHideRef = useRef(null)
  const commonModalRef = useRef(null)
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
    clearTimeout(autoHideRef.current)
  }).current

  const hide = useRef((forceHide = false) => {
    const shouldReset = (forceHide || tourneyMessageDataRef.current?.messageId !== TOURNEY_MESSAGES.HAND_FOR_HAND) && tourneyMessageDataRef.current?.isVisible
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

  const handleAutoHide = useRef(() => {
    if (tourneyMessageDataRef.current?.hideMessage && tourneyMessageDataRef.current?.time) {
      clearTimeout(autoHideRef.current)
      autoHideRef.current = setTimeout(() => {
        const tableShifted = tourneyMessageDataRef.current?.messageId === TOURNEY_MESSAGES.BLINDS_UP && tourneyMessageDataRef.current?.title === 'Info'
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
        showLoader: data.showLoader,
        hideMessage: data.hideMessage,
        time: data.time,
        countDown: data.countDown,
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

  useImperativeHandle(ref, () => ({ show, hide, hideBubble }))

  useEffect(() => () => {
    clearTimeout(autoHideRef.current)
  }, [])

  if (!tourneyMessageData.isVisible) {
    return null
  }

  return (
    <>
      <PokerModalCommon ref={commonModalRef} />
      <View style={styles.Container}>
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