import { DEFAULT_DYNAMIC_DATA, IBlindStructureData, IDynamicLobbyData } from '@baazi-games/connector-services'
import { CustomFastText, CustomFlashList, CustomTouchableOpacity, GenericErrorLottie } from '@components'

import { convertNumberToCommasKLC, images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, JSX, useCallback } from 'react'
import { View } from 'react-native'
import Reanimated, { FadeIn } from 'react-native-reanimated'
import { TTourneyDetailsV2Type } from '../../../../../../models/home-tourney-v2'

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
  tourneyLobby: TTourneyDetailsV2Type | null
}

export const BlindList: FunctionComponent<BlindListProps> = observer((props) => {
  const { tourneyLobby } = props

  const currentLevel: number = ((tourneyLobby?.dynamicLobbyData || DEFAULT_DYNAMIC_DATA) as IDynamicLobbyData)?.currentBlindLevel?.tournamentLevel || 0
  const rebuyFinishLevel: number = ((tourneyLobby?.dynamicLobbyData || DEFAULT_DYNAMIC_DATA) as IDynamicLobbyData)?.rebuyFinishLevel || 0
  const multiDayFinalLevel: number = ((tourneyLobby?.dynamicLobbyData || DEFAULT_DYNAMIC_DATA) as IDynamicLobbyData)?.finalLevelBlinds?.level || 0

  const currentStakeIndex = tourneyLobby?.stakeDetails?.length ?
    tourneyLobby.stakeDetails.findIndex((item: IBlindStructureData) => currentLevel === item.level)
    : -1

  const renderItem = useCallback(({ item }: { item: IBlindStructureData }): JSX.Element => {
    const isRebuyLevel: boolean = rebuyFinishLevel === item.level
    const isCurrentLevel: boolean = currentLevel === item.level
    const ismultiDayFinalLevel: boolean = multiDayFinalLevel === item.level

    return (
      <CustomTouchableOpacity activeOpacity={1} style={[styles.SubContainer, isRebuyLevel ? styles.SubContainerSpecial : ismultiDayFinalLevel ? styles.SubContainerMtd : {}]}>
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
        <ItemSeparator />
        {ismultiDayFinalLevel
          ? (
            <View style={styles.SubInnerContainerQualifier}>
              <CustomFastText style={styles.SubInnerContainerQualifierText}>
                Final level of Qualifier
              </CustomFastText>
            </View>
          )
          : null}
      </CustomTouchableOpacity>
    )
  }, [currentLevel, rebuyFinishLevel, multiDayFinalLevel])

  return (
    <>
      <ListHeader />
      <Reanimated.View entering={FadeIn}>
        <CustomFlashList
          initialScrollIndex={currentStakeIndex > 2 ? currentStakeIndex - 1 : 0}
          data={tourneyLobby?.stakeDetails?.length ? tourneyLobby?.stakeDetails : []}
          renderItem={renderItem}
          estimatedItemSize={ITEM_HEIGHT}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item: IBlindStructureData) => String(item.level)}
          ListEmptyComponent={EmptyList}
          containerStyle={styles.ListContainer}
          contentContainerStyle={styles.FlashListContentContainer}
        />
      </Reanimated.View>
    </>
  )
})
