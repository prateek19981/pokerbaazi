import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

import { styles } from './my-leaderboard.styles'
import { FloatingRedirection } from '../components/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'
import { ListEmptyComponent } from './EmptyComponent'

export const MyLeaderboardRecent = observer((props: any) => {
  const store = useStores()

  const { myRecentLeaderboards } = store.LeaderboardStore

  return (
    <View style={styles.Container}>
      {/* <CurrentPromotion styles={styles.Promotion} /> */}

      <View style={styles.FlatListContainer}>
          <LeaderboardList listData={myRecentLeaderboards}
          listType={'cash'}
          promotionType={'myLeaderboard'}
          selectedPromotionIndex={0}
          onRefresh={props.onRefresh}
          emptyComponent={() => <ListEmptyComponent />}/>
      </View>
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} />
    </View>
  )
})
