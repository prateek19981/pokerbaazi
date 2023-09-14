import React, { useEffect, useRef, useState } from 'react'
import { CircularProgress, CustomImage, CustomLottieView, CustomPressable, CustomView } from '@components'
import { makeStyles } from './table-missions-progress-button.styles'
import { useTheme } from '@theme'
import { images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { TableMissionsProgressView } from '../table-missions-progress-view/table-missions-progress-view'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import Animated, {
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated'
import { Portal } from '@gorhom/portal'
import MissionsCongratulationsLottie from '../assets/missions-congratulations.json'
import { GameVariants } from '@constants'

interface TableMissionsProgressButtonProps {
  table: any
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
      <CustomLottieView source={MissionsCongratulationsLottie} autoPlay={true} loop={true} />
    </CustomView>
  )
}

const TableMissionsProgressButtonComponent = observer((props:any) => {

  const { table } = props
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const circleRef = useRef(null)
  const lottiePlayed = useRef(false)
  const { totalBalance } = store.CashierStore
  const { activeMissions } = store.MissionsStore
  const { ftdBonus } = store.UserStore
  const missions = activeMissions?.missions
  const [missionData, setMissionData] = useState<MissionData>({ bigBlind: 0, cashGameTypeId: 0, currentProgress: 0, description: '', endTime: '', id: 0, miniGamesTypeId: 0, rewardType: '', rewardsAmount: 0, targetValue: 0, taskType: '', title: '' })
  const [showButton, setShowButton] = useState(false)
  const [missionAchieved, setMissionAchieved] = useState(false)
  const [isMissionActive, setIsMissionActive] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const tableActiveMissionId = useRef(null)

  const calculateAndRenderMission = (nextMission?: boolean) => {
    const activeMissionId = store.MissionsStore.getActiveMissionForTable(table.roomId, nextMission)
    const activeTargetId = store.UserStore.getActiveTargetOnTable(table.roomId)
    if (activeMissionId && activeTargetId === null) {
      setIsMissionActive(true)
      tableActiveMissionId.current = activeMissionId
      const activeMission = missions.find((item: { id: any }) => item.id === activeMissionId)
      const isMilestoneAchieved = activeMission.currentProgress === activeMission.targetValue
      const progress = +Math.floor(((activeMission.currentProgress / activeMission.targetValue) * 100)) || 0
      if (isMilestoneAchieved) {
        setShowButton(true)
        setMissionData(activeMission)
        setMissionAchieved(true)
        showProgressView(true)
        circleRef?.current?.animate(100)
      } else {
        if (missionAchieved) {
          setMissionAchieved(false)
          circleRef?.current?.animate(0.00001)
        }
        setShowButton(true)
        setMissionData(activeMission)
        if (progress && progress > 0) {
          circleRef?.current?.animate(progress)
        }
        if (progress === 0 || progress === 33 || progress === 66) {
          showProgressView()
        }
      }
    } else if (totalBalance > 10 && !ftdBonus.ftdStatus) {
      if (table.isPracticeTable)
        setShowButton(true)
      else {
        setShowButton(false)
      }
      setIsMissionActive(false)
      circleRef?.current?.animate(0.00001)
    } else {
      setShowButton(false)
      circleRef?.current?.animate(0.00001)
    }
  }

  useEffect(() => {
    if (table.isReady && table.userSeated) {
      // Added a setTimeout here to enable Progress ring update during State Transition of Component
      setTimeout(() => {
        calculateAndRenderMission()
      }, 100)
    }
  }, [table.userSeated, activeMissions])

  useEffect(() => {
    hideProgressView()
    if (!lottiePlayed?.current && missionAchieved) {
      lottiePlayed.current = true
    }
  }, [store.PokerTables.activeTable])

  // Reanimated styling
  const progressViewSharedValue = useSharedValue(-50, true)
  const progressViewStyle = useAnimatedStyle(() => {
    const opacity = interpolate(progressViewSharedValue.value, [-30, 0], [0, 1])
    return {
      opacity,
      transform: [{ translateX: progressViewSharedValue.value }]
    }
  })

  if (!table.userSeated || !showButton) {
    return <></>
  }

  function updateMissionAchieved () {
    setIsVisible(false)
    const activeMissionId = store.MissionsStore.getActiveMissionForTable(table.roomId, true)
    if (activeMissionId) {
      store.MissionsStore.removeAchievedMission(tableActiveMissionId.current)
      calculateAndRenderMission(true)
      setMissionAchieved(false)
      lottiePlayed.current = false
    } else {
      lottiePlayed.current = true
    }
  }

  function updateMissionToggle () {
    setIsVisible(false)
  }

  function showProgressView (missionAchieved?: boolean) {
    setIsVisible(true)
    if (missionAchieved) {
      progressViewSharedValue.value = withSequence(withTiming(0, { duration: 400 }), withDelay(3000, withTiming(-30, { duration: 400 }, (finished) => {
        if (finished) {
          runOnJS(updateMissionAchieved)()
        }
      })))
    } else {
      progressViewSharedValue.value = withSequence(withTiming(0, { duration: 400 }), withDelay(3000, withTiming(-30, { duration: 400 }, (finished) => {
        if (finished) {
          runOnJS(updateMissionToggle)()
        }
      })))
    }
  }

  const onMissionButtonPress = () => {
    trackEventCleverTap(TRACK_EVENTS.GAME_TABLE_MILESTONE_BUTTON_CLICKED, store.AuthStore, {
      milestone_name: missionData?.title,
      game_type: missionData?.cashGameTypeId === 1 ? 'cash' : 'practice',
      progress: +Math.floor(((missionData?.currentProgress / missionData?.targetValue) * 100)),
      mini_game_type: GameVariants[missionData?.miniGamesTypeId]
    }, true)
    showProgressView()
  }

  function hideProgressView () {
    progressViewSharedValue.value = withTiming(-50, { duration: 0 })
    setIsVisible(false)
  }

  const getActiveView = () => {
    if (isMissionActive) {
      if (missionAchieved) {
        return <TableMissionsProgressView onCrossIconPress={hideProgressView} cardVariant={'congrats'} missionData={missionData} />
      } else {
        return <TableMissionsProgressView onCrossIconPress={hideProgressView} cardVariant={'progress'} missionData={missionData} />
      }
    } else if (!isMissionActive && totalBalance > 10 && table.isPracticeTable && !ftdBonus.ftdStatus) {
      return <TableMissionsProgressView onCrossIconPress={hideProgressView} cardVariant={'earned'} missionData={missionData} />
    } else {
      return <></>
    }
  }

  const ProgressView = () => (
    <Animated.View style={[styles.ProgressViewContainer, progressViewStyle]}>
      {
        getActiveView()
      }
    </Animated.View>
  )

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
        <CustomImage style={styles.ButtonIcon} resizeMode={'cover'} source={!isMissionActive && totalBalance > 10 ? images['image_missions_money_bag'] : images['image_missions_trophy_icon']} />
      </CustomPressable>
       <Portal hostName={"PokerTableMain"} >
        {isVisible ? <ProgressView /> : null}
       </Portal>
      {missionAchieved && !lottiePlayed.current ? <CongratulationsViewLottie styles={styles} /> : null}
    </CustomView>
  )
})

export const TableMissionsProgressButton: React.FunctionComponent<TableMissionsProgressButtonProps> = observer((props) => {

  const { table } = props

  if (table.isTableAllInFold || table.isZoom) {
    return <></>
  } else {
    return <TableMissionsProgressButtonComponent {...props} />
  }

})
