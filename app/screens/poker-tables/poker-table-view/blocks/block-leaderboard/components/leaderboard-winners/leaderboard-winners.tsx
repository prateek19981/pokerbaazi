import { CustomText, ReanimatedCustomImage } from '@components'
import React, { ForwardedRef, forwardRef, memo, useCallback, useEffect, useImperativeHandle, useState } from 'react'
import Reanimated, { interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { PlayerPoints } from '../../../../import/use-game-points'
import { getPointCoordinates } from '../../../../import/use-game-points-native'
import { LEADBOARD_STAR_HEIGHT_OFFSET, styles } from './leaderboard-winners.styles'
import { animateTiming, Device, images } from '@utils'
import { PLAYER_HEIGHT } from '../../../block-player/block-player.styles'
import { useStores } from '@models'

const ThrowRange = [0, 1]

export interface WinnerInfoInterface {
  seatId: number
  prize: number
  username: string
}

interface LeaderboardWinnerProps {
  winner: WinnerInfoInterface
  points: PlayerPoints
}

interface Coordinates {
  type: string
  pointX: number
  pointY: number
}

const LeaderboardWinnerComponent: React.FunctionComponent<LeaderboardWinnerProps> = (props) => {
  const { winner, points } = props
  const { seatId, prize, userId } = winner

  const store = useStores()

  const movingStar = useSharedValue<number>(0, true)
  const winnerAmount = useSharedValue<number>(0, true)
  const coordinates = useSharedValue<Coordinates>({ type: '', pointX: 0, pointY: 0 })

  const finishLeaderboardWinnerAnimation = useCallback(async() => {
    if (!points) return

    const coords = getPointCoordinates(points.seats[seatId]?.params?.value, points.seats[seatId]?.seatShiftTimeline)
    coordinates.value = {
      type: 'moving',
      pointX: coords.translateX,
      pointY: coords.translateY + LEADBOARD_STAR_HEIGHT_OFFSET / 2
    }

    await animateTiming(movingStar, 1, { duration: 400 })
    await animateTiming(winnerAmount, 1, { duration: 400 })
  }, [points])

  const starAnimationStyle = useAnimatedStyle(() => {
    const offset = (Device.isAndroid ? 20 : 0) * Device.tableScale

    let translateX = 0
    let translateY = 0

    const x = coordinates.value?.pointX || 0
    const y = coordinates.value?.pointY + offset || 0
    translateX = interpolate(movingStar.value, ThrowRange, [0, x])
    translateY = interpolate(movingStar.value, ThrowRange, [0, y])

    return {
      opacity: interpolate(movingStar.value, [0, 0.8, 1], [1, 1, 0]),
      transform: [{ translateX }, { translateY }]
    }
  }, [])

  const winnerAmountAnimationStyle = useAnimatedStyle(() => {
    const offset = (Device.isAndroid ? 12 : 0) * Device.tableScale

    const translateX = coordinates.value?.pointX || 0
    const translateY = coordinates.value?.pointY + PLAYER_HEIGHT + offset || 0
    return {
      opacity: interpolate(winnerAmount.value, [0, 1], [0, 1]),
      transform: [{ translateX }, { translateY }]
    }
  }, [])

  useEffect(() => {
    finishLeaderboardWinnerAnimation()
  }, [])

  return (
    <>
      <ReanimatedCustomImage
        source={images.image_table_leaderboard_star}
        style={[styles.LeaderboardWinnerContainer, starAnimationStyle]}
      />
      {userId !== store.AuthStore.userId
        ? (
          <Reanimated.View style={[styles.WinnerAmountContainer, winnerAmountAnimationStyle]}>
            <CustomText style={styles.WinnerAmount}>+₹{prize}</CustomText>
          </Reanimated.View>
        )
        : null}
    </>
  )
}

const LeaderboardWinner = memo(LeaderboardWinnerComponent)

export interface ILeaderboardWinnersRef {
  setWinnersData: (winnersData: any) => void
}

interface ILeaderboardWinnersProps {
  points: PlayerPoints
}

const LeaderboardWinnersComponent = forwardRef((props: ILeaderboardWinnersProps, ref: ForwardedRef<ILeaderboardWinnersRef>) => {
  const { points } = props

  const [winnersInfo, setWinnersInfo] = useState<WinnerInfoInterface[]>([])

  const setWinnersData = (winnersData) => {
    setWinnersInfo(winnersData || [])
  }

  useImperativeHandle(ref, () => ({ setWinnersData }))

  if (!winnersInfo?.length) {
    return null
  }

  return (
    <Reanimated.View style={styles.LeaderboardWinners} pointerEvents={'none'}>
      {winnersInfo.map((winner: WinnerInfoInterface) => (
        <LeaderboardWinner key={winner.seatId} winner={winner} points={points} />
      ))}
    </Reanimated.View>
  )
})

export const LeaderboardWinners = memo(LeaderboardWinnersComponent)
