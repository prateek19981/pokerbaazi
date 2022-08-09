import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, FlatList, View, Text } from 'react-native'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { SngListCompactItem } from '../sng-list-compact-item'
import { CustomScrollBar } from '../../custom-scroll-bar'
import { CustomShimmerPlaceholder } from '../../custom-shimmer-placeholder'
import { CustomTouchableOpacity } from '../../custom-touchable-opacity'

import { makeStyles } from './sng-list-compact.styles'
import { AudioPlayer, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { LOBBY_TYPE } from '@constants'

interface SngListCompactProps {
  showCustomScrollbar?: boolean
  sngList?: any
}

const FooterComponent = (props: any) => {
  const { styles, onPress } = props

  return (
    <CustomTouchableOpacity style={styles.FooterContainer} onPress={onPress}>
      <Text style={styles.FooterText}>More Sit & Go's</Text>
      <Text style={styles.FooterText}>For You</Text>
      <View style={styles.FooterContainerButton}>
        <Text style={styles.FooterTextButton}>View All</Text>
      </View>
    </CustomTouchableOpacity>
  )
}

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)
const indicator = new Animated.Value(0)

export const SngListCompact: FunctionComponent<SngListCompactProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()

  const {
    showCustomScrollbar = true,
    sngList = store.HomeSitAndGoListStore.homeList
  } = props

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        await store.HomeSitAndGoListStore.fetchHomeSngList(LOBBY_TYPE.SNG)
      }
    })()
  }, [isFocused, store.isLobbyConnected])

  const onTourneyPress = useRef(tourney => {
    AudioPlayer.playClickSound()
    trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_TOURNEY_CLICKED, store.AuthStore,
      {
        tourneyName: tourney.tourneyName || "",
        tourneyId: tourney.tourneyId || "",
        screenName: store.NavigationState.currentRouteName
      }
    )
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        status: tourney.status,
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
      }
    })
  }).current

  const onViewAllSng = () => {
    AudioPlayer.playClickSound()
    trackCustomEventFirebase(TRACK_EVENTS.SNG_COMPACT_LIST_VIEW_ALL_CLICKED, store.AuthStore,
      {
        screenName: store.NavigationState.currentRouteName
      }
    )
    navigation.navigate('HomeSitAndGo')
  }

  const renderSitAndGoItem = useCallback(({ item: sngItem }) => {
    return (
      <SngListCompactItem tourney={sngItem} onPress={onTourneyPress} />
    )
  }, [sngList])

  const [wholeWidth, setWholeWidth] = useState(0)
  const [visibleWidth, setVisibleWidth] = useState(0)

  return (
    <View style={styles.SectionBannerContainer}>
      <AnimatedFlatList
        horizontal={true}
        keyExtractor={(item, index) => (`SIT_AND_GO-${String(index)}`)}
        contentContainerStyle={styles.SngScrollableView}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scrollEnabled={sngList?.length > 1}
        onContentSizeChange={showCustomScrollbar && ((width) => { setWholeWidth(width) })}
        onLayout={showCustomScrollbar && (({ nativeEvent: { layout: { width } } }) => setVisibleWidth(width))}
        scrollEventThrottle={16}
        onScroll={showCustomScrollbar && Animated.event(
          [{ nativeEvent: { contentOffset: { x: indicator } } }],
          {
            useNativeDriver: true
          }
        )}
        data={sngList}
        renderItem={renderSitAndGoItem}
        ListEmptyComponent={<CustomShimmerPlaceholder style={styles.ShimmerContainer} count={2} containerStyle={{ flexDirection: 'row' }} />}
        ListFooterComponent={<FooterComponent styles={styles} onPress={onViewAllSng}/>}
      />
      { showCustomScrollbar && (
        <CustomScrollBar
          indicator={indicator}
          visibleWidth={visibleWidth || 0}
          wholeWidth={wholeWidth || 1}
          containerWidth={50}
          indicatorWidth={15}
        />
      )}
    </View>
  )
})
