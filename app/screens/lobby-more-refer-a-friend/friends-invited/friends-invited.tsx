import React, { FunctionComponent, memo, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Animated, Easing, FlatList, RefreshControl, Share, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, LoadProgress } from '@components'
import { convertNumberToCommasKLC, getDateDifference, getDateInUTC, images, TIME_HANDS, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { Sentry } from '@services'
import { FRIENDS_INITIAL_PAGE_NUM, FRIENDS_INVITED_FILTERS, FRIENDS_INVITED_ITEM_HEIGHT, FRIENDS_INVITED_LIMIT, FRIENDS_INVITED_NUDGE_MESSAGE } from '@constants'

import StageIndicators from './components/stage-indicators/stage-indicators'
import StageLevels from './components/stage-levels/stage-levels'
import InviteBanner from '../invite-banner/invite-banner'
import { ReferralTopNavigator } from '../../../navigation/lobby-more-refer-a-friend-navigator'
import FilterButtons from '../components/filter-buttons/filter-buttons'
import NotEligibleForInvite from '../components/not-eligible-for-invite/not-eligible-for-invite'

import { FriendsInvitedProps } from './friends-invited.props'
import { makeStyles } from './friends-invited.styles'

const FriendsInvited: FunctionComponent<FriendsInvitedProps> = observer((props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const [isLoading, setIsLoading] = useState(true)
  const [pageRefresh, setPageRefresh] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const { fetchReferralList, referralList, totalRecords, friendsSelectedFilter, updateFriendsSelectedFilter } = store.ReferralStore
  const referList = referralList.map((item) => item)
  const headerComponentData = [
    { section: 'topBanner' },
    { section: 'tabs' },
    { section: 'loader' },
    { section: 'emptyList' },
  ]
  const data = [...headerComponentData, ...referList]
  const [pageNum, setPageNum] = useState(FRIENDS_INITIAL_PAGE_NUM)
  const { referralCode } = store.ReferralStore
  const { tabChange, activeTab, setActiveTab } = props

  const setPageToInitialNum = () => {
    if (pageNum !== FRIENDS_INITIAL_PAGE_NUM) {
      setPageNum(FRIENDS_INITIAL_PAGE_NUM)
    }
  }

  useEffect(() => {
    if (activeTab === 'Friends') {
      setPageToInitialNum();
      (async () => {
        setIsLoading(true)
        await fetchReferralList(
          translate('inviteAndEarn.friendsInvited.screenId'),
          friendsSelectedFilter?.key,
          FRIENDS_INITIAL_PAGE_NUM,
        )
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (isLoading) return
    if (pageRefresh) {
      setPageToInitialNum()
      updateFriendsSelectedFilter({})
      ;(async () => {
        await fetchReferralList(
          translate('inviteAndEarn.friendsInvited.screenId'),
          friendsSelectedFilter?.key,
          FRIENDS_INITIAL_PAGE_NUM,
        )
        setPageRefresh(false)
      })()
    }
  }, [pageRefresh])

  const onRefresh = useCallback(() => {
    setPageRefresh(true)
  }, [])

  const onPressNudge = async (stages, referredName) => {
    try {
      const activeStage = typeof stages === 'string' ? stages : stages?.filter((item) => item.status === 'active')[0]
      const title =
        typeof stages === 'string' ? stages : activeStage?.releaseMethod ? activeStage.releaseMethod : activeStage.title
      const referrerName = store.AuthStore.userNickname
      trackCustomEventFirebase(TRACK_EVENTS.SHARE, store.AuthStore,
        {
          clicked_item_text: "Nudge",
          clicked_item_section: "Friends Invited",
          referral_code: referralCode?.referralCode
        }
      )

      await Share.share({
        message: FRIENDS_INVITED_NUDGE_MESSAGE[title]
          .replace('__REFERRED_NAME__', referredName)
          .replace('__REFERRER__', referrerName),
      })
    } catch (error) {
      Sentry.log(error)
    }
  }

  const onEndReached = async () => {
    if (isRefreshingFromBottom || totalRecords < FRIENDS_INVITED_LIMIT * (pageNum + 1)) return
    setIsRefreshingFromBottom(true)
    await fetchReferralList(translate('inviteAndEarn.friendsInvited.screenId'), friendsSelectedFilter?.key, pageNum + 1)
    setIsRefreshingFromBottom(false)
    setPageNum(pageNum + 1)
  }

  const listFooterComponent = () =>
    isRefreshingFromBottom ? (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={colors.palette.blue04}
        size="large"
      />
    ) : (referralList?.length
      ? <View style={styles.BlankView}/> : null)

  const getItemLayout = (data, index) => {
    return { length: FRIENDS_INVITED_ITEM_HEIGHT, offset: FRIENDS_INVITED_ITEM_HEIGHT * index, index }
  }

  const EmptyListComponent = () =>
    !isLoading && data.length === headerComponentData.length ? (
      <View style={styles.MV10}>
        <GenericErrorLottie
          title={translate(`emptyStateMessages.noFriendInvitedHeading`)}
          detail={translate(`emptyStateMessages.noFriendInvited`)}
          lottieSource={images['image_no_private_tables']}
          isLottie={false}
          isImage={true}
          actionText={translate(`emptyStateMessages.inviteFriendsActionText`)}
          onPress={() => {
            tabChange('ReferAndEarn')
          }}
        />
      </View>
    ) : null

  const onPressFilterButtons = (checked, index) => {
    setPageNum(FRIENDS_INITIAL_PAGE_NUM)
    if (checked) {
      updateFriendsSelectedFilter({})
      fetchReferralList(translate('inviteAndEarn.friendsInvited.screenId'), '', FRIENDS_INITIAL_PAGE_NUM)
    } else {
      const filter = FRIENDS_INVITED_FILTERS[index]
      updateFriendsSelectedFilter(filter)
      fetchReferralList(translate('inviteAndEarn.friendsInvited.screenId'), filter?.key, FRIENDS_INITIAL_PAGE_NUM)
    }
  }

  const getFilters = () => {
    return FRIENDS_INVITED_FILTERS.map((filter) => filter.label)
  }

  const RenderItem = ({ item }) => {

    const [isExpended, setIsExpended] = useState(false)
    const animatedValue = useRef(new Animated.Value(0)).current

    if (item.section === 'topBanner') {
      return <InviteBanner />
    } else if (item.section === 'tabs') {
      return (
        <View>
          <ReferralTopNavigator
          {...props}
          setActiveTab={(tab) => setActiveTab(tab)}
          activeTab={activeTab}
        />{referralList?.length
          ? <View style={styles.FilterView}>
              <FilterButtons filters={getFilters()} onPress={onPressFilterButtons} filterApplied={friendsSelectedFilter}/>
            </View> : null}
        </View>
      )
    } else if (item.section === 'loader') {
      return isLoading && !pageRefresh ? (
        <LoadProgress visible={true} containerStyle={styles.LoaderContainer}/>
      ) : null
    } else if (item.section === 'emptyList') {
      return <EmptyListComponent />
    } else {
      const toggleArrow = () => {
        setIsExpended(!isExpended)
      }

      const renderNudgeIcon = (stages, name) => {
        return !isExpended ? (
          <CustomTouchableOpacity style={styles.NudgeButtonContainer} onPress={() => onPressNudge(stages, name)}>
            <CustomImage source={images['image_refer_nudge_icon']} style={styles.ShareButton} />
          </CustomTouchableOpacity>
        ) : (
          <View style={styles.ShareButton} />
        )
      }

      const getNumberOfDays = (registrationDate) => {
        const currentDate = getDateInUTC(new Date(), true)
        const _registrationDate = getDateInUTC(new Date(registrationDate))
        return getDateDifference(currentDate, _registrationDate, TIME_HANDS.DAYS)
      }

      const AnimatedBox = ({ shouldShow }) => {
        useEffect(() => {
          Animated.timing(animatedValue, {
            toValue: shouldShow ? 1 : 0,
            duration: 250,
            easing: Easing.linear,
            useNativeDriver: false,
          }).start()
        }, [shouldShow])

        if (!item.stages?.length) {
          return null
        }

        return (
          <Animated.View
            style={[
              styles.AnimationContainer,
              { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 300] }) },
              { opacity: animatedValue },
            ]}
          >
            <View style={styles.FriendReferralStage}>
              <View style={styles.StageContainer}>
                <StageIndicators data={item.stages} />
              </View>
              <StageLevels data={item.stages} item={item} onPressNudge={onPressNudge} />
            </View>
          </Animated.View>
        )
      }
      const AnimatedArrow = ({ shouldRotate }) => {
        useEffect(() => {
          Animated.timing(animatedValue, {
            toValue: shouldRotate ? 1 : 0,
            duration: 250,
            easing: Easing.linear,
            useNativeDriver: false,
          }).start()
        }, [shouldRotate])
        return (
          <Animated.View
            style={{
              transform: [
                {
                  rotate: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '180deg'],
                  }),
                },
              ],
            }}
          >
            <Icon style={styles.Arrow} name={'table-arrow-down'} size={10} />
          </Animated.View>
        )
      }

      const ListItem = memo(() => {
        return (
          <CardView style={styles.CardView}>
            <CustomTouchableOpacity style={styles.ContentContainer} onPress={toggleArrow}>
              <>
                <View style={styles.TopContent}>
                  <CustomText style={styles.ContentValue}>{item.referralName}</CustomText>
                  <View style={styles.RowCentered}>
                    <CustomText style={styles.ContentText}>{item.mobile} |</CustomText>
                    <CustomText style={styles.NoOfDaysText}> {getNumberOfDays(item.registrationDate)} Days</CustomText>
                  </View>
                </View>
                <View style={styles.MiddleContent}>
                  <View style={styles.RowCentered}>
                    <CustomImage source={images['image_money_earned']} style={styles.MoneyEarned} />
                    <CustomText style={styles.ContentValue}>{convertNumberToCommasKLC(item.totalBonusEarned)}</CustomText>
                  </View>
                  <CustomText style={styles.ContentText}>{translate('inviteAndEarn.friendsInvited.totalCoinsEarned')}</CustomText>
                </View>
                {renderNudgeIcon(item.stages, item.referralName)}
                <AnimatedArrow shouldRotate={isExpended} />
              </>
            </CustomTouchableOpacity>
            <AnimatedBox shouldShow={isExpended} />
          </CardView>
        )
      })
      return <View style={styles.ListView}><ListItem /></View>
    }
  }

  if (!referralCode?.referralCode && isLoading) {
    return <LoadProgress visible={true} />
  }

  if (referralCode?.rafStatus !== 'active' && !isLoading) {
    return <NotEligibleForInvite />
  }

  return (
    <FlatList
      data={data}
      getItemLayout={getItemLayout}
      stickyHeaderIndices={[1]}
      renderItem={({ item }) => <RenderItem item={item} />}
      refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}
      keyExtractor={(item, index) => String(index)}
      contentContainerStyle={styles.FlatListContainer}
      onEndReached={onEndReached}
      ListFooterComponent={listFooterComponent}
      onEndReachedThreshold={0.2}
    />
  )
})

export default FriendsInvited
