import React, { FunctionComponent as Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './tourney-header.styles'
import { useObserver } from 'mobx-react-lite'
import { colors, Icon } from '@theme'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'

const cup = require('./assets/cup.png')

export const TourneyHeader: Component<GameTableTournamentHeaderProps> = (props) => {
  const store = useStores()

  const MainTourneyDetails = store.HomeTourneysDetails
  const lateRegEndTime = MainTourneyDetails.lateRegEndTime

  const { ranking = '-', level = 9, playersEliminated = 5, bountyCollected = 0 } = props

  return useObserver(() => (
    <View style={styles.Container}>
      <View style={{ backgroundColor: colors.palette.black11 }}>
        <Text style={styles.TitleLabel}>{MainTourneyDetails.tourneyName}</Text>
      </View>
      <View style={styles.ContentContainer}>
        <View style={styles.ContentHeader} />
        <View style={{ flex: 1 }}>
          <View style={styles.ContentFirstRowContainer}>
            <View style={[styles.InnerContainer, styles.InnerLevel]}>
              <View style={styles.LevelContainer}>
                <Text style={styles.InnerHeader}>Level {level}</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.currentLevel ? convertNumberToCommasKLC(MainTourneyDetails.currentLevel.split("/")[0], true, false, true) + "/" + convertNumberToCommasKLC(MainTourneyDetails.currentLevel.split("/")[1], true, false, true) : '-'}</Text>
              </View>
              <View style={styles.BlindsContainer}>
                <Text style={styles.InnerHeader}>Blinds up in</Text>
                <View style={styles.BlindsUpContainer}>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>{MainTourneyDetails.nextLevelIn || '-'}</Text>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>m</Text>
                  <Icon name={'arrow-up'} style={styles.Arrow} size={26} />
                </View>
              </View>
              <View style={styles.NextLevelContainer}>
                <Text style={styles.InnerHeader}>Next Level</Text>
                <Text style={styles.Contents}>{MainTourneyDetails.nextLevel ? convertNumberToCommasKLC(MainTourneyDetails.nextLevel.split("/")[0], true, false, true) + "/" + convertNumberToCommasKLC(MainTourneyDetails.nextLevel.split("/")[1], true, false, true) : '-'}</Text>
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
                  {convertNumberToCommasKLC(MainTourneyDetails.prizeAmount, true, false, true)}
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
              <Text style={styles.Contents}>{MainTourneyDetails.largestStake ? convertNumberToCommasKLC(MainTourneyDetails.largestStake, true, false, true) : '-'}</Text>
            </View>
            <View style={styles.LateRegContainer}>
              <Text style={styles.InnerHeader}>Average</Text>
              <Text style={styles.Contents}>{MainTourneyDetails.averageStake ? convertNumberToCommasKLC(MainTourneyDetails.averageStake, true, false, true) : '-'}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Smallest</Text>
              <Text style={styles.Contents}>{MainTourneyDetails.smallestStake ? convertNumberToCommasKLC(MainTourneyDetails.smallestStake, true, false, true) : '-'}</Text>
            </View>
          </View>
        </View>
        {MainTourneyDetails.isBounty && (
          <View style={[styles.InnerContainer, styles.BountyContainer]}>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Players Eliminated</Text>
              <Text style={styles.Contents}>{MainTourneyDetails.playersEliminated}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Bounty Collected</Text>
              <Text style={styles.Contents}>{convertNumberToCommasKLC(MainTourneyDetails.bountyCollected, true, false, true)}</Text>
            </View>
          </View>
        )}
        <View style={styles.Separator} />
      </View>
    </View>
  ))
}
