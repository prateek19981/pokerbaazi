import React, {
  forwardRef,
  memo,
  Ref,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react'
import { Animated, InteractionManager, View, Text, Easing } from 'react-native'

import { isNumber, interpolate, convertNumberToCommasKLC } from '@utils'
import { styles, chipWidth, chipHeight, textWidth } from './block-move-chips.style'
import ChipIcon from './assets/chip.svg'
import { PotProps, ChipProps, MoveChipsProps } from './block-move-chips.props'

const chipsSteps = {
  START: 0,
  BET: 150,
  COLLECTION: 650,
  WIN: 1150,
}

const chipsBumpSteps = {
  START: 0,
  BUMP: 50,
}

const potsSteps = {
  HIDDEN: 0,
  ACTIVE: 200,
  BUMP: 250,
}

const { add, Value } = Animated

const maxSectionStacks = 7
const maxRowStacks = 3

const margin = 4

const getPotInfo = i => {
  const section = Math.floor(i / maxSectionStacks)
  const row = Math.floor((i - section * maxSectionStacks) / maxRowStacks) + section * maxRowStacks
  return { section, row }
}

const useRequestAnimationFrames = () => {
  const requests = useRef({}).current

  useEffect(() => {
    return () => {
      const arrRequests = Object.keys(requests)

      if (arrRequests.length) {
        arrRequests.forEach(key => {
          cancelAnimationFrame(requests[key])
        })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    clear,
    create,
  }
}

const Pot: React.FunctionComponent<PotProps> = memo(
  (props: PotProps) => {
    const { pointPot, animatedValue, amount } = props

    const animatedStyles = useMemo(
      () => ({
        opacity: animatedValue.interpolate({
          inputRange: [potsSteps.HIDDEN, potsSteps.ACTIVE],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        }),
        transform: [
          { translateX: pointPot.x },
          { translateY: pointPot.y },
          {
            scale: animatedValue.interpolate({
              inputRange: [potsSteps.HIDDEN, potsSteps.ACTIVE, potsSteps.BUMP],
              outputRange: [0, 1, 1.4],
              extrapolate: 'clamp',
            }),
          },
        ],
      }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [],
    )

    const image = useMemo(
      () => (
        <View style={styles.Image}>
          <ChipIcon />
        </View>
      ),
      [],
    )

    return (
      <Animated.View style={[styles.Container, styles.ChipContainer, animatedStyles]}>
        {image}
        <Text style={styles.Text}>{`${convertNumberToCommasKLC(amount)}  `}</Text>
      </Animated.View>
    )
  },
  (prevProps, nextProps) => nextProps.amount === prevProps.amount,
)

const Chip: React.FunctionComponent<ChipProps> = memo(
  (props: ChipProps) => {
    const { point, pointPot, animatedBump, animatedValue, amount } = props

    const animatedCollectionStyles = useMemo(() => {
      const _animatedValue = animatedValue.interpolate({
        inputRange: [chipsSteps.BET, chipsSteps.COLLECTION, chipsSteps.WIN],
        outputRange: [0, 1, 2],
        extrapolate: 'clamp',
      })
      const animatedChipMoving = _animatedValue.interpolate({
        inputRange: [0, 1, 2],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      })

      return {
        opacity: _animatedValue.interpolate({
          inputRange: [0, 0.7, 1.2, 2],
          outputRange: [1, 0, 0, 1],
        }),
        transform: [
          {
            translateX: interpolate(animatedChipMoving, {
              inputRange: [0, 1],
              outputRange: [point.x, pointPot.x],
            }),
          },
          {
            translateY: interpolate(animatedChipMoving, {
              inputRange: [0, 1],
              outputRange: [point.y, pointPot.y],
            }),
          },
          {
            scale: animatedBump.interpolate({
              inputRange: [chipsBumpSteps.START, chipsBumpSteps.BUMP],
              outputRange: [1, 1.4],
              extrapolate: 'clamp',
            }),
          },
        ],
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const animatedBetStyle = useMemo(() => {
      const animatedBet = animatedValue.interpolate({
        inputRange: [chipsSteps.START, chipsSteps.BET],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })

      const opacity = animatedBet.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })

      return {
        background: {
          opacity,
          transform: [
            {
              translateX: animatedBet.interpolate({
                inputRange: [0, 1],
                outputRange: [textWidth, 0],
                extrapolate: 'clamp',
              }),
            },
          ],
        },
        image: {
          opacity,
          transform: [
            {
              translateX: animatedBet.interpolate({
                inputRange: [0, 1],
                outputRange: [textWidth, 0],
                extrapolate: 'clamp',
              }),
            },
            {
              rotate: animatedBet.interpolate({
                inputRange: [0, 1],
                outputRange: ['180deg', '0deg'],
                extrapolate: 'clamp',
              }),
            },
          ],
        },
        text: {
          opacity: animatedBet.interpolate({
            inputRange: [0.5, 1, 2],
            outputRange: [0, 1, 0],
            extrapolate: 'clamp',
          }),
          transform: [
            {
              translateX: animatedBet.interpolate({
                inputRange: [0, 1],
                outputRange: [chipWidth / 2, 0],
                extrapolate: 'clamp',
              }),
            },
            {
              scale: animatedBet.interpolate({
                inputRange: [0, 1],
                outputRange: [0.8, 1],
                extrapolate: 'clamp',
              }),
            },
          ],
        },
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const backgroundAndImage = useMemo(
      () => (
        <>
          <Animated.View style={[styles.ChipContainer, styles.Background, animatedBetStyle.background]} />
          <Animated.View style={[styles.Image, animatedBetStyle.image]}>
            <ChipIcon />
          </Animated.View>
        </>
        // eslint-disable-next-line react-hooks/exhaustive-deps
      ),
      [],
    )

    return (
      <Animated.View style={[styles.Container, animatedCollectionStyles]}>
        {backgroundAndImage}
        <Animated.Text style={[styles.Text, animatedBetStyle.text]}>
          {`${convertNumberToCommasKLC(amount)} `}
        </Animated.Text>
      </Animated.View>
    )
  },
  (prevProps, nextProps) => nextProps.amount === prevProps.amount,
)

const pointDefault = { x: new Value(0), y: new Value(0) }
const initialPots = new Array(14).fill(0)
const initialChips = new Array(8).fill(0)

export const BlockMoveChips: React.FunctionComponent<MoveChipsProps> = memo(
  forwardRef((props: MoveChipsProps, ref) => {
    const {
      points,
      onBetAnimationStart,
      onBetAnimationEnd,
      onCollectAnimationStart,
      onCollectAnimationEnd,
      onWinAnimationStart,
      onWinAnimationEnd,
    } = props

    const userAnimatedPoints = points.playerChips
    const bankAnimatedPoint = points.bank

    const animations = useRef({
      bet: null,
      collect: null,
      win: null,
      pot: null,
    }).current

    const animationRequests = useRequestAnimationFrames()

    const [totalPotAmount, setTotalPotAmount] = useState(0)
    const [potsAmounts, setPotsAmounts] = useState([0])
    const [chipsAmounts, setChipsAmounts] = useState(initialChips)
    const totalChipsAmounts = useRef(initialChips.map(() => []))

    const animatedChips = useRef(initialChips.map(() => new Value(0))).current
    const animatedChipsBump = useRef(initialChips.map(() => new Value(0))).current
    const animatedPots = useRef(initialPots.map((_, i) => new Value(i === 0 ? potsSteps.ACTIVE : potsSteps.HIDDEN)))
      .current

    const resetChips = () => {
      animatedChips.forEach(value => value.setValue(0))
      setChipsAmounts([...initialChips])
    }

    const resetPots = () => {
      animatedPots.forEach((value, i) => value.setValue(i === 0 ? potsSteps.ACTIVE : potsSteps.HIDDEN))
      setPotsAmounts([0])
      totalChipsAmounts.current = initialChips.map(() => [])
    }

    const reset = () => {
      resetChips()
      resetPots()
      setTotalPotAmount(0)
    }

    const betChips = (time, chips = []) => {
      const newAmounts = [...chipsAmounts]

      const currentChips = {
        update: [],
        create: [],
      }

      chips.forEach(({ seatId, amount }) => {
        if (chipsAmounts[seatId] && chipsAmounts[seatId] !== amount) {
          currentChips.update.push(animatedChipsBump[seatId])
        } else {
          currentChips.create.push(animatedChips[seatId])
        }

        const seatAmounts = totalChipsAmounts.current[seatId]

        if (!seatAmounts.length) {
          seatAmounts.push(Number(amount))
        } else {
          seatAmounts[seatAmounts.length - 1] = Number(amount)
        }
        newAmounts[seatId] = amount
      })

      setChipsAmounts(newAmounts)

      if (isNumber(time) && currentChips.update.length && time < chipsBumpSteps.BUMP * 2) {
        if (time) {
          currentChips.update.forEach(value => {
            value.setValue(chipsBumpSteps.BUMP > time ? time : time - chipsBumpSteps.BUMP)
          })
        }
        animationRequests.create('updateChips', () => {
          Animated.parallel(
            currentChips.update.map(value =>
              Animated.sequence([
                Animated.timing(value, {
                  toValue: chipsBumpSteps.BUMP,
                  duration: chipsBumpSteps.BUMP - time > 0 ? chipsBumpSteps.BUMP - time : 0,
                  useNativeDriver: true,
                }),
                Animated.timing(value, {
                  toValue: chipsBumpSteps.START,
                  duration: time - chipsBumpSteps.BUMP < 0 ? chipsBumpSteps.BUMP * 2 - time : chipsBumpSteps.BUMP,
                  useNativeDriver: true,
                }),
              ]),
            ),
          ).start(() => {
            animationRequests.clear('updateChips')
          })
        })
      }

      if (currentChips.create.length) {
        if (isNumber(time) && time < chipsSteps.BET) {
          if (time) {
            currentChips.create.forEach(value => {
              value.setValue(time)
            })
          }
          animationRequests.create('bet', () => {
            !!onBetAnimationStart && onBetAnimationStart()

            animations.bet = Animated.parallel(
              currentChips.create.map(value =>
                Animated.timing(value, {
                  toValue: chipsSteps.BET,
                  duration: chipsSteps.BET - time,
                  useNativeDriver: true,
                }),
              ),
            ).start(() => {
              animationRequests.clear('bet')
              animations.bet = null
              !!onBetAnimationEnd && onBetAnimationEnd()
            })
          })
        } else {
          currentChips.create.forEach(value => {
            value.setValue(chipsSteps.BET)
          })
        }
      }
    }

    const collectChips = time => {
      totalChipsAmounts.current.forEach(seatAmounts => {
        seatAmounts.push([])
      })

      if (animations.collect) {
        animations.collect.stop()
        animations.collect = null
      }

      const fromValue = chipsSteps.BET
      const toValue = chipsSteps.COLLECTION

      const chips = []
      chipsAmounts.forEach((amount, index) => {
        if (amount) {
          chips.push(animatedChips[index])
        }
      })

      if (isNumber(time) && time < toValue - fromValue) {
        if (time) {
          chips.forEach(value => {
            value.setValue(fromValue + time)
          })
        }

        !!onCollectAnimationStart && onCollectAnimationStart()
        animations.collect = Animated.parallel(
          chips.map(value =>
            Animated.timing(value, {
              toValue,
              duration: toValue - time,
              useNativeDriver: true,
              easing: Easing.out(Easing.ease),
            }),
          ),
        ).start(() => {
          animations.collect = null
          !!onCollectAnimationEnd && onCollectAnimationEnd()
        })
      } else {
        chips.forEach(value => value.setValue(toValue))
      }
    }

    const winChips = (time, chips = []) => {
      const newChipsAmounts = [...chipsAmounts]
      const currentAnimatedChips = chips.map(({ seatId, profit, winAmount }) => {
        // const seatAmounts = totalChipsAmounts.current[seatId]
        // const userBet = Number(seatAmounts.reduce((prev, current) => Number(prev) + Number(current), 0))

        newChipsAmounts[seatId] = winAmount

        return animatedChips[seatId]
      })

      setChipsAmounts(newChipsAmounts)

      animationRequests.clear('win')

      if (animations.win) {
        animations.win.stop()
        animations.win = null
      }

      if (isNumber(time) && time < chipsSteps.WIN - chipsSteps.COLLECTION) {
        currentAnimatedChips.forEach(value => {
          value.setValue(chipsSteps.COLLECTION + time)
        })

        animationRequests.create('win', () => {
          !!onWinAnimationStart && onWinAnimationStart()
          animations.win = Animated.parallel(
            currentAnimatedChips.map(value =>
              Animated.timing(value, {
                toValue: chipsSteps.WIN,
                duration: chipsSteps.WIN - time,
                useNativeDriver: true,
              }),
            ),
          ).start(() => {
            animationRequests.clear('bet')
            animations.win = null
            !!onWinAnimationEnd && onWinAnimationEnd()
          })
        })
      } else {
        currentAnimatedChips.forEach(value => {
          value.setValue(chipsSteps.WIN)
        })
      }
    }

    const updatePotsAmounts = (time, newPots) => {
      InteractionManager.runAfterInteractions(() => {
        setPotsAmounts(newPots)
      })

      animationRequests.clear('stack')

      // update -> create && remove
      const currentAnimatedPots = {
        create: [], // 200ms
        remove: [], // 200ms
        update: [], // 100ms = 50 + 50
      }

      newPots.forEach((amount, index) => {
        if (!isNumber(potsAmounts[index])) {
          currentAnimatedPots.create.push(animatedPots[index])
        } else if (potsAmounts[index] !== amount) {
          currentAnimatedPots.update.push(animatedPots[index])
        }
      })

      // find pots which should be removed
      potsAmounts.forEach((amount, index) => {
        if (!newPots[index]) {
          currentAnimatedPots.remove.push(animatedPots[index])
        }
      })

      if (animations.pot) {
        animations.pot.stop()
        animations.pot = null
      }

      const updateDuration = currentAnimatedPots.update.length ? 100 : 0
      const createAndRemoveDuration = currentAnimatedPots.create.length || currentAnimatedPots.remove.length ? 200 : 0
      const totalDuration = updateDuration + createAndRemoveDuration

      if (isNumber(time) && time < totalDuration) {
        if (time && updateDuration) {
          currentAnimatedPots.update.forEach(value => value.setValue(time >= updateDuration ? updateDuration : time))
        }

        if (time > updateDuration && time < totalDuration) {
          currentAnimatedPots.create.forEach(value => value.setValue(time - updateDuration))
          currentAnimatedPots.remove.forEach(value => value.setValue(time - updateDuration))
        }

        animationRequests.create('stack', () => {
          const arr = []

          if (updateDuration) {
            arr.push(
              Animated.parallel(
                currentAnimatedPots.update.map(value =>
                  Animated.sequence([
                    Animated.timing(value, {
                      toValue: potsSteps.BUMP,
                      duration: updateDuration / 2,
                      useNativeDriver: true,
                    }),
                    Animated.timing(value, {
                      toValue: potsSteps.ACTIVE,
                      duration: updateDuration / 2,
                      useNativeDriver: true,
                    }),
                  ]),
                ),
              ),
            )
          }

          if (createAndRemoveDuration) {
            arr.push(
              Animated.parallel([
                ...currentAnimatedPots.create.map(value =>
                  Animated.timing(value, {
                    toValue: potsSteps.ACTIVE,
                    duration: createAndRemoveDuration,
                    useNativeDriver: true,
                  }),
                ),
                ...currentAnimatedPots.remove.map(value =>
                  Animated.timing(value, {
                    toValue: potsSteps.HIDDEN,
                    duration: createAndRemoveDuration,
                    useNativeDriver: true,
                  }),
                ),
              ]),
            )
          }

          animations.pot = Animated.sequence(arr).start(() => {
            animations.pot = null
            resetChips()
            // animatedChips.forEach(value => value.setValue(0))
            animationRequests.clear('stack')
          })
        })
      } else {
        resetChips()
        // animatedChips.forEach(value => value.setValue(0))
        currentAnimatedPots.create.forEach(value => value.setValue(potsSteps.ACTIVE))
        currentAnimatedPots.remove.forEach(value => value.setValue(potsSteps.HIDDEN))
      }
    }

    const updateTotalPotAmount = newTotalPotAmount => {
      InteractionManager.runAfterInteractions(() => {
        setTotalPotAmount(newTotalPotAmount)
      })
    }

    useImperativeHandle(ref, () => {
      return {
        betChips,
        collectChips,
        winChips,
        updatePotsAmounts,
        updateTotalPotAmount,
        reset,
      }
    })

    const potsPositions = useMemo(() => {
      const rows = []

      animatedPots.forEach((el, i) => {
        const { row } = getPotInfo(i)

        if (!rows[row]) {
          rows[row] = []
        }

        rows[row].push(i)
      })

      const chipsWidthWithMargin = chipWidth + margin
      const columnPositions = [
        [0, chipsWidthWithMargin / 2, chipsWidthWithMargin],
        [-chipsWidthWithMargin / 2, chipsWidthWithMargin / 2, 0],
        [-chipsWidthWithMargin, 0, chipsWidthWithMargin],
      ]

      return animatedPots.map((_, i) => {
        const { row } = getPotInfo(i)
        const columns = rows[row]

        const indexColumn = columns.findIndex(el => i === el)
        const totalItemsColumn = columns.reduce((prev, c) => {
          const animatedPot = animatedPots[c].interpolate({
            inputRange: [potsSteps.HIDDEN, potsSteps.ACTIVE],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          })

          return prev ? add(prev, animatedPot || 0) : animatedPot
        }, 0)

        const offsetY = row * (chipHeight + margin)
        const offsetX = totalItemsColumn.interpolate({
          inputRange: [1, 2, 3],
          outputRange: columnPositions.map((positions, i) => positions[indexColumn]),
          extrapolate: 'clamp',
        })

        return {
          y: add(bankAnimatedPoint.y, offsetY),
          x: add(bankAnimatedPoint.x, offsetX),
        }
      })
    }, [animatedPots, bankAnimatedPoint])

    const potsComponents = useMemo(
      () =>
        animatedPots.map((animatedValue, index) => {
          const amount = potsAmounts[index] || 0
          const potAnimatedPoint = potsPositions[index]

          return amount ? (
            <Pot key={index} pointPot={potAnimatedPoint} animatedValue={animatedValue} amount={amount} />
          ) : null
        }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [potsAmounts],
    )

    const chipsComponents = useMemo(
      () =>
        animatedChips.map((animatedValue, index) => {
          const point = userAnimatedPoints[index] || pointDefault
          const amount = chipsAmounts[index] || 0
          const animatedBump = animatedChipsBump[index]

          return (
            <Chip
              key={index}
              point={point}
              pointPot={bankAnimatedPoint}
              animatedValue={animatedValue}
              animatedBump={animatedBump}
              amount={amount}
            />
          )
          // eslint-disable-next-line react-hooks/exhaustive-deps
        }),
      [chipsAmounts],
    )

    return (
      <>
        <Animated.Text style={styles.TextTotalPot}>Total Pot {totalPotAmount}</Animated.Text>
        {potsComponents}
        {chipsComponents}
      </>
    )
  }),
  () => true,
)
