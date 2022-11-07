import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { useStores } from '@models'
import { Icon } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'

import Preset from './tourney-header.presets'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import { styles } from './tourney-header.styles'

export const TourneyHeader: FunctionComponent<GameTableTournamentHeaderProps> = memo((props) => {

  const {
    lateRegEndTime,
    tourneyName,
    currentLevel,
    nextLevelIn,
    nextLevel,
    prizeAmount,
    entrants,
    tourneyStatus,
    lateRegAvailable,
    reEntries,
    largestStake,
    averageStake,
    smallestStake,
    isBounty,
    addOnCount,
    rank = '-',
    remainingPlayers = 0,
    paidPlayers = '-',
    playersEliminated,
    bountyCollected,
    isTourneyOnBreak,
  } = props.tourneyDetails || { }

  const store = useStores()
  const table = store.PokerTables.activeTable
  const gameState = table?.c?.gameState || {}

  const { isAddOnAvailable, gameLevel, prizeList } = props || { }

  const formattedCurrentLevel = currentLevel
    ? convertNumberToCommasKLC(currentLevel.split('/')[0], true, false, true) +
      '/' +
      convertNumberToCommasKLC(currentLevel.split('/')[1], true, false, true)
    : '-'

  const formattedNextLevel = nextLevel ? convertNumberToCommasKLC(nextLevel.split('/')[0], true, false, true) +
      '/' +
      convertNumberToCommasKLC(nextLevel.split('/')[1], true, false, true)
    : '-'

  const formatPrizeAmount = convertNumberToCommasKLC(prizeAmount, true, false, true)
  const lateRegValue = lateRegAvailable ? `Late registration ends in ${lateRegEndTime}m` : 'Late registration closed'

  const formattedLargestStake = largestStake
    ? store.PokerTables.getFormattedBalance(largestStake, gameState?.gameBigBlind, gameState?.isTourney)
    : '-'
  const formattedAverageStake = averageStake
    ? store.PokerTables.getFormattedBalance(averageStake, gameState?.gameBigBlind, gameState?.isTourney)
    : '-'
  const formattedSmallestStake = smallestStake
    ? store.PokerTables.getFormattedBalance(smallestStake, gameState?.gameBigBlind, gameState?.isTourney)
    : '-'

  const tourneyBadge = Preset[tourneyStatus] || Preset[1]

  let firstPrize = '-'
  let nextPrize = '-'
  prizeList.forEach(prize => {
    if (prize.rank === '1')
      firstPrize = prize.amount

    if (remainingPlayers > 0 && parseInt(prize.rank) <= remainingPlayers)
      nextPrize = prize.amount
  })

  return (
    <View style={styles.Container}>
      <View style={styles.TourneyNameHeader}>
        <CustomText style={styles.TitleLabel}>{tourneyName}</CustomText>
      </View>
      <View style={styles.ContentContainer}>
        <View style={styles.ContentHeader} />
        <View style={styles.Flex}>
          <View style={lateRegAvailable && isTourneyOnBreak ? styles.ContentFirstRowBiggerContainer : styles.ContentFirstRowContainer}>
            <View style={[styles.InnerContainer, styles.InnerLevel]}>
              <View style={styles.LevelContainer}>
                <CustomText style={styles.InnerHeader}>Level {gameLevel}</CustomText>
                <CustomText style={styles.Contents}>{formattedCurrentLevel}</CustomText>
              </View>
              <View style={styles.BlindsContainer}>
                <CustomText style={styles.InnerHeader}>Blinds up in</CustomText>
                <View style={styles.BlindsUpContainer}>
                  <CustomText style={[styles.Contents, styles.BlindsUpText]}>{nextLevelIn || '-'}</CustomText>
                  <CustomText style={[styles.Contents, styles.BlindsUpMinuteText]}>{nextLevelIn ? 'm' : ''}</CustomText>
                  {(nextLevelIn &&
                    <Icon name={'arrow-up'} style={styles.Arrow} size={26} />
                  )}
                </View>
              </View>
              <View style={styles.NextLevelContainer}>
                <CustomText style={styles.InnerHeader}>Next Level</CustomText>
                <CustomText style={styles.Contents}>{formattedNextLevel}</CustomText>
              </View>
            </View>
            <View style={[styles.InnerContainer, styles.MiddleRowContainer]}>
              <View style={styles.RankingContainer}>
                <CustomText style={styles.InnerHeader}>Rank</CustomText>
                <CustomText style={styles.Contents}>{rank}</CustomText>
              </View>
              <View style={styles.PrizeAmtContainer}>
                <CustomImage style={styles.CupImage} source={images['image_cup']} />
                <CustomText style={[styles.Contents, styles.ContentValue]}>{formatPrizeAmount}</CustomText>
              </View>
              <View style={styles.EntrantsContainer}>
                <CustomText style={styles.InnerHeader}>Entrants</CustomText>
                <CustomText style={styles.Contents}>{entrants || '-'}</CustomText>
                {
                  remainingPlayers
                    ? (
                        <View style={styles.RemainingPlayersContainer}>
                          <CustomText style={styles.RemainingPlayerText}>{`${remainingPlayers} `}</CustomText>
                          <CustomText style={styles.RemainingPlayerText}>Remaining</CustomText>
                        </View>
                      )
                    : null
                }
              </View>
            </View>
            <View style={[styles.InnerContainer, lateRegAvailable && isTourneyOnBreak ? styles.TourneyBreakRowBiggerContainer : styles.TourneyBreakRowContainer]}>
              <View style={styles.EntrantsContainer}>
                <CustomText style={styles.InnerHeader}>Paid</CustomText>
                <CustomText style={styles.Contents}>{paidPlayers || '-'}</CustomText>
              </View>
              <View style={styles.LateRegContainer}>
                <>
                  <View style={[styles.LateRegButton, { backgroundColor: tourneyBadge.backgroundColor }]}>
                    <CustomText style={[styles.Contents, styles.PD0]}>{tourneyBadge.title}</CustomText>
                  </View>
                  {lateRegAvailable ? (
                    <CustomText style={[styles.Contents, styles.FS11]}>
                      {lateRegValue}
                    </CustomText>
                  ) : null }
                  {isTourneyOnBreak ? (
                    <CustomText style={[styles.Contents, styles.touneyBreakText, styles.FS11]}>
                      Tournament is on break
                    </CustomText>)
                    : null }
                </>
              </View>
              <View style={styles.EntrantsContainer}>
                <CustomText style={styles.InnerHeader}>{isAddOnAvailable ? 'Re-buys' : 'Re-entries'}</CustomText>
                <CustomText style={styles.Contents}>{isAddOnAvailable ? `${reEntries}R, ${addOnCount}A` : (reEntries || '-')}</CustomText>
              </View>
            </View>
          </View>
          <View style={styles.Separator} />
          <View style={[styles.InnerContainer, styles.PD8]}>
            <View style={styles.EntrantsContainer}>
              <CustomText style={styles.InnerHeader}>Largest</CustomText>
              <CustomText style={styles.Contents}>{formattedLargestStake}</CustomText>
            </View>
            <View style={styles.LateRegContainer}>
              <CustomText style={styles.InnerHeader}>Average</CustomText>
              <CustomText style={styles.Contents}>{formattedAverageStake}</CustomText>
            </View>
            <View style={styles.EntrantsContainer}>
              <CustomText style={styles.InnerHeader}>Smallest</CustomText>
              <CustomText style={styles.Contents}>{formattedSmallestStake}</CustomText>
            </View>
          </View>
          <View style={[styles.InnerContainer, styles.PD8]}>
            <View style={[styles.EntrantsContainer, styles.EntrantsContainerFlexRow]}>
              <CustomImage style={styles.CupImagePrize} source={images['image_first_prize']} />
              <View>
                <CustomText style={styles.InnerHeader}>1st Prize</CustomText>
                <CustomText style={styles.Contents}>{`₹${convertNumberToCommasKLC(firstPrize, false, true, true)}`}</CustomText>
              </View>
            </View>
            <View style={[styles.EntrantsContainer, styles.EntrantsContainerFlexRow]}>
              <CustomImage style={styles.CupImagePrize} source={images['image_next_prize']} />
              <View>
                <CustomText style={styles.InnerHeader}>Next Prize</CustomText>
                <CustomText style={styles.Contents}>{`₹${convertNumberToCommasKLC(nextPrize, false, true, true)}`}</CustomText>
              </View>
            </View>
          </View>
        </View>
        {isBounty && (
          <View style={[styles.InnerContainer, styles.BountyContainer]}>
            <View style={styles.EntrantsContainer}>
              <CustomText style={styles.InnerHeader}>Players Eliminated</CustomText>
              <CustomText style={styles.Contents}>{playersEliminated}</CustomText>
            </View>
            <View style={styles.EntrantsContainer}>
              <CustomText style={styles.InnerHeader}>Bounty Collected</CustomText>
              <CustomText style={styles.Contents}>{convertNumberToCommasKLC(bountyCollected, true, false, true)}</CustomText>
            </View>
          </View>
        )}
        <View style={styles.Separator} />
      </View>
    </View>
  )
}
)
