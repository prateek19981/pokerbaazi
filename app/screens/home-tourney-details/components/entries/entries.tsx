import React, { useCallback, useEffect } from 'react'
import { FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './entries.styles'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images } from '@utils'
import { CardView } from '../../../../components'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { useNavigation } from '@react-navigation/core'

const gamesChipIcon = images['image_games_chip']

const ITEM_HEIGHT = 59

export interface EntriesScreenProps {
  tourneyInfo: any
}

export const Entries: React.FunctionComponent<EntriesScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const auth = store.AuthDetails
  const userName = auth.userNickname
  const playerEntriesList = store.HomeTourneysDetails.playerEntriesList
  let isElementFound = false
  let selectedItem

  useEffect(() => {
    playerEntriesList.map(element => {
      if (element.userName === userName) {
        selectedItem = element
        isElementFound = true
      }
    })
  })

  const renderItem = useCallback(
    item => {
      return (
        <View style={styles.ItemContainer}>
          <CardView
            isTouchable={true}
            style={styles.CardContainer}
            onPress={() => navigation.navigate('LobbyWinnersModal', {
              winnerId: item.userId,
              userName: item.userName,
            })}
          >
            <View style={styles.FistItemRowContent}>
              <Text style={styles.TextParagraph}>{item.rank || '-'}</Text>
            </View>
            <View style={styles.SecondItemRowContent}>
              <Text style={styles.TextPrimary}>{item.userName || `${'User'} ${item.rank || '-'}`} </Text>
            </View>
            <View style={styles.ThirdItemRowContent}>
              <CustomImage source={gamesChipIcon} style={styles.GamesChipIconStyle} />
              <Text style={styles.TextPrimaryBlack}>
                {convertNumberToCommasKLC(item.walletAmount, false, false, true) || ' - '}
              </Text>
            </View>
          </CardView>
        </View>
      )
    },
    [playerEntriesList],
  )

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

  const renderFooter = () => (
    <View style={styles.ItemContainer}>
      <CardView style={styles.CardContainer}>
        <View style={styles.FistItemRowContent}>
          <Text style={styles.TextParagraph}>{selectedItem.rank}</Text>
        </View>
        <View style={styles.SecondItemRowContent}>
          <Text style={styles.TextPrimary}>{selectedItem.userName || `${'User'} ${selectedItem.rank}`} </Text>
        </View>
        <View style={styles.ThirdItemRowContent}>
          <CustomImage source={gamesChipIcon} style={styles.GamesChipIconStyle} />
          <Text style={styles.TextPrimaryBlack}>
            {convertNumberToCommasKLC(selectedItem.walletAmount, false, false, true)}
          </Text>
        </View>
      </CardView>
    </View>
  )

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  return (
    <View style={styles.Container}>
      <FlatList
        data={playerEntriesList.slice()}
        getItemLayout={getItemLayout}
        ListHeaderComponent={renderHeader}
        renderItem={({ item }) => renderItem(item)}
        keyExtractor={(item, index) => String((item.userName || '') + index)}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextPrimaryBlack}>No participants yet</Text>
          </View>
        }
      />
      {isElementFound && renderFooter()}
    </View>
  )
})
