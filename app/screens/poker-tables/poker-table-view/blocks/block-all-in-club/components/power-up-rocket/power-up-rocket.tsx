import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import Animated, { runOnJS, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'

import { PokerTableType, useStores } from '@models'
import { getDateDiffInMilliseconds } from '@utils'
import { CustomImage } from '@components'
import { getImage } from '@assets'
import { colors } from '@theme'
import { GameState } from '@services'
import { TABS_BUTTON_SIZE } from '../../../../../poker-tables.constants'

import { styles } from './power-up-rocket.styles'
import { LOBBY_ID } from '@constants'

const CIRCLE_SIZE = TABS_BUTTON_SIZE
const STROKE_WIDTH = 2
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2
const CIRCUMFERENCE = RADIUS * 2 * Math.PI

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

// NOTE: [Manish] for handling issue of delay in setting gameState
const powerUpEnabledLobbies = [LOBBY_ID.RING_GAME, LOBBY_ID.ALL_IN_OR_FOLD, LOBBY_ID.OPEN_FACE, LOBBY_ID.PRIVATE_TABLE]

export const AicPowerUpRocketComponent = (props: { remainingTimeInMillis: number; totalTimeInMillis: number }) => {
  const store = useStores()

  const { remainingTimeInMillis, totalTimeInMillis } = props

  const progress = useSharedValue(1)

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: CIRCUMFERENCE * progress.value
  }))

  const refreshUserPowerUpData = (): void => {
    store.UserStore.getActivePromotions('AicPowerUpRocket', { aic_member_data: true })
  }

  useEffect(() => {
    if (remainingTimeInMillis && totalTimeInMillis) {
      progress.value = (remainingTimeInMillis / totalTimeInMillis)
      progress.value = withTiming(0, { duration: remainingTimeInMillis }, (finished) => {
        if (finished) runOnJS(refreshUserPowerUpData)()
      })
    }
  }, [remainingTimeInMillis, totalTimeInMillis])

  return (
    <View pointerEvents={'none'} style={styles.AicPowerUpRocketContainer}>
      <Svg width={CIRCLE_SIZE + STROKE_WIDTH / 2} height={CIRCLE_SIZE + STROKE_WIDTH / 2} style={styles.AicPowerUpTimer}>
        <Circle
          cx={CIRCLE_SIZE / 2}
          cy={CIRCLE_SIZE / 2}
          r={RADIUS}
          stroke={colors.palette.transparent}
          strokeWidth={STROKE_WIDTH}
          pointerEvents={'none'}
          fill={colors.palette.transparent}
        />
        <AnimatedCircle
          cx={CIRCLE_SIZE / 2}
          cy={CIRCLE_SIZE / 2}
          r={RADIUS}
          stroke={colors.palette.goldD8B}
          strokeWidth={STROKE_WIDTH}
          strokeDasharray={CIRCUMFERENCE}
          animatedProps={animatedProps}
          fill={colors.palette.transparent}
          transform={`rotate(+270 ${CIRCLE_SIZE / 2} ${CIRCLE_SIZE / 2})`}
        />
      </Svg>
      <CustomImage contentFit={'contain'} source={getImage('aic_power_up_rocket')} style={styles.AicPowerUpRocket} />
    </View>
  )
}

export const AicPowerUpRocket = observer(() => {
  const store = useStores()

  const { isPowerUpActive, aicMemberData } = store.AICStore
  const powerUpEndTime = aicMemberData.powerUpEndTime
  const powerUpStartTime = aicMemberData.powerUpStartTime
  const { enabled: isAicEnabledForTable } = store.AppStaticConfigStore.aicConfig?.table || {}
  const table = store.PokerTables.activeTable as PokerTableType
  const gameState = table?.c?.gameState || {} as GameState

  if (!table || table.isPracticeTable || !powerUpEnabledLobbies.includes(table.lobbyId) || gameState?.isPracticeGame || gameState?.isZoomGame || gameState?.isTourney || !powerUpEndTime || !isAicEnabledForTable || !isPowerUpActive) {
    return null
  }

  const remainingTimeInMillis = (new Date(powerUpEndTime).getTime() - Date.now())
  const totalTimeInMillis = getDateDiffInMilliseconds(powerUpStartTime, powerUpEndTime)

  if (remainingTimeInMillis > 0 && totalTimeInMillis > 0) {
    return <AicPowerUpRocketComponent remainingTimeInMillis={remainingTimeInMillis} totalTimeInMillis={totalTimeInMillis} />
  } else {
    return null
  }

})
