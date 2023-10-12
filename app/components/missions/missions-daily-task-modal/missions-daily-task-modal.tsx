import React from 'react'
import { CustomFlatList, CustomText, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { ModalAnimation, ModalType, SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { makeStyles } from './missions-daily-task-modal.styles'
import { MissionsActiveTaskCard } from '../missions-active-task-card/missions-active-task-card'
import { MissionsTotalEarnedRewardCard } from '../missions-total-earned-reward-card/missions-total-earned-reward-card'
import { MissionsHowItWorksCard } from '../missions-how-it-works-card/missions-how-it-works-card'
import { translate } from '@translate'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { deeplinkNavigate, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/native'

export const MissionsDailyTaskModal = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const store = useStores()
  const navigation = useNavigation()
  const { activeMissions = {}, showDailyTaskModal } = store.MissionsStore
  const { isHowItWorksCardSeen, isUserEligibleForMissions } = store.AppStateStore
  const { mSiteRedirectionParams = {}, missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}
  const { isPersonalisedTargetAvailable } = store.UserStore
  const missions = activeMissions?.missions

  if (!missionsEnabled || !showDailyTaskModal || isPersonalisedTargetAvailable || !isUserEligibleForMissions) {
    return <></>
  }

  const closeModal = () => {
    if (!isHowItWorksCardSeen) {
      store.AppStateStore.setHowItWorksCardSeen(true)
    }
    trackEventCleverTap(TRACK_EVENTS.MILESTONE_SCREEN_CLOSE, store.AuthStore, {
      screen_name: 'Daily Task UI'
    }, true)
    store.MissionsStore.handleDailyTaskModalDisplay(false)
  }

  const navigateToLink = () => {
    if (mSiteRedirectionParams) {
      deeplinkNavigate(navigation, mSiteRedirectionParams, store)
    }
    closeModal()
  }

  const HeaderComponent = () => (
    <>
      <MissionsTotalEarnedRewardCard cardVariant={'default'} onActionPress={closeModal} />
      {
        !isHowItWorksCardSeen ? <MissionsHowItWorksCard /> : null }
    </>
  )

  const keyExtractor = (item: { id: any }, index: any) => `missions-active-tab-item-${item.id}-${index}`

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
        miniGamesTypeId={item.miniGamesTypeId}
        onActionComplete={closeModal}
      />
    )
  }
  return (
      <SwipeModal
        enableSwipe={false}
        showHeader={false}
        isVisible={showDailyTaskModal}
        inOutAnimation={ModalAnimation.SLIDE}
        slideDirection={'bottom'}
        containerStyle={styles.ContainerStyle}
        animationOffset={-350}
        animationDuration={500}
        tag={'MissionsDailyTaskModal'}
        onBackdropPress={closeModal}
        modalType={ModalType.ANIMATED}
      >
        <CustomView style={styles.ModalContainer}>
          <CustomView style={styles.ModalHeader}>
            <CustomView style={styles.HeaderContainer}>
              <CustomText style={styles.HeaderText}>{ translate("missions.dailyTask")}</CustomText>
              <Icon onPress={navigateToLink} name={'header-question'} size={22} color={colors.palette.greyC9}/>
            </CustomView>
            <Icon onPress={closeModal} name={'header-cross'} size={25} color={colors.palette.greyC9}/>
          </CustomView>
          <CustomView style={styles.ListContainer}>
            <CustomFlatList
              data={missions}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              ListHeaderComponent={HeaderComponent}
            />
          </CustomView>
          </CustomView>
      </SwipeModal>
  ) })
