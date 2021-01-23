import * as React from 'react'
import { memo, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Image, Text, TouchableOpacity, View } from 'react-native'
import { useObserver } from 'mobx-react-lite'
import moment from 'moment'

import { styles } from './list-item.styles'
import { ListComponentProps } from './list-item.props'
import { CardView } from '../../../../components'
import { Icon } from '@theme'
import { convertNumberToCommasKLC, getDate, getTime } from '../../../../utils/format'
import { getDurationFromNow } from '../../../../utils/date'
import { CustomImage } from '../../../../components/custom-image/custom-image'

const ListItemComponent: React.FunctionComponent<ListComponentProps> = (
  props,
) => {
  const {
    item, tournamentDate, buyIn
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
        { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 97] }) },
        { opacity: animatedValue },
      ]}>
        <View style={styles.AnimatedDetailsBox}>
          <Text style={styles.TicketText}>{moment(tournamentDate).format('MMM D, YYYY')}</Text>
          <Text style={styles.TicketText}>{moment(tournamentDate).format('h:mm A')}</Text>
          <Text style={styles.ContentText}>Start Date | Time</Text>
        </View>
        <View style={styles.AnimatedDetailsBox}>
          { item.buyIn ? <View style={styles.BuyInContainer}>
            <CustomImage source={require('./assets/buy-in-icon.png')}
              height={16}
              width={16}
              style={styles.BuyInIconMR} />
            <Text style={styles.TicketText}>{convertNumberToCommasKLC(buyIn, true, false, false)}</Text>
          </View> : <Text style={styles.TicketText}>-</Text>}
          <Text style={styles.ContentText}>Buy In</Text>
        </View>
        <View style={styles.AnimatedDetailsBox}>
          <Text style={styles.TicketText}>{item.ticketRewards ? item.ticketRewards : '-'}</Text>
          <Text style={styles.ContentText}>Rewards</Text>
        </View>
      </Animated.View>
    )
  }

  return (
    <CardView
      style={styles.CardView}
    >
      <View style={styles.ContentContainer}>
        <View style={styles.TopContent}>
          <Text style={styles.ContentValue} numberOfLines={1} ellipsizeMode='tail'>{item.source}</Text>
          <Text style={styles.ContentText}>Source</Text>
        </View>
        <View style={styles.MiddleContent}>
          <Text style={styles.ExpireInValue}>
            {getDurationFromNow(item.expireOn)}
          </Text>
          <Text style={styles.ContentText}>Expires In</Text>
        </View>
        <TouchableOpacity onPress={toggleArrow} hitSlop={{ top: 20, left: 40, right: 40, bottom: 20 }}>
          <AnimatedArrow shouldRotate={isExpended} />
        </TouchableOpacity>
      </View>
      <AnimatedBox shouldShow={isExpended} />
    </CardView>
  )
}

export const ListItem = memo(ListItemComponent)
