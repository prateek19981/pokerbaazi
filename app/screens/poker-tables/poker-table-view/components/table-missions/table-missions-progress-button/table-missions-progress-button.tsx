import React, { useEffect, useRef, useState } from 'react'
import { CircularProgress, CustomImage, CustomLottieView, CustomPressable, CustomView } from '@components'
import { makeStyles } from './table-missions-progress-button.styles'
import { useTheme } from '@theme'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import MissionsCongratulationsLottie from '../assets/missions-congratulations.json'
import { GameVariants } from '@constants'

interface TableMissionsProgressButtonProps {
  table: any
  sharedComponents: any
}

interface MissionData {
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

const CongratulationsViewLottie = ({ styles }) => {
  return (
    <CustomView style={styles.Confetti}>
      <CustomLottieView source={MissionsCongratulationsLottie} autoPlay={true} loop={false} />
    </CustomView>
  )
}

const TableMissionsProgressButtonComponent = observer((props:any) => {

  const { table, sharedComponents } = props
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const circleRef = useRef(null)
  const lottiePlayed = useRef(false)
  const { totalBalance } = store.CashierStore
  const { activeMissions } = store.MissionsStore
  const { ftdBonus } = store.UserStore
  const { missions, isMissionAssignedInLifetime } = activeMissions
  const [missionData, setMissionData] = useState<MissionData>({ bigBlind: 0, cashGameTypeId: 0, currentProgress: 0, description: '', endTime: '', id: 0, miniGamesTypeId: 0, rewardType: '', rewardsAmount: 0, targetValue: 0, taskType: '', title: '' })
  const [showButton, setShowButton] = useState(false)
  const [missionAchieved, setMissionAchieved] = useState(false)
  const [isMissionActive, setIsMissionActive] = useState(false)
  const [showLottie, setShowLottie] = useState(false)
  const tableActiveMissionId = useRef(null)
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}
  const previousTimeout = useRef(null)

  function updateMissionAchieved () {
    const activeMissionId = store.MissionsStore.getActiveMissionForTable(table.roomId, true)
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
    if (missionAchieved) {
      lottiePlayed.current = true
      setShowLottie(false)
    }
  }

  const showProgressView = (missionAchieved? : boolean) => {
    if (previousTimeout?.current) {
      clearTimeout(previousTimeout?.current)
    }
    let cardVariant: string
    if (missionAchieved)
      cardVariant = 'congrats'
    else if (isMissionAssignedInLifetime && !isMissionActive && !ftdBonus?.ftdStatus && totalBalance > 10)
      cardVariant = 'earned'
    else
      cardVariant = 'progress'

    sharedComponents?.missions?.current?.show(cardVariant, missionData)
    previousTimeout.current = setTimeout(() => {
      hideProgressView()
      if (missionAchieved) {
        updateMissionAchieved()
      }
    }, 3000)
  }

  const animateProgress = (progress: number) => {
    // Added a setTimeout here to enable Animate during state transition of the main component
    setTimeout(() => {
      if (progress) {
        if (progress >= 100) {
          circleRef?.current?.animate(100)
        } else if (progress > 0 && progress < 100) {
          circleRef?.current?.animate(progress)
        }
      } else {
        circleRef?.current?.animate(0.001)
      }
    }, 100)
  }

  const calculateAndRenderMission = (nextMission?: boolean) => {
    if (!missionsEnabled || !table.userSeated || store.UserStore.getActiveTargetOnTable(table?.roomId)) {
      setShowButton(false)
      setMissionAchieved(false)
      setIsMissionActive(false)
      setMissionData(null)
    } else {
      const activeMissionId = store.MissionsStore.getActiveMissionForTable(table.roomId, nextMission)
      if (activeMissionId) {
        tableActiveMissionId.current = activeMissionId
        setIsMissionActive(true)
        setShowButton(true)
        const activeMission = missions.find((item: { id: any }) => item.id === activeMissionId)
        const isMilestoneAchieved = activeMission.currentProgress === activeMission.targetValue
        const progress = +Math.floor(((activeMission.currentProgress / activeMission.targetValue) * 100)) || 0
        setMissionData(activeMission)
        // Mission Achieved Case
        if (isMilestoneAchieved) {
          setMissionAchieved(true)
          setShowLottie(true)
          animateProgress(100)
          showProgressView(true)
        } else {
          // In progress Mission Case
          setMissionAchieved(false)
          setShowLottie(false)
          setMissionData(activeMission)
          lottiePlayed.current = false
          animateProgress(progress)
          if (progress === 0 || progress === 33 || progress === 66) {
            showProgressView(false)
          }
        }
      } else if (table?.isPracticeTable && isMissionAssignedInLifetime && !isMissionActive && !ftdBonus?.ftdStatus && totalBalance > 10) {
        setIsMissionActive(false)
        setMissionAchieved(false)
        setMissionData(null)
        setShowButton(true)
        animateProgress(0)
        setShowLottie(false)
      } else {
        setShowButton(false)
        setMissionAchieved(false)
        setIsMissionActive(false)
        setMissionData(null)
        setShowLottie(false)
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

  const isEarnedButton = table?.isPracticeTable && isMissionAssignedInLifetime && !isMissionActive && !ftdBonus?.ftdStatus && totalBalance > 10

  const onMissionButtonPress = () => {
    trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_MILESTONE_BUTTON_CLICKED, store.AuthStore, {
      milestone_name: missionData?.title,
      game_type: missionData?.cashGameTypeId === 1 ? 'cash' : 'practice',
      progress: +Math.floor(((missionData?.currentProgress / missionData?.targetValue) * 100)),
      mini_game_type: GameVariants[missionData?.miniGamesTypeId]
    }, true)
    showProgressView(missionAchieved)
  }

  return (
   <CustomView style={styles.MainContainer}>
      <CustomPressable onPress={onMissionButtonPress} animated={true} style={styles.Container} >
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
        <CustomImage style={styles.ButtonIcon} resizeMode={'cover'} source={isEarnedButton ? images['image_missions_money_bag'] : images['image_missions_trophy_icon']} />
      </CustomPressable>
       {showLottie && !lottiePlayed.current ? <CongratulationsViewLottie styles={styles} /> : null}
    </CustomView>
  )
})

export const TableMissionsProgressButton: React.FunctionComponent<TableMissionsProgressButtonProps> = observer((props) => {
  return <TableMissionsProgressButtonComponent {...props} />
})
