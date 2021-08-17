import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, FlatList, Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, GenericErrorLottie, LoadProgress, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { Icon } from '@theme'
import { translate } from '@translate'
import { config } from '@config'

import Done from './assets/done-icon.svg'
import Pending from './assets/pending-icon.svg'
import { styles } from './friends-invited.styles'

const ITEM_HEIGHT = 75

export interface FriendsInvitedProps {
  navigation: any
}

const screenId = 'ReferAndEarn'

export const FriendsInvited: React.FunctionComponent<FriendsInvitedProps> = observer(() => {
  const store = useStores()
  const [refreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const navigation = useNavigation()
  const { fetchReferralList, referralList } = store.ReferralStore
  const referList = referralList.map((item) => item)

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

  const RenderItem = ({ item }) => {
    const [isExpended, setIsExpended] = useState(false)
    const animatedValue = useRef(new Animated.Value(0)).current

    const toggleArrow = () => {
      setIsExpended(!isExpended)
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

      return (
        <>
          {(
            <Animated.View style={[
              styles.AnimationContainer,
              { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 97] }) },
              { opacity: animatedValue },
            ]}>
              <View style={styles.AnimatedDetailsBox}>
                {item.kycStatus.toLowerCase() === 'done' ? <Done style={styles.MB10} /> : <Pending style={styles.MB10} />}
                <Text style={styles.FTDInfoText}>KYC</Text>
              </View>
              <View style={styles.AnimatedDetailsBox}>
                <Text style={styles.FTDText}>{'\u20B9'}{item.fTD}</Text>
                <Text style={styles.FTDInfoText}>FTD</Text>
              </View>
              <View style={styles.AnimatedDetailsBox}>
                <Text style={styles.FTDText}>{'\u20B9'}{convertNumberToCommasKLC(item.totalDeposit, false, true)}</Text>
                <Text style={styles.FTDInfoText}>Total Deposits</Text>
              </View>
            </Animated.View>
          )
          }</>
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
        <Animated.View style={{
          transform: [
            {
              rotate: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: ['0deg', '180deg'],
              }),
            },
          ],
        }}>
          <Icon name={'table-arrow-down'} size={10} />
        </Animated.View>
      )
    }
    return (

      <CardView
        style={styles.CardView}
      >
        <TouchableOpacity style={styles.ContentContainer} onPress={toggleArrow} activeOpacity={config.BUTTON_ACTIVE_OPACITY}>
          <>
            <View style={styles.TopContent}>
              <Text style={styles.ContentValue}>{item.referralName}</Text>
              <Text style={styles.ContentText}>Username</Text>
            </View>
            <View style={styles.MiddleContent}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <CustomImage source={images['image_money_earned']}
                  style={styles.MoneyEarned} />
                <Text style={styles.ContentValue}>
                  {(item.totalMoneyEarned).toFixed(2)}
                </Text>
              </View>

              <Text style={styles.ContentText}>Total Money Earned</Text>
            </View>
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
      onPress={() => { navigation.navigate('Refer & Earn') }}
    />
  )

  return (
    <View style={styles.Container}>
      {isLoading && !refreshing ? <LoadProgress />
        : <FlatList data={referList}
          onRefresh={onRefresh}
          getItemLayout={getItemLayout}
          refreshing={refreshing}
          renderItem={({ item }) => (<RenderItem item={item} />)}
          keyExtractor={(item, index) => String(index)}
          contentContainerStyle={{ paddingBottom: 0 }}
          ListEmptyComponent={listEmptyComponent}
        />
      }
    </View>
  )
})
