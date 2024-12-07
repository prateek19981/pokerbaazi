import { CustomFastText, CustomHorizontalList, CustomImage, CustomImageBackground, CustomView, Icon } from '@components'
import { StoreRef, useStores } from '@models'
import { PlayerTrophyListData } from '@services'
import React, { useCallback, JSX } from 'react'
import { Pressable } from 'react-native'
import { styles } from './player-trophies.styles'
import { getImage } from '@assets'
import { SharedComponentsRef } from '../../../../../../screens/poker-tables/poker-table-main/import/use-game-shared-components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export interface PlayerTrophiesProps {
  trophyList: PlayerTrophyListData[]
  componentsRef: SharedComponentsRef
  isOpponent: boolean
}

export const PlayerTrophies = ({ trophyList, componentsRef, isOpponent }: PlayerTrophiesProps): JSX.Element | null => {
  const store = useStores()
  const table = store.PokerTables.activeTable
  const trophyInfoPop = store.AppStaticConfigStore?.trophyCabinetConfig?.careerStatsPopupInfo

  const handleShowTrophyModal = (trophy: PlayerTrophyListData): void => {
    table?.c?.fireAnimationEvent?.('table-trophy-info-show', { trophy })
    trackEventCleverTap(TRACK_EVENTS.TROPHY_CLICKED, StoreRef.store?.AuthStore, { self: !isOpponent, source: 'game table' })
  }

  const ItemSeparatorComponent = (): JSX.Element => <CustomView style={styles.ItemSeparator} />

  const renderItem = useCallback(
    ({ item }) => (
      <Pressable onPress={() => handleShowTrophyModal(item)}>
        <CustomImageBackground source={getImage('trophy_frame')} style={styles.TrophyBackgroundImg}>
          <CustomView style={styles.TrophyImageWrapper}>
            <CustomImage resizeMode="contain" style={styles.TrophyImage} source={{ uri: item.img }} />
          </CustomView>
          <CustomView style={styles.TrophyNameWrapper}>
            <CustomFastText numberOfLines={1} style={styles.TrophyName}>
              {item.shortName}
            </CustomFastText>
          </CustomView>
        </CustomImageBackground>
      </Pressable>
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
    <CustomView style={styles.MyTrophiesContainer}>
      <Pressable style={styles.TrophiesWonTitleWrapper} onPress={handleShowTrophyPopupInfo}>
        <CustomFastText style={styles.TrophiesWonTitle}>Trophies Won</CustomFastText>
        <Icon name={'info-icon-big'} color={'white'} size={16} />
      </Pressable>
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
