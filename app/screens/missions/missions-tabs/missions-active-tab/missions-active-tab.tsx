import React from 'react'

import { MissionsActiveTaskCard, CustomFlatList, GenericErrorLottie, CustomView } from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './missions-active-tab.styles'

export const MissionsActiveTab = () => {
  const store = useStores()
  const { activeMissions = {} } = store.MissionsStore
  const { colors } = useTheme()
  const missions = activeMissions?.missions
  const styles = makeStyles(colors)

  const keyExtractor = (item, index) => `missions-active-tab-item-${item.id}-${index}`

  const renderItem = ({ item }) => {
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
  }

  const EmptyComponent = () => (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate("missions.noMissionsAssigned")}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
      />
    </CustomView>
  )

  return (
    <CustomFlatList
      data={missions}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyComponent}
    />
  )
}
