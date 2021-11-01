import React, { FunctionComponent, useEffect, useState } from 'react'
import { View, Text, FlatList, RefreshControl } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomSafeAreaView,
  LoadProgress,
  ScreenHeader,
  StatusBar,
  CustomYoutubeIframe,
  FilterButtonsMultiple,
  GenericErrorLottie,
} from '@components'
import { Device, images } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-feeds.style'
import { translate } from '@translate'

export interface PokerSchoolFeedsProps {}

const screenId = 'PokerSchoolFeeds'

export const PokerSchoolFeeds: FunctionComponent<PokerSchoolFeedsProps> = observer(() => {
  const isFocused = useIsFocused()
  const store = useStores()

  const [isLoading, setIsLoading] = useState(true)
  const [playing, setPlaying] = useState(null)
  const [refreshing, setRefreshing] = useState(false)

  const { filteredFeeds, feedFilters } = store.PokerSchoolStore.Feeds

  useEffect(() => {
    if (isFocused) {
      (async () => {
        setIsLoading(true)
        await store.PokerSchoolStore.Feeds.fetchFeeds(screenId)
        setIsLoading(false)
      })()
    }
  }, [isFocused])

  const onRefresh = async () => {
    setRefreshing(true)
    await store.PokerSchoolStore.Feeds.fetchFeeds(screenId)
    setRefreshing(false)
  }

  const getDataFilter = async (selectedFilter) => {
    store.PokerSchoolStore.Feeds.getFilteredFeeds(selectedFilter)
  }

  const onChange = (event, index) => {
    if (event === 'playing') {
      setPlaying(index)
    } else if (event === 'ended') {
      setPlaying(null)
    }
  }

  const renderFeeds = ({ item, index }) => {
    return (
      <View style={styles.Container}>
        <View style={styles.IframeContainer}>
          <CustomYoutubeIframe
            videoId={item.videoId}
            onChangeStateCustom={(event) => onChange(event, index)}
            play={index === playing}
          />
        </View>

        <View style={styles.DescriptionContainer}>
          <Text numberOfLines={2} lineBreakMode={'tail'}>{item.title}</Text>
        </View>
      </View>
    )
  }

  const listEmptyComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noDataFound`)}
      lottieSource={images['image_no_results']}
      isLottie={false}
      isImage={true}
    />
  )

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader containerStyle={styles.HeaderContainer}
        titleColor={colors.palette.black}
        backButtonColor={colors.palette.black}
        title={translate(`pokerSchoolStatic.feed`)}
        backgroundColor={colors.palette.white}
        barStyle={'dark-content'}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {filteredFeeds &&
      <FilterButtonsMultiple filters={feedFilters} style={styles.Filter} setDataFilter={getDataFilter} />}
      {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View>
        : <FlatList
          keyExtractor={(item, index) => String(index)}
          data={filteredFeeds}
          renderItem={renderFeeds}
          contentContainerStyle={styles.ContentContainer}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          ListEmptyComponent={listEmptyComponent}
        />}
    </View>
  )
})
