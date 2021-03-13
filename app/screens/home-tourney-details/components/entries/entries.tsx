import React, { useCallback, useEffect, useRef } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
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

  const { playerEntriesList } = store.HomeTourneysDetails
  const currentUser = playerEntriesList?.find(item => item.userName === store.AuthDetails.userNickname)

  const onItemPress = useRef(item => {
    navigation.navigate('LobbyWinnersModal', { winnerId: item.userId, userName: item.userName })
  }).current

  const renderItem = useRef(({ item }) => {
    return (
      <View style={styles.ItemContainer}>
        <CardView isTouchable={!!item.userId} style={styles.CardContainer} onPress={() => onItemPress(item)}>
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
  }).current

  const renderHeader = useRef(() => {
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
  }).current

  const renderFooter = useCallback(() => (
    <TouchableOpacity style={styles.ItemContainer} activeOpacity={0.8} onPress={() => onItemPress(currentUser)}>
      <CardView style={styles.CardContainer}>
        <View style={styles.FistItemRowContent}>
          <Text style={styles.TextParagraph}>{currentUser.rank}</Text>
        </View>
        <View style={styles.SecondItemRowContent}>
          <Text style={styles.TextPrimary}>{currentUser.userName || `${'User'} ${currentUser.rank}`} </Text>
        </View>
        <View style={styles.ThirdItemRowContent}>
          <CustomImage source={gamesChipIcon} style={styles.GamesChipIconStyle} />
          <Text style={styles.TextPrimaryBlack}>
            {convertNumberToCommasKLC(currentUser.walletAmount, false, false, true)}
          </Text>
        </View>
      </CardView>
    </TouchableOpacity>
  ), [currentUser])

  const getItemLayout = useRef((_, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })).current
  const keyExtractor = useRef((item, index) => item.userName + index).current

  return (
    <View style={styles.Container}>
      <FlatList
        data={playerEntriesList}
        getItemLayout={getItemLayout}
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.FlatListContentContainer}
        ListEmptyComponent={
          <View style={styles.EmptyList}>
            <Text style={styles.TextPrimaryBlack}>No participants yet</Text>
          </View>
        }
      />
      {currentUser && renderFooter()}
    </View>
  )
})
