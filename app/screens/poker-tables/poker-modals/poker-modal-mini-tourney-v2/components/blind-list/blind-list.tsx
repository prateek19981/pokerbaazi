import { IBlindStructureData } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomTouchableOpacity, GenericErrorLottie } from '@components'

import { convertNumberToCommasKLC, images } from '@utils'
import React, { FunctionComponent, JSX, useCallback } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeIn } from 'react-native-reanimated'
import { TabLoader } from '../tab-loader/tab-loader'

import { ITEM_HEIGHT, styles } from './blind-list.styles'

const ListHeader = (): JSX.Element => (
  <View style={styles.ListHeader}>
    <CustomFastText style={[styles.LevelHeader, styles.HeaderText]}>Level</CustomFastText>
    <CustomFastText style={[styles.BlindsHeader, styles.HeaderText]}>Blinds</CustomFastText>
    <CustomFastText style={[styles.AnteHeader, styles.HeaderText]}>Ante</CustomFastText>
    <CustomFastText style={[styles.MinsHeader, styles.HeaderText]}>Mins</CustomFastText>
  </View>
)

const ItemSeparator = (): JSX.Element => (
  <View style={styles.ItemSeparator} />
)

const EmptyList = (): JSX.Element => (
  <GenericErrorLottie
    containerStyle={styles.EmptyListContainer}
    detail={'No blind structure found'}
    lottieSource={images.image_no_chats}
    isLottie={false}
    isImage={true}
  />
)

export interface BlindListProps {
  blindListData: IBlindStructureData[]
  currentLevel: number
  rebuyEndLevel: number
  isLoading: boolean
}

export const BlindList: FunctionComponent<BlindListProps> = (props) => {
  const { blindListData, currentLevel = 0, rebuyEndLevel = 0, isLoading } = props

  const currentStakeIndex = blindListData.findIndex((item: IBlindStructureData) => currentLevel === item.level)

  const renderItem = useCallback(({ item }: { item: IBlindStructureData }): JSX.Element => {
    const isRebuyLevel: boolean = rebuyEndLevel === item.level
    const isCurrentLevel: boolean = currentLevel === item.level

    return (
      <CustomTouchableOpacity activeOpacity={1} style={[styles.SubContainer, isRebuyLevel ? styles.SubContainerSpecial : {}]}>
        <View style={styles.SubInnerContainer}>
          {isCurrentLevel ? <View style={styles.TableItemCurrentArrow} /> : null}
          <CustomFastText style={[styles.LevelLabel, isCurrentLevel && styles.HighlightText]}>{item.level}</CustomFastText>
          <CustomFastText style={[styles.SmallBlindLabel, isCurrentLevel && styles.HighlightText]}>
            {convertNumberToCommasKLC(item.smallBlind, true, false, true)}/ {convertNumberToCommasKLC(item.bigBlind, true, false, true)}
          </CustomFastText>
          <CustomFastText style={[styles.AnteLabel, isCurrentLevel && styles.HighlightText]}>
            {convertNumberToCommasKLC(item.ante, true, false, true)}
          </CustomFastText>
          <CustomFastText style={[styles.PeriodLabel, isCurrentLevel && styles.HighlightText]}>{item.levelPeriod}</CustomFastText>
        </View>
        {isRebuyLevel
          ? (
            <View style={styles.SubInnerContainerSpecial}>
              <CustomFastText style={styles.SubInnerContainerSpecialText}>{'Final level for re-buys'}</CustomFastText>
            </View>
          )
          : null}
      </CustomTouchableOpacity>
    )
  }, [currentLevel, rebuyEndLevel])

  return (
    <>
      <ListHeader />
      {isLoading
        ? (
          <TabLoader />
        )
        : (
          <Reanimated.View entering={FadeIn}>
            <CustomFlashList
              initialScrollIndex={currentStakeIndex > 2 ? currentStakeIndex - 1 : 0}
              data={blindListData?.length ? blindListData : []}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT}
              showsVerticalScrollIndicator={false}
              keyExtractor={(item: IBlindStructureData) => String(item.level)}
              ListEmptyComponent={EmptyList}
              ItemSeparatorComponent={ItemSeparator}
              containerStyle={styles.ListContainer}
              contentContainerStyle={styles.FlashListContentContainer}
            />
          </Reanimated.View>
        )}
    </>
  )
}
