import React, { Fragment, useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, Share, Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CardView, CustomImage, GenericErrorLottie, LoadProgress } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { Icon } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { styles } from './friends-invited.styles'
import moment from 'moment'
import { FilterButtons } from './components/filter-buttons'

const ITEM_HEIGHT = 75

export interface FriendsInvitedProps {
  tabChange: (tabName) => void
  activeTab: string
  isRefreshing: boolean
  setRefreshing: (value) => void
}

const screenId = 'ReferAndEarn'

const FILTERS = [
  { label: 'Invited 90 days ago', key: 'expired' },
  { label: 'Earnings: High To Low', key: 'descending' },
  { label: 'Earnings: Low To High', key: 'ascending' },
]

enum PAN_STATUS {
  'pending'='PendingStageIndicator',
  'missed' = 'MissedStageIndicator',
  'completed' = 'StageReachedIndicator'
}

const NUDGE_MESSAGE = {
  'Pan Verification': translate('accountApi.panNudgeMsg'),
  'Coin Slab 1': translate('accountApi.slabOneNudgeMsg'),
  'Coin Slab 2': translate('accountApi.slabTwoNudgeMsg'),
  'Coin Slab 3': translate('accountApi.slabThreeNudgeMsg')
}

export const FriendsInvited: React.FunctionComponent<FriendsInvitedProps> = observer((props) => {
  const store = useStores()
  // const [refreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { fetchReferralList, referralList } = store.ReferralStore
  const referList = referralList.map(item => item)
  const { tabChange, activeTab, setRefreshing, isRefreshing } = props

  useEffect(() => {
    if (activeTab === 'Friends') {
      (async () => {
        setIsLoading(true)
        await fetchReferralList(screenId)
        setIsLoading(false)
      })()
    }
  }, [activeTab])

  useEffect(() => {
    if (isRefreshing) {
      if (isLoading) return
      (async () => {
        await fetchReferralList('ReferAndEarn')
        setRefreshing(false)
      })()
    }
  }, [isRefreshing])

  const onPressNudge = async(stages, referredName) => {
    const title = typeof stages === 'string' ? stages : stages?.filter(item => item.status === 'active')[0].title
    const referrerName = store.AuthStore.userNickname
    try {
      await Share.share({
        message: NUDGE_MESSAGE[title].replace('__REFERRED_NAME__', referredName).replace('__REFERRER__', referrerName),
        title: title,
      })
    } catch (error) {
    }
  }

  const RenderItem = ({ item }) => {
    const [isExpended, setIsExpended] = useState(false)
    const animatedValue = useRef(new Animated.Value(0)).current
    const activeScaleValue = useRef(new Animated.Value(1)).current

    const toggleArrow = () => {
      setIsExpended(!isExpended)
    }

    const renderNudgeIcon = (stages, name) => {
      return !isExpended ? (
        <TouchableOpacity style={styles.NudgeButtonContainer} onPress={() => onPressNudge(stages, name)}>
          <CustomImage source={images['image_refer_nudge_icon']} style={styles.ShareButton} />
        </TouchableOpacity>
      ) : (
        <View style={styles.ShareButton} />
      )
    }

    const getNumberOfDays = (registrationDate) => {
      const currentDate = moment(new Date()).utc(true)
      const _registrationDate = moment(new Date(registrationDate))
      return currentDate.diff(_registrationDate, 'days')
    }

    useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(activeScaleValue, {
            duration: 650,
            toValue: 2,
            useNativeDriver: true,
          }),
          Animated.timing(activeScaleValue, {
            duration: 650,
            toValue: 1,
            useNativeDriver: true,
          }),
        ]),
      ).start()
    }, [])

    const AnimatedBox = ({ shouldShow }) => {
      useEffect(() => {
        Animated.timing(animatedValue, {
          toValue: shouldShow ? 1 : 0,
          duration: 250,
          easing: Easing.linear,
          useNativeDriver: false,
        }).start()
      }, [shouldShow])

      const renderStages = data => {
        if (!data?.length) {
          return null
        }
        return (
          <View style={styles.FriendReferralStage}>
            <View>
              {data.map((i, index) => {
                if (i.key === 'registration') {
                  return (
                    <Fragment key={i.title + index}>
                      {i.status === 'active' ? (
                        <View style={styles.AlignItemCenter}>
                          <View style={styles.AnimatedActiveIndicatorView}>
                            <View style={[styles.Indicator, styles.ActiveIndicator]} />
                            <Animated.View
                              style={[
                                styles.Indicator,
                                styles.ActiveIndicator,
                                styles.AnimatedActiveIndicator,
                                { transform: [{ scale: activeScaleValue }] },
                              ]}
                            />
                          </View>
                          <View style={[styles.InactiveLineIndicator, styles.CurrentLineIndicator]} />
                        </View>
                      ) : (
                        <View style={styles.AlignItemCenter}>
                          <View style={[styles.Indicator, styles[PAN_STATUS[i.status]]]} />
                          <View style={[styles.LineIndicator, styles[PAN_STATUS[i.status]]]} />
                        </View>
                      )}
                    </Fragment>
                  )
                } else {
                  if (i.status === 'completed') {
                    return (
                      <View key={i.title + index} style={styles.AlignItemCenter}>
                        <View style={[styles.Indicator, styles.StageReachedIndicator]} />
                        <View style={styles.LineIndicator} />
                      </View>
                    )
                  } else if (i.status === 'active') {
                    return (
                      <View key={i.title + index} style={styles.AlignItemCenter}>
                        <View style={styles.AnimatedActiveIndicatorView}>
                          <View style={[styles.Indicator, styles.ActiveIndicator]} />
                          <Animated.View
                            style={[
                              styles.Indicator,
                              styles.ActiveIndicator,
                              styles.AnimatedActiveIndicator,
                              { transform: [{ scale: activeScaleValue }] },
                            ]}
                          />
                        </View>
                        <View style={[styles.InactiveLineIndicator, styles.CurrentLineIndicator]} />
                      </View>
                    )
                  } else {
                    return (
                      <View key={i.title + index} style={styles.AlignItemCenter}>
                        <View style={[styles.Indicator, styles.InactiveIndicator]} />
                        {index !== data.length - 1 && <View style={styles.InactiveLineIndicator} />}
                      </View>
                    )
                  }
                }
              })}
            </View>
            <View style={styles.FriendReferralInfoBlock}>
              {data.map(i => {
                if (i.key === 'registration') {
                  return (
                    <View
                      key={i.title}
                      style={
                        i.status === 'active' ? styles.FriendReferralActiveStage : styles.FriendReferralInactiveStage
                      }
                    >
                      <Text style={styles.FriendReferralInfoHeading}>Pan Verification Sign Up Bonus</Text>
                      <View style={styles.RowCentered}>
                        {i.status === 'missed' && <Text style={styles.PANMissedText}>Missed </Text>}
                        <CustomImage source={images['image_money']} style={{ width: 12, height: 12 }} />
                        <Text style={styles.PANMissedText}>
                          {' '}{i.earned} {i.coinType}
                        </Text>
                      </View>
                      {i.status === 'active' && (
                        <TouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(i.title, item.name)}>
                          <Text style={styles.NudgeButtonText}>Poke Friend</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )
                } else {
                  return (
                    <View
                      key={i.title}
                      style={
                        i.status === 'active' ? styles.FriendReferralActiveStage : styles.FriendReferralInactiveStage
                      }
                    >
                      <View style={styles.RowCentered}>
                        <Text
                          style={
                            i.status === 'active'
                              ? styles.FriendReferralActiveInfoHeading
                              : [
                                styles.FriendReferralInactiveInfoHeading,
                                i.status === 'completed' && styles.FriendReferralCompletedText,
                              ]
                          }
                        >
                          {i.title}:{' '}
                        </Text>
                        <Text
                          style={
                            i.status === 'active'
                              ? styles.FriendReferralActiveInfoText
                              : [
                                styles.FriendReferralInactiveInfoText,
                                i.status === 'completed' && styles.FriendReferralCompletedText,
                              ]
                          }
                        >
                          {i.slabRange}
                        </Text>
                      </View>
                      <View style={styles.RowCentered}>
                        {i.status === 'active' ? (
                          <>
                            <Text style={styles.FriendsInvitedSubText}>Current Coins: </Text>
                            <CustomImage source={images['image_reward_icon']} style={{ height: 15, width: 15 }} />
                            <Text style={styles.FriendsInvitedSubText}>
                              {' '}
                              {Math.floor(i.totalCoins)} | Earning:{' '}
                            </Text>
                            <CustomImage source={images['image_money']} style={{ width: 15, height: 15 }} />
                          </>
                        ) : i.status === 'completed' ? (
                          <>
                            <Text style={styles.FriendsInvitedSubText}>Earning: </Text>
                            <CustomImage source={images['image_money']} style={{ width: 15, height: 15 }} />
                          </>
                        ) : (
                          <Text style={styles.FriendsInvitedSubText}>Expected Earning:</Text>
                        )}
                        <Text
                          style={
                            i.status === 'active'
                              ? styles.FriendsInvitedSubText
                              : [
                                styles.FriendsInvitedSubText,
                                i.status === 'completed' && styles.FriendReferralCompletedText,
                              ]
                          }
                        >
                          {' '}
                          {i.status === 'active' || i.status === 'completed' ? i.rakebackEarned : i.expectedEarnings}
                        </Text>
                      </View>
                      {i.status === 'active' && (
                        <TouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(i.title, item.name)}>
                          <Text style={styles.NudgeButtonText}>Poke Friend</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )
                }
              })}
            </View>
          </View>
        )
      }

      return (
        <>
          {
            <Animated.View
              style={[
                styles.AnimationContainer,
                { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 300] }) },
                { opacity: animatedValue },
              ]}
            >
              {
                renderStages(item.stages)
              }
            </Animated.View>
          }
        </>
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
          <Icon name={'table-arrow-down'} size={10} />
        </Animated.View>
      )
    }
    return (
      <CardView style={styles.CardView}>
        <TouchableOpacity
          style={styles.ContentContainer}
          onPress={toggleArrow}
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        >
          <>
            <View style={styles.TopContent}>
              <Text style={styles.ContentValue}>{item.referralName}</Text>
              <View style={styles.RowCentered}>
                <Text style={styles.ContentText}>{item.mobile} |</Text>
                <Text style={styles.NoOfDaysText}> {getNumberOfDays(item.registrationDate)} Days</Text>
              </View>
            </View>
            <View style={styles.MiddleContent}>
              <View style={styles.RowCentered}>
                <CustomImage source={images['image_money_earned']} style={styles.MoneyEarned} />
                <Text style={styles.ContentValue}>{convertNumberToCommasKLC(item.totalBonusEarned)}</Text>
              </View>
              <Text style={styles.ContentText}>Total Coins Earned</Text>
            </View>
            {renderNudgeIcon(item.stages, item.name)}
            <AnimatedArrow shouldRotate={isExpended} />
          </>
        </TouchableOpacity>
        <AnimatedBox shouldShow={isExpended} />
      </CardView>
    )
  }

  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const listEmptyComponent = () => (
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
  )

  const onPressFilterButtons = async(checked, index) => {
    if (checked) {
      await fetchReferralList('ReferAndEarn')
    } else {
      await fetchReferralList('ReferAndEarn', FILTERS[index]?.key)
    }
  }

  return (
    <View style={styles.Container}>
      {isLoading && !isRefreshing ? (
        <View style={styles.LoaderContainer}>
          <LoadProgress />
        </View>
      ) : (
        <>
          <View style={styles.FilterView}>
            <FilterButtons filters={FILTERS.map(filter => filter.label)} onPress={onPressFilterButtons} />
          </View>
          <FlatList
            data={referList}
            // onRefresh={onRefresh}
            getItemLayout={getItemLayout}
            // refreshing={isRefreshing}
            renderItem={({ item }) => <RenderItem item={item} />}
            keyExtractor={(item, index) => String(index)}
            contentContainerStyle={{ paddingBottom: 0 }}
            ListEmptyComponent={listEmptyComponent}
          />
        </>
      )}
    </View>
  )
})
