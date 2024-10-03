import React, { FunctionComponent, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, Animated, Easing, FlatList, RefreshControl, Share, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, FilterButtons, GenericErrorLottie, Icon, LoadProgress } from '@components'
import { convertNumberToCommasKLC, getDateDifference, getDateInUTC, images, TIME_HANDS, TRACK_EVENTS, trackCustomEventFirebase, } from '@utils'
import { FRIENDS_INITIAL_PAGE_NUM, FRIENDS_INVITED_FILTERS, FRIENDS_INVITED_ITEM_HEIGHT, FRIENDS_INVITED_LIMIT, FRIENDS_INVITED_NUDGE_MESSAGE } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { Logger } from '@services'

import StageIndicators from './components/stage-indicators/stage-indicators'
import StageLevels from './components/stage-levels/stage-levels'
import InviteBanner from '../invite-banner/invite-banner'
import { ReferralTopNavigator } from '../../../navigation/lobby-more-refer-a-friend-navigator'
import NotEligibleForInvite from '../components/not-eligible-for-invite/not-eligible-for-invite'

import { FriendsInvitedProps } from './friends-invited.props'
import { makeStyles } from './friends-invited.styles'

const TabView = observer((props: any) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { referralList, friendsSelectedFilter } = store.ReferralStore

  const { setPageNum, activeTab, setActiveTab, setIsLoading } = props

  useEffect(() => {
    (async () => {
      if (activeTab === 'Friends') {
        setPageNum(FRIENDS_INITIAL_PAGE_NUM)
        setIsLoading(true)
        await store.ReferralStore.fetchReferralList(friendsSelectedFilter?.name, FRIENDS_INITIAL_PAGE_NUM)
        setIsLoading(false)
      }
    })()
  }, [activeTab])

  const onPressFilterButtons = useRef((filter) => {
    setPageNum(FRIENDS_INITIAL_PAGE_NUM)
    if (filter.selected) {
      store.ReferralStore.updateFriendsSelectedFilter(filter)
      store.ReferralStore.fetchReferralList(filter?.name, FRIENDS_INITIAL_PAGE_NUM)
    } else {
      store.ReferralStore.updateFriendsSelectedFilter({})
      store.ReferralStore.fetchReferralList('', FRIENDS_INITIAL_PAGE_NUM)
    }
  }).current

  const filters = useMemo(() => {
    return FRIENDS_INVITED_FILTERS.map((filter) => ({
      ...filter,
      selected: filter.name === friendsSelectedFilter.name,
    }))
  }, [friendsSelectedFilter])

  return (
    <>
      <ReferralTopNavigator {...props} setActiveTab={(tab) => setActiveTab(tab)} activeTab={activeTab} />
      {referralList?.length || friendsSelectedFilter?.name ? (
        <View style={styles.FilterView}>
          <FilterButtons filters={filters} onFilterPress={onPressFilterButtons} />
        </View>
      ) : null}
    </>
  )
})

const EmptyListComponent = (props) => {
  const { isLoading, data, headerComponentData, tabChange } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (!isLoading && data.length === headerComponentData.length) {
    return (
      <View style={styles.MV10}>
        <GenericErrorLottie
          title={translate(`emptyStateMessages.noFriendInvitedHeading`)}
          detail={translate(`emptyStateMessages.noFriendInvited`)}
          lottieSource={images['image_no_private_tables']}
          isLottie={false}
          isImage={true}
          actionText={translate(`emptyStateMessages.inviteFriendsActionText`)}
          onPress={() => tabChange('ReferAndEarn')}
        />
      </View>
    )
  }
  return null
}

const ListFooterComponent = ({ isRefreshingFromBottom, referralList }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (isRefreshingFromBottom) {
    return (
      <ActivityIndicator
        style={styles.ActivityIndicator}
        hidesWhenStopped={true}
        color={isDark ? colors.palette.whiteEA : colors.palette.blue04}
        size='large'
      />
    )
  } else if (referralList.length) {
    return (<View style={styles.BlankView} />)
  }
  return null
}

const RenderItem = observer((props: any) => {

  const { isLoading, pageRefresh, onPressNudge } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { referralList } = store.ReferralStore

  const [isExpended, setIsExpended] = useState(false)
  const animatedValue = useRef(new Animated.Value(0)).current

  if (props.section === 'topBanner') {
    return <InviteBanner />
  } else if (props.section === 'tabs') {
    return <TabView referralList={referralList} {...props} />
  } else if (props.section === 'loader') {
    return isLoading && !pageRefresh ? <LoadProgress visible={true} containerStyle={styles.LoaderContainer} /> : null
  } else if (props.section === 'emptyList') {
    return <EmptyListComponent {...props} />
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

      if (!props.stages?.length) {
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
              <StageIndicators data={props.stages} />
            </View>
            <StageLevels data={props.stages} item={props} onPressNudge={onPressNudge} />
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
                <CustomText style={styles.ContentValue}>{props.referralName}</CustomText>
                <View style={styles.RowCentered}>
                  <CustomText style={styles.ContentText}>{props.mobile} |</CustomText>
                  <CustomText style={styles.NoOfDaysText}> {getNumberOfDays(props.registrationDate)} Days</CustomText>
                </View>
              </View>
              <View style={styles.MiddleContent}>
                <View style={styles.RowCentered}>
                  <CustomImage source={images['image_money_earned']} style={styles.MoneyEarned} />
                  <CustomText style={styles.ContentValue}>{convertNumberToCommasKLC(props.totalBonusEarned)}</CustomText>
                </View>
                <CustomText style={styles.ContentText}>{translate('inviteAndEarn.friendsInvited.totalCoinsEarned')}</CustomText>
              </View>
              {renderNudgeIcon(props.stages, props.referralName)}
              <AnimatedArrow shouldRotate={isExpended} />
            </>
          </CustomTouchableOpacity>
          <AnimatedBox shouldShow={isExpended} />
        </CardView>
      )
    })
    return (
      <View style={styles.ListView}>
        <ListItem />
      </View>
    )
  }
})

const FriendsInvited: FunctionComponent<FriendsInvitedProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { referralList, totalRecords, friendsSelectedFilter } = store.ReferralStore

  const [isLoading, setIsLoading] = useState(true)
  const [pageRefresh, setPageRefresh] = useState(false)
  const [isRefreshingFromBottom, setIsRefreshingFromBottom] = useState(false)
  const [pageNum, setPageNum] = useState(FRIENDS_INITIAL_PAGE_NUM)

  const headerComponentData = [{ section: 'topBanner' }, { section: 'tabs' }, { section: 'loader' }, { section: 'emptyList' }]
  const data = [...headerComponentData, ...referralList]
  const { referralCode } = store.ReferralStore

  const onRefresh = useCallback(async () => {
    setPageRefresh(true)
    if (!isLoading) {
      setPageNum(FRIENDS_INITIAL_PAGE_NUM)
      store.ReferralStore.updateFriendsSelectedFilter({})
      await store.ReferralStore.fetchReferralList(friendsSelectedFilter?.name, FRIENDS_INITIAL_PAGE_NUM)
    }
    setPageRefresh(false)
  }, [])

  const onPressNudge = async (stages, referredName) => {
    try {
      const activeStage = typeof stages === 'string' ? stages : stages?.filter((item) => item.status === 'active')[0]
      const title = typeof stages === 'string' ? stages : activeStage?.releaseMethod ? activeStage.releaseMethod : activeStage?.title
      const referrerName = store.AuthStore.userNickname
      trackCustomEventFirebase(TRACK_EVENTS.SHARE, store.AuthStore, {
        clicked_item_text: 'Nudge',
        clicked_item_section: 'Friends Invited',
        referral_code: referralCode?.referralCode,
      })

      await Share.share({
        message: FRIENDS_INVITED_NUDGE_MESSAGE[title].replace('__REFERRED_NAME__', referredName).replace('__REFERRER__', referrerName),
      })
    } catch (error) {
      Logger.error('Friends Invited:: onPressNudge', error)
    }
  }

  const onEndReached = async () => {
    if (isRefreshingFromBottom || totalRecords < FRIENDS_INVITED_LIMIT * (pageNum + 1)) return
    setIsRefreshingFromBottom(true)
    await store.ReferralStore.fetchReferralList(friendsSelectedFilter?.name, pageNum + 1)
    setIsRefreshingFromBottom(false)
    setPageNum(pageNum + 1)
  }

  const getItemLayout = (data, index) => {
    return { length: FRIENDS_INVITED_ITEM_HEIGHT, offset: FRIENDS_INVITED_ITEM_HEIGHT * index, index }
  }

  if (!referralCode?.referralCode && isLoading) {
    return <LoadProgress visible={true} />
  }

  if (referralCode?.rafStatus !== 'active' && !isLoading) {
    return <NotEligibleForInvite />
  }

  const renderItem = ({ item }) => {
    return (
      <RenderItem
        isLoading={isLoading}
        pageRefresh={pageRefresh}
        onPressNudge={onPressNudge}
        setIsLoading={setIsLoading}
        setPageNum={setPageNum}
        data={data}
        headerComponentData={headerComponentData}
        {...item}
        {...props}
      />
    )
  }

  return (
    <FlatList
      data={data}
      getItemLayout={getItemLayout}
      stickyHeaderIndices={[1]}
      renderItem={renderItem}
      refreshControl={<RefreshControl refreshing={pageRefresh} onRefresh={onRefresh} />}
      keyExtractor={(item, index) => String(index)}
      contentContainerStyle={styles.FlatListContainer}
      onEndReached={onEndReached}
      ListFooterComponent={<ListFooterComponent isRefreshingFromBottom={isRefreshingFromBottom} referralList={referralList} />}
      onEndReachedThreshold={0.2}
    />
  )
})

export default FriendsInvited
