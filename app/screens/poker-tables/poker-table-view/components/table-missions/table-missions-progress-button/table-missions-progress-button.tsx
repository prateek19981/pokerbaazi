import React, { useEffect, useRef, useState } from 'react'
import { CircularProgress, CustomImage, CustomPressable, CustomView, Mission } from '@components'
import { styles } from './table-missions-progress-button.styles'
import { colors } from '@theme'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { GAME_ID, GameVariants, MISSIONS_TABLE_CARD_TYPES } from '@constants'

interface TableMissionsProgressButtonProps {
  table: any
  sharedComponents: any
}

const TableMissionsProgressButtonComponent = observer((props: any) => {
  const { table, sharedComponents } = props
  const store = useStores()
  const circleRef = useRef(null)
  const { activeMissions } = store.MissionsStore
  const { missions } = activeMissions
  const [missionData, setMissionData] = useState<Mission>({
    coinType: 0,
    currentProgress: 0,
    endTime: '',
    tournamentTypeId: 0,
    id: 0,
    miniGameTypeId: 0,
    rewardType: null,
    rewardAmount: 0,
    targetValue: 0,
    taskType: null,
    title: '',
    gameType: '',
    minBuyInAmount: 0,
    stakesDetails: { bigBlinds: [] }
  })
  const [showButton, setShowButton] = useState(false)
  const [missionAchieved, setMissionAchieved] = useState(false)
  const tableActiveMissionId = useRef(null)
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}
  const previousTimeout = useRef(null)
  const isAllinOrSuperHoldem = table?.c?.gameState?.isAllInFold || table?.c?.gameState?.gameId === GAME_ID.SUPER_HOLD_EM
  const updateMissionAchieved = async () => {
    const tournamentBuyInAmount = await getTourneyBuyInAmount()
    const activeMissionId = store.MissionsStore.getActiveMissionForTable(table.roomId, true, tournamentBuyInAmount)
    if (activeMissionId) {
      store.MissionsStore.removeAchievedMission(tableActiveMissionId.current)
      calculateAndRenderMission(true)
    }
  }

  const hideProgressView = () => {
    sharedComponents?.missions?.current?.hide()
    if (previousTimeout?.current) {
      clearTimeout(previousTimeout?.current)
    }
  }

  const showProgressView = (missionAchieved?: boolean) => {
    previousTimeout?.current && clearTimeout(previousTimeout?.current)
    const cardVariant = missionAchieved ? MISSIONS_TABLE_CARD_TYPES.CONGRATS : MISSIONS_TABLE_CARD_TYPES.PROGRESS
    if (store.PokerTables?.activeTable?.id === table.id) {
      sharedComponents?.missions?.current?.show(cardVariant, missionData)
      previousTimeout.current = setTimeout(() => {
        hideProgressView()
        missionAchieved && updateMissionAchieved()
      }, 3000)
    }
  }

  const animateProgress = (progress: number) => {
    // Added a setTimeout here to enable Animate during state transition of the main component
    setTimeout(() => {
      circleRef?.current?.animate(progress && progress > 0 ? Math.min(100, progress) : 0.001)
    }, 100)
  }

  /* issue getting the tournament buyin amount in table, gettting here instead */
  const getTourneyBuyInAmount = async () => {
    let tournamentBuyInAmount = 0
    try {
      if (table?.c?.gameState?.isSng || table?.c?.gameState?.isTourney) {
        // get data from NGE tourney lobby
        if (table.newGameEngine) {
          const table = store.PokerTables.activeTable
          let tourneyInfo
          if (!table?.tourneyLobby?.tourneyId) {
            tourneyInfo = await table?.c.getTourneyLobby()
            if (tourneyInfo.tourneyId) {
              table.setTourneyLobby(tourneyInfo)
            } else {
              return 0
            }
          } else {
            tourneyInfo = table.tourneyLobby
          }
          const tourneyLobby = tourneyInfo ? store.HomeTourneyDetailsV2.createTourney(`poker-table-${table.id}`, tourneyInfo) : null
          const data = await tourneyLobby?.getTableMiniTourneyDetails()
          tournamentBuyInAmount = data?.tourneyDetails?.tournamentBuyInAmount || 0
          if (!table?.c?.gameState.gameName) {
            const gameName = data?.data?.tourneyDetails?.tourneyName
            table?.c?.fireAnimationEvent('table-details-set-config', { gameName })
            table?.c?.gameState.setState({ gameName })
          }
        } else {
          const data = await table?.c?.getTourneyDetails(table?.tourneyId, table?.gameType)
          tournamentBuyInAmount = data?.data?.tourneyDetails?.tournamentBuyInAmount || 0
        }
      }
      return tournamentBuyInAmount
    } catch (e) {
      return tournamentBuyInAmount
    }
  }
  const calculateAndRenderMission = async (nextMission: boolean = false) => {
    if (!missionsEnabled || !table.userSeated || store.UserStore.getActiveTargetOnTable(table?.roomId)) {
      setShowButton(false)
      setMissionAchieved(false)
      setMissionData(null)
    } else {
      const tournamentBuyInAmount = await getTourneyBuyInAmount()
      const activeMissionId = store.MissionsStore.getActiveMissionForTable(table.roomId, nextMission, tournamentBuyInAmount)
      if (activeMissionId) {
        tableActiveMissionId.current = activeMissionId
        setShowButton(true)
        const activeMission = missions.find((item: { id: any }) => item.id === activeMissionId)
        const isMilestoneAchieved = activeMission.currentProgress === activeMission.targetValue
        const progress = +Math.floor(((activeMission.currentProgress / activeMission.targetValue) * 100)) || 0
        setMissionData(activeMission)
        // Mission Achieved Case
        if (isMilestoneAchieved) {
          setMissionAchieved(true)
          animateProgress(100)
          showProgressView(true)
        } else {
          // In progress Mission Case
          setMissionAchieved(false)
          animateProgress(progress)
          if (progress === 0 || progress === 33 || progress === 66) {
            showProgressView(false)
          }
        }
      } else {
        setShowButton(false)
        setMissionAchieved(false)
        setMissionData(null)
      }
    }
  }

  useEffect(() => {
    if (table?.isReady && table?.userSeated) {
      calculateAndRenderMission()
    } else {
      hideProgressView()
    }
  }, [table?.userSeated, table?.isReady, activeMissions, missionData])

  useEffect(() => {
    hideProgressView()
  }, [store.PokerTables.activeTable])

  if (!table?.userSeated || !showButton) {
    return <></>
  }

  const onMissionButtonPress = () => {
    trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_MILESTONE_BUTTON_CLICKED, store.AuthStore, {
      milestone_name: missionData?.title,
      game_type: missionData?.coinType === 1 ? 'cash' : 'practice',
      progress: +Math.floor(((missionData?.currentProgress / missionData?.targetValue) * 100)),
      mini_game_type: GameVariants[missionData?.miniGameTypeId]
    }, true)
    showProgressView(missionAchieved)
  }

  return (
    <CustomView style={styles.MainContainer}>
      <CustomPressable onPress={onMissionButtonPress} animated={true}
        style={[styles.Container, isAllinOrSuperHoldem && styles.AllInContainer]} >
        <CircularProgress
          ref={circleRef}
          size={21}
          width={3}
          maxValue={100}
          style={styles.CircularProgress}
          tintColor={colors.palette.orange7F}
          backgroundColor={colors.palette.yellow52C}
          defaultDuration={0}
        />
        <CustomImage style={styles.Button} source={images.image_missions_target_icon} height={24} width={24} />
      </CustomPressable>
    </CustomView>
  )
})

export const TableMissionsProgressButton: React.FunctionComponent<TableMissionsProgressButtonProps> = observer((props) => <TableMissionsProgressButtonComponent {...props} />)
