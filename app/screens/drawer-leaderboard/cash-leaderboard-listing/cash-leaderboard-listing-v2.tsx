import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader, TinyCarousel, FilterButtons, LoadProgress } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { LeaderboardGameType } from '@constants'

import { LeaderboardList } from '../components/leaderboard-list/leaderboard-list'

import { makeStyles } from './cash-leaderboard-listing-v2.styles'
import { FloatingRedirection } from '../components/floating-redirection'
import Treasure from '../assets/lottie/treasure-lottie.json'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'
import { Device } from '@baazi-games/rn-utils-device'

export const CashLeaderboardListing = observer((props: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { title, promotionTitle, promotionIcon, promotionPrize, promotionType, promotionDescription, selectedPromotionIndex } = props.route.params

  const store = useStores()

  const [isLoading, setLoading] = useState(true)

  const { cashLeaderboardData, filteredLeaderboards, filteredCashLeaderBoard, filterDetails } = store.LeaderboardStore

  const banners = promotionType === 'lic' ? store?.AppConfigStore?.licBanners : store?.AppConfigStore?.cashSmashBanners

  const loadData = async () => {
    try {
      setLoading(true)
      await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  }

  useEffect(() => {
    (async () => {
      // store.LeaderboardStore.filterDetails.updateSelectedPromotion(selectedPromotionIndex, promotionType)
      if (!cashLeaderboardData.length) {
        loadData()
      }
    })()

    return () => {
      store.LeaderboardStore.filterDetails.clearTimeFilters()
    }
  }, [])

  useEffect(() => {
    if (filteredCashLeaderBoard.length) {
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
      }, 300)
    }
  }, [filteredCashLeaderBoard])

  console.log("FIlter : ", filterDetails)
  return (
    <View style={styles.Container}>
      <ScreenHeader title={title} containerStyle={styles.HeaderContainer} />

      <CurrentPromotion
        styles={styles.Promotion}
        title={promotionTitle}
        icon={promotionIcon}
        prize={promotionPrize}
        subTitle={promotionDescription}
        lottie={Treasure}
      />
      <View style={[styles.FilterContainer, (banners && banners.length > 0) && styles.FilterContainerBanners]}>
         <FilterButtons filters={filterDetails.filters} onFilterPress={filterDetails.applyFilters} selectedColor={colors.palette.whiteEA}/>
      </View>
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <LoadProgress />
        ) : (
          <LeaderboardList
            listData={filteredCashLeaderBoard}
            listType={'cash'}
            promotionType={promotionType}
            selectedPromotionIndex={selectedPromotionIndex}
            // onRefresh={loadData}
          />
        )}
      </View>
      <FloatingRedirection type={'cash'} goBackRoute={'Leaderboards'} animated={true} />
    </View>
  )
})
