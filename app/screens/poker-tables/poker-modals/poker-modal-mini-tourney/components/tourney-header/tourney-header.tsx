import React, { FunctionComponent, memo } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImage, Icon } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images } from '@utils'

import Preset from './tourney-header.presets'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import { styles } from './tourney-header.styles'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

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
  const lateRegValue = lateRegAvailable ? `Ends in ${lateRegEndTime}m` : 'Registration closed'

  const isBB = table?.isStackBB
  const formattedLargestStake = largestStake
    ? PokerGameUtils.getFormattedGameBalance(largestStake, gameState?.gameBigBlind, isBB).replace('BB', '')
    : '-'
  const formattedAverageStake = averageStake
    ? PokerGameUtils.getFormattedGameBalance(averageStake, gameState?.gameBigBlind, isBB).replace('BB', '')
    : '-'
  const formattedSmallestStake = smallestStake
    ? PokerGameUtils.getFormattedGameBalance(smallestStake, gameState?.gameBigBlind, isBB).replace('BB', '')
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
        <CustomFastText style={styles.TitleLabel}>{tourneyName}</CustomFastText>
      </View>
      <View style={styles.Separator} />
      <View style={styles.OuterContainer}>
        <View style={styles.InnerContainer}>
          <View style={styles.LevelContainer}>
            <CustomFastText style={styles.InnerHeader}>Level {gameLevel}</CustomFastText>
            <CustomFastText style={styles.Contents}>{formattedCurrentLevel}</CustomFastText>
          </View>
          <View style={styles.BlindsContainer}>
            <CustomFastText style={styles.InnerHeader}>Blinds up in</CustomFastText>
            <View style={styles.BlindsUpContainer}>
              <CustomFastText style={[styles.Contents, styles.BlindsUpText]}>
                {nextLevelIn || '-'}
                <CustomFastText style={[styles.Contents, styles.BlindsUpText, styles.BlindsUpMinuteText]}>{nextLevelIn ? 'm' : ''}</CustomFastText>
              </CustomFastText>
              {(nextLevelIn &&
                <Icon name={'arrow-up'} style={styles.Arrow} size={26} />
              )}
            </View>
          </View>
          <View style={styles.NextLevelContainer}>
            <CustomFastText style={styles.InnerHeader}>Next Level</CustomFastText>
            <CustomFastText style={styles.Contents}>{formattedNextLevel}</CustomFastText>
          </View>
        </View>
        <View style={styles.InnerContainer}>
          <View style={styles.RankingContainer}>
            <CustomFastText style={styles.InnerHeader}>My Rank</CustomFastText>
            <CustomFastText style={[styles.Contents, styles.MyRank]}>{rank}</CustomFastText>
          </View>
          <View style={styles.PrizeAmtContainer}>
            <CustomImage style={styles.CupImage} source={images['image_cup']} />
            <CustomFastText style={[styles.Contents, styles.ContentValue, styles.PrizeText]}>{formatPrizeAmount}</CustomFastText>
          </View>
          <View style={styles.EntrantsContainer}>
            <CustomFastText style={styles.InnerHeader}>Entrants</CustomFastText>
            <CustomFastText style={styles.Contents}>{entrants || '-'}</CustomFastText>
            {
              remainingPlayers
                ? (
                    <View style={styles.RemainingPlayersContainer}>
                      <CustomFastText style={styles.RemainingPlayerText}>
                        {`${remainingPlayers} `}
                        <CustomFastText style={styles.RemainingPlayerText}>Remaining</CustomFastText>
                      </CustomFastText>
                    </View>
                  )
                : null
            }
          </View>
        </View>
        <View style={styles.InnerContainer}>
          <View style={styles.EntrantsContainer}>
            <CustomFastText style={styles.InnerHeader}>Paid</CustomFastText>
            <CustomFastText style={styles.Contents}>{paidPlayers || '-'}</CustomFastText>
          </View>
          <View style={styles.LateRegContainer}>
            <>
              <View style={[styles.LateRegButton, { backgroundColor: tourneyBadge.backgroundColor }]}>
                <CustomFastText style={[styles.Contents, styles.PD0, styles.LateRegTitle]}>{tourneyBadge.title}</CustomFastText>
              </View>
              {lateRegAvailable ? (
                <CustomFastText style={[styles.Contents, styles.FS11]}>
                  {lateRegValue}
                </CustomFastText>
              ) : null }
              {isTourneyOnBreak ? (
                <CustomFastText style={[styles.Contents, styles.TourneyBreakText, styles.FS11]}>
                  Tournament is on break
                </CustomFastText>)
                : null }
            </>
          </View>
          <View style={styles.EntrantsContainer}>
            <CustomFastText style={styles.InnerHeader}>{isAddOnAvailable ? 'Re-buys' : 'Re-entries'}</CustomFastText>
            <CustomFastText style={styles.Contents}>{isAddOnAvailable ? `${reEntries}R, ${addOnCount}A` : (reEntries || '-')}</CustomFastText>
          </View>
        </View>
        {/* <View style={styles.Separator} /> */}
      </View>
      <View style={styles.Separator} />
      <View style={styles.OuterContainer}>
        <View style={styles.InnerContainer}>
          <View style={styles.EntrantsContainer}>
            <CustomFastText style={styles.InnerHeader}>Largest</CustomFastText>
            <CustomFastText style={styles.Contents}>
              {formattedLargestStake}
              {isBB ? <CustomFastText style={[styles.Contents, styles.AmountBB]}>BB</CustomFastText> : null}
            </CustomFastText>
          </View>
          <View style={styles.LateRegContainer}>
            <CustomFastText style={styles.InnerHeader}>Average</CustomFastText>
            <CustomFastText style={styles.Contents}>
              {formattedAverageStake}
              {isBB ? <CustomFastText style={[styles.Contents, styles.AmountBB]}>BB</CustomFastText> : null}
            </CustomFastText>
          </View>
          <View style={styles.EntrantsContainer}>
            <CustomFastText style={styles.InnerHeader}>Smallest</CustomFastText>
            <CustomFastText style={styles.Contents}>
              {formattedSmallestStake}
              {isBB ? <CustomFastText style={[styles.Contents, styles.AmountBB]}>BB</CustomFastText> : null}
            </CustomFastText>
          </View>
        </View>
        <View style={styles.InnerContainer}>
          <View style={[styles.EntrantsContainer, styles.EntrantsContainerFlexRow]}>
            <CustomImage style={styles.CupImagePrize} source={images['image_first_prize']} />
            <View>
              <CustomFastText style={styles.InnerHeader}>1st Prize</CustomFastText>
              <CustomFastText style={styles.Contents}>{`₹${convertNumberToCommasKLC(firstPrize, false, true, true)}`}</CustomFastText>
            </View>
          </View>
          <View style={[styles.EntrantsContainer, styles.EntrantsContainerFlexRow]}>
            <CustomImage style={styles.CupImagePrize} source={images['image_next_prize']} />
            <View>
              <CustomFastText style={styles.InnerHeader}>Next Prize</CustomFastText>
              <CustomFastText style={styles.Contents}>{`₹${convertNumberToCommasKLC(nextPrize, false, true, true)}`}</CustomFastText>
            </View>
          </View>
        </View>
      </View>
      {isBounty && (
        <>
          <View style={styles.Separator} />
          <View style={styles.OuterContainer}>
            <View style={styles.InnerContainer}>
              <View style={styles.EntrantsContainer}>
                <CustomFastText style={styles.InnerHeader}>Players Eliminated</CustomFastText>
                <CustomFastText style={styles.Contents}>{playersEliminated}</CustomFastText>
              </View>
              <View style={styles.EntrantsContainer}>
                <CustomFastText style={styles.InnerHeader}>Bounty Collected</CustomFastText>
                <CustomFastText style={styles.Contents}>{convertNumberToCommasKLC(bountyCollected, true, false, true)}</CustomFastText>
              </View>
            </View>
          </View>
        </>
      )}
      <View style={styles.Separator} />
    </View>
  )
}
)
