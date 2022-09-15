import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, RefreshControl, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomTouchableOpacity, LoadProgress, ScreenHeader } from '@components'
import { styles } from './expired-targets-list.styles'
import { FlatList } from '@utils'
import { ExpiredTargetItem } from './components/expired-target-item/expired-targets-item'
import { useStores } from '@models'
import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import { colors } from '@theme'

export const ExpiredTargetsList = () => {

  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [pageNum, setPageNum] = useState(INITIAL_PAGE_NUM)
  const [isLoadingFromBottom, setisLoadingFromBottom] = useState(false)
  const store = useStores()
  const { expiredTargets } = store.PersonalisedTargetStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PersonalisedTargetStore.fetchExpiredTargets(50, 0)
      setIsLoading(false)
    })()
  }, [])

  const handleExpireTargetItemPress = (id: number) => {
    navigation.navigate('ExpiredTargetDetails', { targetId: id })
  }

  const onRefresh = async() => {
    setIsRefreshing(true)
    await fetchExpiredTargets(0)
    setIsRefreshing(false)
  }

  const onEndReached = async () => {
    if (isLoadingFromBottom || totalRecords < RECORD_LIMIT * (pageNum + 1)) return
    setisLoadingFromBottom(true)
    await fetchExpiredTargets(pageNum + 1)
    setPageNum(pageNum + 1)
    setisLoadingFromBottom(false)
  }

  const listFooterComponent = () =>
    isLoadingFromBottom ? (
    <ActivityIndicator
      style={styles.ActivityIndicator}
      hidesWhenStopped={true}
      color={colors.palette.white}
      size="large"
    />
    ) : null

  const renderExpiredTargetItem = ({ item, index }) => (
        <CustomTouchableOpacity onPress={() => handleExpireTargetItemPress(item?.targetId)}>
            <ExpiredTargetItem expireOn={formatDate(item.expireOn, DATE_FORMAT.Do_MMMM)} totalCoinsEarned={item.totalCoinsEarned} totalPrizeClaimed={item.totalClaimedPrizeAmount} />
        </CustomTouchableOpacity>
  )

  return (
        <View style={styles.Container}>
            <ScreenHeader containerStyle={styles.Header} title={'Expired Targets'} />
          {
            isLoading ? <LoadProgress visible={true} /> : (
              <FlatList
                data={expiredTargets}
                renderItem={renderExpiredTargetItem}
                keyExtractor={(item, index) => `RenderItem-${index}`}
                style={styles.ExpiredTargetListContainer}
                refreshing={isRefreshing}
                refreshControl={
                  <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={colors.palette.white} />
                }
                onEndReached={onEndReached}
                onEndReachedThreshold={0.5}
                ListFooterComponent={listFooterComponent}
              /> : <GenericErrorLottie
              detail={translate(`emptyStateMessages.noExpiredTargetsFound`)}
              lottieSource={images['image_no_results']}
              isLottie={false}
              isImage={true}
            />
            )
          }
        </View>
  )
}
