import React, { FunctionComponent as Component } from 'react'
import { FlatList, Text, View } from 'react-native'
import { styles } from './ranking-list.styles'
import { RankingListProps } from './ranking-list.props'
import { useStores } from '@models'

export const RankingList: Component<RankingListProps> = props => {
  const { bounty } = props
  const store = useStores()
  const playerEntriesList = store.TourneyStore.MainTourneyDetails.playerEntriesList

  const ListHeader = () => {
    return (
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
        {bounty && (
          <View style={styles.BountyHeader}>
            <Text style={styles.HeaderText}>Bounty</Text>
          </View>
        )}
      </View>
    )
  }

  const renderItems = ({ item }) => {
    return (
      <View style={styles.SubContainer}>
        <View style={styles.RankHeader}>
          <Text style={[styles.ListText, styles.TACenter]}>{item.rank || '-'}</Text>
        </View>
        <View style={styles.NameHeader}>
          <Text style={styles.ListText}>{item.userName || '-'}</Text>
        </View>
        <View style={styles.ChipHeader}>
          <Text style={[styles.ListText, styles.PL15]}>{item.walletAmount || '-'}</Text>
        </View>
        {bounty && (
          <View style={styles.BountyHeader}>
            <Text style={[styles.ListText, styles.PL15]}>{item.bountyAmount}</Text>
          </View>
        )}
      </View>
    )
  }

  return (
    <View style={styles.ListContainer}>
      <FlatList
        data={playerEntriesList}
        keyExtractor={item => item.userName}
        renderItem={renderItems}
        ListHeaderComponent={() => <ListHeader />}
        ListEmptyComponent={() => <Text>No records available!</Text>}
      />
    </View>
  )
}
