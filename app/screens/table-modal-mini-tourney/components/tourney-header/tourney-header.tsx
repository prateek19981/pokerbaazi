import React, { FunctionComponent as Component } from 'react'
import { View, Text, Image, TouchableOpacity } from 'react-native'
// import { observer } from 'mobx-react-lite'
// import { useStores } from '../../models'
import { styles } from './tourney-header.styles'
import { useObserver } from 'mobx-react-lite'
import Arrow from './assets/arrow.svg'
import { colors } from '../../../../../app/theme'
import { BlurView } from '@react-native-community/blur'

const cup = require('./assets/cup.png')

export interface GameTableTournamentHeaderProps {
  title?: string
  ranking?: number
  entrants?: number
  paid?: number
  lateReg?: number
  reentries?: number
  blindsUp?: number
  smallBlind?: number
  bigBlind?: number
  nextLevelSB?: number
  nextLevelBB?: number
  level?: number
  largestValue?: number
  averageValue?: number
  smallestValue?: number
  playersEliminated?: number
  bountyCollected?: number
}

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const TourneyHeader: Component<GameTableTournamentHeaderProps> = ({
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
  ...props
}) => {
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
        <View
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            opacity: 0.6,
            backgroundColor: colors.palette.black11,
          }}
        />
        <View>
          <View style={{ paddingBottom: 16 }}>
            <View style={[styles.InnerContainer, { paddingTop: 12 }]}>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={styles.InnerHeader}>Level {level}</Text>
                <Text style={styles.Contents}>
                  {smallBlind}/{bigBlind}
                </Text>
              </View>
              <View style={{ alignItems: 'center', flex: 1.2 }}>
                <Text style={styles.InnerHeader}>Blinds up in</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={[styles.Contents, { fontSize: 32, lineHeight: 30 }]}>
                    {blindsUp}
                  </Text>
                  <Text style={[styles.Contents, { fontSize: 20, lineHeight: 30 }]}>
                    m
                  </Text>
                  <Arrow style={styles.Contents} />
                </View>
              </View>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={styles.InnerHeader}>Next Level</Text>
                <Text style={styles.Contents}>
                  {nextLevelSB}/{nextLevelBB}
                </Text>
              </View>
            </View>
            <View style={[styles.InnerContainer, { paddingTop: 12 }]}>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={styles.InnerHeader}>Rank</Text>
                <Text style={styles.Contents}>{ranking}</Text>
              </View>
              <View style={{ alignItems: 'center', flex: 1.2 }}>
                <Image source={cup} />
                <Text style={[styles.Contents, { fontSize: 24, color: colors.palette.yellow42 }]}>
                  15 LAC
                </Text>
              </View>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={styles.InnerHeader}>Entrants</Text>
                <Text style={styles.Contents}>{entrants}</Text>
              </View>
            </View>
            <View style={styles.InnerContainer}>
              <View style={{ alignItems: 'center', flex: 1 }}>
                <Text style={styles.InnerHeader}>Paid</Text>
                <Text style={styles.Contents}>{paid}</Text>
              </View>
              <View style={{ alignItems: 'center', flex: 1.2 }}>
                <TouchableOpacity
                  style={styles.LateRegButton}
                >
                  <Text style={[styles.Contents, { paddingTop: 0 }]}>Late Reg</Text>
                </TouchableOpacity>
                <Text style={[styles.Contents, { fontSize: 11 }]}>
                  {`Late Reg Ending in ${lateReg}m`}
                </Text>
              </View>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={styles.InnerHeader}>Re-Entries</Text>
                <Text style={styles.Contents}>{reentries}</Text>
              </View>
            </View>
          </View>
          <View style={{ height: 8, backgroundColor: colors.palette.black11 }}/>
          <View style={[styles.InnerContainer, { paddingTop: 8, paddingBottom: 8 }]}>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={styles.InnerHeader}>Largest</Text>
              <Text style={styles.Contents}>{largestValue}</Text>
            </View>
            <View style={{ alignItems: 'center', flex: 1.2 }}>
              <Text style={styles.InnerHeader}>Average</Text>
              <Text style={styles.Contents}>{averageValue}</Text>
            </View>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={styles.InnerHeader}>Smallest</Text>
              <Text style={styles.Contents}>{smallestValue}</Text>
            </View>
          </View>
        </View>
        {bountyCollected > 0 && (
          <View
            style={[
              styles.InnerContainer,
              { paddingBottom: 16, backgroundColor: colors.palette.black11 },
            ]}
          >
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={styles.InnerHeader}>Players Eliminated</Text>
              <Text style={styles.Contents}>{playersEliminated}</Text>
            </View>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <Text style={styles.InnerHeader}>Bounty Collected</Text>
              <Text style={styles.Contents}>{bountyCollected}</Text>
            </View>
          </View>
        )}
        <View style={{ height: 8, backgroundColor: colors.palette.black11 }}/>
      </View>
    </View>
  ))
}
