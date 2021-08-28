import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, Share, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomImage, GenericErrorLottie, LoadProgress } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import { Icon } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { styles } from './friends-invited.styles'

const ITEM_HEIGHT = 75

export interface FriendsInvitedProps {
  tabChange: (tabName) => void
}

const screenId = 'ReferAndEarn'

enum PAN_STATUS {
  'pending'='PendingStageIndicator',
  'missed' = 'MissedStageIndicator',
  'completed' = 'StageReachedIndicator'
}

export const FriendsInvited: React.FunctionComponent<FriendsInvitedProps> = observer((props) => {
  const store = useStores()
  const [refreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const navigation = useNavigation()
  const { fetchReferralList, referralList } = store.ReferralStore
  const referList = referralList.map(item => item)
  const { tabChange } = props

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchReferralList(screenId)
      setIsLoading(false)
    })()
  }, [])

  const onRefresh = async () => {
    if (isLoading) return
    setRefreshing(true)
    await fetchReferralList('ReferAndEarn')
    setRefreshing(false)
  }

  const onPressNudge = async() => {
    try {
      await Share.share({
        message: 'Complete Task',
        title: 'Nudge',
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

    const renderShareIcon = () => {
      return !isExpended ? (
        <CustomImage source={images['image_refer_share_icon']} style={styles.ShareButton} />
      ) : (
        <View style={styles.ShareButton}/>
      )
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
        return (
          <View style={styles.FriendReferralStage}>
            <View>
              {data.map((i, index) => {
                if (i.key === 'registration') {
                  return (
                    <View style={styles.AlignItemCenter}>
                      <View style={[styles.Indicator, styles[PAN_STATUS[i.status]]]} />
                      <View style={[styles.LineIndicator, styles[PAN_STATUS[i.status]]]} />
                    </View>
                  )
                } else {
                  if (i.status === 'completed') {
                    return (
                      <View style={styles.AlignItemCenter}>
                        <View style={[styles.Indicator, styles.StageReachedIndicator]} />
                        <View style={styles.LineIndicator} />
                      </View>
                    )
                  } else if (i.status === 'active') {
                    return (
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
                    )
                  } else {
                    return (
                      <View style={styles.AlignItemCenter}>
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
                    <View style={styles.FriendReferralInactiveStage}>
                      <Text style={styles.FriendReferralInfoHeading}>Pan Verification</Text>
                      <View style={styles.RowCentered}>
                        <CustomImage source={images['image_money']} style={{ width: 15, height: 15 }} />
                        <Text style={{ fontSize: 10 }}>
                          {i.earned} {i.coinType}
                        </Text>
                      </View>
                    </View>
                  )
                } else {
                  return (
                    <View
                      style={
                        i.status === 'active' ? styles.FriendReferralActiveStage : styles.FriendReferralInactiveStage
                      }
                    >
                      <View style={styles.RowCentered}>
                        <Text
                          style={
                            i.status === 'active'
                              ? styles.FriendReferralActiveInfoHeading
                              : [styles.FriendReferralInactiveInfoHeading, i.status === 'completed' && styles.FriendReferralCompletedText]
                          }
                        >
                          {i.title}:{' '}
                        </Text>
                        <Text
                          style={
                            i.status === 'active'
                              ? styles.FriendReferralActiveInfoText
                              : [styles.FriendReferralInactiveInfoText, i.status === 'completed' && styles.FriendReferralCompletedText]
                          }
                        >
                          {i.slabRange}
                        </Text>
                      </View>
                      <View style={styles.RowCentered}>
                        {i.status === 'active' || i.status === 'completed' ? (
                          <>
                            <Text style={[styles.FriendReferralActiveInfoText, i.status === 'completed' && styles.FriendReferralCompletedText]}>Current Coins: </Text>
                            <CustomImage source={images['image_reward_icon']} style={{ height: 15, width: 15 }} />
                            <Text style={[styles.FriendReferralActiveInfoText, i.status === 'completed' && styles.FriendReferralCompletedText]}> {i.totalCoins} | Earning: </Text>
                            <CustomImage source={images['image_money']} style={{ width: 15, height: 15 }} />
                          </>
                        ) : (
                          <Text style={styles.FriendReferralInactiveInfoText}>Expected Earning:</Text>
                        )}
                        <Text
                          style={
                            i.status === 'active'
                              ? styles.FriendReferralActiveInfoText
                              : [styles.FriendReferralInactiveInfoText, i.status === 'completed' && styles.FriendReferralCompletedText]
                          }
                        >
                          {' '}
                          {i.status === 'active' || i.status === 'completed' ? i.rakebackEarned : i.expectedEarnings}
                        </Text>
                      </View>
                      {i.status === 'active' && (
                        <TouchableOpacity style={styles.NudgeButton} onPress={onPressNudge}>
                          <Text style={styles.NudgeButtonText}>NUDGE</Text>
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
              <Text style={styles.ContentText}>{item.mobile}</Text>
            </View>
            <View style={styles.MiddleContent}>
              <View style={styles.RowCentered}>
                <CustomImage source={images['image_money_earned']} style={styles.MoneyEarned} />
                <Text style={styles.ContentValue}>{item.totalBonusEarned.toFixed(2)}</Text>
              </View>
              <Text style={styles.ContentText}>Total Money Earned</Text>
            </View>
            {renderShareIcon()}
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
  )

  return (
    <View style={styles.Container}>
      {isLoading && !refreshing ? (
        <LoadProgress />
      ) : (
        <FlatList
          data={referList}
          onRefresh={onRefresh}
          getItemLayout={getItemLayout}
          refreshing={refreshing}
          renderItem={({ item }) => <RenderItem item={item} />}
          keyExtractor={(item, index) => String(index)}
          contentContainerStyle={{ paddingBottom: 0 }}
          ListEmptyComponent={listEmptyComponent}
        />
      )}
    </View>
  )
})
