import React, { useRef, useCallback } from 'react'
import {
  CustomFlatList,
  GenericErrorLottie,
  CustomView,
  MissionsDailyTaskCard,
  Mission,
} from '@components'
import { useStores } from '@models'
import { translate } from '@translate'
import { images } from '@utils'
import { styles } from './missions-active-tab.styles'
import { useNavigation } from '@react-navigation/native'

export const MissionsActiveTab = () => {
  const store = useStores()
  const { activeMissions = {} } = store.MissionsStore
  const missions = activeMissions?.missions
  const navigation = useNavigation()

  const keyExtractor = (item: Mission, index: number) => `missions-active-tab-item-${item.id}-${index}`

  const onPressActionButton = useRef(() => navigation.navigate('HomeCashGames')).current

  const renderItem = useCallback(({ item }) => {
    return (
      <MissionsDailyTaskCard mission={item} showTimer={true} />
    )
  }, [missions])

  const EmptyComponent = useRef(() => (
    <CustomView style={styles.ErrorContainer}>
      <GenericErrorLottie
        detail={translate("missions.noMissionsAssigned")}
        errorDetailStyle={styles.ErrorDetail}
        lottieSource={images['image_no_missions']}
        isLottie={false}
        isImage={true}
        actionText={translate("missions.playNow")}
        actionTextStyle={styles.ButtonTextStyle}
        buttonStyle={styles.ButtonStyle}
        onPress={onPressActionButton}
      />
    </CustomView>
  )).current

  return (
    <CustomFlatList
      contentContainerStyle={styles.PaddingBottom}
      data={missions}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListEmptyComponent={EmptyComponent}
    />
  )
}
