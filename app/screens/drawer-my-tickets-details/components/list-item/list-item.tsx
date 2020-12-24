import * as React from 'react'
import { Animated, Easing, Image, Text, TouchableOpacity, View } from 'react-native'

import { useObserver } from 'mobx-react-lite'

import { styles } from './list-item.styles'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { ListComponentProps } from './list-item.props'
import { CardView } from '../../../../components'
import { colors, Icon } from '@theme'
import { convertNumberToCommasKLC, getDate, getTime } from '../../../../utils/format'
import { memo, useEffect, useRef, useState } from 'react'

const ListItemComponent: React.FunctionComponent<ListComponentProps> = (
  props,
) => {
  const {
    item
  } = props

  const [isExpended, setIsExpended] = useState(false)
  const animatedValue = useRef(new Animated.Value(0)).current

  const toggleArrow = () => {
    setIsExpended(prevState => !prevState)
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
      <Animated.View style={[
        styles.AnimationContainer,
        { marginVertical: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 20] }) },
        { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 57] }) },
        { opacity: animatedValue },
      ]}>
        <View style={styles.AnimatedDetailsBox}>
          <Text style={styles.FTDText}>{item.tournamentDate}</Text>
          <Text style={styles.ContentText}>Start Date | Time</Text>
        </View>
        <View style={styles.AnimatedDetailsBox}>
          <View style={styles.BuyInContainer}>
            <Image source={require('./assets/buy-in-icon.png')}
              height={16}
              width={16}
              style={styles.BuyInIconMR} />
            <Text style={styles.FTDText}>{item.ticketValue}</Text>
          </View>
          <Text style={styles.ContentText}>Buy In</Text>
        </View>
        <View style={styles.AnimatedDetailsBox}>
          <Text style={styles.FTDText}>{item.ticketRewards}</Text>
          <Text style={styles.ContentText}>Rewards</Text>
        </View>
      </Animated.View>
    )
  }

  return useObserver(() => (
    <CardView
      style={styles.CardView}
    >
      <View style={styles.ContentContainer}>
        <View style={styles.TopContent}>
          <Text style={styles.ContentValue}>{item.ticketName}</Text>
          <Text style={styles.ContentText}>Source</Text>
        </View>
        <View style={styles.MiddleContent}>
          <Text style={styles.ExpireInValue}>
            {item.ticketExpiry}
          </Text>
          <Text style={styles.ContentText}>Expires In</Text>
        </View>
        <TouchableOpacity onPress={toggleArrow} hitSlop={{ top: 20, left: 40, right: 40, bottom: 20 }}>
          <AnimatedArrow shouldRotate={isExpended} />
        </TouchableOpacity>
      </View>
      <AnimatedBox shouldShow={isExpended} />
    </CardView>
  ))
}

export const ListItem = memo(ListItemComponent)
