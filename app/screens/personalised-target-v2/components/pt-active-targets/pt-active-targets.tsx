import { getImage } from '@assets'
import { CustomFlashList, CustomImage, CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView, Icon, PTActiveTargetItem } from '@components'
import { PT_MODAL_TYPES } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { makeStyles } from './pt-active-targets.styles'

export const PTActiveTargetsList = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const navigation = useNavigation()
  const store = useStores()

  const { openPtModal } = store.PersonalisedTargetStoreV2

  const [isLoading, setIsLoading] = useState(true)
  const [activeTargetsList, setActiveTargetsList] = useState([])

  useEffect(() => {
    (async () => {
      const result = await store.PersonalisedTargetStoreV2.getPersonalisedTargets('active')
      setActiveTargetsList(result?.activeTargets)
      setIsLoading(false)
    })()
  }, [])

  const goToBalanceMechanics = () => {
    navigation.navigate('PersonalisedTargetsFaq')
  }

  const openPtDetailsModal = (type, data = {}) => {
    openPtModal(type, data)
    trackEventCleverTap(TRACK_EVENTS.PT_REWARD_LISTING_INFO_CLICKED, store.AuthStore, {
      info_button: type === PT_MODAL_TYPES.ELIGIBLE_GAMES ? 'eligible_games' : 'no_withdraw_streak',
      source: 'PersonalisedTarget'
    })
  }

  const ListFooterComponent = () => (
    <CustomTouchableOpacity onPress={goToBalanceMechanics}>
      <CustomShadowedView style={styles.SmallCardView}>
        <CustomView style={styles.Wrapper}>
          <CustomView style={styles.CenteredRowWithFlex}>
            <CustomView style={styles.OtherSectionsIconContainer}>
              <Icon name={'header-question'} color={colors.palette.blue67} size={22} />
            </CustomView>
            <CustomView style={styles.ButtonTextContainer}>
              <CustomText style={styles.OtherGreyStaticText}>{'Frequently Asked Questions'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView style={styles.ArrowContainer}>
            <CustomView style={styles.Arrow} />
          </CustomView>
        </CustomView>
      </CustomShadowedView>
    </CustomTouchableOpacity>
  )

  const EmptyView = () => (
    <CustomView style={styles.EmptyViewContainer}>
      <CustomImage resizeMode={'contain'} style={styles.EmptyViewIcon} source={getImage('image_treasure_chest')} />
      <CustomText style={styles.EmptyViewDetail}>{'No Active Missions!'}</CustomText>
      {/* <CustomText style={styles.EmptyViewInfo}>{'Play games and earn coins to claim rewards'}</CustomText> */}
    </CustomView>
  )

  const renderItem = ({ item }) => (
    <PTActiveTargetItem
      targetData={item}
      containerStyle={styles.ItemContainer}
      showWithdrawStreakInfoModal={() => openPtDetailsModal(PT_MODAL_TYPES.WITHDRAW_STREAK)}
      openEligibleGamesModal={() => openPtDetailsModal(PT_MODAL_TYPES.ELIGIBLE_GAMES, item)}
      trackEvent={true}
    />
  )

  const listKeyExtractor = useRef((_, index) => `target-summary-${index}`).current

  return (
    <>
      {!activeTargetsList?.length && !isLoading
        ? <CustomView style={styles.EmptyView}>
          {EmptyView()}
          {ListFooterComponent()}
        </CustomView>
        : <CustomFlashList
          keyExtractor={listKeyExtractor}
          // stickyHeaderIndices={[2]}
          data={activeTargetsList}
          // isRefreshing={isRefreshing}
          renderItem={renderItem}
          contentContainerStyle={styles.ListContentContainer}
          containerStyle={styles.Container}
          // onRefresh={onRefresh}
          isLoading={isLoading}
          // ListEmptyComponent={EmptyView}
          ListFooterComponent={!isLoading ? ListFooterComponent : null}
        // refreshControl={<RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white} onRefresh={onRefresh}/>}
        />
      }
    </>
  )
})