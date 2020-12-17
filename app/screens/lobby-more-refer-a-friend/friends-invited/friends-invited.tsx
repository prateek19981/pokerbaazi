import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Animated,
  Easing,
  FlatList,
  Image,
  ImageBackground,
  Share,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'

import { observer } from 'mobx-react-lite'
import { CardView, LoadProgress, ScreenHeader } from '@components'

// import { styles } from './refer-&-earn.styles'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { convertNumberToCommasKLC, Device } from '@utils'

import { useStores } from '@models'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { colors, fonts, Icon } from '@theme'
import { Button } from 'react-native-elements'
import { styles } from './friends-invited.styles'
import Done from './assets/done-icon.svg'
import Pending from './assets/pending-icon.svg'

const Rakeback = require('../../drawer-leaderboard-user-model/assets/total-winnings/total-winnings.png')

const Tab = createMaterialTopTabNavigator()

export interface FriendsInvitedProps {
  navigation: any
}

const customProps = {
  title: 'Referrals',
}

export const FriendsInvited: React.FunctionComponent<FriendsInvitedProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()
  const isFocused = useIsFocused()

  const [pullToRefresh, setPullToRefresh] = useState(false)
  const [cardOpen, setCardOpen] = useState(false)
  const navigation = useNavigation()
  const { fetchReferralList, referralList, isLoading } = store.ReferralStore
  const referList = referralList.map((item) => item)
  const width = Device.screenWidth

  const onShare = async () => {
    try {
      const result = await Share.share({
        message:
          'Share Referal Code With Your Friends and Earn More',
      })
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      console.error(error.message)
    }
  }

  useEffect(() => {
    if (isFocused) {
      // afterCreate()
      fetchReferralList('ReferAndEarn')
    }
  }, [isFocused])

  return (

    <View
      style={styles.Container}
    >
      {isLoading ? <LoadProgress />
        : <FlatList data={referList}
          onRefresh={ () => { fetchReferralList('ReferAndEarn') }}
          refreshing={isLoading}
          renderItem={({ item, index }) => (<RenderItem item={item} />)}
          keyExtractor={(item, index) => String(index)}
          contentContainerStyle={{ paddingBottom: 0 }} />
      }

    </View>
  )
})

const RenderItem = ({ item }) => {
  const [isExpended, setIsExpended] = useState(false)

  const toggleArrow = () => {
    setIsExpended(!isExpended)
  }
  const AnimatedBox = ({ shouldShow }) => {
    const animatedValue = useRef(new Animated.Value(0)).current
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
        {isExpended && (
          <Animated.View style={[
            styles.AnimationContainer,
            { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 57] }) },
            { opacity: animatedValue },
          ]}>
            <View style={styles.AnimatedDetailsBox}>
              {item.kycStatus === 'done' ? <Done style={styles.MB10}/> : <Pending style={styles.MB10}/>}
              <Text style={styles.FTDInfoText}>KYC</Text>
            </View>
            <View style={styles.AnimatedDetailsBox}>
              <Text style={styles.FTDText}>{'\u20B9'}{item.fTD}</Text>
              <Text style={styles.FTDInfoText}>FTD</Text>
            </View>
            <View style={styles.AnimatedDetailsBox}>
              <Text style={styles.FTDText}>{'\u20B9'}{item.fTD}</Text>
              <Text style={styles.FTDInfoText}>Total Deposits</Text>
            </View>
          </Animated.View>
        )
        }</>
    )
  }
  const AnimatedArrow = ({ shouldRotate }) => {
    const animatedValue = useRef(new Animated.Value(0)).current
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
      // shadowRatio={0.1}
      style={styles.CardView}
    >
      <View style={styles.ContentContainer}>
        <>
          <View style={styles.TopContent}>
            <Text style={styles.ContentValue}>{item.referralName}</Text>
            <Text style={styles.ContentText}>Username</Text>
          </View>
          <View style={styles.MiddleContent}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={require('./assets/money-earned/money-earned.png')}
                height={16}
                width={16}
                style={{ marginRight: 5 }} />
              <Text style={styles.ContentValue}>
                {item.totalMoneyEarned}
              </Text>
            </View>

            <Text style={styles.ContentText}>Total Money Earned</Text>
          </View>
          <TouchableOpacity onPress={toggleArrow}>
            <AnimatedArrow shouldRotate={isExpended} />
          </TouchableOpacity>
        </>
      </View>
      <AnimatedBox shouldShow={isExpended} />
    </CardView>
  )
}
