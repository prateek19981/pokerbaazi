import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { CustomFastText, CustomFlatList, CustomView, LoadProgress } from '@components'

import { styles } from './raf-with-referral.styles'
import { ActiveReferralCard, ExpiredReferralCard, ReferralListHeader } from './components'
import { FOCUSED_TAB_LABEL, RAF_FILTER_ID, RAF_PLOTLINE_TEST_ID, RAF_TAB_NAMES } from '@constants'
import { useStores } from '@models'
import { useFocusEffect } from '@react-navigation/native'
import { Logger } from '@services'
import { RAFScreenFaq } from '../refer-a-friend/components'
import { TRACK_EVENTS } from '@utils'
const initialActiveReferralPayload = {
  weekly_active: true,
  page_number: 1
}
const initialInactiveReferralPayload = {
  weekly_active: false,
  page_number: 1
}
export const RAFWithReferral = observer(() => {
  const store = useStores()
  const {
    totalEarnings,
    totalActiveReferrals,
    totalExpiredReferrals,
    weeklyActiveReferralList,
    weeklyInactiveReferralList,

    currentPageActive,
    currentPageInactive,
    hasNextActive,
    hasNextInactive,

    selectedFilter,
    lifetimeEarningLimitReached,
    // methods
    clearListData,
    fetchWeeklyRewardSlabTarget,
    fetchWeeklyReferrals,
    clearWeeklyActiveList,
    clearWeeklyInactiveList,
    updateFocusedRAFTab,
    setSelectedFilter
  } = store?.ReferralStore || {}

  const {  
    referrerFAQs = [],
    referralActiveListTextualBanner = '',
    referralInactiveListTextualBanner='',
    isPrivateGameBannerVisible
  } = store?.AppStaticConfigStore?.rafConfig || {}
    
  const [isLoading, setIsLoading] = useState(false)
  const isSelectedFilterActive = selectedFilter === RAF_FILTER_ID.ACTIVE
  const referralData = isSelectedFilterActive ? weeklyActiveReferralList : weeklyInactiveReferralList
  const textualBanner = isSelectedFilterActive ? referralActiveListTextualBanner: referralInactiveListTextualBanner
  const hasNext = isSelectedFilterActive ? hasNextActive : hasNextInactive

  const onSelectFilter = async (filterId: RAF_FILTER_ID) => {
    setSelectedFilter(filterId)
    setIsLoading(true)
    if (filterId === RAF_FILTER_ID.ACTIVE ) {
      if (!weeklyActiveReferralList.length) {
        await fetchWeeklyReferrals(initialActiveReferralPayload)
      } else {
        clearWeeklyActiveList()
        await fetchWeeklyReferrals(initialActiveReferralPayload)
      }
    } else {
      if (!weeklyInactiveReferralList.length) {
        await fetchWeeklyReferrals(initialInactiveReferralPayload)
      }else {
        clearWeeklyInactiveList()
        await fetchWeeklyReferrals(initialInactiveReferralPayload)
      }
    }
    setIsLoading(false)
  }

  const HeaderComponent = <ReferralListHeader
      totalEarnings={totalEarnings}
      totalActiveReferrals={totalActiveReferrals}
      isActiveReferralCountZero={referralData.filter(item=>item.isExpired === false).length === 0}
      handleFilterSelect={onSelectFilter}
      textualBanner={textualBanner}
      lifetimeEarningLimitReached={lifetimeEarningLimitReached}
    />

  const fetchWeeklyReferralsData = async (payload :{
    weekly_active: boolean;
    page_number: number;
  } | null = null) => {
    try {
      const defaultPayload = {
        weekly_active: isSelectedFilterActive,
        page_number: 1
      }
      const currentPayload = payload || defaultPayload
      await fetchWeeklyReferrals(currentPayload)
    } catch (e) {
      Logger.log('[RAF] : fetchWeeklyReferralsData errror with payload \n', JSON.stringify(payload) , JSON.stringify(e) )
    }
  }

  const onEndReached = () => {
    const currentPage = isSelectedFilterActive ? currentPageActive : currentPageInactive
    const payload = {
      weekly_active: isSelectedFilterActive,
      page_number: currentPage + 1
    }
    console.log('[RAF]', 'on end reached triggered', hasNext, payload)
    hasNext && fetchWeeklyReferralsData(payload)
  }

  const fetchCombined = async () => {
    try {
      setIsLoading(true)  
      await fetchWeeklyRewardSlabTarget()
      await fetchWeeklyReferrals(initialActiveReferralPayload)
      await fetchWeeklyReferrals(initialInactiveReferralPayload)
      setIsLoading(false)
    } catch (e) {
      Logger.log('[RAF] : fetchCombined errror : ', JSON.stringify(e) )
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCombined()
  }, [])

  useFocusEffect(
    React.useCallback(() => {
      updateFocusedRAFTab(FOCUSED_TAB_LABEL.RAF_WITH_REFERRAL)
      return () => {
        updateFocusedRAFTab('')
      }
    }, [])
  )
  useEffect(()=>{
    return () => {
      // clear list data
      clearListData()
    }
  },[])

  const renderItem = React.useCallback(({ item, index }) => {
    const isCardExpired = referralData[index]?.isExpired
    if (isCardExpired) {
      const isPreviousCardAcitve = !referralData[index-1]?.isExpired
      const isExpiredCardHeaderVisible = isCardExpired && isPreviousCardAcitve
      const isPrivateBannerVisible = isExpiredCardHeaderVisible && isPrivateGameBannerVisible
      return (
        <ExpiredReferralCard
          expiredReferralItem={item}
          expiredEarningsCount={totalExpiredReferrals}
          isExpiredCardHeaderVisible={isExpiredCardHeaderVisible}
          isPrivateBannerVisible = {isPrivateBannerVisible}
        />
      )
    }
    const showPrivateBannerForActive = !hasNext && index === referralData.length-1  && totalExpiredReferrals === 0 && isPrivateGameBannerVisible
    const extraBottomPadding = totalExpiredReferrals === 0 && index === referralData.length-1 && !isPrivateGameBannerVisible 
    return <ActiveReferralCard 
    activeReferralItem={item}
    index={index}
    isPrivateBannerVisible={showPrivateBannerForActive}
    extraBottomPadding={extraBottomPadding}
    />
  }, [referralData, isPrivateGameBannerVisible, totalExpiredReferrals, hasNext ])

  if(isLoading) {
    return(
    <CustomView style={styles.Container}>
      <LoadProgress/>
    </CustomView>
    )
  }
  return (
    <CustomView style={styles.Container}>
      <CustomFlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={HeaderComponent}
        style={styles.ListContainer}
        data={referralData}
        renderItem={renderItem}
        bounces={false}
        onEndReachedThreshold={0.5}
        onEndReached={onEndReached}
        ListFooterComponent={
          !hasNext 
          ? <CustomView testID={RAF_PLOTLINE_TEST_ID.FAQ_CONTAINER_MY_REFERRAL} style={styles.FAQContainer}>
            <CustomFastText testID={RAF_PLOTLINE_TEST_ID.FAQ_MY_REFERRAL} style={styles.FAQTitle}>{'FAQs'}</CustomFastText>
            <RAFScreenFaq faqConfig={referrerFAQs} faqEventName={TRACK_EVENTS.RAF_FAQ_CLICKED} screenName={RAF_TAB_NAMES.NO_REFERRALS} />
          </CustomView>
          :<></>
        }
      />
    </CustomView>
  )
})
