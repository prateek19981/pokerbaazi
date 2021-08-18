import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { observer } from "mobx-react-lite"

import { styles } from './status-benefits.styles'
import { Button, LoadProgress } from '@components'

import {
  EarnDiamondWinRewardCard,
  ExclusiveBenefitsCard,
  ExclusiveWeeklyBonusCard,
  LevelUpgradeMaintenanceCard,
  MemberShipStatusCard,
  PowerUpsCard,
  TournamentFeeWaiverCard,
} from './components'
import { useStores } from "@models"
import { TabNames } from '@constants'

export interface StatusBenefitsProps {
  setBalance: (balance) => void,
  onClaim: (modalData, modalType) => void,
  setActiveTab: (tab) => void,
  setHeaderCarouselBenefit: (tab) => void,
  activeOffsetCard: number,
  activeTab: string,
  onRefresh: (triggerFunc) => void,
  isRefreshing: boolean,
  cardData: any,
  setCardData: (data) => void
}

/**
 * Describe your component here
 */
export const StatusBenefits: React.FunctionComponent<StatusBenefitsProps> = observer((props) => {
  const {
    setBalance,
    onClaim,
    setActiveTab,
    setHeaderCarouselBenefit,
    activeTab,
    onRefresh,
    isRefreshing,
    setCardData,
    cardData
  } = props

  const screenId = 'BaaziRewards'
  const store = useStores()

  const { fetchRewardsStatusBenefitData, statusBenefitData, fetchRewardsExclusiveProductData, exclusiveProducts, rewardDiamondBalance, isStatusBenefitVisited } = store.MyRewardStore

  const [powerUpData, setPowerUpData] = useState({})
  const [membershipInfo, setMembershipInfo] = useState({})
  const [maintenanceInfo, setMaintenanceInfo] = useState({})
  const [nextLevelInfo, setNextLevelInfo] = useState({})
  const [exclusiveBenefits, setExclusiveBenefits] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [rewardsFeatureProduct, setRewardsFeatureProduct] = useState([])
  const [weeklyBonus, setWeeklyBonus] = useState({})
  const [tournamentDetail, setTournamentDetail] = useState({})

  const getStatusBenefitData = async () => {
    await fetchRewardsStatusBenefitData(screenId, isRefreshing)
    await fetchRewardsExclusiveProductData(screenId, isRefreshing)
  }

  const getData = async() => {
    await setIsLoading(true)
    await getStatusBenefitData()
    setIsLoading(false)
  }

  useEffect(() => {
    return () => setIsLoading(false)
  }, [])

  useEffect(() => {
    if (activeTab === TabNames.STATUS && !isStatusBenefitVisited) {
      (async () => {
        await getData()
      })()
    }
  }, [activeTab])

  useEffect(() => {
    setBalance(rewardDiamondBalance)
  }, [rewardDiamondBalance])

  useEffect(() => {
    if (activeTab === TabNames.STATUS && isRefreshing) {
      onRefresh(() => getData())
    }
  }, [isRefreshing])

  const Spacer = () => <View style={styles.Spacer} />

  const renderComponent = {
    1: <>
      <MemberShipStatusCard membershipInfo={membershipInfo} />
      <Spacer />
      <View style={styles.AllTearBenefitsButtonContainer}>
        <Button
          title={'View all tiers and benefits'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
          onPress={() => setActiveTab('tiers')}
        />
      </View>
      <Spacer />
    </>,
    5: <>
      <LevelUpgradeMaintenanceCard
        nextLevelInfo={nextLevelInfo}
        maintenanceInfo={maintenanceInfo}
        membershipInfo={membershipInfo || {} }
      />
      <Spacer />
    </>,
    7: <>
      <EarnDiamondWinRewardCard featureProducts={rewardsFeatureProduct || []} onClaim={onClaim}/>
      <Spacer />
    </>,
    9: <>
      <ExclusiveWeeklyBonusCard weeklyBonus={weeklyBonus} />
      <Spacer />
    </>,
    11: <>
      <PowerUpsCard data={powerUpData} />
      <Spacer />
    </>,
    13: <>
      <TournamentFeeWaiverCard
        tournamentBenefitsEligibility={tournamentDetail.tournamentBenefitsEligibility ? tournamentDetail.tournamentBenefitsEligibility : false }
        tournamentBenefits={tournamentDetail.tournamentBenefits ? tournamentDetail.tournamentBenefits : []}
        tournamentFeesCashbackEarned={tournamentDetail.tournamentFeesCashbackEarned ? tournamentDetail.tournamentFeesCashbackEarned : 0}
      />
      <Spacer />
      <View style={styles.AllTearBenefitsButtonContainer}>
        <Button
          title={'View all tiers and benefits'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
          onPress={() => setActiveTab('tiers')}
        />
      </View>
      <Spacer />
    </>,
    17: <>
      <ExclusiveBenefitsCard benefits={exclusiveBenefits} />
      <Spacer />
      <View style={styles.AllTearBenefitsButtonContainer}>
        <Button
          title={'Terms & Condition'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
          onPress={() => setActiveTab('conditions')}
        />
      </View>
    </>,
  }

  const renderItem = ({ item }) => renderComponent[item]

  const formatData = (data) => {
    const {
      powerUps,
      lastName,
      firstName,
      currentLevel,
      diamondBalance,
      maintenance,
      nextLevel,
      weeklyTarget,
      tournamentBenefitsEligibility,
      tournamentBenefits,
      tournamentFeesCashbackEarned,
      achievementMessage,
    } = data
    setPowerUpData(powerUps)
    setMembershipInfo({ currentLevel, name: `${firstName} ${lastName}`, achievementMessage })
    setMaintenanceInfo(maintenance || {})
    setNextLevelInfo(nextLevel || {})
    setBalance(diamondBalance)
    setWeeklyBonus(weeklyTarget)
    setTournamentDetail({ tournamentBenefitsEligibility, tournamentBenefits, tournamentFeesCashbackEarned })
  }

  useEffect(() => {
    if (statusBenefitData && statusBenefitData.data) {
      formatData(statusBenefitData.data)
    }
  }, [statusBenefitData])

  const formatExclusiveProductData = (data) => {
    const {
      featuredProducts,
      exclusiveBenefitsBottom,
      exclusiveBenefits
    } = data
    setHeaderCarouselBenefit(exclusiveBenefits)
    setRewardsFeatureProduct(featuredProducts)
    setExclusiveBenefits(exclusiveBenefitsBottom || [])
  }

  useEffect(() => {
    if (exclusiveProducts && exclusiveProducts.data) {
      formatExclusiveProductData(exclusiveProducts.data)
    }
  }, [exclusiveProducts])

  if (isLoading && !isRefreshing) {
    return <View style={styles.ContainerStyle}>
      <LoadProgress visible={true} />
    </View>
  }

  return (
    <View style={styles.ContainerStyle}>
      {
        Object.keys(renderComponent).map((item, index) =>
          <View
            key={`top-tabs-${index}`}
            style={[styles.TopContainer, styles.TopContainerContent]}
            onLayout={(event) => {
              const layout = event.nativeEvent.layout
              const tempCardData = { ...cardData }
              if (activeTab === TabNames.STATUS && Object.keys(tempCardData).length !== 7) {
                tempCardData[item] = layout.y
                setCardData(tempCardData)
              }
            }}
          >
            {renderItem({ item })}
          </View>
        )
      }
    </View>
  )
})
