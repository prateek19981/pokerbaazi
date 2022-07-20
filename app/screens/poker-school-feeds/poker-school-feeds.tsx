import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { View, Text, FlatList, RefreshControl } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  LoadProgress,
  ScreenHeader,
  StatusBar,
  CustomYoutubeIframe,
  FilterButtonsMultiple,
  GenericErrorLottie, HeaderAddCashButton, CustomTouchableOpacity,
} from '@components'
import { images, randomNumberGenerator } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { styles } from './poker-school-feeds.style'
import { translate } from '@translate'

export interface PokerSchoolFeedsProps {}

const screenId = 'PokerSchoolFeeds'

export const PokerSchoolFeeds: FunctionComponent<PokerSchoolFeedsProps> = observer(() => {
  const isFocused = useIsFocused()
  const store = useStores()
  const navigation = useNavigation()
  const { avatarImage } = store.AuthStore

  const [isLoading, setIsLoading] = useState(true)
  const [playing, setPlaying] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [onVideoError, setOnVideoError] = useState(false)
  const randomNumberRef = useRef(randomNumberGenerator())

  const { filteredFeeds, feedFilters } = store.PokerSchoolStore.Feeds

  const fetchData = async () => {
    setIsLoading(true)
    await store.PokerSchoolStore.Feeds.fetchFeeds(screenId)
    setIsLoading(false)
  }

  useEffect(() => {
    if (isFocused) {
      store.PokerSchoolStore.Courses.resetCourseFilters()
      if (filteredFeeds.length === 0) {
        (async () => {
          await fetchData()
        })()
      }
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

  const onErrorCustom = (event) => {
    setOnVideoError(true)
  }

  const onVideoReload = async () => {
    await fetchData()
    setOnVideoError(false)
  }

  const onVideoErrorComponent = () => (
    <GenericErrorLottie
      detail={translate(`pokerSchoolEmptyMessage.noVideoAvailable`)}
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={false}
      actionText={'Reload'}
      onPress={onVideoReload}
    />
  )

  const renderFeeds = ({ item, index }) => {
    return (
      <View style={styles.Container}>
        <View style={styles.IframeContainer}>
          <CustomYoutubeIframe
              videoId={item.videoId}
              onChangeStateCustom={(event) => onChange(event, index)}
              play={index === playing}
              onErrorCustom = {onErrorCustom}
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
      lottieSource={images['image_no_data_school_' + randomNumberRef.current]}
      isLottie={false}
      isImage={true}
    />
  )

  const getRightComponent = () => (
    <CustomTouchableOpacity style={styles.HeaderRightComponentContainer} onPress={() => navigation.navigate('Cashier')}>
      <HeaderAddCashButton
        showBalance addChipsButtonStyle={styles.AddCashButtonFree} amountTextStyle={null}
        addPracticeChips={() => navigation.navigate('Cashier')}
      />
    </CustomTouchableOpacity>
  )

  return (
    <View style={styles.MainContainer}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={'Feeds'}
        titleColor={colors.palette.black00}
        avatarImage={avatarImage}
        containerStyle={styles.HeaderContainer}
        showUsername={false}
        leftContainerStyle={styles.LeftContainerLarge}
        barStyle={'dark-content'}
      />
      {isFocused ? <StatusBar barStyle={'dark-content'} /> : null}
      {filteredFeeds?.length > 0 &&
      <FilterButtonsMultiple filters={feedFilters} style={styles.Filter} setDataFilter={getDataFilter} reloading={refreshing} focused={isFocused}/>}
      {isLoading ? <View style={styles.AbsoluteLoader}><LoadProgress visible={true}/></View>
        : onVideoError ? <View style={styles.AbsoluteLoader}>{onVideoErrorComponent()}</View> : <FlatList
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
