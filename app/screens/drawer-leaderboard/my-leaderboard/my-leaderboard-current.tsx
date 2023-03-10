import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

import { styles } from './my-leaderboard.styles'
import { FloatingRedirection } from '../components/floating-redirection/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'
import { ListEmptyComponent } from './EmptyComponent'

export const MyLeaderboardCurrent = observer((props: any) => {
  console.log('Props : ', props)

  const store = useStores()

  const { cashLeaderboardData, filteredCashLeaderBoard, filterDetails } = store.LeaderboardStore

  // const banners = promotionType === 'lic' ? store?.AppConfigStore?.licBanners : store?.AppConfigStore?.cashSmashBanners

  useEffect(() => {
    const filters = {
      ...filterDetails.filterData,
      current: true,
    }

    filterDetails.applyFilter(filters)
  }, [])

  return (
    <View style={styles.Container}>
      {/* <ScreenHeader title={title} containerStyle={styles.HeaderContainer} /> */}

      <CurrentPromotion styles={styles.Promotion} />

      {!filteredCashLeaderBoard.length ? (
        <ListEmptyComponent />
      ) : (
        <View style={styles.FlatListContainer}>
          <LeaderboardList listData={filteredCashLeaderBoard} listType={'cash'} promotionType={'TestType'} selectedPromotionIndex={0} />
        </View>
      )}
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} />
    </View>
  )
})
