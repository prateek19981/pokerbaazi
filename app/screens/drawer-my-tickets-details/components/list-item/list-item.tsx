import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Text, View } from 'react-native'

import { CardView, CustomImage, CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'
import { Icon, useTheme } from '@theme'

import { ListItemComponentProps } from './list-item.props'
import { makeStyles } from './list-item.styles'

const ListItemComponent: React.FunctionComponent<ListItemComponentProps> = (props) => {
  const { item, tournamentDate, buyIn } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isExpanded, setIsExpanded] = useState(false)
  const animatedValue = useRef(new Animated.Value(0)).current

  const toggleArrow = () => {
    setIsExpanded(prevState => !prevState)
  }

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isExpanded ? 1 : 0,
      duration: 250,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start()
  }, [isExpanded])

  const AnimatedArrow = useCallback(() => (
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
      <Icon style={styles.Arrow} name={'table-arrow-down'} size={10} />
    </Animated.View>
  ), [animatedValue])

  const AnimatedBox = useCallback(() => (
    <Animated.View style={[
      styles.AnimationContainer,
      { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 97] }) },
      { opacity: animatedValue },
    ]}>
      <View style={styles.AnimatedDetailsBox}>
        <Text style={styles.TicketText}>{formatDate(tournamentDate, DATE_FORMAT.MMM_D_YYYY)}</Text>
        <Text style={styles.TicketText}>{formatDate(tournamentDate, DATE_FORMAT.h_mm_A)}</Text>
        <Text style={styles.ContentText}>Start Date | Time</Text>
      </View>
      <View style={styles.AnimatedDetailsBox}>
        { item.buyIn ? <View style={styles.BuyInContainer}>
          <CustomImage source={images['image_buy_in_icon']}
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
  ), [item, tournamentDate, buyIn, animatedValue])

  return (
    <CardView style={styles.CardView}>
      <CustomTouchableOpacity onPress={toggleArrow} style={styles.Container}>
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
          <AnimatedArrow />
        </View>
      </CustomTouchableOpacity>
      <AnimatedBox/>
    </CardView>
  )
}

export const ListItem: React.FunctionComponent<ListItemComponentProps> = memo(ListItemComponent)
