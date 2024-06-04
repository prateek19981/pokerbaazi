import React, { useMemo, useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'
import BottomSheet, { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { observer } from 'mobx-react-lite'
import {
  CustomFastText,
  MissionsDailyTaskCard,
  CustomView,
  CustomImage,
  CustomTouchable,
  CustomTouchableOpacity,
} from '@components'
import { TRACK_EVENTS, trackEventCleverTap, images } from '@utils'
import { useStores } from '@models'
import { styles } from './missions-daily-task-modal.styles'

const keyExtractor = (item: { id: any }, index: any) => `missions-active-tab-item-${item.id}-${index}`
const ListEmpty = React.memo(() => <View style={styles.Loading}><ActivityIndicator size={'large'}/></View>)

export const MissionsDailyTaskModal = observer(() => {
  const store = useStores()

  const { activeMissions = {}, showDailyTaskModal = false, isMissionEnabledForUser = false } = store.MissionsStore
  const missions = activeMissions?.missions
  const bottomSheetRef = useRef<BottomSheet>(null)

  const closeModal = () => {
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_SCREEN_CLOSE, store.AuthStore, { screen_name: 'Daily Task UI' })
    bottomSheetRef.current.close()
  }

  const onClose = () => {
    store.MissionsStore.setShowDailyTaskModal(false)
  }

  const ListHeader = useMemo(() => (
    <CustomView style={styles.HeaderContainer}>
      <CustomImage source={images['image_missions_target_icon']} height={48} width={48} />
      <CustomFastText style={styles.HeaderText}>Daily Task</CustomFastText>
      <CustomFastText style={styles.HeaderSubText}>To improve Poker skill and Earn rewards</CustomFastText>
    </CustomView>
  ), [])

  const ListFooter = useMemo(() => <View style={styles.Footer}/>, [])

  const renderItem = useRef(({ item }) => {
    return (<MissionsDailyTaskCard mission={item} onActionComplete={closeModal} showTimer={true} />)
  }).current

  if (showDailyTaskModal && isMissionEnabledForUser && missions?.length) {
    return (
      <BottomSheet
        ref={bottomSheetRef}
        backgroundStyle={styles.ContainerBackground}
        handleIndicatorStyle={styles.HandleIndicatorStyle}
        onClose={onClose}
        enablePanDownToClose={true}
        snapPoints={['100%']}
        >
          <CustomTouchableOpacity onPress={onClose} style={styles.AbsoluteBackdrop} />
          <CustomView style={styles.Container} >
            <CustomTouchableOpacity onPress={onClose} style={styles.FlexBackDrop} />
            {ListHeader}
            <CustomView style={styles.MissionFlatlistHorizontalContainer}>
              <BottomSheetFlatList
                data={missions}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                ListFooterComponent={ListFooter}
                ListEmptyComponent={ListEmpty}
                showsVerticalScrollIndicator={false}
                style={styles.MissonFlatlist}
                bounces={false}
              />
            </CustomView>
        </CustomView>
      </BottomSheet>
    )
  }
  return null
})
