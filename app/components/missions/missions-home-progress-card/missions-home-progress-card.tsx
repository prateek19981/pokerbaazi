import React, { ReactElement, useCallback, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/core'

import { CustomLottieView, CustomShadowedView, CustomFastText, CustomTouchable, CustomTouchableOpacity, CustomView } from '@components'
import { convertNumberToCommasKLC, COUNTDOWN_FORMAT, Device, getCountDownInDHMSFormat, getDateDiffInMilliseconds, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { useStores } from '@models'
import { Lotties } from '@assets'

import { useGameTableOpen } from '../../../screens/poker-tables/poker-table-main/utils/use-game-table-open'

import { styles } from './missions-home-progress-card.styles'
import { MISSIONS_TASK_TYPES } from '@constants'

const TASK_TYPE = {
  FTD: 'ftd',
  HAND: 'hand',
}

interface MissionsHomeProgressCardProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement
  PlotlineWidgetBottom: ReactElement
}

interface MissionCardProps {
  mission: ObjectType
  onActionComplete?: FunctionType
}

export const MissionDailyTaskCard = ({ mission, onActionComplete }: MissionCardProps) => {

  const store = useStores()
  const navigation = useNavigation()
  const { navigateToGameTable } = useGameTableOpen()

  const [isLoading, setIsLoading] = useState(false)

  const {
    rewardType = '',
    endTime = '',
    title = '',
    rewardsAmount = 0,
    taskType = '',
    cashGameTypeId,
    bigBlind,
    miniGamesTypeId,
    currentProgress = 0,
    targetValue = 0,
  } = mission || {}

  const isFTD = taskType === TASK_TYPE.FTD
  const hideActionButton = taskType !== TASK_TYPE.HAND && !isFTD

  const onCardPress = useRef(() => navigation.navigate('Missions')).current

  const onActionPress = useCallback(async () => {
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_BUTTON_CLICKED,
      store.AuthStore,
      {
        milestone_name: title,
        task_level: taskType,
        screen_name: 'Home',
      },
      true,
    )
    if (isFTD) {
      navigation.navigate('CashierAddCash')
    } else if (taskType === MISSIONS_TASK_TYPES.HAND) {
      setIsLoading(true)
      await navigateToGameTable(cashGameTypeId, bigBlind, miniGamesTypeId)
      setIsLoading(false)
    }
    onActionComplete?.()
  }, [isFTD, cashGameTypeId, bigBlind, miniGamesTypeId])

  const { progressPercentage, progressPercentageFill } = useMemo(() => {
    const result = {
      progressPercentage: 0,
      progressPercentageFill: '0%'
    }
    if (targetValue) {
      result.progressPercentage = Math.floor(+(currentProgress / targetValue) * 100)
      result.progressPercentageFill = `${result.progressPercentage - result.progressPercentage * 0.1}%`
    }
    return result
  }, [currentProgress, targetValue])

  return (
    <CustomShadowedView style={Device.isAndroid && styles.ShadowContainer}>
      <CustomTouchable style={styles.Container} onPress={onCardPress} animated={false}>
        <View style={styles.EndsInContainer}>
          <View style={styles.EndsInTextContainer}>
            <CustomFastText style={styles.EndsInText}>{getCountDownInDHMSFormat(getDateDiffInMilliseconds(Date.now(), endTime), COUNTDOWN_FORMAT.hm)}</CustomFastText>
          </View>
          <View style={styles.RibbonBackground}>
            <View style={styles.RibbonView} />
          </View>
        </View>
        <CustomFastText style={styles.TitleText} numberOfLines={2}>{title}</CustomFastText>
        {
          isFTD ? null : (
            <View style={styles.ProgressContainer}>
              <View style={styles.ProgressBarContainer}>
                <View style={styles.ProgressBar}>
                <View style={[styles.ProgressBarFill, { width: progressPercentageFill }]}/>
                </View>
                <View style={[styles.ProgressTextContainer, { start: progressPercentageFill }]}>
                  <CustomFastText style={styles.ProgressText}>{progressPercentage}%</CustomFastText>
                </View>
              </View>
              <CustomFastText style={styles.MissionProgressText}>{currentProgress}/{targetValue}</CustomFastText>
            </View>
          )
        }

        <View style={styles.FooterContainer}>
          <View style={styles.FooterSubContainer}>
            <CustomLottieView source={Lotties.CoinRupee} style={styles.CoinRupeeLottie} autoPlay={true} loop={true} />
            <View>
              <CustomFastText style={styles.PrizeLabelText}>
                {`${translate(isFTD ? `missions.getTextFTD` : `missions.getText`)}`}
                {` ${translate(rewardType === 'rcb' ? `missions.realCash` : `missions.${rewardType}`)}`}
              </CustomFastText>
              <CustomFastText style={styles.PrizeValueText}>
                {translate('common.rupee')}{convertNumberToCommasKLC(rewardsAmount)}
              </CustomFastText>
            </View>
          </View>
          {
            hideActionButton ? null : (
              <CustomTouchableOpacity style={styles.ActionButton} onPress={onActionPress}>
                <CustomFastText style={styles.ActionButtonText}>
                  {translate(isFTD ? 'missions.depositNow' : 'missions.playNow')}
                </CustomFastText>
                {isLoading ? (
                  <CustomView style={styles.ActionButtonLoader}>
                    <ActivityIndicator size={'small'} color={colors.palette.white} />
                  </CustomView>
                ) : null}
              </CustomTouchableOpacity>
            )
          }
        </View>
      </CustomTouchable>
    </CustomShadowedView>
  )
}

export const MissionsHomeProgressCard = observer((props: MissionsHomeProgressCardProps) => {

  const { HeaderComponent, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props

  const store = useStores()
  const { activeMissions, isMissionEnabledForUser } = store.MissionsStore
  const missions = activeMissions?.missions || []

  if (!isMissionEnabledForUser || !missions.length) {
    return null
  }

  return (
    <>
      {PlotlineWidgetTop}
      <View style={containerStyle}>
        {HeaderComponent}
        <MissionDailyTaskCard mission={missions[0]}/>
      </View>
      {PlotlineWidgetBottom}
    </>
  )
})
