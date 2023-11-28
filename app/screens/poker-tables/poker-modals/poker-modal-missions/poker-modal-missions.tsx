import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { SwipeModal } from '@components'
import { makeStyles } from './poker-modal-missions.styles'
import { colors } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap, } from '@utils'
import { defaultCashGameTableConfig, GameVariants } from '@constants'
import { useGameTableOpen } from '../../poker-table-main/utils/use-game-table-open'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { InProgressView } from './components/in-progress-view'
import { TotalEarnedMoneyView } from './components/total-earned-money-view'
import { CongratulationsView } from './components/congratulations-view'

interface PokerModalMissionsProps {}

interface MissionsActiveTaskCardProps {
  id: number
  taskType: string
  endTime: string
  title: string
  rewardsAmount: number
  bigBlind: number
  rewardType: string
  targetValue: number
  currentProgress: number
  cashGameTypeId: number
  miniGamesTypeId: number
  description: string
}

const styles = makeStyles(colors)

export const PokerModalMissionsCardViewComponent = memo(forwardRef((props: any, ref) => {
  const { cardVariant, missionData, onCrossIconPress, isLoading, totalBalance, onActionPress } = props
  const missionCardRef = useRef(null)

  const show = useRef(() => {
    missionCardRef?.current?.show()
  }).current

  const hide = useRef(() => {
    missionCardRef?.current?.hide()
  }).current

  const getTableCard = () => {
    switch (cardVariant) {
      case 'progress':
        return missionData ? <InProgressView missionData={missionData} onCrossIconPress={onCrossIconPress} /> : <></>
      case 'earned':
        return <TotalEarnedMoneyView balance={totalBalance} onCrossIconPress={onCrossIconPress} isLoading={isLoading} onActionPress={onActionPress} />
      case 'congrats':
        return missionData ? <CongratulationsView onCrossIconPress={onCrossIconPress} missionData={missionData} isLoading={isLoading} onActionPress={onActionPress} /> : <></>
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
      modalStyle={styles.Modal}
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

export const PokerModalMissions = observer(forwardRef((props: PokerModalMissionsProps, ref: any) => {
  const store = useStores()
  const missionsModalRef = useRef(null)
  const [cardVariant, setCardVariant] = useState('')
  const [missionData, setMissionData] = useState<MissionsActiveTaskCardProps>({
    bigBlind: 0,
    cashGameTypeId: 0,
    currentProgress: 0,
    description: '',
    endTime: '',
    id: 0,
    miniGamesTypeId: 0,
    rewardType: '',
    rewardsAmount: 0,
    targetValue: 0,
    taskType: '',
    title: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const { totalBalance = 0 } = store.CashierStore
  const { navigateToGameTable } = useGameTableOpen()
  const { coinType, bigBlind, miniGamesTypeId } = defaultCashGameTableConfig

  const onCrossIconPress = useRef(() => {
    missionsModalRef?.current?.hide()
  }).current

  const navigateToTable = async () => {
    setIsLoading(true)
    if (cardVariant === 'congrats') {
      trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_MILESTONE_COMPLETED, store.AuthStore, {
        button_name: 'Play Cash Game',
        milestone_name: missionData?.title,
        game_type: missionData?.cashGameTypeId === 1 ? 'cash' : 'practice',
        mini_game_type: GameVariants[missionData?.miniGamesTypeId]
      }, true)
    }
    await navigateToGameTable(coinType, bigBlind, miniGamesTypeId)
    setIsLoading(false)
  }

  const show = useRef((cardVariant: string, missionData: any) => {
    setCardVariant(cardVariant)
    setMissionData(missionData)
    missionsModalRef?.current?.show()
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
        totalBalance={totalBalance}
        onCrossIconPress={onCrossIconPress}
      />
  )
}))
