import React, { useEffect, useRef, useState } from 'react'
import {
  CustomLottieView,
  CustomPressable,
  CustomText,
  CustomView,
  CustomLinearGradient,
  Icon,
  Tooltip,
  CustomShimmerPlaceholder,
  ShimmerType,
} from '@components'
import { makeStyles } from './missions-active-task-card.styles'
import { useTheme } from '@theme'
import CoinRupeeLottie from '../assets/coin-rupee.json'
import { MissionsProgressBar } from '../missions-progress-bar/missions-progress-bar'
import { translate } from '@translate'
import { useNavigation } from '@react-navigation/native'
import { useGameTableOpen } from '../../../screens/poker-tables/poker-table-main/utils/use-game-table-open'
import { ActivityIndicator } from 'react-native'
import { toolTipProps, DefaultGradientColors, MissionsTimerShimmerPlaceholderColors } from '@constants'
import { TimerService } from '@services'
import { useStores } from '@models'
import {
  getCountDownInDHMSFormat,
  COUNTDOWN_FORMAT,
  convertNumberToCommasKLC,
  trackEventCleverTap,
  TRACK_EVENTS,
  getTextHeight,
} from '@utils'

interface MissionsActiveTaskCardProps {
  id: number
  taskType: string
  endTime: string
  title: string
  rewardsAmount: number
  bigBlind: number
  rewardType: string
  targetValue: number
  currentProgress: number
  cashGameTypeId: number
  miniGamesTypeId: number
  description: string
  onActionComplete?: FunctionType
}

type toolTipContentType = 'default' | 'coin'

export const MissionsActiveTaskCard = (props: MissionsActiveTaskCardProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const [isLoading, setIsLoading] = useState(false)
  const { navigateToGameTable } = useGameTableOpen()
  const [countDown, setCountDown] = useState('')
  const store = useStores()
  const {
    id,
    taskType,
    endTime,
    title,
    rewardsAmount,
    bigBlind,
    targetValue,
    currentProgress,
    cashGameTypeId,
    onActionComplete,
    miniGamesTypeId,
    description,
    rewardType,
  } = props
  const timerKey = useRef(null)

  const getProgressPercentage = () => {
    const progress = (currentProgress / targetValue) * 100
    return Math.floor(progress)
  }

  const onTimerProgress = useRef(() => {
    if (endTime) {
      const timeRemaining = new Date(endTime).getTime() - new Date().getTime()
      if (timeRemaining > 0) {
        const time = getCountDownInDHMSFormat(timeRemaining, COUNTDOWN_FORMAT.HMS)
        setCountDown(time)
      } else {
        TimerService.removeListener(timerKey.current)
      }
    }
  }).current

  useEffect(() => {
    timerKey.current = TimerService.addListener(onTimerProgress, id)
    return () => {
      TimerService.removeListener(timerKey.current)
    }
  }, [endTime])

  const getHeight = () => {
    const height = getTextHeight(description, 50, 15)
    return height + 20
  }

  const onActionPress = async () => {
    setIsLoading(true)
    trackEventCleverTap(
      TRACK_EVENTS.MILESTONE_BUTTON_CLICKED,
      store.AuthStore,
      {
        milestone_name: title,
        task_level: taskType,
        screen_name: onActionComplete ? 'Daily Task UI' : 'Missions',
      },
      true,
    )
    if (taskType === 'ftd') {
      navigation.navigate('CashierAddCash')
    } else {
      await navigateToGameTable(cashGameTypeId, bigBlind, miniGamesTypeId)
    }
    setIsLoading(false)
    if (onActionComplete) onActionComplete()
  }

  const renderPopover = (type: toolTipContentType) => {
    return (
      <CustomView style={styles.ToolTipContentContainer}>
        <CustomText style={styles.ToolTipContent}>
          {type === 'coin' ? translate(rewardType === 'rcc' ? 'missions.rccText' : 'missions.rcbText') : description}
        </CustomText>
      </CustomView>
    )
  }
  return (
    <>
      <CustomView style={styles.Container}>
        <CustomView style={styles.CardHeader}>
          <Tooltip
            skipAndroidStatusBar={true}
            containerStyle={styles.DropDownContainer}
            backgroundColor={colors.palette.blue191}
            overlayColor={colors.palette.transparent}
            popover={renderPopover('default')}
            closeOnlyOnBackdropPress={true}
            height={getHeight()}
            width={toolTipProps.toolTipWidth}
          >
            <CustomText style={styles.TnCText}>{translate('missions.termsAndConditions')}</CustomText>
          </Tooltip>
          {countDown ? (
            <CustomText style={styles.EndsIn}>
              {`${translate('missions.endsIn')} - `}
              <CustomText style={[styles.EndsIn, styles.HighlightedText]}>{countDown}</CustomText>
            </CustomText>
          ) : (
            <CustomShimmerPlaceholder
              shimmerColors={MissionsTimerShimmerPlaceholderColors}
              shimmerType={ShimmerType.SHIMMER}
              count={1}
              style={styles.Shimmer}
            />
          )}
        </CustomView>
        <CustomView style={styles.CardMiddle}>
          <CustomText numberOfLines={2} style={styles.TaskTitle}>
            {title}
          </CustomText>
          {taskType !== 'ftd' ? (
            <CustomView style={styles.ProgressContainer}>
              <CustomView style={styles.ProgressBar}>
                <MissionsProgressBar progressPercentage={getProgressPercentage()} />
              </CustomView>
              <CustomView>
                <CustomText style={styles.Hands}>{`${currentProgress}/${targetValue}`}</CustomText>
              </CustomView>
            </CustomView>
          ) : null}
        </CustomView>
        <CustomLinearGradient angle={90} useAngle={true} style={styles.CardBottom} colors={DefaultGradientColors}>
          <CustomView style={styles.InnerContainer}>
            <CustomView style={styles.CoinLottie}>
              <CustomLottieView source={CoinRupeeLottie} autoPlay={true} loop={true} />
            </CustomView>
            <CustomView>
              <CustomText style={styles.EarnText}>{translate(taskType === 'ftd' ? 'missions.winTextFTD' : 'missions.winText')}</CustomText>
              <CustomView style={styles.InnerContainer}>
                <CustomText style={styles.Money}>{`\u20B9${convertNumberToCommasKLC(rewardsAmount)} `}</CustomText>
                <CustomText numberOfLines={1} style={[styles.Money, styles.MoneySmall]}>{`${translate(
                  rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`,
                )}`}</CustomText>
                <CustomView style={styles.ToolTipIcon}>
                  <Tooltip
                    skipAndroidStatusBar={true}
                    containerStyle={styles.DropDownContainer}
                    backgroundColor={colors.palette.blue191}
                    overlayColor={colors.palette.transparent}
                    popover={renderPopover('coin')}
                    closeOnlyOnBackdropPress={true}
                    height={toolTipProps.toolTipHeight}
                    width={toolTipProps.toolTipWidth}
                  >
                    <Icon name={'info-icon-small'} size={20} color={colors.palette.orange} />
                  </Tooltip>
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
          {isLoading ? (
            <CustomView style={styles.Button}>
              <ActivityIndicator size={'small'} color={colors.palette.white} />
            </CustomView>
          ) : (
            <CustomPressable onPress={onActionPress} style={styles.Button}>
              <CustomText style={styles.ButtonText}>
                {translate(taskType === 'ftd' ? 'missions.depositNow' : 'missions.playNow')}
              </CustomText>
            </CustomPressable>
          )}
        </CustomLinearGradient>
      </CustomView>
    </>
  )
}
