import React, { FunctionComponent as Component } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'

import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'

/**
 * This is a React functional component, ready to
 *
 * Component description here for TypeScript tips.
 */
export const RankingList: Component<RankingListProps> = ({ bounty, ...props }) => {
  // bounty = props.route.params.bounty
  let listData

  listData = [
    {
      rank: 1,
      name: 'Baazigar21',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'QueensBoulevard',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'Bluffnduc3',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'GodFather',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'SelfClaimedPro',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'TheinternetKid',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'LuckyYou',
      chips: '+21.97K',
      bounty: '1.2K',
    }, {
      rank: 1,
      name: 'Nanki',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'KineticDimension',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'Devil07',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'SelfClaimedPro07',
      chips: '+21.97K',
      bounty: '1.2K',
    },
    {
      rank: 1,
      name: 'Baazigar21',
      chips: '+21.97K',
      bounty: '1.2K',
    },

  ]

  const headerBounty = () => (
    <View style={styles.ListHeader}>
      <View style={styles.RankBountyHeader}>
        <Text style={styles.HeaderText}>Rank</Text>
      </View>
      <View style={styles.NameBountyHeader}>
        <Text style={styles.HeaderText}>Name</Text>
      </View>
      <View style={styles.ChipBountyHeader}>
        <Text style={styles.HeaderText}>Chip-stack</Text>
      </View>
      <View style={styles.BountyHeader}>
        <Text style={styles.HeaderText}>Bounty</Text>
      </View>
    </View>
  )

  const listBounty = () => (
    <ScrollView style={styles.ListContainer}>
      <TouchableOpacity activeOpacity={1}>{listData.map((item, index) => (
        <View key={index.toString()} style={styles.SubContainer}>
          <View style={styles.RankBountyHeader}>
            <Text style={[styles.ListText, { textAlign: 'center' }]}>{item.rank}</Text>
          </View>
          <View style={styles.NameBountyHeader}>
            <Text style={styles.ListText} key={index.toString()}>{item.name}</Text>
          </View>
          <View style={styles.ChipBountyHeader}>
            <Text style={[styles.ListText, { paddingLeft: 15 }]} key={index.toString()}>{item.chips}</Text>
          </View>
          <View style={styles.BountyHeader}>
            <Text style={[styles.ListText, { paddingLeft: 15 }]} key={index.toString()}>{item.bounty}</Text>
          </View>
        </View>
      ))}
      </TouchableOpacity>
    </ScrollView>
  )

  return (
    <View>
      {bounty != true
        ? <View style={styles.ListHeader}>
          <View style={styles.RankHeader}>
            <Text style={styles.HeaderText}>Rank</Text>
          </View>
          <View style={styles.NameHeader}>
            <Text style={styles.HeaderText}>Name</Text>
          </View>
          <View style={styles.ChipHeader}>
            <Text style={styles.HeaderText}>Chip-stack</Text>
          </View>
        </View>
        : headerBounty()
      }
      {bounty != true
        ? <ScrollView contentContainerStyle={{ paddingBottom: 35 }} style={styles.ListContainer}>
          <TouchableOpacity activeOpacity={1}>{listData.map((item, index) => (
            <View key={index.toString()} style={styles.SubContainer}>
              <View style={styles.RankHeader}>
                <Text style={[styles.ListText, { textAlign: 'center' }]}>{item.rank}</Text>
              </View>
              <View style={styles.NameHeader}>
                <Text style={styles.ListText} key={index.toString()}>{item.name}</Text>
              </View>
              <View style={styles.ChipHeader}>
                <Text style={[styles.ListText, { paddingLeft: 15 }]} key={index.toString()}>{item.chips}</Text>
              </View>
            </View>
          ))}
          </TouchableOpacity>
        </ScrollView> : listBounty()
      }
    </View>
  )
}
