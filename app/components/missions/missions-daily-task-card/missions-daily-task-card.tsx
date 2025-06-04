import React, { useCallback, useState } from 'react'
import { CustomView, CustomFastText, CustomShadowedView, CustomLottieView, CustomTouchableOpacity, CustomText } from '@components'
import { styles } from './missions-daily-task-card.styles'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { useGameTableOpen } from '../../../screens/poker-tables/poker-table-main/utils/use-game-table-open'
import {
  convertNumberToCommasKLC,
  COUNTDOWN_FORMAT,
  Device,
  getCountDownInDHMSFormat,
  getDateDiffInMilliseconds,
  cooldownDaysCalculator,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { MISSIONS_NAVIGATION_TYPES, MISSIONS_REWARD_TYPES, MISSIONS_TASK_TYPES, MissionsTaskCardTimerShimmerColors } from '@constants'
import { ActivityIndicator } from 'react-native'
import { Lotties } from '@assets'
import { translate } from '@translate'
import { colors } from '@theme'
import { MissionsTimer, MissionsProgressBar } from './components'
import { getMissionsRewardText, getMissionsTaskConfig } from './missions-utils'

interface MissionCardProps {
  mission: Mission
  onActionComplete?: FunctionType
  showTimer: boolean
  isBirthdayMission?: boolean
  homeCard?: boolean
}

export interface Mission {
  id: number
  taskType: MISSIONS_TASK_TYPES
  endTime: string
  title: string
  rewardAmount: number
  rewardType: MISSIONS_REWARD_TYPES
  targetValue: number
  currentProgress: number
  coinType: number
  miniGameTypeId: number
  gameType: string
  tournamentTypeId: number
  description: string
  segmentKey: string
  stakesDetails: {
    bigBlinds: Array<string>
  }
  minBuyInAmount?: number
  minDeposit?: number
}

export const MissionsDailyTaskCard = (props: MissionCardProps) => {
  const { mission, onActionComplete, showTimer = true, isBirthdayMission = true, homeCard = false } = props
  const store = useStores()
  const navigation = useNavigation()
  const { navigateToGameTable } = useGameTableOpen()
  const [isLoading, setIsLoading] = useState(false)
  const {
    id,
    rewardType = '',
    endTime = '',
    title = '',
    description = '',
    segmentKey = '',
    rewardAmount = 0,
    taskType = '',
    coinType,
    miniGameTypeId,
    currentProgress = 0,
    targetValue = 0,
    gameType,
    tournamentTypeId,
    stakesDetails,
    minDeposit = 0
  } = mission || {}
  const missionType = taskType === MISSIONS_TASK_TYPES.GAME ? gameType : taskType
  const uptoText = (taskType === MISSIONS_TASK_TYPES.DEPOSIT || taskType === MISSIONS_TASK_TYPES.BIRTHDAY || isBirthdayMission) ? ' Upto' : ''
  const missionsTaskConfig = getMissionsTaskConfig(missionType) || {}
  const missionsRewardText = getMissionsRewardText(rewardType) + uptoText || ''
  const hideActionButton = !(missionsTaskConfig)
  const timeRemaining = new Date(endTime).getTime() - new Date().getTime()
  const noOfDays = cooldownDaysCalculator(endTime)
  const isShowTimer = noOfDays < 0 ? false : timeRemaining > 0
  const onActionPress = useCallback(async () => {
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_BUTTON_CLICKED,
      store.AuthStore,
      {
        milestone_name: title,
        task_level: taskType,
        screen_name: 'Home',
        is_birthday_mission: isBirthdayMission,
        segment_key: segmentKey
      },
      true
    )
    if (missionsTaskConfig?.navigationType === MISSIONS_NAVIGATION_TYPES.SCREEN) {
      navigation.navigate(missionsTaskConfig?.screenName)
    } else if (missionsTaskConfig?.navigationType === MISSIONS_NAVIGATION_TYPES.TABLE) {
      setIsLoading(true)
      await navigateToGameTable(coinType, +stakesDetails?.bigBlinds[0], miniGameTypeId, tournamentTypeId)
      setIsLoading(false)
    }
    onActionComplete?.()
  }, [id])

  return (
    <CustomShadowedView style={Device.isAndroid && styles.ShadowContainer}>
      <CustomView style={styles.Container}>
        <CustomShadowedView style={[Device.isAndroid && styles.ShadowContainer, styles.TopContainer]}>
          <CustomView style={styles.EndsInContainer}>
            <CustomView style={[styles.EndsInTextContainer, (isBirthdayMission || homeCard) && styles.BirthdayTextContainer]}>
              <CustomView style={styles.TimerBackground}/>
              {isShowTimer && showTimer
                ? (
                  <MissionsTimer
                    endTime={endTime}
                    timerId={id}
                    timerTextStyle={styles.EndsInText}
                    showShimmerPlaceholder={true}
                    shimmerPlaceholderColors={MissionsTaskCardTimerShimmerColors}
                    shimmerPlaceholderStyle={styles.Shimmer}
                  />
                )
                : isBirthdayMission
                  ? (
                    <CustomText style={styles.EndsInText}>
                      <CustomText style={styles.ExpiresText}>{'Expires in: '}</CustomText>
                      {parseInt(getCountDownInDHMSFormat(getDateDiffInMilliseconds(Date.now(), endTime), COUNTDOWN_FORMAT.D))}
                      {noOfDays === -1 ? ' day' : ' days'}
                    </CustomText>
                  )
                  : homeCard && isShowTimer
                    ? (
                      <CustomFastText style={styles.EndsInText}>
                        {getCountDownInDHMSFormat(timeRemaining, COUNTDOWN_FORMAT.hms)}
                      </CustomFastText>
                    )
                    : (
                      <CustomText style={styles.EndsInText}>
                        <CustomText style={styles.ExpiresText}>{'Expires in: '}</CustomText>
                        {parseInt(getCountDownInDHMSFormat(getDateDiffInMilliseconds(Date.now(), endTime), COUNTDOWN_FORMAT.D))}
                        {noOfDays === -1 ? ' day' : ' days'}
                      </CustomText>
                    )}
            </CustomView>
            <CustomView style={styles.RibbonBackground}>
              <CustomView style={styles.RibbonView} />
            </CustomView>
          </CustomView>
          <CustomFastText style={styles.TitleText} ellipsizeMode={'tail'} numberOfLines={2}>{title}</CustomFastText>
          {
            !missionsTaskConfig?.showProgress
              ? null
              : <MissionsProgressBar currentProgress={currentProgress} targetValue={targetValue} />
          }
        </CustomShadowedView>
        <CustomView style={styles.FooterContainer}>
          <CustomView style={styles.FooterSubContainer}>
            <CustomLottieView source={Lotties.CoinRupee} style={styles.CoinRupeeLottie} autoPlay={true} loop={true} />
            <CustomView style={styles.PrizeTextContainer}>
              <CustomFastText style={styles.PrizeLabelText}>{description}</CustomFastText>
              <CustomFastText style={styles.PrizeValueText}>
                {translate('common.rupee')}{convertNumberToCommasKLC(rewardAmount)}
              </CustomFastText>
            </CustomView>
          </CustomView>
          {
            hideActionButton
              ? null
              : (
                <CustomTouchableOpacity style={styles.ActionButton} onPress={onActionPress}>
                  <CustomFastText style={styles.ActionButtonText}>{missionsTaskConfig?.buttonText}</CustomFastText>
                  {isLoading
                    ? (
                      <CustomView style={styles.ActionButtonLoader}>
                        <ActivityIndicator size={'small'} color={colors.palette.white} />
                      </CustomView>
                    )
                    : null}
                </CustomTouchableOpacity>
              )
          }
        </CustomView>
      </CustomView>
    </CustomShadowedView>
  )
}
