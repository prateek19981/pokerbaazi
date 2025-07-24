import { useNavigation, StackActions } from '@react-navigation/native'
import React from 'react'
import {
  CustomFlatList,
  CustomView,
  CustomImage,
  CustomPressable,
  CustomFastText,
  Icon
} from '@components'

import { styles } from './poker-tv-players-section.styles'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { ViewStyle } from 'react-native'
import { colors } from '@theme'

interface PokerTvPlayersProps {
  playersData: any[]
  title: string
  testID: string
  screenName: string // for CT events
  groupType?: 'tag'|'player'|'category'
  groupId?: number
  imageContainerStyle?: ViewStyle
  textContainerStyle?: ViewStyle
  count?: number
  placeholder?: string
  clickEvent?: string
}

export const PokerTvPlayers: React.FC<PokerTvPlayersProps> = observer((props) => {
  const {
    playersData,
    title = '',
    testID = '',
    screenName = '',
    imageContainerStyle = {},
    textContainerStyle = {},
    groupId,
    groupType,
    placeholder,
    count = 0,
    clickEvent = TRACK_EVENTS.POKER_TV_HOME_SCREEN_ITEM_CLICKED
  } = props
  const store = useStores()
  const selectedTab = store.PokerTvStore.selectedTab
  const navigation = useNavigation()
  const trimmedPlayerList = count ? playersData.slice(0, count) : playersData

  const navigateToPlayerScreen = (): void => {
    const params: any = {
      title,
      selectedTab: selectedTab,
      placeholder
    }
    if (groupId) { params.groupId = groupId}
    if (groupType) { params.groupType = groupType}
    const pushAction = StackActions.push('PokerTvPlayersScreen', params)
    navigation.dispatch(pushAction)
  }

  const renderItem = ({ item, index }): React.ReactElement => {
    const handlePress = (): void => {
      trackEventCleverTap(TRACK_EVENTS.PLAYER_CLICKED, store.AuthStore, {
        source: screenName,
        player_name: item?.name
      })
      trackEventCleverTap(clickEvent, store.AuthStore, {
        source: screenName,
        section_name: title,
        player_name: item?.name,
        player_id: item?.id
      })
      const pushAction = StackActions.push('PokerTvSeriesGroup', {
        groupId: item.id,
        title: item?.name,
        groupType: 'player',
        from: selectedTab
      })
      navigation.dispatch(pushAction)
    }

    return (
      <CustomPressable testID={`${testID}-${index}`} style={styles.ItemContainer} onPress={handlePress}>
        <CustomView style={[styles.ImageContainer, imageContainerStyle]}>
          <CustomImage source={{ uri: item?.thumbnailUrl }} resizeMode="cover" style={styles.ProfileImageStyle} />
        </CustomView>
        <CustomView style={textContainerStyle} >
          <CustomFastText style={styles.NameStyle}>{item?.name}</CustomFastText>
        </CustomView>
      </CustomPressable>
    )
  }

  if (!playersData?.length) {
    return null
  }

  return (
    <CustomView testID={testID} style={styles.Container}>
      <CustomView style={styles.HeaderContainer}>
        <CustomFastText testID={`${testID}-title`} style={styles.Title}>{title}</CustomFastText>
        { playersData.length > 3 && <CustomPressable style={styles.HeaderArrow} onPress={navigateToPlayerScreen}>
          <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
        </CustomPressable>}
      </CustomView>
      <CustomView style={styles.OuterContainer}>
        <CustomFlatList
          horizontal
          data={trimmedPlayerList}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.FlatlistContainer}
          showsHorizontalScrollIndicator={false}
        />
      </CustomView>
    </CustomView>
  )
})