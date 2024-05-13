import React, { useEffect } from 'react'
import { View } from 'react-native'

import { useTheme } from '@theme'

import { makeStyles } from './ofc-child-component.styles'
import { OfcPromotionCard } from './ofc-promotion-card'
import { slabsList } from './ofc-promotion-screen'
import { VerticalProgressBar } from './vertical-progress-bar'
import { CustomText } from '@components'
import Animated, { useSharedValue, useAnimatedStyle, withDelay, withTiming } from 'react-native-reanimated'

interface OfcChildComponentProps {
  listItems: slabsList[]
  redeemCategory: FunctionType
  vInitialProgress: number
  coinBalance: number
}

export const OfcChildComponent: React.FunctionComponent<OfcChildComponentProps> = (props: OfcChildComponentProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { listItems, redeemCategory, vInitialProgress, coinBalance } = props
  const animatedGreen2Width = useSharedValue(0)
  const animatedGrey2Width = useSharedValue(0)

  const animatedGreen2ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withDelay(1000, withTiming(animatedGreen2Width.value, { duration: 1000 })),
    }
  })
  const animatedGrey2ProgressStyle = useAnimatedStyle(() => {
    return {
      flex: withTiming(animatedGrey2Width.value, { duration: 0 }),
    }
  })

  useEffect(() => {
    animatedGreen2Width.value = withTiming(vInitialProgress, { duration: 0 })
    animatedGrey2Width.value = withTiming(100 - vInitialProgress, { duration: 0 })
  }, [props.vInitialProgress])

  return (
    <View style={styles.Container}>
      {listItems.map((item, index) => {
        return (
          <View testID={`COIN_SLAB_${item.slabNo}`} key={item.slabNo}>
            <OfcPromotionCard redeemCategory={redeemCategory} item={item} position={index} coinBalance={coinBalance} />
          </View>
        )
      })}

      <View style={styles.VerticalProgressParentContainer}>
        <View style={styles.VerticalProgressContainer}>
          <CustomText style={styles.StartText}>Start</CustomText>
          <View style={styles.CircularProgress} />
          <Animated.View style={[styles.GreenProgress, animatedGreen2ProgressStyle]} />
          <Animated.View style={[styles.GreyProgress, animatedGrey2ProgressStyle]} />
          <View style={styles.FillStyle} />
        </View>
        <View style={styles.VerticalProgressSubContainer}>
          {listItems.map((item, index) => {
            return (
              <VerticalProgressBar
                key={item.slabNo}
                vProgressPercentage={item.vProgressPercentage}
                lastIndex={index === listItems.length - 1}
                item={item}
                index={index}
              />
            )
          })}
        </View>
      </View>
    </View>
  )
}
