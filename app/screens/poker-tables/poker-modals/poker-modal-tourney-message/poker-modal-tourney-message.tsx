import React, { ForwardedRef, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'

import { CustomImageSource, GameMessage } from '@components'

import { styles } from './poker-modal-tourney-message.styles'
import { DATE_FORMAT, formatDate, images, Logger, customClearTimeout } from '@utils'
import { TOURNEY_MESSAGES } from '@constants'
import { translate } from '@translate'
import { View } from 'react-native'
import { TourneyMessageInterface } from '@baazi-games/connector-services'
import { PokerModalCommon, PokerModalCommonRef } from '../poker-modal-common/poker-modal-common'
import { getImage } from '@assets'
import { PokerTableType } from '@models'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { useParentSattyListGraphQL } from '../../../home-tourney/use-tourney-list'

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
  show: (data: TourneyMessageInterface) => Promise<void>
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

interface PokerModalTourneyMessageProps {
  table: PokerTableType
}

const PokerModalTourneyMessageComponent = forwardRef((_props: PokerModalTourneyMessageProps, ref: ForwardedRef<PokerModalTourneyMessageRef>) => {

  const { table } = _props
  const autoHideRef = useRef<Timeout>(null)
  const commonModalRef = useRef<PokerModalCommonRef>(null)
  const [tourneyMessageData, setTourneyMessageData] = useState<TourneyMessageDataInterface>(InitialMessageData)
  const tourneyMessageDataRef = useRef<TourneyMessageDataInterface>(InitialMessageData)

  const onGraphQLQueryError = useRef(() => {
    Logger.error('PokerModalTourneyMessage::onGraphQLQueryError', new Error('Error in fetching tourney listing from tourney details'))
  }).current
  const tourneyLobby = (table as PokerTableViewNew)?.getTourneyLobby()
  const { parentTourney, fetchParentSattyData } = useParentSattyListGraphQL(table?.tourneyId, tourneyLobby, onGraphQLQueryError)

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

  const show = useCallback(async (data: TourneyMessageInterface) => {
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
        onTitlePress: undefined,
      }

      if (data.id === TOURNEY_MESSAGES.HAND_FOR_HAND) {
        putData.onTitlePress = onPressHandStarting
      }

      if (data.id === TOURNEY_MESSAGES.QUALIFIER_COMPLETED) {
        let parentTourneyCustom = parentTourney
        if (!parentTourney) {
          const response = await fetchParentSattyData()
          parentTourneyCustom = response?.data?.listLinkedTournaments?.parent
        }
        if ((putData.message && parentTourneyCustom?.tourneyShortName || parentTourneyCustom?.tourneyName) && parentTourneyCustom?.startTime) {
          const time = formatDate(parentTourneyCustom?.startTime || new Date().getTime(), DATE_FORMAT.DO_MMM_at_H_MMA)
          putData.message = putData.message.replace('__PARENT_MULTIDAY__', parentTourneyCustom?.tourneyShortName || parentTourneyCustom?.tourneyName).replace('__PARENT_TIME__', time)
        } else {
          putData.message = ''
        }
      }

      tourneyMessageDataRef.current = putData
      setTourneyMessageData(putData)
      handleAutoHide()
    }
  }, [table, parentTourney])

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
