import { IBlindStructureData, IDynamicLobbyData, IUserDynamicLobbyData, TOURNAMENT_PRIZE_TYPE, TOURNAMENT_STAGE } from '@baazi-games/connector-services'
import { convertNumberToCommasKLC, DATE_FORMAT, getFormattedDate } from '@baazi-games/js-common-utils'
import { CustomFastText, CustomImage, CustomView } from '@components'
import { COIN_TYPE } from '@constants'
import { PokerTableType, useStores } from '@models'
import { getFormattedPrize, images } from '@utils'
import React, { forwardRef, JSX, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import Reanimated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'

import { PokerGameUtils } from '../../../poker-table-main/utils'

import { styles } from './table-tournament-dynamic-info.styles'
import { PlayersLeftBadge } from './components/players-left/players-left-badge'
import { Device } from '@baazi-games/rn-utils-device'

const STAY_DELAY = 1500
const SCALE_DURATION = 250
const STAY_DURATION = 3000
const FADE_DURATION = 200

const TIMELINE = {
  DELAY_START: 0,
  DELAY_END: STAY_DELAY - 1,
  START: STAY_DELAY,
  SCALE: STAY_DELAY + SCALE_DURATION,
  STAY: STAY_DELAY + SCALE_DURATION + STAY_DURATION,
  FADE: STAY_DELAY + SCALE_DURATION + STAY_DURATION + FADE_DURATION
}

const InputRange = [TIMELINE.DELAY_START, TIMELINE.DELAY_END, TIMELINE.START, TIMELINE.SCALE, TIMELINE.STAY, TIMELINE.FADE]
const ScaleRange = [7, 7, 7, 1, 1, 1]
const OpacityRange = [0, 0, 1, 1, 1, 0]
const OpacityContainerRange = [1, 1, 1, 0, 0, 1]

interface TableTournamentDynamicInfoProps {
  table: PokerTableType
}

export interface TableTournamentDynamicInfoRef {
  setTournamentDynamicData: (data: IDynamicLobbyData) => void
  setTournamentUserDynamicData: (data: IUserDynamicLobbyData) => void
  showPlayersLeft: (value: number) => void
  hidePlayersLeft: () => void
}

export const TableTournamentDynamicInfo = forwardRef((props: TableTournamentDynamicInfoProps, ref: Ref<TableTournamentDynamicInfoRef>) => {
  const { table } = props

  const store = useStores()
  const { showDebugInfo = false } = store.DebuggerStore

  const [currentStage, setCurrentStage] = useState<TOURNAMENT_STAGE>(TOURNAMENT_STAGE.UNKNOWN)
  const [playersLeft, setPlayersLeft] = useState<number>(0)
  const [tournamentName, setTournamentName] = useState<string>('')
  const [isLateRegistrationActive, setIsLateRegistrationActive] = useState<boolean>(false)
  const [lateRegistrationInMinutes, setLateRegistrationInMinutes] = useState<number>(0)
  const [isUserBurstout, setIsUserBurstout] = useState<boolean>(true)
  const [nextPrizeAmount, setNextPrizeAmount] = useState<number>(0)
  const [nextPayJumpAmount, setNextPayJumpAmount] = useState<number>(0)
  const [nextPayJumpRank, setNextPayJumpRank] = useState<number>(0)
  const [averageStack, setAverageStack] = useState<number>(0)
  const [smallBlind, setSmallBlind] = useState<number>(0)
  const [bigBlind, setBigBlind] = useState<number>(0)
  const [ante, setAnte] = useState<number>(0)
  const [level, setLevel] = useState<number>(1)
  const [finalLevelBlinds, setFinalLevelBlinds] = useState<IBlindStructureData|null>(null)
  const [nextLevelInSec, setNextLevelInSec] = useState<number>(0)
  const [myRank, setMyRank] = useState<number>(0)
  const [isMultiDay, setIsMultiDay] = useState<boolean>(false)
  const [isMultiDayFinal, setIsMultiDayFinal] = useState<boolean>(false)
  const [paidPlaces, setPaidPlaces] = useState<number>(0)
  const [totalPlayerCount, setTotalPlayerCount] = useState<number>(0)
  const [remainingPlayerCount, setRemainingPlayerCount] = useState<number>(0)
  const prizeType = useRef<TOURNAMENT_PRIZE_TYPE>(TOURNAMENT_PRIZE_TYPE.MONEY)
  const [debugRankInfo, setDebugRankInfo] = useState<string>('')

  const animatedValue = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(animatedValue.value, InputRange, ScaleRange, Extrapolation.CLAMP) }],
    opacity: interpolate(animatedValue.value, InputRange, OpacityRange, Extrapolation.CLAMP)
  }))

  const animatedContainerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(animatedValue.value, InputRange, OpacityContainerRange, Extrapolation.CLAMP)
  }))

  const setTournamentDynamicData = useRef((data: IDynamicLobbyData) => {
    setCurrentStage(table.currentStage)
    if (data) {
      setTournamentName(data.tourneyShortName || data.tournamentName || '')
      const { currentBlindLevel } = data
      prizeType.current = data.prizeType ?? TOURNAMENT_PRIZE_TYPE.MONEY
      if (currentBlindLevel?.smallBlind && currentBlindLevel?.bigBlind) {
        setSmallBlind(currentBlindLevel.smallBlind)
        setBigBlind(currentBlindLevel.bigBlind)
        setAnte(currentBlindLevel.ante || 0)
        setLevel(currentBlindLevel.tournamentLevel)
        setNextLevelInSec(data.nextLevelInSec || 0)
      } else {
        setSmallBlind(0)
        setBigBlind(0)
        setAnte(0)
        setLevel(0)
        setNextLevelInSec(0)
      }

      setIsMultiDay(data.isMultiDay ?? false)
      setIsMultiDayFinal(data.isFinalDay ?? false)
      setFinalLevelBlinds(data.finalLevelBlinds)

      setIsLateRegistrationActive(data.isLateRegistrationActive ?? false)
      setLateRegistrationInMinutes(
        data.lateRegistrationEndingTimeStamp ? Math.ceil((data.lateRegistrationEndingTimeStamp - Date.now()) / 1000 / 60) : 0
      )

      // Setting Prize Details
      // NOTE: We are only setting prize details when the first prize amount is cash to ignore satellites
      if (
        data.firstPrizeAmount > 1 &&
        data.firstPrizeCoinTypeId === COIN_TYPE.CASH
      ) {
        // setFirstPrizeAmount(data.firstPrizeAmount)
        // Next Prize & Next Pay Jump
        if (data.nextPrizeAmount && data.nextPrizeCoinTypeId === COIN_TYPE.CASH && data.nextPrizeAmount < data.firstPrizeAmount) {
          setNextPrizeAmount(data.nextPrizeAmount)
          if (
            data.nextPayJumpAmount &&
            data.nextPayJumpCoinTypeId === COIN_TYPE.CASH &&
            data.nextPayJumpAmount > data.nextPrizeAmount &&
            data.nextPayJumpAmount < data.firstPrizeAmount
          ) {
            setNextPayJumpAmount(data.nextPayJumpAmount)
            setNextPayJumpRank(data.nextPayJumpRank)
          } else {
            setNextPayJumpRank(0)
            setNextPayJumpAmount(0)
          }
        } else {
          setNextPrizeAmount(0)
          setNextPayJumpAmount(0)
          setNextPayJumpRank(0)
        }

      } else {
        // setFirstPrizeAmount(0)
        setNextPrizeAmount(0)
        setNextPayJumpRank(0)
        setNextPayJumpAmount(0)
      }

      setAverageStack(data.averageStack || 0)
      setPaidPlaces(data.paidPlaces || 0)
      setRemainingPlayerCount(data.remainingPlayerCount || 0)
      if (data.uniquePlayerCount && data.reentryRebuyCount) {
        setTotalPlayerCount(data.uniquePlayerCount + data.reentryRebuyCount)
      }
    }
  }).current

  const setTournamentUserDynamicData = useRef((data: IUserDynamicLobbyData) => {
    if (data) {
      setMyRank(data.myRank || 0)
      setIsUserBurstout(data.isUserBurstout)
      if (!Device.isRelease) {
        const time = getFormattedDate(Date.now(), DATE_FORMAT.HH_mm_ss)
        const rankText = `Rank(S): ${data.myRank} (${time})`
        setDebugRankInfo(rankText)
      }
    }
  }).current

  const showPlayersLeft = useRef((value: number): void => {
    if (value > 1) {
      setPlayersLeft(value)
    }
  }).current

  const hidePlayersLeft = useRef((): void => {
    setPlayersLeft(0)
  }).current

  useImperativeHandle(ref, () => ({
    setTournamentDynamicData,
    setTournamentUserDynamicData,
    showPlayersLeft,
    hidePlayersLeft
  }))

  const TournamentName = useMemo(() => {
    if (!tournamentName) {
      return null
    }
    return (
      <CustomFastText style={styles.TableName}>{tournamentName}</CustomFastText>
    )
  }, [tournamentName])

  const BlindsText = useMemo(() => {
    if (!smallBlind || !bigBlind) {
      return null
    }

    const convertedSmallBlind = convertNumberToCommasKLC(smallBlind, false, false, false, false)
    const convertedBigBlind = convertNumberToCommasKLC(bigBlind, false, false, false, false)
    const convertedAnteAmount = ante ? convertNumberToCommasKLC(ante, false, false, false, false) : 0

    let text: string = `Level ${level}: ${convertedSmallBlind}/${convertedBigBlind}${ante > 0 ? ` (${convertedAnteAmount})` : ''}`
    if (nextLevelInSec && nextLevelInSec > 0) {
      text += ` (in ${Math.ceil(nextLevelInSec / 60)}m)`
    }
    return text ? <CustomFastText style={styles.TableName}>{text}</CustomFastText> : null
  }, [ante, bigBlind, nextLevelInSec, smallBlind, level])

  const FinalLevelText = useMemo(() => {
    if (isMultiDay && !isMultiDayFinal && finalLevelBlinds?.level && [TOURNAMENT_STAGE.LATE_REG_FINISHED, TOURNAMENT_STAGE.IN_THE_MONEY, TOURNAMENT_STAGE.FINAL_TABLE].includes(currentStage)) {
      return <CustomFastText style={styles.TableName}>{`Final Level ${finalLevelBlinds?.level}: ${convertNumberToCommasKLC(finalLevelBlinds?.smallBlind)}/${convertNumberToCommasKLC(finalLevelBlinds?.bigBlind)}`}</CustomFastText>
    }
    return null
  }, [currentStage, finalLevelBlinds, isMultiDay, isMultiDayFinal])

  const LateRegText = useMemo(() => {
    if (lateRegistrationInMinutes >= 0 && isLateRegistrationActive && currentStage === TOURNAMENT_STAGE.TOUR_START) {
      return <CustomFastText style={styles.TableName}>{`Late Reg: ${lateRegistrationInMinutes}m`}</CustomFastText>
    }
    return null
  }, [isLateRegistrationActive, lateRegistrationInMinutes, currentStage])

  const NextPrizeText = useMemo(() => {
    const formattedPrice = getFormattedPrize(nextPrizeAmount, prizeType.current, false, true)
    if (nextPrizeAmount > 0 && [TOURNAMENT_STAGE.IN_THE_MONEY, TOURNAMENT_STAGE.FINAL_TABLE].includes(currentStage as TOURNAMENT_STAGE)) {
      return <CustomFastText style={styles.TableName}>{`Next Prize: ${formattedPrice}`}</CustomFastText>
    }
    return null
  }, [nextPrizeAmount, currentStage])

  const NextPayJumpText = useMemo(() => {
    const nextPayJump = getFormattedPrize(nextPayJumpAmount, prizeType.current, false, true)
    if (nextPayJumpAmount > 0 && nextPayJumpRank > 0 && [TOURNAMENT_STAGE.IN_THE_MONEY].includes(currentStage as TOURNAMENT_STAGE)) {
      return <CustomFastText style={styles.TableName}>{`Pay Jump: ${nextPayJump} (Rank ${nextPayJumpRank})`}</CustomFastText>
    }
    return null
  }, [nextPayJumpAmount, nextPayJumpRank, currentStage])

  const AverageStackText = useMemo(() => {
    if (averageStack && bigBlind && [TOURNAMENT_STAGE.LATE_REG_FINISHED].includes(currentStage as TOURNAMENT_STAGE)) {
      const text = PokerGameUtils.getFormattedGameBalance(averageStack, bigBlind, table?.isStackBB)
      return <CustomFastText style={styles.TableName}>{`Avg. Stack: ${text}`}</CustomFastText>
    }
    return null
  }, [averageStack, currentStage, bigBlind])

  const rankText: string = useMemo((): string => {
    let text: string = ''
    if (myRank > 0) {
      text = `My Rank: ${myRank}`
      if (isUserBurstout) {
        if (totalPlayerCount) {
          text += `/${totalPlayerCount}`
        }
      } else {
        if (remainingPlayerCount) {
          text += `/${remainingPlayerCount}`
        }
      }
    } else {
      if (remainingPlayerCount) {
        text = `Players: ${remainingPlayerCount}`
        if (totalPlayerCount) {
          text += `/${totalPlayerCount}`
        }
      }
    }
    return text
  }, [isUserBurstout, myRank, remainingPlayerCount, totalPlayerCount])

  const secondaryText: string = useMemo((): string => {
    if ([TOURNAMENT_STAGE.TOUR_START, TOURNAMENT_STAGE.LATE_REG_FINISHED].includes(currentStage as TOURNAMENT_STAGE) && !(isMultiDay && !isMultiDayFinal)) {
      return ` | Paid: ${paidPlaces}`
    }
    return ''
  }, [currentStage, isMultiDay, isMultiDayFinal, paidPlaces])

  const RankPlayersText = useMemo(() => {
    if (rankText) {
      return (
        <CustomView style={styles.RankContainer}>
          <CustomImage style={styles.RankIcon} source={images.leaderboard_rank} contentFit={'contain'} />
          <CustomFastText style={styles.TableName}>{rankText}</CustomFastText>
          {secondaryText ? <CustomFastText style={styles.TableName}>{secondaryText}</CustomFastText> : null}
        </CustomView>
      )
    }
    return null
  }, [rankText, secondaryText])

  const DebugText = useMemo(() => {
    if (Device.isRelease) {
      return null
    }
    if (showDebugInfo) {
      return (
        <>
          {debugRankInfo
            ? (
              <CustomFastText style={styles.TableName}>{debugRankInfo}</CustomFastText>
            )
            : null}
          <CustomFastText style={styles.TableName}>{`Stage: ${currentStage || '-'}`}</CustomFastText>
        </>
      )
    }
    return null
  }, [showDebugInfo, debugRankInfo, currentStage])

  const Badge: JSX.Element | null = useMemo((): JSX.Element | null => {
    if (playersLeft > 1) {
      return <PlayersLeftBadge animatedStyle={animatedStyle} playersLeft={playersLeft} />
    }
    return null
  }, [playersLeft])

  const showHideDetails = useRef((shouldHideDetails: boolean): void => {
    if (shouldHideDetails) {
      animatedValue.value = 0
      animatedValue.value = withTiming(TIMELINE.FADE, { duration: TIMELINE.FADE }, (finished) => {
        if (finished) {
          runOnJS(hidePlayersLeft)()
          animatedValue.value = 0
        }
      })
    } else {
      animatedValue.value = 0
    }
  }).current

  useEffect(() => {
    showHideDetails(playersLeft > 1)
  }, [playersLeft])

  return (
    <>
      <Reanimated.View style={[styles.Container, animatedContainerStyle]}>
        {TournamentName}
        {BlindsText}
        {FinalLevelText}
        {NextPrizeText}
        {NextPayJumpText}
        {AverageStackText}
        {LateRegText}
        {RankPlayersText}
        {DebugText}
      </Reanimated.View>
      {Badge}
    </>
  )
})
