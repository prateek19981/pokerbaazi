import React, { useRef, useCallback } from 'react'
import { MissionsActiveTaskCard, CustomFlatList, GenericErrorLottie, CustomView, MissionsActiveTaskCardProps } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'
import { styles } from './missions-active-tab.styles'

export const MissionsActiveTab = () => {
  const store = useStores()
  const { activeMissions = {} } = store.MissionsStore
  const missions = activeMissions?.missions

  const keyExtractor = (item: MissionsActiveTaskCardProps, index: number) => `missions-active-tab-item-${item.id}-${index}`

  const renderItem = useCallback(({ item }) => {
    return (
      <MissionsActiveTaskCard
        id={item.id}
        taskType={item.taskType}
        endTime={item.endTime}
        title={item.title}
        rewardsAmount={item.rewardsAmount}
        bigBlind={item.bigBlind}
        rewardType={item.rewardType}
        targetValue={item.targetValue}
        currentProgress={item.currentProgress}
        cashGameTypeId={item.cashGameTypeId}
        description={item.description}
        miniGamesTypeId={item.miniGamesTypeId} />
    )
  }, [])

  const EmptyComponent = useRef(() => (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate("missions.noMissionsAssigned")}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )).current

  return (
    <CustomFlatList
      data={missions}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyComponent}
    />
  )
}
