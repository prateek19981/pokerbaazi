import { useNavigation } from '@react-navigation/native'
import React from 'react'
import {
  CustomFlatList,
  CustomView,
  CustomImage,
  CustomPressable,
  CustomFastText
} from '@components'

import { styles } from './poker-tv-players-section.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface PokerTvPlayersProps {
  playersData: any[]
  title?: string
  testID: string
  screenName: string // for CT events
}

export const PokerTvPlayers: React.FC<PokerTvPlayersProps> = observer((props) => {
  const { playersData, title = '', testID = '', screenName = '' } = props
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const navigation = useNavigation()

  const renderItem = ({ item, index }): React.ReactElement => {
    const handlePress = (): void => {
      trackEventCleverTap(TRACK_EVENTS.PLAYER_CLICKED, store.AuthStore, {
        source: screenName,
        player_name: item?.name
      })
      trackEventCleverTap(TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
        source: screenName,
        section_name: title,
        player_name: item?.name,
        player_id: item?.id
      })
      navigation.navigate('PokerTvSeriesGroup', {
        groupId: item.id,
        title: item?.name,
        groupType: 'player',
        from: selectedTab
      })
    }
    return (
      <CustomPressable testID={`${testID}-${index}`} style={styles.ItemContainer} onPress={handlePress}>
        <CustomView style={styles.ImageContainer}>
          <CustomImage source={{ uri: item?.thumbnailUrl }} resizeMode="cover" style={styles.ProfileImageStyle} />
        </CustomView>
        <CustomView>
          <CustomFastText style={styles.NameStyle}>{item?.name}</CustomFastText>
        </CustomView>
      </CustomPressable>
    )
  }

  if (!playersData.length) {
    return null
  }

  return (
    <CustomView testID={testID} style={styles.Container}>
      <CustomView style={styles.HeaderContainer}>
        <CustomFastText testID={`${testID}-title`} style={styles.Title}>{title}</CustomFastText>
      </CustomView>
      <CustomView style={styles.OuterContainer}>
        <CustomFlatList
          horizontal
          data={playersData}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.FlatlistContainer}
          showsHorizontalScrollIndicator={false}
        />
      </CustomView>
    </CustomView>
  )
})