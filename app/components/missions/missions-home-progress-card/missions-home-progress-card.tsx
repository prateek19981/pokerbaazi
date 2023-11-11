import React, { useRef, useState } from 'react'
import { CustomView, CustomText, CustomLinearGradient, CustomPressable, CustomLottieView, Icon, CircularProgress, Tooltip } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './missions-home-progress-card.styles'
import { translate } from '@translate'
import CoinRupeeLottie from '../assets/coin-rupee.json'
import { useNavigation } from '@react-navigation/native'
import { ActivityIndicator } from 'react-native'
import { useGameTableOpen } from '../../../screens/poker-tables/poker-table-main/utils/use-game-table-open'
import { useStores } from '@models'
import { toolTipProps, DefaultGradientColors } from '@constants'
import { observer } from 'mobx-react-lite'
import { MissionsTotalEarnedRewardCard } from '../missions-total-earned-reward-card/missions-total-earned-reward-card'
import { DATE_FORMAT, formatDate } from '@baazi-games/js-common-utils'
import { TRACK_EVENTS, trackEventCleverTap, getTextHeight } from '@utils'

type toolTipContentType = 'default' | 'coin'

export const MissionsHomeProgressCard = observer(() => {
  const store = useStores()
  const { activeMissions } = store.MissionsStore
  const missions = activeMissions?.missions
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const circleRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const { navigateToGameTable } = useGameTableOpen()
  const { isPersonalisedTargetAvailable } = store.UserStore
  const { isUserEligibleForMissions } = store.AppStateStore
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}

  if (!missionsEnabled || isPersonalisedTargetAvailable || !isUserEligibleForMissions) {
    return <></>
  } else if (!missions?.length) {
    return <MissionsTotalEarnedRewardCard cardVariant={'home'} />
  }
  const { rewardType = '', endTime = '', title = '', rewardsAmount = 0, taskType = '', description = '', cashGameTypeId, bigBlind, miniGamesTypeId, currentProgress = 0, targetValue = 0 } = missions?.[0] || {}

  const navigateToMissionsScreen = () => {
    navigation.navigate('Missions')
  }

  const onActionPress = async () => {
    setIsLoading(true)
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_BUTTON_CLICKED, store.AuthStore, {
      milestone_name: title,
      task_level: taskType,
      screen_name: 'Home'
    }, true)
    if (taskType === 'ftd') {
      navigation.navigate('CashierAddCash')
    } else {
      await navigateToGameTable(cashGameTypeId, bigBlind, miniGamesTypeId)
    }
    setIsLoading(false)
  }

  const animateProgress = (progress: number) => {
    if (progress && progress > 0 && progress <= 100) {
      circleRef?.current?.animate(+progress)
    } else {
      circleRef?.current?.animate(0.00001)
    }
  }

  const getHeight = () => {
    const height = getTextHeight(description, 50, 15)
    return height + 20
  }

  const getProgressPercentage = () => {
    if (targetValue !== 0) {
      const progress = (currentProgress / targetValue) * 100
      // Added a setTimeout here to enable Progress ring update during State Transition of Component
      setTimeout(() => {
        animateProgress(+progress)
      }, 100)
      return Math.floor(+progress)
    }
    return 0
  }

  const renderPopover = (type : toolTipContentType) => {
    return (
      <CustomView style={styles.ToolTipContentContainer} >
        <CustomText style={styles.ToolTipContent}>{type === 'coin' ? translate(rewardType === 'rcc' ? "missions.rccText" : "missions.rcbText") : description}</CustomText>
      </CustomView>
    )
  }

  return (
    <>
        <CustomView style={styles.Container}>
          <CustomLinearGradient angle={-90} useAngle={true} style={styles.DateTimeContainer} colors={DefaultGradientColors}>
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
            <CustomText style={styles.TnCText}>{ translate("missions.termsAndConditions")}</CustomText>
            </Tooltip>
            <CustomText style={styles.EndsIn}>{`${translate("missions.endsOn")} - `}
              <CustomText style={[styles.EndsIn, styles.HighlightedText]}>{formatDate(endTime, DATE_FORMAT.DD_MM_YYYY_hh_mm_A)}</CustomText>
            </CustomText>
          </CustomLinearGradient>
          <CustomView style={styles.TitleAndProgressContainer}>
            <CustomView style={styles.ProgressContainer}>
               <CircularProgress
                ref={circleRef}
                size={19}
                width={2}
                maxValue={100}
                style={styles.CircularProgress}
                tintColor={colors.palette.orange7F}
                backgroundColor={colors.palette.yellow52C}
                defaultDuration={0}
               />
              <CustomText style={styles.Progress}>{`${getProgressPercentage()}%`}</CustomText>
            </CustomView>
            <CustomView style={styles.TitleContainer}>
              <CustomText style={styles.Title} numberOfLines={2}>{title}</CustomText>
            </CustomView>
            {
              isLoading ? (
                <CustomView style={styles.Button}>
                  <ActivityIndicator size={'small'} color={colors.palette.white} />
                </CustomView>
              ) : (
                <CustomPressable onPress={onActionPress} style={styles.Button}>
                  <CustomText style={styles.ButtonText}>{translate(taskType === 'ftd' ? "missions.depositNow" : "missions.playNow")}</CustomText>
                </CustomPressable>
              )
            }
          </CustomView>
          <CustomLinearGradient angle={90} useAngle={true} style={styles.PrizeAndLottieContainer} colors={DefaultGradientColors}>
            <CustomView style={styles.InnerContainer}>
              <CustomView style={styles.CoinLottie}>
                <CustomLottieView source={CoinRupeeLottie} autoPlay={true} loop={true} />
              </CustomView>
              <CustomView style={styles.EarnedMoney}>
                <CustomText style={styles.Money}>{`${translate(taskType === 'ftd' ? `missions.winTextFTD` : `missions.winText`)} \u20B9${rewardsAmount} `}</CustomText>
                <CustomText style={styles.Money}>{`${translate(rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`)}`}</CustomText>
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
                <Icon name={'info-icon-small'} size={16} color={colors.palette.orange}/>
                </Tooltip>
              </CustomView>
            </CustomView>
            <CustomPressable onPress={navigateToMissionsScreen} style={styles.ViewAllButton}>
              <CustomText style={styles.Text}>{translate("missions.viewAll")}</CustomText>
              <Icon style={styles.ArrowIcon} name={'arrow-up'} size={16} color={colors.palette.white}/>
            </CustomPressable>
          </CustomLinearGradient>
        </CustomView>
      </>
  )
})
