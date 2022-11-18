import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, RefreshControl, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomFlashList, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { DATE_FORMAT, formatDate, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { INITIAL_PAGE_NUM, RECORD_LIMIT } from '@constants'
import { translate } from '@translate'

import { ExpiredTargetItem } from './components/expired-target-item/expired-targets-item'

import { makeStyles } from './expired-targets-list.styles'

export const ExpiredTargetsList = () => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { expiredTargets = [], totalRecords = 0 } = store.PersonalisedTargetStore

  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [pageNum, setPageNum] = useState(INITIAL_PAGE_NUM)
  const [isLoadingFromBottom, setLoadingFromBottom] = useState(false)

  const handleExpireTargetItemPress = (item: any) => {
    const { targetId = 0, expireOn = '', targetName = '', totalCoinsEarned, totalClaimedPrizeAmount } = item
    trackEventCleverTap(TRACK_EVENTS.EXPIRED_TARGET_TILE_CLICKED, store.AuthStore, {
      targetId,
      targetExpiry: expireOn,
      targetName,
      totalCoinsEarned,
      prizeClaimed: totalClaimedPrizeAmount
    })
    navigation.navigate('PersonalisedTargetDetails', { targetId })
  }

  const onRefresh = async () => {
    setIsRefreshing(true)
    await store.PersonalisedTargetStore.fetchExpiredTargets(INITIAL_PAGE_NUM)
    setIsRefreshing(false)
  }

  const onEndReached = async () => {
    if (isLoadingFromBottom || totalRecords < RECORD_LIMIT * (pageNum + 1)) return
    setLoadingFromBottom(true)
    await store.PersonalisedTargetStore.fetchExpiredTargets(pageNum + 1)
    setPageNum(pageNum + 1)
    setLoadingFromBottom(false)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PersonalisedTargetStore.fetchExpiredTargets(INITIAL_PAGE_NUM)
      setIsLoading(false)
    })()
  }, [])

  const ListFooterComponent = () =>
    isLoadingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.white}
        size="large"
      />
    ) : null

  const renderExpiredTargetItem = useRef(({ item }) => (
    <CustomTouchableOpacity onPress={() => handleExpireTargetItemPress(item)}>
      <ExpiredTargetItem expireOn={formatDate(item.expireOn, DATE_FORMAT.Do_MMMM)} totalCoinsEarned={item.totalCoinsEarned} totalPrizeClaimed={item.totalClaimedPrizeAmount} />
    </CustomTouchableOpacity>
  )).current

  const listKeyExtractor = useRef((item, index) => `RenderItem-${index}`).current

  return (
    <View style={styles.Container}>
      <ScreenHeader containerStyle={styles.Header} title={'Expired Missions'} />
      {
        isLoading ? <LoadProgress visible={true} /> : (
          expiredTargets.length
            ? (
              <CustomFlashList
                data={expiredTargets}
                renderItem={renderExpiredTargetItem}
                keyExtractor={listKeyExtractor}
                contentContainerStyle={styles.ExpiredTargetListContainer}
                isRefreshing={isRefreshing}
                refreshControl={
                  <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.palette.white} />
                }
                onEndReached={onEndReached}
                onEndReachedThreshold={0.5}
                ListFooterComponent={ListFooterComponent}
              />
              ) : (
              <GenericErrorLottie
                detail={translate(`emptyStateMessages.noExpiredTargetsFound`)}
                lottieSource={images['image_no_results']}
                isLottie={false}
                isImage={true}
              />
              )
        )
      }
    </View>
  )
}
