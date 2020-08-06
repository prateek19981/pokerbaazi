import React from 'react'
import { FlatList, Image, Text, View } from 'react-native'
import styles from './entries.styles'

const gamesChipIcon = require('../../assets/games_сhip.png')

export interface EntriesScreenProps {
}

export const EntriesScreen: React.FunctionComponent<EntriesScreenProps> = (() => {
  const DATA = [
    { id: 1, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 2, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 3, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 4, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 5, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 6, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 7, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 8, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 9, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 10, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 11, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 12, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 13, rank: 'PokerPlayer', chips: '3.865L' },
    { id: 14, rank: 'PokerPlayer', chips: '3.865L' },
  ]

  const renderItem = (item) => {
    return (
      <View style={styles.ItemContainer}>
        <View style={styles.CardContainer}>
          <View style={styles.FistItemRowContent}>
            <Text style={styles.TextParagraph}>{item.id}</Text>
          </View>
          <View style={styles.SecondItemRowContent}>
            <Text style={styles.TextPrimary}>{item.rank}</Text>
          </View>
          <View style={styles.ThirdItemRowContent}>
            <Image
              source={gamesChipIcon}
              style={styles.gamesChipIconStyle}/>
            <Text style={styles.TextPrimaryBlack}>
              {item.chips}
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
        data={DATA}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.FlatListContentContainer}
      />
    </View>
  )
})
