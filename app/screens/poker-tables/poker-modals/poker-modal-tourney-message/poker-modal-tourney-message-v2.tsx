import React, {
  ForwardedRef,
  forwardRef,
  JSX,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState
} from 'react'

import { CustomImage, CustomImageSource, CustomLottieSource, GameMessage } from '@components'

import { styles } from './poker-modal-tourney-message.styles'
import { customClearTimeout, Logger, RootNavigation } from '@utils'
import { TOURNEY_MESSAGES } from '@constants'
import { View, ViewStyle } from 'react-native'
import { NGE_TOURNEY_MESSAGES, TourneyMessageInterface } from '@baazi-games/connector-services'
import { CommonModalParamsData, PokerModalCommon, PokerModalCommonRef } from '../poker-modal-common/poker-modal-common'
import { getImage, Lotties } from '@assets'
import {
  InitialMessageData,
  PokerModalTourneyMessageProps,
  PokerModalTourneyMessageRef,
  TourneyMessageDataInterface
} from './poker-modal-tourney-message.props'
import { useParentSattyListGraphQL } from '../../../home-tourney/use-tourney-list'
import { DATE_FORMAT, formatDate } from '@services'
import { translate } from '@translate'
import { MSITE_PAGES } from '../../../../screens/m-site'

const getHeroLottieSource = (messageId: number): CustomLottieSource | null => {
  switch (messageId) {
    case TOURNEY_MESSAGES.MULTI_DAY_LAST_LEVEL: {
      return Lotties.TourneyMessagesHFH
    }
    case TOURNEY_MESSAGES.HAND_FOR_HAND: {
      return Lotties.TourneyMessagesHFH
    }
    case TOURNEY_MESSAGES.BLINDS_UP: {
      return Lotties.TourneyMessagesBlindsUp
    }
    case TOURNEY_MESSAGES.WAITING_FOR_REBUY: {
      return Lotties.TourneyMessagesRebuy
    }
    case TOURNEY_MESSAGES.TABLE_SHIFTED: {
      return Lotties.TourneyMessagesShift
    }
    case TOURNEY_MESSAGES.CANCELLED: {
      return Lotties.TourneyMessagesCancel
    }
    case TOURNEY_MESSAGES.BREAK_STARTING: {
      return Lotties.TourneyMessagesBreak
    }
    case TOURNEY_MESSAGES.DEAL_IN_PROGRESS: {
      return Lotties.TourneyMessagesDealMaking
    }
    case TOURNEY_MESSAGES.BLIND_ROLLBACK: {
      return Lotties.TourneyMessagesBlindRollback
    }
    case NGE_TOURNEY_MESSAGES.TOURNEY_PAUSED: {
      return Lotties.TourneyMessagesPause
    }
    default: {
      return null
    }
  }
}

const getContainerStyle = (messageId: number): ViewStyle => {
  switch (messageId) {
    case TOURNEY_MESSAGES.FINISHED:
    case TOURNEY_MESSAGES.QUALIFIER_COMPLETED:
      return styles.ContainerFinished
    case TOURNEY_MESSAGES.DEAL_IN_PROGRESS:
      return styles.ContainerDealInProgress
    default:
      return {}
  }
}

const TourneyFinishedComponent = ({ messageId }: { messageId: number }): JSX.Element | null => {
  let imageSource: CustomImageSource | null = null
  if (messageId === TOURNEY_MESSAGES.FINISHED) {
    imageSource = getImage('tourney_finished')
  } else if (messageId === TOURNEY_MESSAGES.QUALIFIER_COMPLETED) {
    imageSource = getImage('tourney_finished_qualifier')
  }

  if (imageSource) {
    return <CustomImage source={imageSource} style={styles.TourneyFinishedImage} resizeMode={'contain'} />
  }

  return null
}

const PokerModalTourneyMessageComponent = forwardRef((props: PokerModalTourneyMessageProps, ref: ForwardedRef<PokerModalTourneyMessageRef>) => {

  const { table } = props

  const autoHideRef = useRef<Timeout>(null)
  const commonModalRef = useRef<PokerModalCommonRef>(null)
  const [tourneyMessageData, setTourneyMessageData] = useState<TourneyMessageDataInterface>(InitialMessageData)
  const tourneyMessageDataRef = useRef<TourneyMessageDataInterface>(InitialMessageData)

  const onGraphQLQueryError = useRef(() => {
    Logger.error('WinnerPopupNew::onGraphQLQueryError', new Error('Error in fetching useParentSattyListGraphQL from PokerModalTourneyMessageV2'))
  }).current
  const tourneyLobby = table?.newGameEngine ? table?.getTourneyLobby() : undefined
  const { parentTourney, fetchParentSattyData = undefined } =  table?.newGameEngine ? useParentSattyListGraphQL(table?.tourneyId, tourneyLobby, onGraphQLQueryError) : {}

  const hideCommonModal = useRef(() => {
    commonModalRef.current?.hide()
  }).current

  const showCommonModal = useRef((data: CommonModalParamsData) => {
    commonModalRef.current?.show(data)
  }).current

  const navigateToBlindRollbackPage = useRef(() => {
    commonModalRef.current?.hide()
    RootNavigation.navigate('MSite', {
      mSiteFileName: MSITE_PAGES.BLIND_ROLLBACK
    })
  }).current

  const onPressBlindRollbackInfo = useRef(() => {
    showCommonModal({
      header: translate('tableTourneyMessages.tourneyBlindRollback'),
      message: translate('tableTourneyMessages.tourneyBlindRollbackDesc'),
      buttons: [{ label: 'View Details', handler: navigateToBlindRollbackPage, customStyle: styles.commonModalPrimaryButton }, { label: 'Understood', handler: hideCommonModal, customStyle: styles.commonModalSecondaryButton }]
    })
  }).current

  const reset = useRef(() => {
    setTourneyMessageData(InitialMessageData)
    tourneyMessageDataRef.current = InitialMessageData
    customClearTimeout(autoHideRef.current)
  }).current

  const hide = useRef((forceHide = false, excludeMessageIds?: number[]) => {
    // To overide/supersede hide functionality for certain messageIds for certain scenario
    if (excludeMessageIds?.length && tourneyMessageDataRef.current?.messageId && excludeMessageIds.includes(tourneyMessageDataRef.current.messageId)) return
    const shouldReset = (forceHide || ![TOURNEY_MESSAGES.HAND_FOR_HAND, TOURNEY_MESSAGES.BLINDS_UP, TOURNEY_MESSAGES.TABLE_SHIFTED].includes(tourneyMessageDataRef.current?.messageId)) && tourneyMessageDataRef.current?.isVisible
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
        const tableShifted = [TOURNEY_MESSAGES.TABLE_SHIFTED, TOURNEY_MESSAGES.BLINDS_UP].includes(tourneyMessageDataRef.current?.messageId)
        hide(tableShifted)
      }, tourneyMessageDataRef.current.time)
    }
  }).current

  const show = useCallback(async (data: TourneyMessageInterface) => {
    if (data) {
      const putData: TourneyMessageDataInterface = {
        isVisible: true,
        messageId: data.id,
        heroLottieSource: getHeroLottieSource(data.id),
        title: data.headerLabel || '',
        message: data.message || '',
        subMessage: data.subMessage || '',
        showLoader: data.showLoader || false,
        hideMessage: data.hideMessage || false,
        time: data.time || 0,
        countDown: data.countDown || 0,
        onTitlePress: undefined,
        headerImageSource: null
      }

      if (data.id === TOURNEY_MESSAGES.BLIND_ROLLBACK) {
        putData.headerImageSource = getImage('image_info')
        putData.onTitlePress = onPressBlindRollbackInfo
      } else if (data.id === TOURNEY_MESSAGES.QUALIFIER_COMPLETED && !!fetchParentSattyData) {
        let parentTourneyCustom: TourneyType | undefined = parentTourney
        if (!parentTourney) {
          const response = await fetchParentSattyData()
          parentTourneyCustom = response?.data?.listLinkedTournaments?.parent
        }
        if (putData.subMessage && (parentTourneyCustom?.tourneyShortName || parentTourneyCustom?.tourneyName) && parentTourneyCustom?.startTime) {
          const time = formatDate(parentTourneyCustom.startTime, DATE_FORMAT.DO_MMM_at_H_MMA)
          putData.subMessage = putData.subMessage.replace('__PARENT_MULTIDAY__', (parentTourneyCustom.tourneyShortName || parentTourneyCustom.tourneyName)).replace('__PARENT_TIME__', time)
        } else {
          putData.subMessage = ''
        }
      }

      tourneyMessageDataRef.current = putData
      setTourneyMessageData(putData)
      handleAutoHide()
    }
  }, [parentTourney])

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
      <View style={[styles.Container, getContainerStyle(tourneyMessageData?.messageId)]}>
        <TourneyFinishedComponent messageId={tourneyMessageData?.messageId} />
        <GameMessage
          countDown={tourneyMessageData.countDown}
          showLoader={tourneyMessageData.showLoader}
          message={tourneyMessageData.message}
          subMessage={tourneyMessageData.subMessage}
          title={tourneyMessageData.title}
          heroLottieSource={tourneyMessageData.heroLottieSource}
          onTitlePress={tourneyMessageData.onTitlePress}
          headerImageSource={tourneyMessageData.headerImageSource ?? null}
        />
      </View>
    </>
  )
})

export const PokerModalTourneyMessageV2 = memo(PokerModalTourneyMessageComponent)

PokerModalTourneyMessageV2.displayName = 'PokerModalTourneyMessage'
