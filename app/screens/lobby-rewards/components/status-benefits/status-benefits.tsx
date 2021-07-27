import React, { useEffect, useRef, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from "mobx-react-lite"

import { styles } from './status-benefits.styles'
import { Button, LoadProgress } from '@components'

import {
  EarnDiamondWinRewardCard,
  ExclusiveBenefitsCard,
  ExclusiveWeeklyBonusCard,
  LevelUpgradeMaintainanceCard,
  MemberShipStatusCard,
  PowerUpsCard,
  TournamentFeeWaiverCard,
} from './components'
import { useStores } from "@models"

export interface StatusBenefitsProps {
  setBalance: (balance) => void,
  onClaim: (modalData, modalType) => void,
  setActiveTab: (tab) => void,
  setHeaderCarouselBenefit: (tab) => void,
  activeOffsetCard: string
}

/**
 * Describe your component here
 */
export const StatusBenefits: React.FunctionComponent<StatusBenefitsProps> = observer((props) => {
  const { setBalance, onClaim, setActiveTab, setHeaderCarouselBenefit, activeOffsetCard } = props

  const screenId = 'BaaziRewards'

  const store = useStores()
  const flatListRef = useRef()

  const { fetchRewardsStatusBenefitData, statusBenefitData, fetchRewardsExclusiveProductData, exclusiveProducts } = store.MyRewardStore

  const [powerUpData, setPowerUpData] = useState({})
  const [membershipInfo, setMembershipInfo] = useState({})
  const [maintainanceInfo, setMaintainanceInfo] = useState({})
  const [nextLevelInfo, setNextLevelInfo] = useState({})
  const [exclusiveBenifits, setExclusiveBenifits] = useState([])
  const [isLoading, setIsLoading] = useState(false)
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
    (async() => await getData())()
  }, [])

  // useEffect(() => {
  //   if (activeOffsetCard && flatListRef && flatListRef.current && flatListRef.current.scrollToIndex) {
  //     flatListRef.current.scrollToIndex({ animated: true, index: 8 })
  //   }
  // }, [activeOffsetCard, flatListRef])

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
    5: <LevelUpgradeMaintainanceCard
      nextLevelInfo={nextLevelInfo}
      maintainanceInfo={maintainanceInfo}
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
      tournamentBenefitsEligibility={tournamentDetail.tournamentBenefitsEligibility ? tournamentDetail.tournamentBenefitsEligibility : {} }
      tournamentBenefits={tournamentDetail.tournamentBenefits ? tournamentDetail.tournamentBenefits : {}}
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
    17: <ExclusiveBenefitsCard benefits={exclusiveBenifits} />,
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
      exclusiveBenefitsBottom,
      weeklyTarget,
      tournamentBenefitsEligibility,
      tournamentBenefits,
      tournamentFeesCashbackEarned
    } = data
    setPowerUpData(powerUps)
    setMembershipInfo({ currentLevel, name: `${firstName} ${lastName}` })
    setMaintainanceInfo(maintenance || {})
    setNextLevelInfo(nextLevel || {})
    setExclusiveBenifits(exclusiveBenefitsBottom || [])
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
      featuredProduct,
      exclusiveBenefitsBottom,
      exclusiveBenefits
    } = data
    setHeaderCarouselBenefit(exclusiveBenefits)
    setRewardsFeatureProduct(featuredProduct)
  }

  useEffect(() => {
    if (exclusiveProducts && exclusiveProducts.data) {
      formatExclusiveProductData(exclusiveProducts.data)
    }
  }, [exclusiveProducts])

  if (isLoading) {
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
      />
    </View>
  )
})
