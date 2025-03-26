import {
  DEFAULT_BLIND_LEVEL,
  DEFAULT_DYNAMIC_DATA,
  IBlindStructureData,
  IClubbedPrizeListData,
  IDynamicLobbyData
} from '@baazi-games/connector-services'
import { CustomFastText, CustomShadowedView } from '@components'
import { COIN_TYPE, TOURNEY_LIST_STATUS } from '@constants'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, useMemo } from 'react'
import { View } from 'react-native'
import { TTourneyDetailsV2Type } from '../../../../models/home-tourney-v2'
import { getBreakDetails, getRebuyLevel } from '../../utils/helper'
import { makeStyles } from './details-bottom-container.styles'

interface RowObject {
  label: string
  value: string
  valueSecondary?: string
  valueSecondaryBB?: boolean
  showInfoIcon?: boolean
  onInfoIconPress?: () => void
}

interface IDetailsBottomContainerProps {
  tourneyDetails: TTourneyDetailsV2Type
}

export const DetailsBottomContainer: FC<IDetailsBottomContainerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourneyDetails } = props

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
    firstPrizeCoinTypeId = 1
  } = dynamicLobbyData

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

  const rowContents: RowObject[] = [
    {
      value: `${startingStackFormatted}`,
      valueSecondary:
      [
        TOURNEY_LIST_STATUS.ANNOUNCED,
        TOURNEY_LIST_STATUS.REGISTERING,
        TOURNEY_LIST_STATUS.LATE_REG,
        TOURNEY_LIST_STATUS.SEATING
      ].includes(tournamentStatus)
        ? startingStackBB >= 0 ? `${startingStackBB}` : ''
        : '',
      valueSecondaryBB: startingStackBB >= 0,
      label: 'Starting Stack'
    },
    {
      value: `${blindLevelIncrementTime} min`,
      label: 'Blind Level'
    }
  ]
  if (tournamentStatus !== TOURNEY_LIST_STATUS.FINISHED) {
    const { breakHeading, breakValue } = getBreakDetails(nextBreakInSeconds, tournamentStatus)
    rowContents.push({
      value: `${breakValue}`,
      label: breakHeading
    })
  }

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

  if (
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
  if ((firstPrizeCoinTypeId === COIN_TYPE.TICKET || firstPrizeAmount)) {
    rowContents.push({
      value: firstPrizeCoinTypeId === COIN_TYPE.TICKET ? 'Ticket' : `₹${convertNumberToCommasKLC(firstPrizeAmount, true, true, true)}`,
      label: 'First Prize'
    })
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

  const SingleContent = ({ content, index }: { content: RowObject; index: number }): JSX.Element => (
    <View style={styles.ContentContainer}>
      <View style={styles.LabelContainer}>
        <CustomFastText style={styles.Label}>{content.label}</CustomFastText>
      </View>
      <View style={styles.ValueContainer}>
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
      </View>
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
