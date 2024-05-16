import React, { useEffect, useState, useRef, useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import {
  CustomImage,
  CustomImageBackground,
  CustomPressable, CustomFastText,
  CustomView, GenericErrorLottie,
  LoadProgress, ScreenHeader
} from '@components'
import { fixedToDecimal, images } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import { Shield } from '@services'
import { MissionsActiveTab, MissionsRewardsWonTab, MissionsFaqTab } from './components'
import { styles } from './missions.styles'

type MissionsTabID = 'active' | 'rewards' | 'faq'
const MissionsTabs: { id: MissionsTabID; label: string }[] = [
  {
    id: 'active',
    label: 'Active',
  },
  {
    id: 'rewards',
    label: 'Rewards Earned',
  },
  {
    id: 'faq',
    label: 'FAQs',
  },
]

type ShieldDeviceResultType = {
  device_intelligence?:
    {
      device_score?: number
    }
}
export const Missions = observer(() => {
  const { colors, isDark } = useTheme()
  const [activeTab, setActiveTab] = useState<MissionsTabID>('active')
  const [isLoading, setIsLoading] = useState(false)
  const store = useStores()
  const { rewardInfo = {}, minShieldScore } = store.MissionsStore.activeMissions
  const { totalEarnedCoins = 0 } = rewardInfo || {}
  const { isUserEligibleForMissions } = store.AppStateStore

  const getShieldScore = useRef(async () => {
    const result: ShieldDeviceResultType = await Shield.getShieldLatestDeviceResult()
    if (result) {
      const deviceScore = result?.device_intelligence?.device_score
      if (deviceScore !== undefined && deviceScore !== null && deviceScore < minShieldScore) {
        store.AppStateStore.setUserEligibilityForMissions(false)
      }
    }
  }).current

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.MissionsStore.fetchActiveMissions()
      await store.MissionsStore.fetchRewardsWonForMissions()
      getShieldScore()
      setIsLoading(false)
    })()
  }, [])

  if (!isUserEligibleForMissions) {
    return (
      <CustomView style={styles.NotEligibleContainer}>
        <ScreenHeader
          title={'Daily Tasks'}
          backButtonColor={isDark ? colors.palette.white : colors.palette.black}
          titleColor={isDark ? colors.palette.white : colors.palette.black}
          containerStyle={styles.Header}
        />
        <GenericErrorLottie
          detail={translate('missions.notEligible')}
          errorDetailStyle={styles.ErrorDetail}
          lottieSource={images['image_no_missions']}
          isLottie={false}
          isImage={true}
          info={translate('missions.notEligibleSecondaryText')}
          errorInfoStyle={styles.ErrorInfo}
        />
      </CustomView>
    )
  }

  const handlePress = useRef((item) => {
    setActiveTab(item)
  }).current

  const renderTabTitle = useCallback((item) => {
    const selected = item.id === activeTab
    return (
      <CustomPressable
        key={item.id}
        animated={false}
        onPress={() => handlePress(item.id)}
        style={[styles.Button, selected && styles.Active]}
      >
        <CustomFastText style={[styles.ButtonLabel, selected && styles.ActiveLabel]}>{item.label}</CustomFastText>
      </CustomPressable>
    )
  }, [activeTab])

  const renderActiveTab = useCallback(() => {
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
  }, [activeTab])

  return (
    <CustomView style={styles.Container}>
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          <CustomImageBackground resizeMode={'cover'} source={images['image_missions_screen_bg']} style={styles.ImageContainer}>
            <ScreenHeader title={'Daily Tasks'} containerStyle={styles.Header} />
            <CustomView style={styles.TotalReward}>
              <CustomView style={styles.RewardContainer}>
                <CustomImage source={images['image_missions_coins_icon']} style={styles.CashIcon} />
                <CustomFastText style={styles.Amount}>{`\u20B9${fixedToDecimal(totalEarnedCoins, 2, true, true)} `}</CustomFastText>
              </CustomView>
              <CustomFastText style={styles.EarnText}>{translate('missions.totalCashEarned')}</CustomFastText>
            </CustomView>
          </CustomImageBackground>
          <CustomView style={styles.Tabs}>{MissionsTabs.map(renderTabTitle)}</CustomView>
          <CustomView style={styles.Items}>{renderActiveTab()}</CustomView>
        </>
      )}
    </CustomView>
  )
})
