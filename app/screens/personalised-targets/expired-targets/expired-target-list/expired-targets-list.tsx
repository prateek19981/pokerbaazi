import React, { useEffect, useRef, useState } from 'react'
import { RefreshControl, View } from 'react-native'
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
  const store = useStores()
  const { expiredTargets } = store.PersonalisedTargetStore

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.PersonalisedTargetStore.fetchExpiredTargets(50, 0)
      setIsLoading(false)
    })()
  }, [])

  console.log('Expired Targets are: ', expiredTargets)

  const handleExpireTargetItemPress = (id: number) => {
    navigation.navigate('ExpiredTargetDetails', {targetId: id})
  }

  const onRefresh = async() => {
    setIsRefreshing(true)
    await store.PersonalisedTargetStore.fetchExpiredTargets(50, 0)
    setIsRefreshing(false)
  }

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
              />
            )
          }
        </View>
  )
}
