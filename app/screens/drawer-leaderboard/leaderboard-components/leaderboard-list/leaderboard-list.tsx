import React, { useCallback, useRef } from 'react'
import { useNavigation } from '@react-navigation/native'

import { CustomFlashList, GenericErrorLottie } from '@components'
import { images, RefreshControl } from '@utils'
import { translate } from '@translate'
import { config } from '@config'
import { LeaderboardGameType } from '@constants'

import { styles } from './leaderboard-list.styles'

import { LeaderboardListItem } from '../leaderboard-list-item'

interface LeaderboardListProps {
  listData: any
  listType?: string
  promotionType?: string
  selectedPromotionIndex?: number
  onRefresh?: () => void
  emptyComponent?: () => JSX.Element
}

const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

export const LeaderboardList = ({ listData, listType, promotionType, selectedPromotionIndex, onRefresh, emptyComponent }: LeaderboardListProps) => {
  const navigation = useNavigation()

  const listEmptyComponent = useCallback(
    () => (
      !emptyComponent ? <GenericErrorLottie
        title={translate(`emptyStateMessages.noLeaderboardAvailableHeading`)}
        detail={translate(`emptyStateMessages.noLeaderboardAvailable`)}
        lottieSource={images['image_no_leaderboard']}
        isLottie={false}
        isImage={true}
        actionText={translate(`emptyStateMessages.noCashLeaderboardAvailableActionText`)}
        onPress={() => {
          navigation.navigate('BrowserView', {
            uri: listType === LeaderboardGameType.CashLeaderboard ? config.CASH_PROMOTIONS_OFFERS : config.TOURNAMENT_PROMOTIONS_OFFERS,
            title: 'Promotions',
          })
        }}
      /> : emptyComponent()
    ),
    [],
  )

  const renderItem = useRef(({ item, index }) => {
    return (
      <LeaderboardListItem
        item={item}
        listType={listType}
        promotionType={promotionType}
        selectedPromotionIndex={selectedPromotionIndex}
        index={index}
      />
    )
  }).current

  return (
    <CustomFlashList
      contentContainerStyle={styles.PB}
      data={listData}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={listEmptyComponent}
      estimatedItemSize={140}
      refreshControl={onRefresh && <RefreshControl refreshing={false} onRefresh={onRefresh} />}
    />
  )
}
