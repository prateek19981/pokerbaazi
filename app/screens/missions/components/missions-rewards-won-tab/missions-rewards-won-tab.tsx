import React, { useRef, memo, useCallback, useState } from 'react'
import {
  CustomFastText,
  CustomView,
  CustomFlatList,
  GenericErrorLottie,
  CustomShadowedView,
  CustomTouchableOpacity, MissionsDailyTaskCard,
} from '@components'
import { styles } from './missions-rewards-won-tab.styles'
import { useStores } from '@models'
import { DATE_FORMAT, formatDate, Device, images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'
import { SVGS } from '@assets'
import Clipboard from '@react-native-community/clipboard'
import { getMissionsRewardText } from '../../../../components/missions/missions-daily-task-card/missions-utils'

interface MissionsRewardsWonItem {
  creditDate: string,
  referenceNo: string,
  title: string,
  rewardType: string,
  rewardAmount: number,
}

const MissionRewardsWonItem = memo((props: MissionsRewardsWonItem) => {
  const { creditDate = '', referenceNo = '', title = '', rewardType, rewardAmount = 0 } = props
  const [isCopied, setCopied] = useState(false)
  const timer = useRef(null)

  const onPressReferenceNumberCopy = () => {
    if (timer.current) {
      clearTimeout(timer.current)
    }
    Clipboard.setString(String(referenceNo))
    setCopied(true)
    timer.current = setTimeout(() => {
      setCopied(false)
    }, 3000)
  }

  return (
    <CustomShadowedView style={Device.isAndroid && styles.ShadowContainer}>
      <CustomView style={styles.Container}>
        <CustomView style={styles.TopContainer}>
          <CustomView style={styles.TitleContainer}>
            <CustomFastText numberOfLines={2} ellipsizeMode={'tail'} style={styles.Title}>{title}</CustomFastText>
            <CustomFastText style={styles.Date}>{formatDate(creditDate, DATE_FORMAT.MMM_D_YYYY_HH_MM_AMPM)}</CustomFastText>
          </CustomView>
          <CustomView style={styles.RewardContainer}>
            <CustomFastText style={styles.Amount}>{`+ \u20B9${rewardAmount}`}</CustomFastText>
            <CustomFastText style={styles.RewardType}>{getMissionsRewardText(rewardType)}</CustomFastText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.BottomContainer}>
          <CustomFastText style={styles.RefText}>{`Ref No. `}
            <CustomFastText style={styles.RefNo}>{referenceNo}</CustomFastText>
          </CustomFastText>

          <CustomTouchableOpacity activeOpacity={1} onPress={onPressReferenceNumberCopy} style={styles.CopyButtonContainer}>
            {isCopied && <CustomFastText style={styles.CopiedText}>{'COPIED '}</CustomFastText> }
            <CustomView style={styles.CopyIcon}>
              <SVGS.CopyIcon color={isCopied ? colors.palette.primaryColor : colors.palette.gre7A7} />
            </CustomView>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </CustomShadowedView>
  )
})

export const MissionsRewardsWonTab = () => {
  const store = useStores()
  const { rewardsWon = {}, missionsCount = 0, activeMissions = {} } = store.MissionsStore
  const { missions = [] } = activeMissions
  const earnedRewards = rewardsWon.earnedRewards
  const navigation = useNavigation()

  const hasActiveMission = missionsCount > 0

  const keyExtractor = (item: MissionsRewardsWonItem, index: number) => `missions-reward-item-${item.title}-${index}`
  const onPressActionButton = useRef(() => navigation.navigate('HomeCashGames')).current

  const renderItem = useCallback(({ item, index }) => {
    return (
      <MissionRewardsWonItem key={index} creditDate={item.creditDate}
        referenceNo={item.referenceNo}
        title={item.title}
        rewardType={item.rewardType}
        rewardAmount={item.rewardAmount}
      />
    )
  }, [])

  const EmptyComponent = () => useRef((
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        containerStyle={styles.LottieContainer}
        detail={translate(hasActiveMission ? "missions.noRewardsEarnedSecondary" : "missions.noRewardsEarned")}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
        actionText={!hasActiveMission && translate("missions.playNow")}
        actionTextStyle={styles.ButtonTextStyle}
        buttonStyle={styles.ButtonStyle}
        onPress={onPressActionButton}
      />
      { hasActiveMission && <MissionsDailyTaskCard mission={missions[0]} showTimer={true} />}
    </CustomView>
  )).current

  return (
    <CustomFlatList
      contentContainerStyle={styles.PaddingBottom}
      data={earnedRewards}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyComponent}
    />
  )
}
