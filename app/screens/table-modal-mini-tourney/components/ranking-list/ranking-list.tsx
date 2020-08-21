import React, { FunctionComponent as Component } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { useStores } from '@models'

export const RankingList: Component<RankingListProps> = props => {
  const { bounty } = props
  const store = useStores()
  const playerEntriesList = store.TourneyStore.MainTourneyDetails.playerEntriesList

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
      <TouchableOpacity activeOpacity={1}>
        {playerEntriesList.map((item, index) => (
          <View key={index.toString()} style={styles.SubContainer}>
            <View style={styles.RankBountyHeader}>
              <Text style={[styles.ListText, styles.TACenter]}>{item.rank}</Text>
            </View>
            <View style={styles.NameBountyHeader}>
              <Text style={styles.ListText} key={index.toString()}>
                {item.userName}
              </Text>
            </View>
            <View style={styles.ChipBountyHeader}>
              <Text style={[styles.ListText, styles.PL15]} key={index.toString()}>
                {item.walletAmount}
              </Text>
            </View>
            <View style={styles.BountyHeader}>
              <Text style={[styles.ListText, styles.PL15]} key={index.toString()}>
                {item.bountyAmount}
              </Text>
            </View>
          </View>
        ))}
      </TouchableOpacity>
    </ScrollView>
  )

  return (
    <View>
      {bounty !== true ? (
        <View style={styles.ListHeader}>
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
      ) : (
        headerBounty()
      )}
      {bounty !== true ? (
        <ScrollView contentContainerStyle={styles.PB35} style={styles.ListContainer}>
          <TouchableOpacity activeOpacity={1}>
            {playerEntriesList.map((item, index) => (
              <View key={index.toString()} style={styles.SubContainer}>
                <View style={styles.RankHeader}>
                  <Text style={[styles.ListText, styles.TACenter]}>{item.rank || '-'}</Text>
                </View>
                <View style={styles.NameHeader}>
                  <Text style={styles.ListText} key={index.toString()}>
                    {item.userName || '-'}
                  </Text>
                </View>
                <View style={styles.ChipHeader}>
                  <Text style={[styles.ListText, styles.PL15]} key={index.toString()}>
                    {item.walletAmount || '-'}
                  </Text>
                </View>
              </View>
            ))}
          </TouchableOpacity>
        </ScrollView>
      ) : (
        listBounty()
      )}
    </View>
  )
}
