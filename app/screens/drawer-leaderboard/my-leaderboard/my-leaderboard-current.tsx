import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

import { styles } from './my-leaderboard.styles'
import { FloatingRedirection } from '../components/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'
import { ListEmptyComponent } from './EmptyComponent'
import { TinyCarouselReanimated } from '@components'
import { GAME_LIST_TYPE } from '@constants'

export const MyLeaderboardCurrent = observer((props: any) => {
  const store = useStores()

  const { myCurrentLeaderboards } = store.LeaderboardStore
  const banners = store?.AppConfigStore?.leaderboardCashList || []

  // const banners = promotionType === 'lic' ? store?.AppConfigStore?.licBanners : store?.AppConfigStore?.cashSmashBanners
  return (
    <View style={styles.Container}>
      {/* <ScreenHeader title={title} containerStyle={styles.HeaderContainer} /> */}

      <View style={styles.BannerContainer}>
      {banners.length ? <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.CASH_GAME} /> : null}
      </View>
      <View style={styles.FlatListContainer}>
          <LeaderboardList listData={myCurrentLeaderboards}
          listType={'cash'}
          promotionType={'myLeaderboard'}
          selectedPromotionIndex={0}
          onRefresh={props.onRefresh}
          emptyComponent={() => <ListEmptyComponent containerStyle={banners.length ? styles.ErrorWithBannerContainer : styles.ErrorWithoutBannerContainer}/>}/>
      </View>
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} animated={true} />
    </View>
  )
})
