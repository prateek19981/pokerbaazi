import React, { useCallback, useRef } from 'react'
import { FlatList, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomImage, CardView } from '@components'
import { convertNumberToCommasKLC, images, CustomSvg } from '@utils'
import { useStores } from '@models'
import { TourneyType } from '@constants'
import { colors } from '@theme'

import { ITEM_WIDTH } from '../prize/prize.styles'
import { styles } from './entries.styles'

const ITEM_HEIGHT = 59

export interface EntriesScreenProps {
  tourney: TourneyType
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
            <CustomImage source={images['image_games_chip']} style={styles.GamesChipIconStyle} />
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
      <CustomSvg.Svg height={ITEM_HEIGHT} width={ITEM_WIDTH}>
        <CustomSvg.Defs>
          <CustomSvg.LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <CustomSvg.Stop offset="0" stopColor={colors.palette.blue01} stopOpacity="1" />
            <CustomSvg.Stop offset="1" stopColor={colors.palette.cyan37} stopOpacity="1" />
          </CustomSvg.LinearGradient>
        </CustomSvg.Defs>
        <CustomSvg.Rect rx={5} ry={5} x="0" y="0" width="100%" height="100%" fill="url(#grad)" />
      </CustomSvg.Svg>
      <View style={styles.LinearGradientContainer}>
        <View style={styles.FistItemRowContent}>
          <Text style={styles.LinearGradientText}>{currentUser.rank}</Text>
        </View>
        <View style={styles.SecondItemRowContent}>
          <Text style={styles.LinearGradientText}>{currentUser.userName}</Text>
        </View>
        <View style={styles.ThirdItemRowContent}>
          <CustomImage source={images['image_games_chip']} style={styles.GamesChipIconStyle} />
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
