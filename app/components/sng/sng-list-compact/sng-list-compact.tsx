import React, { ReactElement, useCallback, useEffect, useRef } from 'react'
import { View, ViewStyle } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useTheme } from '@theme'
import { useStores } from '@models'
import { AudioPlayer, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { LOBBY_TYPE } from '@constants'
import { config } from '@config'

import { SngListCompactItem } from '../sng-list-compact-item'
import { CustomText, CustomTouchableOpacity } from '../../custom-native-components'
import { CustomShimmerPlaceholder } from '../../custom-shimmer-placeholder'
import { CustomHorizontalList } from '../../custom-horizontal-list'

import { makeStyles } from './sng-list-compact.styles'

interface SngListCompactProps {
  showCustomScrollbar?: boolean
  sngList?: any
  HeaderComponent?: ReactElement
  containerStyle?: ViewStyle
  PlotlineWidgetTop?: ReactElement | null
  PlotlineWidgetBottom?: ReactElement | null
}

const FooterComponent = (props: any) => {
  const { styles, onPress } = props

  return (
    <CustomTouchableOpacity style={styles.FooterContainer} onPress={onPress}>
      <CustomText style={styles.FooterText}>More Sit & Go's</CustomText>
      <CustomText style={styles.FooterText}>For You</CustomText>
      <View style={styles.FooterContainerButton}>
        <CustomText style={styles.FooterTextButton}>View All</CustomText>
      </View>
    </CustomTouchableOpacity>
  )
}
export const SngListCompact = observer((props:SngListCompactProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()
  const isFocused = useIsFocused()

  const {
    showCustomScrollbar = true,
    sngList = store.HomeSitAndGoListStore.homeList,
    HeaderComponent,
    containerStyle,
    PlotlineWidgetTop,
    PlotlineWidgetBottom
  } = props

  useEffect(() => {
    (async () => {
      if (isFocused && store.isLobbyConnected) {
        await store.HomeSitAndGoListStore.fetchHomeSngList(LOBBY_TYPE.SNG)
      }
    })()
  }, [isFocused, store.isLobbyConnected])

  const onTourneyPress = useRef((tourney: TourneyType) => {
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
        tourneyShortName: tourney.tourneyShortName,
        lobbyId: LOBBY_TYPE.SNG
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

  const EmptyListComponent = () => {
    return config.ENABLE_SHIMMER_PLACEHOLDER
      ? <CustomShimmerPlaceholder style={styles.ShimmerStyle} count={2} containerStyle={styles.ShimmerContainer} />
      : (
        <View style={styles.ShimmerContainer}>
          <View style={styles.ShimmerStyle} />
          <View style={styles.ShimmerStyle} />
        </View>
        )
  }

  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        {HeaderComponent}
        <CustomHorizontalList
          testID='games-lobby-tournaments-sng-horizontal-list'
          keyExtractor={(_, index:number) => (`SIT_AND_GO-${String(index)}`)}
          containerStyle={styles.SectionBannerContainer}
          contentContainerStyle={styles.SngScrollableView}
          scrollEnabled={sngList?.length > 1}
          data={sngList}
          renderItem={renderSitAndGoItem}
          ListEmptyComponent={EmptyListComponent}
          ListFooterComponent={<FooterComponent styles={styles} onPress={onViewAllSng} />}
          showIndicator={showCustomScrollbar}
        />
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
