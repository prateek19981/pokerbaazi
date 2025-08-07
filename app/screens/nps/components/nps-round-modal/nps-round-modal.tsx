import { getImage } from '@assets'
import { convertNumberToCommasKLC } from '@baazi-games/js-common-utils'

import { CustomFlatList, CustomImage, CustomText, CustomView, Icon } from '@components'
import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { colors } from '@theme'
import { Device } from '@utils'
import { HEADER_HEIGHT } from '@constants'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useMemo, useRef } from 'react'
import { EventRound, EventStatus } from '../../../../models/nps'
import { NullableNpsRoundObj } from '../nps-offline-schedule'
import { styles } from './nps-round-modal.styles.ts'

interface NpsRoundModalProps {
  npsModal: NullableNpsRoundObj
  isTab: boolean
  setNPSModal: (isVisible: NullableNpsRoundObj) => void
}

export const NpsRoundModal: React.FC<NpsRoundModalProps> = observer((props) => {
  const { isTab = true, npsModal, setNPSModal } = props

  const isFinalRound = Number(npsModal?.round) === EventRound.FIFTH
  const isUpcoming = npsModal?.status?.toLowerCase() === EventStatus.UPCOMING
  const isOngoing = npsModal?.status?.toLowerCase() === EventStatus.ONGOING
  const isComplete = npsModal?.status?.toLowerCase() === EventStatus.COMPLETE

  const hideModal = (): void => {
    setNPSModal(null)
  }

  const buttonContainerDynamicStyle = {
    paddingBottom: isTab ? (Device.OS === 'android' ? 96 * (Device.windowWidth / 360) : 110 * (Device.windowWidth / 360)) : 50
  }

  const tableDetails = useMemo(
    () => (
      <CustomView style={styles.TableDetailsContainer}>
        <CustomView style={styles.TableDetailsContentContainer}>
          <CustomText style={styles.TableHeading}>Table Details</CustomText>
          <CustomView style={styles.TableHeadingValueContainer}>
            {isComplete && <CustomImage source={getImage('nps_event_complete')} style={styles.EventCompleteIcon} />}
            {isOngoing && <Icon name={'radio-checked'} size={16} color={colors.palette.orange} />}
            {isUpcoming && <CustomImage source={getImage('nps_status')} style={styles.EventCompleteIcon} />}
            <CustomText
              style={[
                styles.TableHeadingValue,
                isOngoing && { color: colors.palette.orange },
                isComplete && { color: colors.palette.green65 }
              ]}
            >
              {npsModal?.status}
            </CustomText>
          </CustomView>
        </CustomView>
        <CustomView style={styles.TableDetailsValueTopContainer}>
          {((isOngoing && npsModal?.tableDetails?.currentStack) || (isComplete && npsModal?.tableDetails?.finalStack))
            ? (
              <CustomView style={styles.CurrentStackContainer}>
                <CustomImage source={getImage('nps_starting_stack')} style={styles.CurrentStackIcon} />
                <CustomText style={styles.CurrentStack}>{isOngoing ? 'Current' : 'Final'} Stack: </CustomText>
                <CustomText style={styles.CurrentStackValue}>
                  {isOngoing
                    ? convertNumberToCommasKLC(npsModal?.tableDetails?.currentStack || 0, true)
                    : convertNumberToCommasKLC(npsModal?.tableDetails?.finalStack || 0, true)}
                </CustomText>
              </CustomView>
            )
            : null}
          <CustomView style={styles.TableDetailsValueContainer}>
            <CustomView style={styles.TableDetailsValueRow1}>
              <CustomView style={styles.TableDetailsValueColumn1}>
                <CustomView style={styles.TableDetailsValueColumn2IconContainer}>
                  <CustomImage source={getImage('nps_players')} style={styles.PlayersIcon} />
                </CustomView>
                <CustomView style={styles.TableDetailsValueColumn2Value}>
                  <CustomText style={styles.PlayersCount}>{npsModal?.tableDetails.players}</CustomText>
                  <CustomText style={styles.PlayersHeading}>Players</CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={styles.TableDetailsValueRow2Column1}>
                <CustomView style={styles.TableDetailsValueColumn2IconContainer}>
                  <CustomImage source={getImage('nps_starting_stack')} style={styles.StartingStackIcon} />
                </CustomView>
                <CustomView style={styles.TableDetailsValueColumn2Value}>
                  <CustomText style={styles.PlayersCount}>{convertNumberToCommasKLC(npsModal?.startingStake || 0)}</CustomText>
                  <CustomText style={styles.PlayersHeading}>Starting Stack</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomView style={styles.TableDetailsValueRow1}>
              <CustomView style={styles.TableDetailsValueColumn2}>
                <CustomView style={styles.TableDetailsValueColumn2IconContainer}>
                  <CustomImage source={getImage('nps_start_clock')} style={styles.NPSStartClock} />
                </CustomView>
                <CustomView style={styles.TableDetailsValueColumn2Value}>
                  <CustomText style={styles.StartTimeValue}>{npsModal?.tableDetails.startTime}</CustomText>
                  <CustomText style={styles.StartTime}>Start Time</CustomText>
                </CustomView>
              </CustomView>
              <CustomView style={styles.TableDetailsValueRow2Column2}>
                <CustomView style={styles.TableDetailsValueColumn2IconContainer}>
                  <CustomImage source={getImage('nps_blinds_up')} style={styles.NPSBlindsUpIcon} />
                </CustomView>
                <CustomView style={styles.TableDetailsValueColumn2Value}>
                  <CustomText style={styles.StartTimeValue}>{npsModal?.blindsUpIn} Mins</CustomText>
                  <CustomText style={styles.StartTime}>Blinds Up In</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
      </CustomView>
    ),
    [
      isComplete,
      isOngoing,
      isUpcoming,
      npsModal?.blindsUpIn,
      npsModal?.startingStake,
      npsModal?.status,
      npsModal?.tableDetails.currentStack,
      npsModal?.tableDetails.finalStack,
      npsModal?.tableDetails.players,
      npsModal?.tableDetails.startTime
    ]
  )

  const pointCalculation = useMemo(() => {
    const isSecondRound = npsModal?.round === EventRound.SECOND

    const renderItem = ({ item, index }): React.ReactElement => (
      <CustomView style={[styles.RankRowsContainer, index === 0 && styles.RankCell]}>
        <CustomText style={styles.RankValue}>{item?.rank}</CustomText>
        <CustomText style={styles.PointValue}>{item?.points}</CustomText>
      </CustomView>
    )

    const headerComponent = (): React.ReactElement => (
      <CustomView style={styles.RankTableHeader}>
        <CustomText style={styles.RankHeading}>Rank</CustomText>
        <CustomText style={styles.PointsHeading}>Points</CustomText>
      </CustomView>
    )

    const itemSeparator = (): React.ReactElement => (
      <CustomView style={styles.RankDividerContainer}>
        <CustomView style={styles.RankDivider} />
      </CustomView>
    )

    return (
      <CustomView style={styles.PointsCalculationTopContainer}>
        <CustomView style={styles.PointsCalculationContainer}>
          <CustomView style={styles.PointsCalculationInnerContainer}>
            <CustomView style={styles.PointCalculationTitleContainer}>
              <CustomText style={styles.PointCalculationTitle1}>Points</CustomText>
              <CustomText style={styles.PointCalculationTitle2}>Calculation</CustomText>
              <CustomText style={styles.PointCalculationTitle3}>Logic</CustomText>
            </CustomView>
            <CustomView style={styles.PointCalculationBGImageContainer}>
              <CustomImage source={getImage('nps_points_calculation_bg')} style={styles.PointCalculationBGImage} resizeMode={'cover'} />
            </CustomView>
          </CustomView>
          <CustomView style={styles.PointsCalculationRankingTable}>
            <CustomFlatList
              showsVerticalScrollIndicator={false}
              scrollEnabled={false}
              ListHeaderComponent={headerComponent}
              ItemSeparatorComponent={itemSeparator}
              contentContainerStyle={styles.ContentContainer}
              data={npsModal?.pointsCalculationLogic}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderItem}
            />
          </CustomView>
        </CustomView>
        {isSecondRound && npsModal?.pointsCalculationLogicDescription && (
          <CustomView style={styles.EliminationContainer}>
            <CustomImage source={getImage('nps_elimination_point')} style={styles.EliminationInfoIcon} />
            <CustomView style={styles.EliminationInfoContainer}>
              <CustomText style={styles.EliminationInfo1}>{npsModal?.pointsCalculationLogicDescription}</CustomText>
            </CustomView>
          </CustomView>
        )}
      </CustomView>
    )
  }, [npsModal])

  const additionalStacks = useMemo(
    () => (
      <CustomView style={styles.AdditionalStacksContainer}>
        <CustomView style={styles.AdditionalStacksInnerContainer}>
          <CustomView style={styles.AdditionalStacksHeaderContainer}>
            <CustomView style={styles.AdditionalStacksHeadingContainer}>
              <CustomImage source={getImage('nps_badge_arrow_left')} style={styles.AdditionalStacksHeadingArrowLeft} />
              <CustomImage source={getImage('nps_badge_star')} style={styles.AdditionalStacksHeadingStarLeft} />
              <CustomText style={styles.AdditionalStacksHeader}>Additional stacks</CustomText>
              <CustomImage source={getImage('nps_badge_star')} style={styles.AdditionalStacksHeadingStarRight} />
              <CustomImage source={getImage('nps_badge_arrow_right')} style={styles.AdditionalStacksHeadingArrowRight} />
            </CustomView>
            <CustomText style={styles.AdditionalStacksSubHeader}>{npsModal?.additionalStacks?.descriptionUp}</CustomText>
          </CustomView>
          <CustomView style={styles.AdditionalStacksBadgesContainer}>
            <CustomView style={styles.AdditionalStacksBadgeContainer}>
              <CustomImage source={getImage('nps_badge_1')} style={styles.BadgeIcon} />
              <CustomView style={styles.AdditionalStacksBadgeContentContainer}>
                <CustomImage source={getImage('nps_starting_stack')} style={styles.StartingStackIcon} />
                <CustomView style={styles.AdditionalStacksBadgeContent}>
                  <CustomText style={styles.AdditionalStacksBadgeContent1}>{npsModal?.additionalStacks?.stacksRank[1]}</CustomText>
                  <CustomText style={styles.AdditionalStacksBadgeContent2}>BB</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomView style={styles.AdditionalStacksBadgeContainer}>
              <CustomImage source={getImage('nps_badge_2')} style={styles.BadgeIcon} />
              <CustomView style={styles.AdditionalStacksBadgeContentContainer}>
                <CustomImage source={getImage('nps_starting_stack')} style={styles.StartingStackIcon} />
                <CustomView style={styles.AdditionalStacksBadgeContent}>
                  <CustomText style={styles.AdditionalStacksBadgeContent1}>{npsModal?.additionalStacks?.stacksRank[2]}</CustomText>
                  <CustomText style={styles.AdditionalStacksBadgeContent2}>BB</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
            <CustomView style={styles.AdditionalStacksBadgeContainer}>
              <CustomImage source={getImage('nps_badge_3')} style={styles.BadgeIcon} />
              <CustomView style={styles.AdditionalStacksBadgeContentContainer}>
                <CustomImage source={getImage('nps_starting_stack')} style={styles.StartingStackIcon} />
                <CustomView style={styles.AdditionalStacksBadgeContent}>
                  <CustomText style={styles.AdditionalStacksBadgeContent1}>{npsModal?.additionalStacks?.stacksRank[3]}</CustomText>
                  <CustomText style={styles.AdditionalStacksBadgeContent2}>BB</CustomText>
                </CustomView>
              </CustomView>
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomText style={styles.AdditionalStacksNote}>{npsModal?.additionalStacks?.descriptionDown}</CustomText>
      </CustomView>
    ),
    [npsModal]
  )

  const formatDate = (dateString: string): string | null => {
    if (!dateString) return null
    const date = new Date(dateString) // Convert string to Date object

    const day = new Intl.DateTimeFormat('en-GB', { day: '2-digit' }).format(date)
    const month = new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)
    const weekday = new Intl.DateTimeFormat('en-GB', { weekday: 'short' }).format(date)

    return `${day} ${month} (${weekday})`
  }

  const bottomSheetRef = useRef<BottomSheet>(null)
  const closeBottomSheet = useRef(() => {
    bottomSheetRef.current?.close()
    hideModal()
  }).current

  const renderBackdrop = useCallback(
    (backDropProps) => <BottomSheetBackdrop {...backDropProps} disappearsOnIndex={-1} onPress={closeBottomSheet} />,
    []
  )

  const snapPoints = useMemo(() => [Device.screenHeight * 0.7, Device.screenHeight - HEADER_HEIGHT], [])

  if (!npsModal) return

  return (
    <BottomSheet
      onClose={closeBottomSheet}
      enablePanDownToClose={true}
      backdropComponent={renderBackdrop}
      handleStyle={styles.BottomSheetHandleStyle}
      handleIndicatorStyle={styles.BottomSheetHandleIndicatorStyle}
      snapPoints={snapPoints}
      backgroundStyle={styles.ScrollContainer}
      ref={bottomSheetRef}
      enableDynamicSizing={false}
    >
      <BottomSheetScrollView nestedScrollEnabled showsVerticalScrollIndicator={false}>
        <CustomView style={styles.Header}>
          <CustomView style={styles.HeaderContainer}>
            <CustomText style={styles.RoundDateNoDetails}>{npsModal?.name}:</CustomText>
            <CustomText style={styles.RoundDateDateDetails}>{formatDate(npsModal?.date || '')}</CustomText>
          </CustomView>
          <CustomText style={styles.RoundTitle}>{npsModal?.eventName}</CustomText>
        </CustomView>
        <CustomView style={[styles.RoundDetailsContainer, buttonContainerDynamicStyle]}>
          <CustomView style={styles.SubHeaderContainer}>
            <CustomText numberOfLines={2} style={styles.SubHeader}>
              {npsModal?.description}
            </CustomText>
          </CustomView>
          {tableDetails}
          {!isFinalRound && npsModal?.pointsCalculationLogic && pointCalculation}
          {isFinalRound && npsModal?.additionalStacks && additionalStacks}
          {isFinalRound && (
            <CustomView style={styles.WinnerRewardsContainer}>
              <CustomImage source={getImage('nps_winners_rewards')} style={styles.WinnerRewardsImage} resizeMode={'stretch'} />
            </CustomView>
          )}
        </CustomView>
      </BottomSheetScrollView>
    </BottomSheet>
  )
})
