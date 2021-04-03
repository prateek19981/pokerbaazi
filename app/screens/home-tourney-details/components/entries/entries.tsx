import React, { useCallback, useEffect, useRef } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { styles } from './entries.styles'
import { useStores } from '@models'
import { convertNumberToCommasKLC, images } from '@utils'
import { CardView } from '../../../../components'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import { useNavigation } from '@react-navigation/core'
import { ITEM_WIDTH } from '../prize/prize.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { colors } from '@theme'

const gamesChipIcon = images['image_games_chip']

const ITEM_HEIGHT = 59

export interface EntriesScreenProps {
  tourneyInfo: any
}

export const Entries: React.FunctionComponent<EntriesScreenProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const { playerEntriesList } = store.HomeTourneysDetails
  const currentUser = playerEntriesList?.find(item => item.userId === store.AuthDetails.userId)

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
    <TouchableOpacity style={styles.ListFooterContainer} activeOpacity={0.8} onPress={() => onItemPress(currentUser)}>
      <Svg height={ITEM_HEIGHT} width={ITEM_WIDTH}>
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
      </Svg>
      <View style={styles.LinearGradientContainer}>
        <View style={styles.FistItemRowContent}>
          <Text style={styles.LinearGradientText}>{currentUser.rank}</Text>
        </View>
        <View style={styles.SecondItemRowContent}>
          <Text style={styles.LinearGradientText}>{currentUser.userName}</Text>
        </View>
        <View style={styles.ThirdItemRowContent}>
          <CustomImage source={gamesChipIcon} style={styles.GamesChipIconStyle} />
          <Text style={styles.LinearGradientText}>
            {convertNumberToCommasKLC(currentUser.walletAmount, false, false, true) || ' - '}
          </Text>
        </View>
      </View>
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
