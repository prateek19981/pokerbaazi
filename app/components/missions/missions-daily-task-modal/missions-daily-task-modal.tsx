import React, { useMemo, useRef } from 'react'
import { View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { observer } from 'mobx-react-lite'

import { CustomLinearGradient, CustomFastText, CustomTouchableOpacity, GestureFlatList, GradientText, MissionDailyTaskCard } from '@components'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './missions-daily-task-modal.styles'

const keyExtractor = (item: { id: any }, index: any) => `missions-active-tab-item-${item.id}-${index}`

export const MissionsDailyTaskModal = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()

  const { activeMissions = {}, showDailyTaskModal, isMissionEnabledForUser } = store.MissionsStore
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
    <CustomLinearGradient colors={[colors.palette.yellowFBE, colors.palette.yellowFBE, colors.palette.white]} style={styles.HeaderGradient}>
      <View style={styles.TopHandle}/>
      <View style={styles.HeaderContainer}>
        <CustomLinearGradient colors={[colors.palette.yellowFFE1, colors.palette.orangeE9B]} style={styles.HeaderBar}/>
          <GradientText angle={90} gradientColors={[colors.palette.orangeE7A, colors.palette.red885]} style={styles.HeaderText}>
            Daily Task
          </GradientText>
        <CustomLinearGradient colors={[colors.palette.orangeE9B, colors.palette.yellowFFE1]} style={styles.HeaderBar}/>
      </View>
      <CustomFastText style={styles.SubHeaderText}>
        You have been assigned new task
      </CustomFastText>
    </CustomLinearGradient>
  ), [])

  const ListFooter = useMemo(() => <View style={styles.Footer}/>, [])

  const renderItem = useRef(({ item }) => {
    return (<MissionDailyTaskCard mission={item} onActionComplete={closeModal} />)
  }).current

  if (showDailyTaskModal && isMissionEnabledForUser) {

    return (
      <BottomSheet
        ref={bottomSheetRef}
        backgroundStyle={styles.ContainerBackground}
        handleIndicatorStyle={styles.HandleIndicatorStyle}
        onClose={onClose}
        enablePanDownToClose={true}
        snapPoints={['100%']}
      >
        <View style={styles.Container}>
          <CustomTouchableOpacity activeOpacity={1} style={styles.Backdrop} onPress={closeModal} >
            <CustomTouchableOpacity style={styles.ContentContainer} activeOpacity={1}>
              <GestureFlatList
                data={missions}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                ListHeaderComponent={ListHeader}
                ListFooterComponent={ListFooter}
                showsVerticalScrollIndicator={false}
              />
            </CustomTouchableOpacity>
          </CustomTouchableOpacity>
        </View>
      </BottomSheet>
    )
  }

  return null
})
