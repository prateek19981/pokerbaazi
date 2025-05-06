import { CustomFastText, CustomHorizontalList, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { PokerTableType, StoreRef, useStores } from '@models'
import { PlayerTrophyListData } from '@services'
import React, { useCallback, JSX } from 'react'
import { USER_INFO_EMOJI_CONTAINER_HEIGHT, USER_INFO_NOTES_CONTAINER_HEIGHT } from '../../../constants'
import { BACKGROUND_ASPECT_RATIO, styles } from './player-trophies.styles'
import { getImage } from '@assets'
import { SharedComponentsRef } from '../../../../../../screens/poker-tables/poker-table-main/import/use-game-shared-components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { colors } from '@theme'

export interface PlayerTrophiesProps {
  trophyList: PlayerTrophyListData[]
  componentsRef: SharedComponentsRef
  isOpponent: boolean
  table: PokerTableType | null
}

export const PlayerTrophies = ({ trophyList, componentsRef, isOpponent, table }: PlayerTrophiesProps): JSX.Element | null => {
  const store = useStores()
  const trophyInfoPop = store.AppStaticConfigStore?.trophyCabinetConfig?.careerStatsPopupInfo
  const containerHeight = isOpponent ? USER_INFO_NOTES_CONTAINER_HEIGHT : USER_INFO_EMOJI_CONTAINER_HEIGHT
  const backgroundHeight = isOpponent ? 126 : 160
  const trophySize = backgroundHeight * 0.5
  const textHeight = 28 * (trophySize / 80)

  const handleShowTrophyModal = (trophy: PlayerTrophyListData): void => {
    table?.c?.fireAnimationEvent?.('table-trophy-info-show', { trophy })
    trackEventCleverTap(TRACK_EVENTS.TROPHY_CLICKED, StoreRef.store?.AuthStore, { self: !isOpponent, source: 'game table' })
  }

  const ItemSeparatorComponent = (): JSX.Element => <CustomView style={styles.ItemSeparator} />

  const renderItem = useCallback(
    ({ item }) => (
      <CustomTouchableOpacity onPress={() => handleShowTrophyModal(item)}>
        <CustomImageBackground source={getImage('trophy_frame')} style={[styles.TrophyBackgroundImg, { height: backgroundHeight, width: backgroundHeight * BACKGROUND_ASPECT_RATIO }]}>
          <CustomView style={styles.TrophyImageWrapper}>
            <CustomImage resizeMode="contain" style={{ height: trophySize, width: trophySize }} source={{ uri: item.img }} />
          </CustomView>
          <CustomView style={[styles.TrophyNameWrapper, { height: textHeight }]}>
            <CustomFastText numberOfLines={1} style={styles.TrophyName}>{item.shortName}</CustomFastText>
          </CustomView>
        </CustomImageBackground>
      </CustomTouchableOpacity>
    ),
    []
  )

  if (!trophyList?.length) {
    return null
  }

  const handleShowTrophyPopupInfo = (): void => {
    componentsRef?.commonModal?.current?.show({
      header: trophyInfoPop?.title,
      message: trophyInfoPop?.message,
      leftAlign: true,
      hideDefaultButtons: true,
      headerTextTransformNone: true
    })
  }
  return (
    <CustomView style={[styles.MyTrophiesContainer, { height: containerHeight }]}>
      <CustomTouchableOpacity style={styles.TrophiesWonTitleWrapper} onPress={handleShowTrophyPopupInfo}>
        <CustomFastText style={styles.TrophiesWonTitle}>Trophies Won</CustomFastText>
        <Icon name={'info-icon-big'} color={colors.palette.white} size={16} />
      </CustomTouchableOpacity>
      <CustomHorizontalList
        showIndicator={false}
        data={trophyList}
        renderItem={renderItem}
        ItemSeparatorComponent={ItemSeparatorComponent}
        contentContainerStyle={styles.ListContainerStyle}
        keyExtractor={(item, index) => `trophy-${index}`}
      />
    </CustomView>
  )
}
