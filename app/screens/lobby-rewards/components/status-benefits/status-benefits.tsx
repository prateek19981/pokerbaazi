import React, { useEffect, useState } from "react"
import { View } from 'react-native'
import { observer } from "mobx-react-lite"
import { ScrollView } from 'react-native-gesture-handler'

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
import { useNavigation } from '@react-navigation/core'
import { useStores } from "@models"

export interface StatusBenefitsProps {
  setBalance: (balance) => void,
  setTab: (tab) => void,
  onClaim: (modalData, modalType) => void
}

/**
 * Describe your component here
 */
export const StatusBenefits: React.FunctionComponent<StatusBenefitsProps> = observer((props) => {
  const { setBalance, setTab, onClaim } = props

  const ScreenID = 'BaaziRewards'

  const navigation = useNavigation()

  const store = useStores()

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
    await fetchRewardsStatusBenefitData(ScreenID)
    await fetchRewardsExclusiveProductData(ScreenID)
  }

  const getData = async() => {
    await setIsLoading(true)
    await getStatusBenefitData()
    setIsLoading(false)
  }

  useEffect(() => {
    (async() => await getData())()
  }, [])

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
    setRewardsFeatureProduct(featuredProduct)
  }

  useEffect(() => {
    if (exclusiveProducts && exclusiveProducts.data) {
      formatExclusiveProductData(exclusiveProducts.data)
    }
  }, [exclusiveProducts])

  const Spacer = () => <View style={styles.Spacer} />

  if (isLoading) {
    return <LoadProgress visible={true} />
  }

  return (
    <ScrollView style={styles.TopContainer} contentContainerStyle={styles.TopContainerContent}>
      <MemberShipStatusCard membershipInfo={membershipInfo} />
      <View style={styles.AllTearBenefitsButtonContainer}>
        <Button
          title={'View all tiers and benefits'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
          onPress={() => navigation.navigate('All Tiers')}
          // onPress={() => setTab('tiers')}
        />
      </View>
      <Spacer />
      <LevelUpgradeMaintainanceCard
        nextLevelInfo={nextLevelInfo}
        maintainanceInfo={maintainanceInfo}
        membershipInfo={membershipInfo || {} }
      />
      <Spacer />
      <EarnDiamondWinRewardCard featureProducts={rewardsFeatureProduct || []} onClaim={onClaim}/>
      <Spacer />
      <ExclusiveWeeklyBonusCard weeklyBonus={weeklyBonus} />
      <Spacer />
      <PowerUpsCard data={powerUpData} />
      <Spacer />
      <TournamentFeeWaiverCard
        tournamentBenefitsEligibility={tournamentDetail.tournamentBenefitsEligibility ? tournamentDetail.tournamentBenefitsEligibility : {} }
        tournamentBenefits={tournamentDetail.tournamentBenefits ? tournamentDetail.tournamentBenefits : {}}
        tournamentFeesCashbackEarned={tournamentDetail.tournamentFeesCashbackEarned ? tournamentDetail.tournamentFeesCashbackEarned : 0}
      />
      <Spacer />
      <View style={styles.AllTearBenefitsButtonContainer}>
        <Button
          title={'View all tiers and benefits'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
          onPress={() => navigation.navigate('All Tiers')}
          // onPress={() => setTab('tiers')}
        />
      </View>
      <Spacer />
      <ExclusiveBenefitsCard benefits={exclusiveBenifits} />
      <View style={styles.AllTearBenefitsButtonContainer}>
        <Button
          title={'Terms & Condition'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
          onPress={() => navigation.navigate('Terms & Conditions')}
          // onPress={() => setTab('termsConditions')}
        />
      </View>
    </ScrollView>
  )
})
