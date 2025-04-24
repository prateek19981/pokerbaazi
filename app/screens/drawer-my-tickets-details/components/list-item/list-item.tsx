import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Easing, View } from 'react-native'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, getDurationFromNow, images } from '@utils'
import { useTheme } from '@theme'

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
      useNativeDriver: false
    }).start()
  }, [isExpanded])

  const AnimatedArrow = useCallback(() => (
    <Animated.View style={{
      transform: [
        {
          rotate: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: ['0deg', '180deg']
          })
        }
      ]
    }}>
      <Icon style={styles.Arrow} name={'table-arrow-down'} size={10} />
    </Animated.View>
  ), [animatedValue])

  const AnimatedBox = useCallback(() => (
    <Animated.View style={[
      styles.AnimationContainer,
      { height: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, 97] }) },
      { opacity: animatedValue }
    ]}>
      <View style={styles.AnimatedDetailsBox}>
        <CustomText style={styles.TicketText}>{formatDate(tournamentDate, DATE_FORMAT.MMM_D_YYYY)}</CustomText>
        <CustomText style={styles.TicketText}>{formatDate(tournamentDate, DATE_FORMAT.h_mm_A)}</CustomText>
        <CustomText style={styles.ContentText}>Start Date | Time</CustomText>
      </View>
      <View style={styles.AnimatedDetailsBox}>
        { item.buyIn
          ? <View style={styles.BuyInContainer}>
            <CustomImage source={images.image_buy_in_icon}
              style={styles.BuyInIconMR} />
            <CustomText style={styles.TicketText}>{convertNumberToCommasKLC(buyIn, true, false, false)}</CustomText>
          </View>
          : <CustomText style={styles.TicketText}>-</CustomText>}
        <CustomText style={styles.ContentText}>Buy In</CustomText>
      </View>
      <View style={styles.AnimatedDetailsBox}>
        <CustomText style={styles.TicketText}>{item.ticketRewards ? item.ticketRewards : '-'}</CustomText>
        <CustomText style={styles.ContentText}>Rewards</CustomText>
      </View>
    </Animated.View>
  ), [item, tournamentDate, buyIn, animatedValue])

  return (
    <CardView style={styles.CardView}>
      <CustomTouchableOpacity onPress={toggleArrow} style={styles.Container}>
        <View style={styles.ContentContainer}>
          <View style={styles.TopContent}>
            <CustomText style={styles.ContentValue} numberOfLines={1} ellipsizeMode='tail'>{item.source}</CustomText>
            <CustomText style={styles.ContentText}>Source</CustomText>
          </View>
          <View style={styles.MiddleContent}>
            <CustomText style={styles.ExpireInValue}>
              {getDurationFromNow(item.expireOn)}
            </CustomText>
            <CustomText style={styles.ContentText}>Expires In</CustomText>
          </View>
          <AnimatedArrow />
        </View>
      </CustomTouchableOpacity>
      <AnimatedBox/>
    </CardView>
  )
}

export const ListItem: React.FunctionComponent<ListItemComponentProps> = memo(ListItemComponent)
