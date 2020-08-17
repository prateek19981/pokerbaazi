import React, { FunctionComponent as Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
// import { observer } from 'mobx-react-lite'
// import { useStores } from '@models'
import { styles } from './tourney-header.styles'
import { useObserver } from 'mobx-react-lite'
import Arrow from './assets/arrow.svg'
import { colors } from '@theme'
import { GameTableTournamentHeaderProps } from './tourney-header.props'
import symbolicateStackTrace from 'react-native/Libraries/Core/Devtools/symbolicateStackTrace'

const cup = require('./assets/cup.png')
/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const TourneyHeader: Component<GameTableTournamentHeaderProps> = (props) => {
  const {
    title = 'The Summit 15 LAC GTD',
    blindsUp = 4,
    smallBlind = 150,
    bigBlind = 300,
    entrants = 33,
    ranking = '-',
    paid = 7,
    lateReg = 29,
    reentries = 13,
    nextLevelSB = 175,
    nextLevelBB = 300,
    level = 9,
    largestValue = 32.19,
    averageValue = 10.5,
    smallestValue = 2725,
    playersEliminated = 5,
    bountyCollected = 0,
  } = props
  // Note: if you want your componeobservernt to refresh when data is updated in the store,
  // wrap this component in `` like so:
  // `export const GameTableTournamentHeader = observer(function GameTableTournamentHeader { ... })`

  // Enable this line to retrieve data from the rootStore (or other store)
  // const rootStore = useStores()
  // or
  // const { otherStore, userStore } = useStores()

  return useObserver(() => (
    <View style={styles.Container}>
      <View style={{ backgroundColor: colors.palette.black11 }}>
        <Text style={styles.TitleLabel}>{title}</Text>
      </View>
      <View style={styles.ContentContainer}>
        <View style={styles.ContentHeader}/>
        <View>
          <View style={styles.ContentFirstRowContainer}>
            <View style={[styles.InnerContainer, styles.InnerLevel]}>
              <View style={styles.LevelContainer}>
                <Text style={styles.InnerHeader}>Level {level}</Text>
                <Text style={styles.Contents}>
                  {smallBlind}/{bigBlind}
                </Text>
              </View>
              <View style={styles.BlindsContainer}>
                <Text style={styles.InnerHeader}>Blinds up in</Text>
                <View style={styles.BlindsUpContainer}>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>
                    {blindsUp}
                  </Text>
                  <Text style={[styles.Contents, styles.BlindsUpText]}>
                    m
                  </Text>
                  <Arrow style={styles.Contents}/>
                </View>
              </View>
              <View style={styles.NextLevelContainer}>
                <Text style={styles.InnerHeader}>Next Level</Text>
                <Text style={styles.Contents}>
                  {nextLevelSB}/{nextLevelBB}
                </Text>
              </View>
            </View>
            <View style={[styles.InnerContainer, styles.MiddleRowContainer]}>
              <View style={styles.RankingContainer}>
                <Text style={styles.InnerHeader}>Rank</Text>
                <Text style={styles.Contents}>{ranking}</Text>
              </View>
              <View style={styles.PrizeAmtContainer}>
                <Image source={cup}/>
                <Text style={[styles.Contents, styles.ContentValue]}>
                  15 LAC
                </Text>
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Entrants</Text>
                <Text style={styles.Contents}>{entrants}</Text>
              </View>
            </View>
            <View style={styles.InnerContainer}>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Paid</Text>
                <Text style={styles.Contents}>{paid}</Text>
              </View>
              <View style={styles.LateRegContainer}>
                <TouchableOpacity
                  style={styles.LateRegButton}
                >
                  <Text style={[styles.Contents, styles.PD0]}>Late Reg</Text>
                </TouchableOpacity>
                <Text style={[styles.Contents, styles.FS11]}>
                  {`Late Reg Ending in ${lateReg}m`}
                </Text>
              </View>
              <View style={styles.EntrantsContainer}>
                <Text style={styles.InnerHeader}>Re-Entries</Text>
                <Text style={styles.Contents}>{reentries}</Text>
              </View>
            </View>
          </View>
          <View style={styles.Separator}/>
          <View style={[styles.InnerContainer, styles.PD8]}>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Largest</Text>
              <Text style={styles.Contents}>{largestValue}</Text>
            </View>
            <View style={styles.LateRegContainer}>
              <Text style={styles.InnerHeader}>Average</Text>
              <Text style={styles.Contents}>{averageValue}</Text>
            </View>
            <View style={styles.EntrantsContainer}>
              <Text style={styles.InnerHeader}>Smallest</Text>
              <Text style={styles.Contents}>{smallestValue}</Text>
            </View>
          </View>
        </View>
        {bountyCollected > 0 && (
          <View
            style={[
              styles.InnerContainer,
              styles.BountyContainer
            ]}
          >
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
        <View style={styles.Separator}/>
      </View>
    </View>
  ))
}
