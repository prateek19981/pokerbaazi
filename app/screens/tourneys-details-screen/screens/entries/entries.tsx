import React from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import styles from './entries.styles'
import { useStores } from '../../../../models'
import { toRound } from '../../../../utils/number'

const gamesChipIcon = require('../../assets/games_сhip.png')

export interface EntriesScreenProps {
}

export const EntriesScreen: React.FunctionComponent<EntriesScreenProps> = observer(() => {
  const store = useStores()

  const playerEntriesList = store.TourneyStore.tourneyDetails.playerEntriesList

  const renderItem = (item) => {
    return (
      <View style={styles.ItemContainer}>
        <View style={styles.CardContainer}>
          <View style={styles.FistItemRowContent}>
            <Text style={styles.TextParagraph}>{item.rank}</Text>
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary}>{item.userName || `${'User'} ${item.rank}`} </Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Image
              source={gamesChipIcon}
              style={styles.gamesChipIconStyle}/>
            <Text style={styles.TextPrimaryBlack}>
              {item.walletAmount ? toRound(item.walletAmount / 1000, 3) : 0} L
            </Text>
          </View>
        </View>
      </View>
    )
  }

  const renderHeader = () => {
    return (
      <View style={styles.HeaderContainer}>
        <View style={styles.HeaderContentContainer}>
          <View style={styles.RankContainer}>
            <Text style={styles.TextCaption}>Rank</Text>
          </View>
          <View style={styles.ChipsContainer}>
            <Text style={styles.TextCaption}>Chips</Text>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.MainContainer}>
      <FlatList
        data={playerEntriesList}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={item => String(item.rank)}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextPrimaryBlack}>There is no entries</Text>
          </View>
        }
      />
    </View>
  )
})
