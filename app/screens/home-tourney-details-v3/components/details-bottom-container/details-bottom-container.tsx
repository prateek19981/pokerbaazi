import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  DEFAULT_FT_FEATURES,
  DEFAULT_META_DATA,
  IBlindStructureData,
  IClubbedPrizeListData,
  IDynamicLobbyData,
  TOURNAMENT_TYPE_MAP
} from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, onPressInfo } from '@components'
import { COIN_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, getFormattedPrize } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useCallback, useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { getBreakDetails, getRebuyLevel, getRunTimeValues, IDetailsBottomRowObject } from '../../utils/helper'
import { makeStyles } from './details-bottom-container.styles'
import { useStores } from '@models'

const RUN_TIME_MODAL_ID = 'RUN_TIME_MODAL'
const QUALIFYING_STACK_MODAL_ID = 'QUALIFYING_STACK_MODAL_ID'

interface IDetailsBottomContainerProps {
  tourneyDetails: TTourneyDetailsV2Type
  showBubbleProtectionModal: () => void
  showBlindsRollbackModal: () => void
  showFTBreakModal: () => void
}

export const DetailsBottomContainer: FC<IDetailsBottomContainerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const messageConfig = store.AppStaticConfigStore.messageConfig

  const { tourneyDetails, showBubbleProtectionModal, showBlindsRollbackModal, showFTBreakModal } = props

  const stakeDetails: IBlindStructureData[] = useMemo(
    () => (tourneyDetails?.stakeDetails || []) as IBlindStructureData[],
    [tourneyDetails?.stakeDetails]
  )

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA
  const {
    tournamentStatus = 0,
    currentBlindLevel = DEFAULT_BLIND_LEVEL,
    rebuyFinishLevel = 0,
    lateRegisterFinishLevel = 0,
    blindLevelIncrementTime = 1,
    nextBreakInSeconds = 0,
    startingStack = 0,
    numberOfSeats = 0,
    tournamentMinPlayers = 0,
    firstPrizeAmount = 0,
    firstPrizeCoinTypeId = 1,
    isTournamentPrizePoolOverlay = false,
    prizePoolAdjustmentAmount = 0,
    metaData = DEFAULT_META_DATA,
    isBubbleProtectionAllowed = false,
    prizeType,
    tournamentTypeId,
    isMultiDay = false,
    isFinalDay = false,
    multiDayType = 0,
    finalLevelBlinds,
    averageStack,
    finalTableFeatures = DEFAULT_FT_FEATURES
  } = dynamicLobbyData

  const isMultiDayFinalTourney = isMultiDay && isFinalDay
  const isMultiDayChild = isMultiDay && !isFinalDay
  const isPSL = tournamentTypeId === TOURNAMENT_TYPE_MAP.PSL_FREEZEOUT
  const clubbedPrizeList: IClubbedPrizeListData[] = tourneyDetails?.clubbedPrizeList?.length
    ? (tourneyDetails.clubbedPrizeList as IClubbedPrizeListData[])
    : ([] as IClubbedPrizeListData[])

  const currentBigBlind: number = useMemo((): number => {
    if (currentBlindLevel?.bigBlind) {
      return currentBlindLevel?.bigBlind
    }
    return stakeDetails[0]?.bigBlind || 0
  }, [currentBlindLevel?.bigBlind, stakeDetails])
  const startingStackBB = useMemo(
    () => (startingStack > 0 && currentBigBlind ? Math.round(startingStack / currentBigBlind) || 0 : -1),
    [currentBigBlind, startingStack]
  )
  const startingStackFormatted = useMemo(
    () => (startingStack ? convertNumberToCommasKLC(startingStack, true, false, true) : '-'),
    [startingStack]
  )

  const averageStackFormatted = useMemo(
    () => (averageStack ? `${convertNumberToCommasKLC(averageStack, true, false, true)}` : '-'),
    [averageStack]
  )

  const averageStackBB = useMemo(
    () => (averageStack > 0 && currentBigBlind ? Math.round(averageStack / currentBigBlind) || 0 : -1),
    [currentBigBlind, averageStack]
  )

  const rowContents: IDetailsBottomRowObject[] = [
    {
      value: !(isFinalDay && isMultiDay) ? `${startingStackFormatted}` : averageStackFormatted,
      valueSecondary: [
        TOURNEY_LIST_STATUS.ANNOUNCED,
        TOURNEY_LIST_STATUS.REGISTERING,
        TOURNEY_LIST_STATUS.LATE_REG,
        TOURNEY_LIST_STATUS.SEATING
      ].includes(tournamentStatus)
        ? startingStackBB >= 0
          ? `${!(isFinalDay && isMultiDay) ? startingStackBB : averageStackBB}`
          : ''
        : '',
      valueSecondaryBB: startingStackBB >= 0,
      label: !(isFinalDay && isMultiDay) ? 'Starting Stack' : 'Avg. Stack'
    },
    {
      value: `${blindLevelIncrementTime} min`,
      label: 'Blind Level'
    }
  ]

  if (isBubbleProtectionAllowed) {
    rowContents.push({
      value: 'Available For Early Birds',
      label: 'Bubble Protection',
      showInfoIcon: true,
      onInfoIconPress: showBubbleProtectionModal
    })
  }

  if (isMultiDayChild && finalLevelBlinds.level) {
    rowContents.push({
      label: 'Qualifiers Ends at',
      value: `End of Level ${finalLevelBlinds.level}${finalLevelBlinds.smallBlind && finalLevelBlinds.bigBlind ? ` (${convertNumberToCommasKLC(finalLevelBlinds.smallBlind, true, false, true)}/${convertNumberToCommasKLC(finalLevelBlinds.bigBlind, true, false, true)})` : ''}`
    })
  }

  if (!isPSL && isTournamentPrizePoolOverlay && prizePoolAdjustmentAmount && prizePoolAdjustmentAmount > 0) {
    rowContents.push({
      value: `₹${convertNumberToCommasKLC(prizePoolAdjustmentAmount, true, true, true)}`,
      label: 'Overlay'
    })
  }

  const QualifyingStackModal = useCallback(() => (
    <CustomView style={styles.QualifyingStackModalContainer}>
      <CustomText style={styles.QualifyingStackModalText}>
        {multiDayType === 1
          ? messageConfig?.tourney?.multidayDayType1
          : multiDayType === 2 ? messageConfig?.tourney?.multidayDayType2 : ''}
      </CustomText>
    </CustomView>
  ), [multiDayType])

  const showQualifyingStackModal = useCallback(() => {
    onPressInfo(QualifyingStackModal, false, multiDayType === 1 ? 'Highest Stack' : multiDayType === 2 ? 'Stack Accumulator' : '', QUALIFYING_STACK_MODAL_ID)
  }, [isMultiDay, multiDayType])

  if (isMultiDayChild && [1, 2].includes(multiDayType)) {
    rowContents.push({
      label: 'Qualifying Stack',
      showInfoIcon: true,
      value: multiDayType === 1 ? 'Highest Stack' : multiDayType === 2 ? 'Stack Accumulator' : '',
      onInfoIconPress: showQualifyingStackModal
    })
  }

  if (lateRegisterFinishLevel === rebuyFinishLevel && !isMultiDayFinalTourney) {
    const { sb: lateRegLevelSB, bb: lateRegLevelBB } = getRebuyLevel(lateRegisterFinishLevel, stakeDetails)
    rowContents.push({
      value: lateRegisterFinishLevel ? `End of Level ${lateRegisterFinishLevel}` : 'Not Available',
      valueSecondary: lateRegisterFinishLevel ? `${lateRegLevelSB}/${lateRegLevelBB}` : '',
      label: 'Late Reg/Re-Entries'
    })
  } else if (!isMultiDayFinalTourney) {
    const { sb: lateRegLevelSB, bb: lateRegLevelBB } = getRebuyLevel(lateRegisterFinishLevel, stakeDetails)
    rowContents.push({
      value: lateRegisterFinishLevel ? `End of Level ${lateRegisterFinishLevel}` : 'Not Available',
      valueSecondary: lateRegisterFinishLevel ? `${lateRegLevelSB}/${lateRegLevelBB}` : '',
      label: 'Late Registration'
    })

    const { sb: rebuyLevelSB, bb: rebuyLevelBB } = getRebuyLevel(rebuyFinishLevel, stakeDetails)
    rowContents.push({
      value: rebuyFinishLevel ? `End of Level ${rebuyFinishLevel}` : 'Not Available',
      valueSecondary: rebuyFinishLevel ? `${rebuyLevelSB}/${rebuyLevelBB}` : '',
      label: 'Re-Entries'
    })
  }

  if ((firstPrizeCoinTypeId === COIN_TYPE.TICKET || firstPrizeAmount) && !isMultiDayChild) {
    rowContents.push({
      value: firstPrizeCoinTypeId === COIN_TYPE.TICKET ? 'Ticket' : getFormattedPrize(firstPrizeAmount, prizeType, true),
      label: 'First Prize'
    })
  }

  const runTimeValues: IDetailsBottomRowObject[] = getRunTimeValues(metaData)

  const RunTimeModal = useCallback((): JSX.Element | null => {
    if (runTimeValues?.length > 1) {
      return (
        <View style={styles.RunTimeModalContainer}>
          {runTimeValues?.map((runTimeValue) => (
            <View style={styles.RunTimeModalRowContainer} key={runTimeValue.label}>
              <View style={styles.LabelContainer}>
                <CustomFastText style={styles.Label}>{runTimeValue.label}</CustomFastText>
              </View>
              <View style={styles.RunTimeModalRowValue}>
                <CustomFastText style={styles.Value}>{runTimeValue.value}
                </CustomFastText>
              </View>
            </View>
          ))}
        </View>
      )
    }
    return null
  }, [runTimeValues])

  const showRunTimeModal = useCallback((): void => {
    if (runTimeValues?.length > 1) {
      onPressInfo(RunTimeModal, false, 'Tournament Run Time', RUN_TIME_MODAL_ID)
    }
  }, [RunTimeModal, runTimeValues?.length])

  if (runTimeValues?.length && runTimeValues[0]?.label) {
    rowContents.push({
      onInfoIconPress: runTimeValues.length > 1 ? showRunTimeModal : undefined,
      showInfoIcon: runTimeValues.length > 1,
      value: runTimeValues[0].value,
      label: runTimeValues[0].label
    })
  }

  if (
    !isPSL && !isMultiDayChild &&
    clubbedPrizeList?.length &&
    (clubbedPrizeList[clubbedPrizeList.length - 1]?.isPrizeTicket || clubbedPrizeList[clubbedPrizeList.length - 1]?.amount)
  ) {
    rowContents.push({
      value: clubbedPrizeList[clubbedPrizeList.length - 1].isPrizeTicket
        ? 'Ticket'
        : `₹${convertNumberToCommasKLC(clubbedPrizeList[clubbedPrizeList.length - 1].amount, true, true, true)}`,
      label: 'Minimum Cash'
    })
  }

  if (finalTableFeatures?.blindsUpdate?.isEnabled) {
    rowContents.push({
      value: 'Yes',
      label: 'Final Table Blind Rollback',
      showInfoIcon: true,
      onInfoIconPress: showBlindsRollbackModal
    })
  }

  if (finalTableFeatures?.ftBreak?.isEnabled && finalTableFeatures?.ftBreak?.duration) {
    const minutes = Math.floor(finalTableFeatures.ftBreak.duration / 60)
    if (minutes) {
      const ftBreakValue = `Yes (${minutes ? `${minutes} min${minutes > 1 ? 's' : ''}` : ''})`
      rowContents.push({
        value: ftBreakValue,
        label: 'Final Table Break',
        showInfoIcon: true,
        onInfoIconPress: showFTBreakModal
      })
    }
  }

  if (tournamentMinPlayers) {
    rowContents.push({
      value: `${tournamentMinPlayers}`,
      label: 'Minimum Players'
    })
  }

  if (numberOfSeats) {
    rowContents.push({
      value: `${numberOfSeats}-Max`,
      label: 'Players Per Table'
    })
  }

  if (tournamentStatus !== TOURNEY_LIST_STATUS.FINISHED) {
    const { breakHeading, breakValue } = getBreakDetails(nextBreakInSeconds, tournamentStatus)
    rowContents.push({
      value: `${breakValue}`,
      label: breakHeading
    })
  }

  const SingleContent = ({ content, index }: { content: IDetailsBottomRowObject; index: number }): JSX.Element => (
    <View style={styles.ContentContainer}>
      <CustomTouchableOpacity style={styles.ValueContainer} onPress={content.onInfoIconPress}>
        <View style={styles.LabelContainer}>
          <CustomFastText style={styles.Label}>{content.label}</CustomFastText>
        </View>
        {content.showInfoIcon ? <CustomImage style={styles.InfoIcon} source={getImage('image_info')} /> : null}
      </CustomTouchableOpacity>

      <CustomFastText style={styles.Value}>
        {content.value}
        {content.valueSecondary
          ? (
            <CustomFastText style={[styles.Value, styles.ValueSecondary]}>
              {` (${content.valueSecondary}`}
              {content.valueSecondaryBB
                ? (
                  <CustomFastText style={[styles.Value, styles.ValueSecondary, styles.ValueSecondaryBB]}>{'BB'}</CustomFastText>
                )
                : (
                  ''
                )}

              {')'}
            </CustomFastText>
          )
          : (
            ''
          )}
      </CustomFastText>
      {index !== (rowContents?.length || 1) - 1 ? <View style={styles.ItemSeparator} /> : null}
    </View>
  )

  return (
    <CustomShadowedView style={styles.Container}>
      {rowContents.map((content, index) => (
        <SingleContent content={content} key={content.label} index={index} />
      ))}
    </CustomShadowedView>
  )
})
