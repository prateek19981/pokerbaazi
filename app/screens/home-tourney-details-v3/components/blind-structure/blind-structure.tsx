import { getImage } from '@assets'
import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IDynamicLobbyData
} from '@baazi-games/connector-services'
import { CustomFastText, CustomImage, CustomLinearGradient, GenericErrorLottie } from '@components'
import { IBlindStructure } from '@constants'
import { FlashList } from '@shopify/flash-list'
import { useTheme } from '@theme'

import { convertNumberToCommasKLC, images } from '@utils'
import React, { FC, JSX, useCallback, useMemo, useRef } from 'react'
import { View } from 'react-native'
import { getCurrentLevel } from '../../utils/helper'
import { ContentObject, ListHeader } from '../list-header/list-header'
import { TabScreenProps } from '../tab-screen.props'

import { CURRENT_LEVEL_COLORS, ITEM_HEIGHT, LEVEL_COLORS, makeStyles, MULTI_DAY_LEVEL_COLOR, REBUY_LEVEL_COLORS } from './blind-structure.styles'

const TableHeader = ({ isMultiDayFinalTourney }: { isMultiDayFinalTourney: boolean }): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={[styles.HeaderBlind, isMultiDayFinalTourney ? styles.PaddingRight : {}]}>
      <View style={[styles.Column, styles.ColumnLevel]}>
        <CustomFastText style={styles.Minion}>Level</CustomFastText>
      </View>
      <View style={[styles.Column, styles.ColumnBlinds]}>
        <CustomFastText style={styles.Minion}>Blinds</CustomFastText>
      </View>
      {
        !isMultiDayFinalTourney && (
          <View style={[styles.Column, styles.ColumnStartingStack]}>
            <CustomFastText style={styles.Minion}>Starting Stack</CustomFastText>
          </View>
        )
      }
    </View>
  )
}

interface ICustomBlindStructureData extends IBlindStructureData {
  type?: 'DATA' | 'DATA-SPECIAL'
  isRebuyLevel?: boolean
  isCurrentLevel?: boolean
  isLateRegLevel?: boolean
}

export const BlindStructure: FC<TabScreenProps> = (props) => {
  const { tourneyDetails } = props

  const dynamicLobbyData: IDynamicLobbyData = tourneyDetails?.dynamicLobbyData
    ? (tourneyDetails.dynamicLobbyData as IDynamicLobbyData)
    : DEFAULT_DYNAMIC_DATA

  const { currentBlindLevel = DEFAULT_BLIND_LEVEL, tournamentStatus = 0, lateRegisterFinishLevel = 0, rebuyFinishLevel = 0, startingStack = 0, isMultiDay = false, isFinalDay = false, finalLevelBlinds } = dynamicLobbyData

  const isMultiDayFinalTourney = isMultiDay && isFinalDay

  const stakeDetails: ICustomBlindStructureData[] = useMemo(() => {
    if (tourneyDetails?.stakeDetails?.length) {
      const convertedStakeDetails: ICustomBlindStructureData[] = tourneyDetails.stakeDetails.map((stakeDetail: IBlindStructureData) => {
        const isRebuyLevel = rebuyFinishLevel > 0 && stakeDetail.level === rebuyFinishLevel
        const isLateRegLevel = lateRegisterFinishLevel > 0 && stakeDetail.level === lateRegisterFinishLevel
        const isCurrentLevel = currentBlindLevel?.tournamentLevel === stakeDetail.level
        const isMultiDayLastLevel = stakeDetail.level === finalLevelBlinds?.level

        return {
          ...stakeDetail,
          isRebuyLevel,
          isCurrentLevel,
          isLateRegLevel,
          type: (isRebuyLevel || isCurrentLevel || isLateRegLevel || isMultiDayLastLevel) ? 'DATA-SPECIAL' : 'DATA'
        }
      })
      return convertedStakeDetails
    } else {
      return []
    }
  }, [tourneyDetails?.stakeDetails, lateRegisterFinishLevel, rebuyFinishLevel, currentBlindLevel?.tournamentLevel, finalLevelBlinds])

  const startingStackFormatted = useMemo(
    () => (startingStack ? convertNumberToCommasKLC(startingStack, true, false, true) : '-'),
    [startingStack]
  )

  const { currentLevelLabel, currentLevelSmallBlind, currentLevelBigBlind, currentLevelNumber } = getCurrentLevel(
    tournamentStatus,
    currentBlindLevel,
    stakeDetails,
    false
  )

  const currentLevelDetailsIndex: number = stakeDetails?.findIndex(
    (levelDetails: IBlindStructureData) => levelDetails.level === currentBlindLevel?.tournamentLevel
  )

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const scrollRef = useRef<FlashList<IBlindStructure>>(null)

  const renderItem = useCallback(({ item }: { item: ICustomBlindStructureData; index: number }) => {

    const { isCurrentLevel = false, isRebuyLevel = false, isLateRegLevel = false, type = 'DATA' } = item

    const startingStackBB =
        (startingStack > 0 && item.bigBlind &&
          (item.level <= rebuyFinishLevel || item.level <= lateRegisterFinishLevel || item.level === 1)
        )
          ? Math.round(startingStack / item.bigBlind) || 0
          : -1
    const isMultiDayLastLevel = item.level === finalLevelBlinds?.level

    const specialLevelText: string =
      isRebuyLevel
        ? 'Final level for re-entries'
        : isLateRegLevel
          ? 'Final level for late-reg'
          : isCurrentLevel
            ? 'Current Level' :
            isMultiDayLastLevel
              ? 'Final level of Qualifier'
              : ''

    return (
      <View
        style={[
          styles.TableItemContainer,
          type === 'DATA-SPECIAL' ? styles.TableSpecialItemContainer : {},
          isMultiDayLastLevel ? styles.TableMultiDayItemContainer : {},
          isCurrentLevel ? styles.TableCurrentItemContainer : (isRebuyLevel || isLateRegLevel) ? styles.TableRebuyItemContainer : {},
          isMultiDayFinalTourney ? styles.PaddingRight : {}
        ]}
      >
        <View style={styles.TableItemInnerContainer}>
          <View style={[styles.Column, styles.ColumnLevel]}>
            <CustomFastText style={styles.Paragraph}> {item.level}</CustomFastText>
          </View>
          <View style={[styles.Column, styles.ColumnBlinds]}>
            <CustomFastText style={styles.Paragraph}>
              {convertNumberToCommasKLC(item.smallBlind, true, false, true)} / {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
              <CustomFastText style={[styles.Paragraph, styles.ParagraphSecondary]}>
                {item.ante > 0 ? ` (${convertNumberToCommasKLC(item.ante, true, false, true)})` : ''}
              </CustomFastText>
            </CustomFastText>
          </View>
          {!isMultiDayFinalTourney && <View style={[styles.Column, styles.ColumnStartingStack]}>
            {startingStackBB >= 0
              ? (
                <>
                  <CustomImage source={images.image_games_chip} style={styles.StartingStackChip} />
                  <CustomFastText style={styles.Paragraph}>
                    {startingStackBB}
                    <CustomFastText style={[styles.Paragraph, styles.ParagraphBB]}>{'BB'}</CustomFastText>
                  </CustomFastText>
                </>
              )
              : (
                <>
                  <View style={styles.StartingStackChip} />
                  <CustomFastText style={styles.Paragraph}>{'-'}</CustomFastText>
                </>
              )
            }
          </View>}
          {isCurrentLevel
            ? (
              <View style={styles.TableItemCurrentArrow} />
            )
            : null}
        </View>
        {type === 'DATA-SPECIAL'
          ? (
            <CustomLinearGradient
              colors={isCurrentLevel ? CURRENT_LEVEL_COLORS : (isRebuyLevel || isLateRegLevel) ? REBUY_LEVEL_COLORS : isMultiDayLastLevel ? MULTI_DAY_LEVEL_COLOR : LEVEL_COLORS}
              style={styles.TableSpecialItemLabelContainer}
              angle={90}
              useAngle={true}
            >
              <CustomFastText style={styles.TableSpecialItemLabelText}>
                {specialLevelText}
              </CustomFastText>
            </CustomLinearGradient>
          )
          : null}
        <View style={styles.ItemSeparator} />
      </View>
    )
  }, [currentLevelDetailsIndex, rebuyFinishLevel, lateRegisterFinishLevel, startingStack, finalLevelBlinds, isMultiDayFinalTourney])

  const scrollList = useCallback(() => {
    if (currentLevelDetailsIndex > 5 && scrollRef.current) {
      scrollRef.current.scrollToIndex({ index: currentLevelDetailsIndex - 2, animated: true })
    }
  }, [currentLevelDetailsIndex])

  const contents = ( [
    {
      value: `${currentLevelSmallBlind}/${currentLevelBigBlind}`,
      label: `${currentLevelLabel}${currentLevelNumber > 0 ? ` ${currentLevelNumber}` : ''}`,
      image: getImage('blind_level_icon')
    },
    !(isMultiDay && isFinalDay) && {
      value: `${startingStackFormatted}`,
      label: 'Starting Stack',
      image: images.image_games_chip
    },
    {
      value: `${stakeDetails?.[0]?.levelPeriod || 0} Mins`,
      label: 'Blind Level',
      image: getImage('blinds_up_icon')
    }
  ].filter(Boolean) as ContentObject[])

  const HeaderComponent = useMemo(() => (
    <View style={styles.HeaderContainer}>
      <ListHeader contents={contents} containerStyle={styles.ListHeaderContainerStyle} />
      <TableHeader isMultiDayFinalTourney={isMultiDayFinalTourney} />
    </View>
  ), [contents, isMultiDayFinalTourney])

  const keyExtractor = (item: ICustomBlindStructureData): string => `blind-level-${item.level}-${item.bigBlind}`

  const getItemType = (item: ICustomBlindStructureData): string => (item.type) as string

  return (
    <View style={styles.Container}>
      {HeaderComponent}
      <FlashList
        ref={scrollRef}
        onLoad={scrollList}
        keyboardShouldPersistTaps={'handled'}
        data={stakeDetails}
        renderItem={renderItem}
        estimatedItemSize={ITEM_HEIGHT}
        getItemType={getItemType}
        ListEmptyComponent={() => (
          <View style={styles.ErrorLottieTopMargin}>
            <GenericErrorLottie
              detail={'Blind Structure Not Found'}
              lottieSource={images.image_no_results}
              actionText={''}
              isLottie={false}
              isImage={true}
            />
          </View>
        )}
        keyExtractor={keyExtractor}
      />
    </View>
  )
}
