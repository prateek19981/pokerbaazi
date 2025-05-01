import React, { JSX, memo, useCallback, useRef, useState } from 'react'
import { CustomFastText, CustomView } from '@components'
import { FlatList, ScrollView } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import Reanimated, { FadeIn } from 'react-native-reanimated'
import { styles } from './hand-detail.style'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandSplashDetails } from '../../../../poker-table-main/poker-table-main-state.props'
import DetailItem from '../detail-item/detail-item'
import OverViewCard from '../overview-card/overview-card'

interface ActionColorTheme {
  backgroundColor: string
  color: string
}

export const getActionColorTheme = (action: string): ActionColorTheme => {
  const newAction = action?.trim().toLowerCase() || ''
  switch (newAction) {
    case 'fold':
      return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'bet':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'raise':
      return { backgroundColor: colors.palette.orange15, color: colors.palette.white }
    case 'call':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'check':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'allin':
      return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'sb':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'bb':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'straddle':
      return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default:
      return { backgroundColor: colors.palette.black46, color: colors.palette.white }
  }
}

const RoundNameText = {
  preFlop: 'Preflop',
  flop: 'Flop',
  turn: 'Turn',
  river: 'River'
}

export const playerActionText = (action: string): string => {
  const newAction = action?.trim()?.toLowerCase()
  switch (newAction) {
    case 'sb':
      return 'SB'
    case 'bb':
      return 'BB'
    case 'call':
      return 'Call'
    case 'fold':
      return 'Fold'
    case 'check':
      return 'Check'
    case 'other':
      return 'Other'
    case 'raise':
      return 'Raise'
    case 'allin':
      return 'All-in'
    case 'postbb':
      return 'Post BB'
    case 'straddle':
      return 'Straddle'
    case 'return':
      return 'Return'
    case 'muck':
      return 'Muck'
    case 'utg_1':
      return 'UTG+1'
    case 'btn':
      return 'BTN'
    default:
      return action
  }
}

export interface HandDetailProps {
  data?: PokerModalHandHistoryDataRef
  handIndex?: number
  showEvChop?: boolean
}

export const HandDetail = memo((props: HandDetailProps) => {
  const { data, handIndex = 0 } = props
  const store = useStores()
  const {
    roundDetails = {},
    communityCards = [],
    playerDetails = [],
    hasRit2,
    communityCardsRIT = [],
    communityCardsDoubleBoard = [],
    communityCardsThirdBoard = [],
    totalPot = 0,
    ante = 0,
    isBombPot,
    isDoubleBoard,
    bigBlind = data?.gameBigBlind || 1,
    totalEVChop = 0,
    isEvChopEnabled = false,
    splashDetails = {} as HandSplashDetails
  } = data?.handHistory?.[handIndex] || {}
  const roundDetailsMap = Object.entries(roundDetails) as Array<any>
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const lastRound = roundDetailsMap.findLast(([_, roundInfo]) => roundInfo.length !== 0)
  const communityCardsSecondBoard = isDoubleBoard ? communityCardsDoubleBoard : communityCardsRIT
  const flatListRef = useRef<FlatList>(null)
  const [selectedTab, setSelectedTab] = useState<number | null>(0)
  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { frontCardType, backCardType } = currentTheme || {}
  const isScrollTriggeredByFilterClick = useRef<boolean | null>(null)

  const scrollToItem = (index: number): void => {
    setSelectedTab(index)
    if (index !== -1 && flatListRef.current) {
      isScrollTriggeredByFilterClick.current = true
      const additionalOffset = index === roundDetailsMap.length ? 180 : 0
      flatListRef.current?.scrollToIndex({
        index,
        animated: true,
        viewOffset: additionalOffset
      })
      setTimeout(() => {
        isScrollTriggeredByFilterClick.current = false
      }, 500)
    }
  }

  const transformDetails = (roundDetail: Array<[string, any]>, playerDetail: any): { key: string; data: any }[] => {
    const sections: { key: string; data: any }[] = []

    roundDetail.forEach(([roundName, roundInfo]) => {
      const formattedRoundName = roundName.charAt(0).toUpperCase() + roundName.slice(1).toLowerCase()
      sections.push({
        key: formattedRoundName,
        data: roundInfo
      })
    })

    sections.push({
      key: 'Overview',
      data: playerDetail
    })
    return sections
  }

  const renderItem: ({ item, index }: { item: any; index: number }) => JSX.Element | null = useCallback(({ item, index }) => {
    if (item?.data?.length === 0) return null
    else if (item?.key === 'Overview') {
      return (
        <OverViewCard
          playerDetails={playerDetails}
          splashDetails={splashDetails}
          frontCardType={frontCardType}
          backCardType={backCardType}
          bigBlind={bigBlind}
          totalEVChop={totalEVChop}
          communityCardsSecondBoard={communityCardsSecondBoard}
          communityCardsThirdBoard={communityCardsThirdBoard}
          communityCards={communityCards}
          totalPot={totalPot}
          componentIndex={index}
          roundDetailsMap={roundDetailsMap}
        />
      )
    } else
      return (
        <DetailItem
          totalEVChop={isEvChopEnabled}
          splashDetails={splashDetails}
          ante={ante}
          bigBlind={bigBlind}
          hasRit2={hasRit2 as boolean}
          communityCards={communityCards}
          communityCardsSecondBoard={communityCardsSecondBoard}
          communityCardsThirdBoard={communityCardsThirdBoard}
          frontCardType={frontCardType}
          backCardType={backCardType}
          data={item.data}
          roundName={item.key}
          isDoubleBoard={isDoubleBoard}
          isBombPot={isBombPot}
          lastRound={lastRound}
          index={index}
        />
      )
  }, [ante, backCardType, bigBlind, communityCards, communityCardsSecondBoard, communityCardsThirdBoard, frontCardType, isBombPot, isDoubleBoard, isEvChopEnabled, lastRound, playerDetails, roundDetailsMap, splashDetails, totalEVChop, totalPot])

  const transformedDetails = transformDetails(roundDetailsMap, playerDetails)
  const keyExtractor = useRef((item: any) => item?.key).current

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0 && !isScrollTriggeredByFilterClick.current) {
      const activeItem = viewableItems[0].item
      const index = transformedDetails.findIndex(item => item.key === activeItem.key)
      setSelectedTab(index)
    }
  }, [transformedDetails])

  const viewabilityConfig = { itemVisiblePercentThreshold: 100 }
  const viewabilityConfigCallbackPairs = useRef([{ viewabilityConfig, onViewableItemsChanged }])

  return (
    <>
      <CustomView style={styles.RowContainer}>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <CustomView style={styles.InnerRoundContainer}>
            {roundDetailsMap.map(([roundName, roundInfo], index) => {
              if (!roundInfo || roundInfo.length === 0) return null
              const isSelected = selectedTab === index
              return (
                <CustomView key={`tp-s${roundName}`} style={styles.TopRoundContainer} onTouchEnd={() => scrollToItem(index)}>
                  <CustomFastText style={[styles.SliderRoundText, isSelected && styles.SelectedRoundText]}>
                    {RoundNameText[roundName]}
                  </CustomFastText>
                  {isSelected && <Reanimated.View style={styles.Selector} entering={FadeIn} />}
                </CustomView>
              )
            })}
            {playerDetails.length > 0
              ? (
                <CustomView key={'tp-soverview'} style={styles.TopRoundContainer} onTouchEnd={() => scrollToItem(roundDetailsMap.length)}>
                  <CustomFastText style={[styles.SliderRoundText, selectedTab === roundDetailsMap.length && styles.SelectedRoundText]}>
                    Overview
                  </CustomFastText>
                  {selectedTab === roundDetailsMap.length && <CustomView style={styles.Selector} />}
                </CustomView>
              )
              : null}
          </CustomView>
        </ScrollView>
      </CustomView>
      <CustomView style={styles.ListContainer}>
        <FlatList
          ref={flatListRef}
          data={transformedDetails}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.ScrollViewContentContainer}
          showsVerticalScrollIndicator={false}
          renderItem={renderItem}
          viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        />
      </CustomView>
    </>
  )
})
