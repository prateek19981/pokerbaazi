import React, { createRef, useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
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
  isRefreshing: boolean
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
    activeOffsetCard,
    activeTab,
    onRefresh,
    isRefreshing
  } = props

  const screenId = 'BaaziRewards'
  const store = useStores()
  const flatListRef = useRef<FlatList>()
  const ITEM_HEIGHT = 274

  const { fetchRewardsStatusBenefitData, statusBenefitData, fetchRewardsExclusiveProductData, exclusiveProducts } = store.MyRewardStore

  const [powerUpData, setPowerUpData] = useState({})
  const [membershipInfo, setMembershipInfo] = useState({})
  const [maintenanceInfo, setMaintenanceInfo] = useState({})
  const [nextLevelInfo, setNextLevelInfo] = useState({})
  const [exclusiveBenefits, setExclusiveBenefits] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [rewardsFeatureProduct, setRewardsFeatureProduct] = useState([])
  const [weeklyBonus, setWeeklyBonus] = useState({})
  const [tournamentDetail, setTournamentDetail] = useState({})

  const getStatusBenefitData = async () => {
    await fetchRewardsStatusBenefitData(screenId)
    await fetchRewardsExclusiveProductData(screenId)
  }

  const getData = async() => {
    await setIsLoading(true)
    await getStatusBenefitData()
    setIsLoading(false)
  }

  useEffect(() => {
    if (activeTab === TabNames.STATUS && isLoading) {
      (async () => {
        await getData()
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (activeTab === TabNames.STATUS && isRefreshing) {
      onRefresh(() => getData())
    }
  }, [isRefreshing])

  useEffect(() => {
    if (activeOffsetCard && flatListRef && flatListRef.current) {
      // && flatListRef.current.scrollToIndex) {
      // flatListRef.current.scrollToIndex({ animated: true, index: 8 })
      // console.log(" flatl ==================> ", flatListRef.current.scrollToIndex)

    }
  }, [activeOffsetCard])

  // console.log(" activeOffsetCard ------------> ", activeOffsetCard)
  // console.log(" flatlist ref ", flatListRef)

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  console.log(" flatListRef --------------> ", flatListRef)

  const Spacer = () => <View style={styles.Spacer} />

  const renderComponent = {
    1: <MemberShipStatusCard membershipInfo={membershipInfo} />,
    2: <Spacer />,
    3: <View style={styles.AllTearBenefitsButtonContainer}>
      <Button
        title={'View all tiers and benefits'}
        titleStyle={styles.BenefitsButtonTitle}
        buttonStyle={styles.BenefitsButton}
        containerStyle={styles.BenefitsButtonContainer}
        onPress={() => setActiveTab('tiers')}
      />
    </View>,
    4: <Spacer />,
    5: <LevelUpgradeMaintenanceCard
      nextLevelInfo={nextLevelInfo}
      maintenanceInfo={maintenanceInfo}
      membershipInfo={membershipInfo || {} }
    />,
    6: <Spacer />,
    7: <EarnDiamondWinRewardCard featureProducts={rewardsFeatureProduct || []} onClaim={onClaim}/>,
    8: <Spacer />,
    9: <ExclusiveWeeklyBonusCard weeklyBonus={weeklyBonus} />,
    10: <Spacer />,
    11: <PowerUpsCard data={powerUpData} />,
    12: <Spacer />,
    13: <TournamentFeeWaiverCard
      tournamentBenefitsEligibility={tournamentDetail.tournamentBenefitsEligibility ? tournamentDetail.tournamentBenefitsEligibility : false }
      tournamentBenefits={tournamentDetail.tournamentBenefits ? tournamentDetail.tournamentBenefits : []}
      tournamentFeesCashbackEarned={tournamentDetail.tournamentFeesCashbackEarned ? tournamentDetail.tournamentFeesCashbackEarned : 0}
    />,
    14: <Spacer />,
    15: <View style={styles.AllTearBenefitsButtonContainer}>
      <Button
        title={'View all tiers and benefits'}
        titleStyle={styles.BenefitsButtonTitle}
        buttonStyle={styles.BenefitsButton}
        containerStyle={styles.BenefitsButtonContainer}
        onPress={() => setActiveTab('tiers')}
      />
    </View>,
    16: <Spacer />,
    17: <ExclusiveBenefitsCard benefits={exclusiveBenefits} />,
    18: <Spacer />,
    19: <View style={styles.AllTearBenefitsButtonContainer}>
      <Button
        title={'Terms & Condition'}
        titleStyle={styles.BenefitsButtonTitle}
        buttonStyle={styles.BenefitsButton}
        containerStyle={styles.BenefitsButtonContainer}
        onPress={() => setActiveTab('conditions')}
      />
    </View>
  }

  const renderItem = ({ item, index }) => renderComponent[item]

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
    return <LoadProgress visible={true} />
  }

  return (
    <View style={styles.ContainerStyle}>
      <FlatList
        ref={flatListRef}
        data={Object.keys(renderComponent)}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.toString()}-${index}`}
        style={[styles.TopContainer, styles.TopContainerContent]}
        maxToRenderPerBatch={5}
        getItemLayout={getItemLayout}
      />
    </View>
  )
})
