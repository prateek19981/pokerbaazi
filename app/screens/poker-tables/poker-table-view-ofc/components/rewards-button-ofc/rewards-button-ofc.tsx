import React, { useRef, useEffect } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'

import { styles } from './rewards-button-ofc.styles'
import { PokerTableViewOFC } from 'app/models/poker-tables/poker-table-view-ofc'
import { animateTiming, delay, images } from '@utils'
import Reanimated, { useAnimatedStyle, useSharedValue, interpolate } from 'react-native-reanimated'
import { getImage } from '@assets'

interface OFCRewardsButtonProps {
  table: PokerTableViewOFC
}

export const RewardsButtonOFC: React.FunctionComponent<OFCRewardsButtonProps> = observer((props) => {
  const { table } = props

  const handleOpenOfcRules = useRef(() => {}).current
  const buttonScale = useSharedValue(1, true)
  const textContainerWidth = useSharedValue(0, true)

  // for testing purposes
  const animateButton = async() => {
    await animateTiming(textContainerWidth, 1, { duration: 800 })
    await delay(2500)
    await animateTiming(textContainerWidth, 0, { duration: 500 })
    await delay(800)
    await animateTiming(buttonScale, 1.25, { duration: 700 })
    await animateTiming(buttonScale, 1, { duration: 700 })
  }

  useEffect(() => {
    animateButton()
  }, [])

  const buttonStyle = useAnimatedStyle(() => {
    return { transform: [{ scale: buttonScale.value }] }
  }, [])

  const textContainerStyle = useAnimatedStyle(() => {
    const opacity = interpolate(textContainerWidth.value, [0, 1], [0, 1])
    return {
      opacity,
      transform: [{ translateX: interpolate(textContainerWidth.value, [0, 1], [-278, -288]) }]
    }
  }, [])

  // if (table?.isFantasyHand) return null
  return null

  // return (
  //   <>
  //   <Reanimated.View style={[styles.RewardsButton, buttonStyle]}>
  //     <CustomTouchableOpacity testID="game-table-ofc-rewards-button" style={styles.RewardsContainer} onPress={handleOpenOfcRules}>
  //       <CustomImage source={getImage('image_ofc_rewards')} style={styles.RewardImage} />
  //     </CustomTouchableOpacity>
  //   </Reanimated.View>
  //   <Reanimated.View style={[styles.RewardsTextContainer, textContainerStyle]}>
  //     <CustomText style={styles.RewardsText}>Cashback Earned</CustomText>
  //   </Reanimated.View>
  //   </>
  // )
})
