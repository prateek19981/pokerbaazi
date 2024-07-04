import React, { useEffect } from 'react'
import { DimensionValue, View } from 'react-native'

import { useTheme } from '@theme'

import { makeStyles } from './ofc-child-component.styles'
import { OfcPromotionCard } from '../ofc-promotion-card'
import { slabsList } from '../../ofc-promotion-screen'
import { VerticalProgressBar } from '../vertical-progress-bar'
import { CustomImage,CustomFastText } from '@components'
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { getImage } from '@assets'
import { Device } from '@utils'


interface OfcChildComponentProps {
  listItems: slabsList[]
  redeemCategory: FunctionType
  vInitialProgress: number
  coinBalance: number
}

const ARROW_OFFSET_TOP = Device.isIOS ? 25 : 27
export const OfcChildComponent: React.FunctionComponent<OfcChildComponentProps> = (props: OfcChildComponentProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { listItems, redeemCategory, vInitialProgress, coinBalance } = props
  const animatedGreenHeight = useSharedValue('2%', true)
  const arrowPos = useSharedValue(ARROW_OFFSET_TOP, true)

  const animatedGreenProgressStyle = useAnimatedStyle(() => {
    return {
      height: animatedGreenHeight.value as DimensionValue,
    }

  })
  const animatedArrow = useAnimatedStyle(() => {
    return {
      top: arrowPos.value,
    }
  })

  useEffect(() => {
    const duration = vInitialProgress === 100 ? 0 : 1000
    animatedGreenHeight.value = withTiming(`${vInitialProgress}%`, { duration })
    arrowPos.value = withTiming(ARROW_OFFSET_TOP + (vInitialProgress / 100) * 30.7, { duration })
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
          <CustomFastText style={styles.StartText}>Start</CustomFastText>
          <View style={styles.CircularProgress} />
          <View style={styles.DefaultProgress} />
          <View style={styles.GreyProgress}>
            <Animated.View style={[styles.GreenProgress, animatedGreenProgressStyle]} />
          </View>
            {vInitialProgress < 100 && <Animated.View style={[styles.ArrowContainer, animatedArrow]}>
              <CustomImage source={getImage('arrow_send')} style={styles.Arrow} />
            </Animated.View>}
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
