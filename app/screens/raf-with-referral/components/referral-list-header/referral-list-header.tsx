import React from 'react'
import { translate } from '@translate'
import {CustomFastText, CustomImage, CustomPressable, CustomText, CustomView, GenericErrorLottie } from '@components'
import { images } from '@utils'

import { styles } from './referral-list-header.styles'
import { RewardsHeader, WeeklyRewardSlab } from '..'
import { RAF_FILTER_ID, RAF_PLOTLINE_TEST_ID, filters } from '@constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface ReferralListHeaderProps {
  isActiveReferralCountZero: boolean
  totalActiveReferrals: number
  handleFilterSelect: (id: RAF_FILTER_ID) => void
  totalEarnings: number
  textualBanner: string
  lifetimeEarningLimitReached: boolean
}

export const ReferralListHeader: React.FC<ReferralListHeaderProps> = observer((props) => {
  const {
    totalEarnings,
    totalActiveReferrals,
    isActiveReferralCountZero,
    handleFilterSelect,
    textualBanner,
    lifetimeEarningLimitReached
  } = props
  const store = useStores()
  const tooltipInfo = store.AppStaticConfigStore?.rafConfig?.info?.myReferralsTotalEarning || {}

  const { selectedFilter,currentReward, weeklyActiveReferralList , weeklyInactiveReferralList  }  = store.ReferralStore || {}
  const onFilterPress = (item) => {
    handleFilterSelect(item.id)
  }
  const hideActiveReferralFilter = totalActiveReferrals === 0 || weeklyActiveReferralList.length === 0 || weeklyActiveReferralList[0]?.isExpired 
  const hideInactiveReferralFilter = totalActiveReferrals === 0 ||  weeklyInactiveReferralList.length === 0 || weeklyInactiveReferralList[0]?.isExpired

  const activeFilterStyle = hideActiveReferralFilter 
      ? {display: "none"}
      : selectedFilter === filters[0].id 
        ? styles.SelectedFilterContainer 
        : styles.DefaultFilterContainer

  const inactiveFilterStyle = hideInactiveReferralFilter 
      ? {display: "none"}
      : selectedFilter === filters[1].id 
        ? styles.SelectedFilterContainer 
        : styles.DefaultFilterContainer

  const backgroundColorStyles = lifetimeEarningLimitReached || !currentReward ? styles.HeaderAndSlabTransparentContainer : styles.HeaderAndSlabContainer 
  return (
    <>
      <CustomView style={backgroundColorStyles}>
        <RewardsHeader totalEarnings={totalEarnings} tooltipInfo={tooltipInfo} />
        <WeeklyRewardSlab />
      </CustomView>
      {
        !lifetimeEarningLimitReached && <>
        <CustomView testID={RAF_PLOTLINE_TEST_ID.ACTIVE_REFERRAL_HEADER}>
          <CustomView style={styles.ActiveReferralTitleAndImageContainer}>
            <CustomView style={styles.ActiveReferralTitleContainer}>
              <CustomText style={styles.TitleStyle}>
                {translate(`referAndEarn.activeReferrals`) }
                <CustomText style={styles.ActiveCount}>{`(${totalActiveReferrals})`}</CustomText>
              </CustomText>
            </CustomView>
            <CustomImage source={images.image_active_referrals} width={146} height={70} />
          </CustomView>
          <CustomView style={styles.FilterContainer}>

              <CustomPressable
                testID={filters[0].id}
                key={filters[0].id}
                onPress={() => onFilterPress(filters[0])}
                style={activeFilterStyle}
              >
                <CustomFastText style={selectedFilter === filters[0].id ? styles.SelectedFilterText : styles.DefaultFilterText}>
                  {filters[0].label}
                </CustomFastText>
              </CustomPressable>

              <CustomPressable
                key={filters[1].id}
                testID={filters[1].id}
                onPress={() => onFilterPress(filters[1])}
                style={inactiveFilterStyle}
              >
                <CustomFastText style={selectedFilter === filters[1].id ? styles.SelectedFilterText : styles.DefaultFilterText}>
                  {filters[1].label}
                </CustomFastText>
              </CustomPressable>
          </CustomView>
          {
            (!!textualBanner && !isActiveReferralCountZero) && <CustomView style={styles.TextBannerContainer}>
              <CustomFastText style={styles.TextBanner}>{textualBanner}</CustomFastText>
            </CustomView>
          }
        </CustomView>
        {
          !!isActiveReferralCountZero && <GenericErrorLottie
              detail={translate(`referAndEarn.noActiveReferrals`)}
              info={translate(`referAndEarn.noActiveReferralsInfo`)}
              isLottie={false}
              isImage={true}
              errorDetailStyle={styles.EmptyListText}
              lottieSource={images['image_referral_empty_screen']}
              style={styles.EmptyListImage}
              containerStyle={styles.EmptyListContainer}
            />
        }
        </>
      }
    </>
  )
})
