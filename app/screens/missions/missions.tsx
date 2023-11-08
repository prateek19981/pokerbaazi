import React, { useEffect, useState } from 'react'
import { makeStyles } from './missions.styles'
import {
  CustomImageBackground,
  ScreenHeader,
  CustomView,
  CustomText,
  CustomImage,
  CustomPressable, LoadProgress, GenericErrorLottie,
} from '@components'
import { images, fixedToDecimal, Device, Logger } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { MissionsRewardsWonTab } from './missions-tabs/missions-rewards-won-tab/missions-rewards-won-tab'
import { MissionsActiveTab } from './missions-tabs/missions-active-tab/missions-active-tab'
import { MissionsFaqTab } from './missions-tabs/missions-faq-tab/missions-faq-tab'
import { useStores } from '@models'
import { Shield } from '@services'
import {
  MissionsTotalEarnedRewardCard
} from '../../components/missions/missions-total-earned-reward-card/missions-total-earned-reward-card'
import { observer } from 'mobx-react-lite'

type MissionsTabID = 'active' | 'rewards' | 'faq'

const MissionsTabs : {id: MissionsTabID, label: string}[] = [{
  id: 'active',
  label: 'Active'
}, {
  id: 'rewards',
  label: 'Rewards Earned'
}, {
  id: 'faq',
  label: 'FAQs'
}]

export const Missions = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [activeTab, setActiveTab] = useState<MissionsTabID>('active')
  const [isLoading, setIsLoading] = useState(false)

  const store = useStores()
  const { rewardInfo = {}, minShieldScore } = store.MissionsStore.activeMissions
  const { totalEarnedCoins = 0 } = rewardInfo || {}
  const { isUserEligibleForMissions } = store.AppStateStore

  const onSuccess = (result : any) => {
    if (result) {
      const response: any = Device.isAndroid ? JSON.parse(result) : result
      const deviceScore = response?.device_intelligence?.device_score
      if (deviceScore !== undefined && deviceScore !== null && deviceScore < minShieldScore) {
        store.AppStateStore.setUserEligibilityForMissions(false)
      }
    }
  }

  const onError = (error : any) => {
    Logger.log(`ShieldModule: getShieldLatestDeviceScore ${error} `)
  }

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.MissionsStore.fetchActiveMissions()
      await store.MissionsStore.fetchRewardsWonForMissions()
      await Shield.getShieldLatestDeviceResult(onSuccess, onError)
      setIsLoading(false)
    })()
  }, [])

  if (!isUserEligibleForMissions) {
    return (
      <CustomView style={styles.NotEligibleContainer}>
        <ScreenHeader title={"Missions"} backButtonColor={isDark ? colors.palette.white : colors.palette.black} titleColor={isDark ? colors.palette.white : colors.palette.black} containerStyle={styles.Header} />
        <GenericErrorLottie
          detail={translate("missions.notEligible")}
          errorDetailStyle={styles.ErrorDetail}
          lottieSource={images['image_no_missions']}
          isLottie={false}
          isImage={true}
          info={translate("missions.notEligibleSecondaryText")}
          errorInfoStyle={styles.ErrorInfo}
        />
      </CustomView>
    )
  }

  const handlePress = (item) => {
    setActiveTab(item)
  }

  const renderTabTitle = (item) => {
    const selected = item.id === activeTab

    return (
      <CustomPressable key={item.id} animated={false} onPress={() => handlePress(item.id)} style={[styles.Button, selected && styles.Active]}>
        <CustomText style={[styles.ButtonLabel, selected && styles.ActiveLabel]}>{item.label}</CustomText>
      </CustomPressable>)
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'active':
        return <MissionsActiveTab />
      case 'rewards':
        return <MissionsRewardsWonTab />
      case 'faq':
        return <MissionsFaqTab />
      default:
        return <></>
    }
  }

  return (
      <CustomView style={styles.Container}>
            {
              isLoading ? <LoadProgress visible /> : (
                <>
                  <CustomImageBackground resizeMode={'cover'} source={images['image_missions_screen_bg']} style={styles.ImageContainer}>
                    <ScreenHeader title={"Missions"} containerStyle={styles.Header} />
                    <CustomView style={styles.TotalReward}>
                      <CustomView style={styles.RewardContainer}>
                        <CustomImage source={images['image_missions_coins_icon']} style={styles.CashIcon}/>
                        <CustomText style={styles.Amount}>{`\u20B9${fixedToDecimal(totalEarnedCoins, 2, true, true)} `}</CustomText>
                      </CustomView>
                      <CustomText style={styles.EarnText}>{translate("missions.totalCashEarned")}</CustomText>
                    </CustomView>
                  </CustomImageBackground>
                  <MissionsTotalEarnedRewardCard cardVariant={'missions'} />
                  <CustomView style={styles.Tabs}>
                    {
                      MissionsTabs.map(renderTabTitle)
                    }
                  </CustomView>
                  <CustomView style={styles.Items}>
                    {
                      renderActiveTab()
                    }
                  </CustomView>
                </>
              )
            }
      </CustomView>
  )
})
