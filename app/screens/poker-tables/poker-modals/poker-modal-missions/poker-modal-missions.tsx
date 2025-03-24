import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Mission, SwipeModal } from '@components'
import { styles } from './poker-modal-missions.styles'
import { colors } from '@theme'
import { Logger, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { defaultCashGameTableConfig, GAME_ID, GameVariants, MISSIONS_TABLE_CARD_TYPES, TOURNEY_TYPE } from '@constants'
import { useGameTableOpen } from '../../poker-table-main/utils/use-game-table-open'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { MissionsProgressView, MissionsCongratsView } from './components'
import { translate } from '@translate'

export const PokerModalMissionsCardViewComponent = memo(forwardRef((props: any, ref) => {
  const { cardVariant, missionData, onCrossIconPress, isLoading, onActionPress } = props
  const isAllInOrSuperHoldem = missionData?.tournamentTypeId === TOURNEY_TYPE.ALL_IN || missionData?.miniGameTypeId === GAME_ID.SUPER_HOLD_EM

  const missionCardRef = useRef(null)
  const show = useRef(() => {
    missionCardRef?.current?.show()
  }).current

  const hide = useRef(() => {
    missionCardRef?.current?.hide()
  }).current

  const getTableCard = (): React.JSX.Element => {
    if (!missionData) { return <></> }
    switch (cardVariant) {
      case MISSIONS_TABLE_CARD_TYPES.PROGRESS:
        return <MissionsProgressView mission={missionData} onPressCrossIcon={onCrossIconPress} />
      case MISSIONS_TABLE_CARD_TYPES.CONGRATS:
        return <MissionsCongratsView onPressCrossIcon={onCrossIconPress} mission={missionData} isLoading={isLoading} onActionPress={onActionPress} />
      default:
        return <></>
    }
  }
  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      tag={'PokerModalMainMenu'}
      ref={missionCardRef}
      onBackdropPress={hide}
      slideDirection={'left'}
      showHeader={false}
      modalStyle={[styles.Modal, isAllInOrSuperHoldem && styles.AllInModal]}
      animationOffset={-200}
      animationDuration={200}
      containerStyle={styles.ModalContainerStyle}
      animatedContainerStyle={styles.ModalContainerStyle}
      backdropColor={colors.palette.transparent}
    >
      { getTableCard() }
    </SwipeModal>
  )
}))

export interface PokerModalMissionsRef {
  show: (cardVariant: string, missionData: Mission) => void
  hide: () => void
}

export const PokerModalMissions = observer(forwardRef((_, ref) => {
  const store = useStores()
  const missionsModalRef = useRef(null)
  const [cardVariant, setCardVariant] = useState('')
  const [missionData, setMissionData] = useState<Mission>({
    coinType: 0,
    gameType: '',
    minBuyInAmount: 0,
    description: '',
    segmentKey: '',
    stakesDetails: { bigBlinds: undefined },
    currentProgress: 0,
    endTime: '',
    id: 0,
    miniGameTypeId: 0,
    rewardType: null,
    rewardAmount: 0,
    targetValue: 0,
    taskType: null,
    title: '',
    tournamentTypeId: null
  })
  const [isLoading, setIsLoading] = useState(false)
  const { navigateToGameTable } = useGameTableOpen()
  const { coinType, miniGamesTypeId, bigBlind, tournamentTypeId } = defaultCashGameTableConfig

  const onCrossIconPress = useRef(() => {
    missionsModalRef?.current?.hide()
  }).current

  const navigateToTable = async (): Promise<void> => {
    setIsLoading(true)
    if (cardVariant === MISSIONS_TABLE_CARD_TYPES.CONGRATS) {
      trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_MILESTONE_COMPLETED, store.AuthStore, {
        button_name: translate('missions.playCashGame'),
        milestone_name: missionData?.title,
        game_type: missionData?.coinType === 1 ? 'cash' : 'practice',
        mini_game_type: GameVariants[missionData?.miniGameTypeId],
        segment_key: missionData?.segmentKey
      }, true)
    }
    await navigateToGameTable(coinType, bigBlind, miniGamesTypeId, tournamentTypeId)
    setIsLoading(false)
  }

  const show = useRef((cardVariant: string, missionData: any) => {
    Logger.log(`[MISSIONS]: Show Mission card :\n card variant: \n ${cardVariant} \n missionData : \n ${JSON.stringify(missionData)}`)
    missionsModalRef?.current?.show()
    setCardVariant(cardVariant)
    setMissionData(data => ({ ...data, ...missionData }))
  }).current

  const hide = useRef(() => {
    missionsModalRef?.current?.hide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalMissionsCardViewComponent
      ref={missionsModalRef}
      missionData={missionData}
      cardVariant={cardVariant}
      isLoading={isLoading}
      onActionPress={navigateToTable}
      onCrossIconPress={onCrossIconPress}
    />
  )
}))

PokerModalMissions.displayName = 'PokerModalMissions'
