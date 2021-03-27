import React, { FunctionComponent as Component, memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './tourney-header.styles'
import { colors, Icon } from '@theme'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import { convertNumberToCommasKLC, images } from '@utils'
import Preset from './tourney-header.presets'
import { BlurView } from "expo-blur"
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { useStores } from '@models'
import { useGameState } from '../../../poker-table-main/poker-table-main-state'

const cup = images['image_cup']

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
    paidPlayers = '-',
    playersEliminated,
    bountyCollected,
    isTournyOnBreak,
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
    <BlurView style={styles.Container} tint={'dark'} intensity={70}>
      <View style={styles.TourneyNameHeader}>
        <Text style={styles.TitleLabel}>{tourneyName}</Text>
      </View>
      <View style={styles.ContentContainer}>
        <View style={styles.ContentHeader} />
        <View style={{ flex: 1 }}>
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
                <CustomImage style={styles.CupImage} source={cup} />
                <Text style={[styles.Contents, styles.ContentValue]}>{formatPrizeAmount}</Text>
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Entrants</Text>
                <Text style={styles.Contents}>{entrants || '-'}</Text>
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
                  {isTournyOnBreak ? (
                    <Text style={[styles.Contents, styles.touneyBreakText, styles.FS11]}>
                      Tournament is currently on break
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
    </BlurView>
  )
}
)
