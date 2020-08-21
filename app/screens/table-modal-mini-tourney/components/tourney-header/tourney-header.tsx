import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { Image, InteractionManager, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './tourney-header.styles'
import { useObserver } from 'mobx-react-lite'
import Arrow from './assets/arrow.svg'
import { colors } from '@theme'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import symbolicateStackTrace from 'react-native/Libraries/Core/Devtools/symbolicateStackTrace'
import { useStores } from '@models'
import { getMoneyValue } from '@utils'

const cup = require('./assets/cup.png')

export const TourneyHeader: Component<GameTableTournamentHeaderProps> = props => {
  const store = useStores()

  const MainTourneyDetails = store.TourneyStore.MainTourneyDetails
  const status = MainTourneyDetails.tourneyStatus
  const tourneyStartTime = store.TourneyStore.MainTourneyDetails.tourneyStartTime
  const reBuyInCount = MainTourneyDetails.rebuyInCount === 9999 ? 'Unlimited' : MainTourneyDetails.rebuyInCount
  const lateRegEndTime = MainTourneyDetails.lateRegEndTime

  const { ranking = '-', paid = 7, level = 9, playersEliminated = 5, bountyCollected = 0 } = props

  return useObserver(() => (
    <View style={styles.Container}>
      <View style={{ backgroundColor: colors.palette.black11 }}>
        <Text style={styles.TitleLabel}>{MainTourneyDetails.tourneyName}</Text>
      </View>
      <View style={styles.ContentContainer}>
        <View style={styles.ContentHeader} />
        <View>
          <View style={styles.ContentFirstRowContainer}>
            <View style={[styles.InnerContainer, styles.InnerLevel]}>
              <View style={styles.LevelContainer}>
                <Text style={styles.InnerHeader}>Level {level}</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.currentLevel || '-'}</Text>
              </View>
              <View style={styles.BlindsContainer}>
                <Text style={styles.InnerHeader}>Blinds up in</Text>
                <View style={styles.BlindsUpContainer}>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>{MainTourneyDetails.nextLevelIn || '-'}</Text>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>m</Text>
                  <Arrow style={styles.Contents} />
                </View>
              </View>
              <View style={styles.NextLevelContainer}>
                <Text style={styles.InnerHeader}>Next Level</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.nextLevel ? MainTourneyDetails.nextLevel : '-'}</Text>
              </View>
            </View>
            <View style={[styles.InnerContainer, styles.MiddleRowContainer]}>
              <View style={styles.RankingContainer}>
                <Text style={styles.InnerHeader}>Rank</Text>
                <Text style={styles.Contents}>{ranking}</Text>
              </View>
              <View style={styles.PrizeAmtContainer}>
                <Image source={cup} />
                <Text style={[styles.Contents, styles.ContentValue]}>
                  {getMoneyValue(MainTourneyDetails.prizeAmount)}
                </Text>
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Entrants</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.entrants || '-'}</Text>
              </View>
            </View>
            <View style={styles.InnerContainer}>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Paid</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.paidPlayers || '-'}</Text>
              </View>
              <View style={styles.LateRegContainer}>
                {MainTourneyDetails.tourneyStatus === 8 && (
                  <>
                    <TouchableOpacity style={styles.LateRegButton}>
                      <Text style={[styles.Contents, styles.PD0]}>Late Reg</Text>
                    </TouchableOpacity>
                    {MainTourneyDetails.lateRegAvailable && (
                      <Text style={[styles.Contents, styles.FS11]}>
                        {lateRegEndTime > 0 ? `Late Reg Ending in ${lateRegEndTime}m` : 'Late reg closed'}
                      </Text>
                    )}
                  </>
                )}
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Re-Entries</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.reEntries || '-'}</Text>
              </View>
            </View>
          </View>
          <View style={styles.Separator} />
          <View style={[styles.InnerContainer, styles.PD8]}>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Largest</Text>
              <Text style={styles.Contents}>{MainTourneyDetails.largestStake || '-'}</Text>
            </View>
            <View style={styles.LateRegContainer}>
              <Text style={styles.InnerHeader}>Average</Text>
              <Text style={styles.Contents}>{MainTourneyDetails.averageStake || '-'}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Smallest</Text>
              <Text style={styles.Contents}>{MainTourneyDetails.smallestStake || '-'}</Text>
            </View>
          </View>
        </View>
        {bountyCollected > 0 && (
          <View style={[styles.InnerContainer, styles.BountyContainer]}>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Players Eliminated</Text>
              <Text style={styles.Contents}>{playersEliminated}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Bounty Collected</Text>
              <Text style={styles.Contents}>{bountyCollected}</Text>
            </View>
          </View>
        )}
        <View style={styles.Separator} />
      </View>
    </View>
  ))
}
