import { getImage, Lotties } from '@assets'
import { GameState, IDynamicLobbyData, IUserDynamicLobbyData, TOURNAMENT_STAGE, TOURNAMENT_PRIZE_TYPE } from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, CustomLottieView } from '@components'
import { COIN_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { Logger } from '@services'
import { convertNumberToCommasKLC, getFormattedPrize } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../../../models/home-tourney-v2'
import { PokerTableViewNew } from '../../../../../../models/poker-tables/poker-table-view-new.ts'

import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { BlindsUpComponentNGE } from './blinds-up'
import { LateRegComponentNGE } from './late-reg'
import Preset from './tourney-header.presets'
import { styles } from './tourney-header.styles'

interface GameTableTournamentHeaderProps {
  tourneyDetails: TTourneyDetailsV2Type | null
  table: PokerTableViewNew | null
  multiDayFinalLevelMsg: string
}

const HEADER_LABELS = {
  totalPrize: 'Total Prize',
  firstPrize: '1st Place',
  nextPrize: 'Next Prize',
  currentLevel: 'Level __LEVEL__',
  nextLevel: 'Next Level',
  myRank: 'My Rank',
  entrants: 'Entrants',
  paidPlaces: 'Paid',
  nextPayJump: 'Next Pay Jump',
  smallestStack: 'Smallest',
  averageStack: 'Average',
  largestStack: 'Largest',
  endsAt: 'Ends At'
}

const getPaidPlacesTexts = (
  currentStage: TOURNAMENT_STAGE,
  paidPlaces: number,
  nextPayJumpAmount: number,
  nextPayJumpRank: number,
  nextPayJumpCoinTypeId: number,
  bubbleProtectedPlaces: number,
  prizeType: TOURNAMENT_PRIZE_TYPE,
  endsAtLevel: number,
  isMultiDay: boolean
): { headerText: string; valueText: string; subText: string } => {
  if (endsAtLevel) {
    return {
      headerText: HEADER_LABELS.endsAt,
      valueText: `Level ${endsAtLevel}`,
      subText: ''
    }
  } else if ([TOURNAMENT_STAGE.IN_THE_MONEY, TOURNAMENT_STAGE.FINAL_TABLE].includes(currentStage)) {
    if (nextPayJumpCoinTypeId === COIN_TYPE.CASH && nextPayJumpAmount) {
      return {
        headerText: HEADER_LABELS.nextPayJump,
        valueText: getFormattedPrize(nextPayJumpAmount, prizeType),
        subText: nextPayJumpRank >= 1 ? `(Rank ${nextPayJumpRank})` : ''
      }
    } else if (nextPayJumpCoinTypeId === COIN_TYPE.TICKET) {
      return {
        headerText: HEADER_LABELS.nextPayJump,
        valueText: 'Ticket',
        subText: nextPayJumpRank >= 1 ? `(Rank ${nextPayJumpRank})` : ''
      }
    }
  } else if ([TOURNAMENT_STAGE.TOUR_START, TOURNAMENT_STAGE.LATE_REG_FINISHED].includes(currentStage)) {
    return {
      headerText: HEADER_LABELS.paidPlaces,
      valueText: paidPlaces > 0 ? `${paidPlaces}` : '-',
      subText: bubbleProtectedPlaces > 0 && !isMultiDay ? `(${bubbleProtectedPlaces} Bubble Place${bubbleProtectedPlaces > 1 ? 's' : ''})` : ''
    }
  }

  return {
    headerText: HEADER_LABELS.paidPlaces,
    valueText: paidPlaces > 0 ? `${paidPlaces}` : '-',
    subText: ''
  }
}

const NO_RANK_TEXT = '-'

export const TourneyHeader = observer((props: GameTableTournamentHeaderProps) => {
  const { tourneyDetails, table, multiDayFinalLevelMsg = '' } = props
  Logger.log(`TourneyHeader::render - tourneyDetails: ${JSON.stringify(tourneyDetails)}`)

  const dynamicLobbyData: IDynamicLobbyData | null = (tourneyDetails?.dynamicLobbyData as IDynamicLobbyData) || null
  const userDynamicLobbyData: IUserDynamicLobbyData | null = (tourneyDetails?.userDynamicLobbyData as IUserDynamicLobbyData) || null

  const {
    tournamentName = '',
    uniquePlayerCount = 0,
    remainingPlayerCount = 0,
    reentryRebuyCount = 0,
    averageStack = 0,
    largestStack = 0,
    smallestStack = 0,
    currentBlindLevel = {
      tournamentLevel: 0,
      smallBlind: 0,
      bigBlind: 0,
      ante: 0
    },
    nextBlindLevel = {
      tournamentLevel: 0,
      smallBlind: 0,
      bigBlind: 0,
      ante: 0
    },
    nextLevelInSec = 0,
    totalPrizePool = 0,
    paidPlaces = 0,
    firstPrizeAmount = 0,
    firstPrizeCoinTypeId = 1,
    lateRegistrationEndingTimeStamp = 0,
    isLateRegistrationActive = false,
    nextPrizeAmount = 0,
    nextPrizeRank = 0,
    nextPrizeCoinTypeId = 1,
    nextPayJumpAmount,
    nextPayJumpCoinTypeId,
    nextPayJumpRank,
    isTourneyOnBreak = false,
    tournamentStatus,
    nextBreakInSeconds = 0,
    bubbleProtectedPlaces = 0,
    isBubbleActive = false,
    prizeType,
    isMultiDay,
    isFinalDay,
    finalLevelBlinds
  } = dynamicLobbyData || {}

  const nextBreakInValue = useMemo(() => {
    const breakInMins = Math.ceil((nextBreakInSeconds || 0) / 60)
    return breakInMins ? `${breakInMins}m` : ''
  }, [nextBreakInSeconds])

  const endsAtLevel = isMultiDay && !isFinalDay ? finalLevelBlinds.level : 0

  const { myRank = 0, isUserBurstout = false } = userDynamicLobbyData

  const gameState: GameState | undefined | null = table?.c?.gameState || undefined

  const isFinished = tournamentStatus === TOURNEY_LIST_STATUS.FINISHED

  const formattedCurrentLevel = useMemo(() => {
    if (currentBlindLevel?.smallBlind && currentBlindLevel?.bigBlind) {
      return `${convertNumberToCommasKLC(currentBlindLevel.smallBlind, true, false, true)}/${convertNumberToCommasKLC(currentBlindLevel.bigBlind, true, false, true)}`
    }
    return '-'
  }, [currentBlindLevel?.smallBlind, currentBlindLevel?.bigBlind])

  const formattedNextLevel = useMemo(() => {
    if (!isFinished && nextBlindLevel?.smallBlind && nextBlindLevel?.bigBlind) {
      return `${convertNumberToCommasKLC(nextBlindLevel.smallBlind, true, false, true)}/${convertNumberToCommasKLC(nextBlindLevel.bigBlind, true, false, true)}`
    }
    return '-'
  }, [isFinished, nextBlindLevel?.smallBlind, nextBlindLevel?.bigBlind])

  const myRankText = useMemo(() => {
    let text: string = NO_RANK_TEXT
    let subText: string = ''
    if (myRank) {
      text = String(myRank)
      if (!isUserBurstout && remainingPlayerCount) {
        subText = `/${remainingPlayerCount}`
      }
    }
    return { text, subText }
  }, [myRank, isUserBurstout, remainingPlayerCount])

  const entrantsText = useMemo(() => {
    let text: string = '-'
    if (remainingPlayerCount && !isFinished) {
      text = `${remainingPlayerCount}`
      if (uniquePlayerCount) {
        text += `/${uniquePlayerCount + (reentryRebuyCount || 0)}`
      }
    } else {
      if (uniquePlayerCount) {
        text = `${uniquePlayerCount + (reentryRebuyCount || 0)}`
      }
    }
    return text
  }, [remainingPlayerCount, uniquePlayerCount, reentryRebuyCount, isFinished])

  const nextPrizeAmountText = useMemo(() => {
    if (nextPrizeCoinTypeId === COIN_TYPE.CASH && nextPrizeAmount) {
      return getFormattedPrize(nextPrizeAmount, prizeType)
    } else if (nextPrizeCoinTypeId === COIN_TYPE.TICKET) {
      return 'Ticket'
    }
    return '-'
  }, [nextPrizeCoinTypeId, nextPrizeAmount, prizeType])

  const firstPrizeAmountText = useMemo(() => {
    if (firstPrizeCoinTypeId === COIN_TYPE.CASH && firstPrizeAmount) {
      return getFormattedPrize(firstPrizeAmount, prizeType)
    } else if (firstPrizeCoinTypeId === COIN_TYPE.TICKET) {
      return 'Ticket'
    }
    return '-'
  }, [firstPrizeCoinTypeId, firstPrizeAmount, prizeType])

  const isBB = table?.isStackBB
  const formattedLargestStake =
    largestStack && !isFinished
      ? String(PokerGameUtils.getFormattedGameBalance(largestStack, gameState?.gameBigBlind, isBB)).replace('BB', '')
      : '-'
  const formattedAverageStake =
    averageStack && !isFinished
      ? String(PokerGameUtils.getFormattedGameBalance(averageStack, gameState?.gameBigBlind, isBB)).replace('BB', '')
      : '-'
  const formattedSmallestStake =
    smallestStack && !isFinished
      ? String(PokerGameUtils.getFormattedGameBalance(smallestStack, gameState?.gameBigBlind, isBB)).replace('BB', '')
      : '-'

  const tourneyBadge = Preset[tournamentStatus] || Preset[1]

  const paidPlacesTexts = getPaidPlacesTexts(
    table?.currentStage || TOURNAMENT_STAGE.UNKNOWN,
    paidPlaces,
    nextPayJumpAmount,
    nextPayJumpRank,
    nextPayJumpCoinTypeId,
    bubbleProtectedPlaces,
    prizeType,
    endsAtLevel,
    isMultiDay
  )

  return (
    <View style={styles.Container}>
      <View style={styles.TourneyNameHeader}>
        <CustomImage source={getImage('trophy_yellow_icon_24px')} style={styles.TrophyImage} />
        <CustomFastText style={styles.TourneyNameText} numberOfLines={1}>
          {tournamentName}
        </CustomFastText>
      </View>
      {!isFinished && isBubbleActive && !isTourneyOnBreak ?
        <View style={styles.BubbleContainer}>
          <CustomImage source={getImage('bubble_icon')} style={styles.BubbleImage} />
          <CustomFastText style={styles.BreakText}>{'Bubble is Active'}</CustomFastText>
        </View>
        : (isTourneyOnBreak || nextBreakInValue)
          ? (
            <View style={styles.BreakContainer}>
              <CustomLottieView
                style={styles.BreakLottie}
                source={Lotties.AlarmClock}
                loop={isTourneyOnBreak}
                autoPlay={isTourneyOnBreak}
                speed={0.2}
              />
              {isTourneyOnBreak
                ? (
                  <CustomFastText style={styles.BreakText}>{'Tournament is on break'}</CustomFastText>
                )
                : nextBreakInValue
                  ? (
                    <CustomFastText style={styles.NextBreakText}>
                      {'Next break starts in '}
                      <CustomFastText style={styles.BreakTextValue}>{nextBreakInValue}</CustomFastText>
                    </CustomFastText>
                  )
                  : null}
            </View>
          )
          : null}
      <View style={styles.Separator} />
      <View style={styles.OuterContainer}>
        <View style={styles.TourneyStatusContainer}>
          <View style={[styles.TournamentStatusButton, { backgroundColor: tourneyBadge.backgroundColor }]}>
            <CustomFastText style={styles.TournamentStatusTitle}>{tourneyBadge.title}</CustomFastText>
          </View>
          <LateRegComponentNGE
            lateRegAvailable={isLateRegistrationActive}
            lateRegEndTime={lateRegistrationEndingTimeStamp}
            isTourneyOnBreak={isTourneyOnBreak}
          />
        </View>
        <View style={styles.InnerContentContainer}>
          <View style={styles.InnerContainer}>
            <View style={styles.LevelRowContainer}>
              <CustomFastText style={styles.InnerHeader}>
                {HEADER_LABELS.currentLevel.replace('__LEVEL__', String(currentBlindLevel?.tournamentLevel || ''))}
              </CustomFastText>
              <CustomFastText style={styles.Contents}>{formattedCurrentLevel}</CustomFastText>
            </View>
            <View style={styles.LevelRowContainer}>
              <BlindsUpComponentNGE nextLevelIn={nextLevelInSec} isFinished={isFinished} isTourneyOnBreak={isTourneyOnBreak} />
            </View>
            <View style={styles.LevelRowContainer}>
              <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.nextLevel}</CustomFastText>
              <CustomFastText style={styles.Contents}>{formattedNextLevel}</CustomFastText>
            </View>
          </View>
          {
            endsAtLevel
              ? <View style={styles.MultiDayContainer}>
                <CustomImage source={getImage('final_level_multiday')} style={styles.FinalLevelImage} />
                <CustomFastText style={styles.FinalLevlText}>{multiDayFinalLevelMsg?.replace('__BLIND_LEVEL__', String(endsAtLevel))}</CustomFastText>
              </View>
              : <View style={styles.InnerContainer}>
                <View style={styles.PrizeRowContainer}>
                  <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.totalPrize}</CustomFastText>
                  <CustomFastText style={[styles.Contents, styles.Prize]}>{getFormattedPrize(totalPrizePool, prizeType)}</CustomFastText>
                </View>
                <View style={styles.PrizeRowContainer}>
                  <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.firstPrize}</CustomFastText>
                  <CustomFastText style={[styles.Contents, styles.Prize]}>{firstPrizeAmountText}</CustomFastText>
                </View>
                <View style={styles.PrizeRowContainer}>
                  <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.nextPrize}</CustomFastText>
                  <CustomFastText style={[styles.Contents, styles.Prize]}>{nextPrizeAmountText}</CustomFastText>
                  {nextPrizeRank ? <CustomFastText style={styles.ContentsSubText}>{`(Rank ${nextPrizeRank})`}</CustomFastText> : null}
                </View>
              </View>
          }
          <View style={styles.InnerContainer}>
            <View style={styles.ParticipantsRowContainer}>
              <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.myRank}</CustomFastText>
              <CustomFastText style={styles.Contents}>
                <CustomFastText style={[styles.Contents, myRankText.text !== NO_RANK_TEXT ? styles.ContentsMyRank : {}]}>
                  {myRankText.text}
                </CustomFastText>
                {myRankText.subText}
              </CustomFastText>
            </View>
            <View style={styles.ParticipantsRowContainer}>
              <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.entrants}</CustomFastText>
              <CustomFastText style={styles.Contents}>{entrantsText}</CustomFastText>
              {reentryRebuyCount
                ? (
                  <CustomFastText style={styles.ContentsSubText}>{`(${reentryRebuyCount} Re-Entries)`}</CustomFastText>
                )
                : null}
            </View>
            <View style={styles.ParticipantsRowContainer}>
              <CustomFastText style={styles.InnerHeader}>{paidPlacesTexts.headerText}</CustomFastText>
              <CustomFastText style={[styles.Contents, styles.Prize]}>{paidPlacesTexts.valueText}</CustomFastText>
              {paidPlacesTexts.subText
                ? (
                  <CustomFastText style={styles.ContentsSubText}>{paidPlacesTexts.subText}</CustomFastText>
                )
                : null}
            </View>
          </View>
          {!isFinished
            ? (
              <View style={styles.InnerContainer}>
                <View style={styles.StackRowContainer}>
                  <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.smallestStack}</CustomFastText>
                  <CustomFastText style={[styles.Contents, styles.Stack]}>
                    {formattedSmallestStake}
                    {isBB ? <CustomFastText style={[styles.Contents, styles.Stack, styles.AmountBB]}>BB</CustomFastText> : null}
                  </CustomFastText>
                </View>
                <View style={styles.StackRowContainer}>
                  <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.averageStack}</CustomFastText>
                  <CustomFastText style={[styles.Contents, styles.Stack]}>
                    {formattedAverageStake}
                    {isBB ? <CustomFastText style={[styles.Contents, styles.Stack, styles.AmountBB]}>BB</CustomFastText> : null}
                  </CustomFastText>
                </View>
                <View style={styles.StackRowContainer}>
                  <CustomFastText style={styles.InnerHeader}>{HEADER_LABELS.largestStack}</CustomFastText>
                  <CustomFastText style={[styles.Contents, styles.Stack]}>
                    {formattedLargestStake}
                    {isBB ? <CustomFastText style={[styles.Contents, styles.Stack, styles.AmountBB]}>BB</CustomFastText> : null}
                  </CustomFastText>
                </View>
              </View>
            )
            : null}
        </View>
      </View>
      <View style={styles.Separator} />
    </View>
  )
})
