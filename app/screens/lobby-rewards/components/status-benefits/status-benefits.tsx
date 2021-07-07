import React, { useEffect, useState } from "react"
import { View, ScrollView } from 'react-native'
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
import { useNavigation } from '@react-navigation/core'
import { useStores } from "@models"

export interface StatusBenefitsProps {
  setBalance: (balance) => void,
  setTab: (tab) => void
}

/**
 * Describe your component here
 */
export const StatusBenefits: React.FunctionComponent<StatusBenefitsProps> = observer((props) => {
  const { setBalance, setTab } = props

  const ScreenID = 'BaaziRewards'

  const navigation = useNavigation()

  const store = useStores()

  const { fetchRewardsStatusBenifitData, statusBenifitData } = store.MyRewardStore

  const [powerUpData, setPowerUpData] = useState({})
  const [membershipInfo, setMembershipInfo] = useState({})
  const [maintainanceInfo, setMaintainanceInfo] = useState({})
  const [nextLevelInfo, setNextLevelInfo] = useState({})
  const [exclusiveBenifits, setExclusiveBenifits] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const getStatusBenifitData = async () => {
    await fetchRewardsStatusBenifitData(ScreenID, { userId: 100 })
  }

  const getBenifitData = async() => {
    await setIsLoading(true)
    await getStatusBenifitData()
    setIsLoading(false)
  }

  useEffect(() => {
    (async() => await getBenifitData())()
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
      exclusiveBenefitsBottom
    } = data
    setPowerUpData(powerUps)
    setMembershipInfo({ currentLevel, name: `${firstName} ${lastName}` })
    setMaintainanceInfo(maintenance || {})
    setNextLevelInfo(nextLevel || {})
    setExclusiveBenifits(exclusiveBenefitsBottom || [])
    setBalance(diamondBalance)
  }

  useEffect(() => {
    if (statusBenifitData && statusBenifitData.data) {
      formatData(statusBenifitData.data)
    }
  }, [statusBenifitData])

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
      <LevelUpgradeMaintainanceCard
        nextLevelInfo={nextLevelInfo}
        maintainanceInfo={maintainanceInfo}
      />
      <EarnDiamondWinRewardCard />
      <ExclusiveWeeklyBonusCard />
      <PowerUpsCard data={powerUpData} />
      <TournamentFeeWaiverCard />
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
