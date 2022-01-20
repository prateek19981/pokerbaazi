import { useStores } from '@models'
import { Icon } from '@theme'
import { convertNumberToCommasKLC, images } from '@utils'
import React, { FunctionComponent as Component, memo } from 'react'
import { Text, View } from 'react-native'
import { useGameState } from '../../../../poker-table-main/poker-table-main-state'
import Preset from './tourney-header.presets'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import { styles } from './tourney-header.styles'
import { CustomImage } from '@components'

export const TourneyHeader: Component<GameTableTournamentHeaderProps> = memo((props) => {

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
  const gameState = useGameState(table?.roomId)

  const { isAddOnAvailable, gameLevel } = props || { }

  const formattedCurrentLevel = currentLevel
    ? convertNumberToCommasKLC(currentLevel.split("/")[0], true, false, true) +
      "/" +
      convertNumberToCommasKLC(currentLevel.split("/")[1], true, false, true)
    : '-'

  const formattedNextLevel = nextLevel ? convertNumberToCommasKLC(nextLevel.split("/")[0], true, false, true) +
      "/" +
      convertNumberToCommasKLC(nextLevel.split("/")[1], true, false, true)
    : '-'

  const formatPrizeAmount = convertNumberToCommasKLC(prizeAmount, true, false, true)
  const lateRegValue = lateRegAvailable ? `Late registration ends in ${lateRegEndTime}m` : 'Late registration closed'

  const formattedLargestStake = largestStake
    ? store.PokerTables.getFormattedBalance(largestStake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
    : '-'
  const formattedAverageStake = averageStake
    ? store.PokerTables.getFormattedBalance(averageStake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
    : '-'
  const formattedSmallestStake = smallestStake
    ? store.PokerTables.getFormattedBalance(smallestStake, gameState.state?.gameBigBlind, gameState.state?.isTourney)
    : '-'

  const tourneyBadge = Preset[tourneyStatus] || Preset[1]

  return (
    <View style={styles.Container}>
      <View style={styles.TourneyNameHeader}>
        <Text style={styles.TitleLabel}>{tourneyName}</Text>
      </View>
      <View style={styles.ContentContainer}>
        <View style={styles.ContentHeader} />
        <View style={styles.Flex}>
          <View style={styles.ContentFirstRowContainer}>
            <View style={[styles.InnerContainer, styles.InnerLevel]}>
              <View style={styles.LevelContainer}>
                <Text style={styles.InnerHeader}>Level {gameLevel}</Text>
                <Text style={styles.Contents}>{formattedCurrentLevel}</Text>
              </View>
              <View style={styles.BlindsContainer}>
                <Text style={styles.InnerHeader}>Blinds up in</Text>
                <View style={styles.BlindsUpContainer}>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>{nextLevelIn || '-'}</Text>
                  <Text style={[styles.Contents, styles.BlindsUpMinuteText]}>{nextLevelIn ? 'm' : ''}</Text>
                  {(nextLevelIn &&
                    <Icon name={'arrow-up'} style={styles.Arrow} size={26} />
                  )}
                </View>
              </View>
              <View style={styles.NextLevelContainer}>
                <Text style={styles.InnerHeader}>Next Level</Text>
                <Text style={styles.Contents}>{formattedNextLevel}</Text>
              </View>
            </View>
            <View style={[styles.InnerContainer, styles.MiddleRowContainer]}>
              <View style={styles.RankingContainer}>
                <Text style={styles.InnerHeader}>Rank</Text>
                <Text style={styles.Contents}>{rank}</Text>
              </View>
              <View style={styles.PrizeAmtContainer}>
                <CustomImage style={styles.CupImage} source={images['image_cup']} />
                <Text style={[styles.Contents, styles.ContentValue]}>{formatPrizeAmount}</Text>
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Entrants</Text>
                <Text style={styles.Contents}>{entrants || '-'}</Text>
                {/*{*/}
                {/*  remainingPlayers*/}
                {/*    ? (*/}
                {/*        <View style={styles.RemainingPlayersContainer}>*/}
                {/*          <Text style={styles.RemainingPlayerText}>{`${remainingPlayers} `}</Text>*/}
                {/*          <Text style={styles.RemainingPlayerText}>Remaining</Text>*/}
                {/*        </View>*/}
                {/*      )*/}
                {/*    : null*/}
                {/*}*/}
              </View>
            </View>
            <View style={[styles.InnerContainer, styles.TourneyBreakRowContainer]}>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Paid</Text>
                <Text style={styles.Contents}>{paidPlayers || '-'}</Text>
              </View>
              <View style={styles.LateRegContainer}>
                <>
                  <View style={[styles.LateRegButton, { backgroundColor: tourneyBadge.backgroundColor }]}>
                    <Text style={[styles.Contents, styles.PD0]}>{tourneyBadge.title}</Text>
                  </View>
                  {lateRegAvailable ? (
                    <Text style={[styles.Contents, styles.FS11]}>
                      {lateRegValue}
                    </Text>
                  ) : null }
                  {isTourneyOnBreak ? (
                    <Text style={[styles.Contents, styles.touneyBreakText, styles.FS11]}>
                      Tournament is on break
                    </Text>)
                    : null }
                </>
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>{isAddOnAvailable ? 'Re-buys' : 'Re-entries'}</Text>
                <Text style={styles.Contents}>{isAddOnAvailable ? `${reEntries}R, ${addOnCount}A` : (reEntries || '-')}</Text>
              </View>
            </View>
          </View>
          <View style={styles.Separator} />
          <View style={[styles.InnerContainer, styles.PD8]}>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Largest</Text>
              <Text style={styles.Contents}>{formattedLargestStake}</Text>
            </View>
            <View style={styles.LateRegContainer}>
              <Text style={styles.InnerHeader}>Average</Text>
              <Text style={styles.Contents}>{formattedAverageStake}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Smallest</Text>
              <Text style={styles.Contents}>{formattedSmallestStake}</Text>
            </View>
          </View>
        </View>
        {isBounty && (
          <View style={[styles.InnerContainer, styles.BountyContainer]}>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Players Eliminated</Text>
              <Text style={styles.Contents}>{playersEliminated}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Bounty Collected</Text>
              <Text style={styles.Contents}>{convertNumberToCommasKLC(bountyCollected, true, false, true)}</Text>
            </View>
          </View>
        )}
        <View style={styles.Separator} />
      </View>
    </View>
  )
}
)
