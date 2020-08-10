import React, { useCallback } from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './entries.styles'
import { useStores } from '../../../../models'
import { getMoneyValue } from '../../../../utils/currency'

const gamesChipIcon = require('../../assets/games-сhip.png')

export interface EntriesScreenProps {
}

export const Entries: React.FunctionComponent<EntriesScreenProps> = observer(() => {
  const store = useStores()
  const playerEntriesList = store.TourneyStore.MainTourneyDetails.playerEntriesList

  const renderItem = useCallback((item) => {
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
              style={styles.GamesChipIconStyle}/>
            <Text style={styles.TextPrimaryBlack}>
              {getMoneyValue(item.walletAmount)}
            </Text>
          </View>
        </View>
      </View>
    )
  }, [])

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
        data={playerEntriesList.slice()}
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
