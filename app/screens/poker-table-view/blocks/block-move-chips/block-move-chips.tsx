import React, { forwardRef, useEffect, memo, useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, TextInput } from 'react-native'
import { Device, interpolate, isNumber, } from '@utils'
import { chipHeight, chipWidth, styles, textWidth } from './block-move-chips.style'
import { IconChip, IconChipTypes } from '@components'
import { ChipProps, MoveChipsProps } from './block-move-chips.props'

const POT_UPDATE_DURATION = 100
const POT_CREATE_DURATION = 200

const { add, Value } = Animated

const maxSectionStacks = 7
const maxRowStacks = 3

const margin = 4 * Device.tableScale
const horizontalMargin = 12

const getPotInfo = i => {
  const section = Math.floor(i / maxSectionStacks)
  const row = Math.floor((i - section * maxSectionStacks) / maxRowStacks) + section * maxRowStacks
  return { section, row }
}

const getChipType = index => {
  switch (index % 7) {
    case 0:
      return IconChipTypes.Yellow
    case 1:
      return IconChipTypes.Default
    case 2:
      return IconChipTypes.Purple
    case 3:
      return IconChipTypes.Pink
    case 4:
      return IconChipTypes.Maroon
    case 5:
      return IconChipTypes.Blue
    case 6:
      return IconChipTypes.Default
    default:
      return IconChipTypes.Default
  }
}

function createAnimatedComponentFrowardingRef<P, S>(Component: React.ComponentClass<P, S>) {
  return forwardRef<React.Component<P, S>, P>((props, ref) => {
    class Wrapper extends React.Component<P, S> {
      render() {
        return <Component {...this.props} ref={ref} />
      }
    }

    const AnimatedWrapper = Animated.createAnimatedComponent(Wrapper)
    // @ts-ignore
    return <AnimatedWrapper {...props} />

  })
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
  }, [])

  const clear = useCallback(name => {
    if (requests[name]) {
      cancelAnimationFrame(requests[name])
      requests[name] = null
    }

  }, [])

  const create = useCallback((name, cb) => {
    requests[name] = requestAnimationFrame(cb)
  }, [])

  return {
    clear,
    create,
  }
}

const AnimatedTextInput = createAnimatedComponentFrowardingRef(TextInput)

const Pot: React.FunctionComponent<any> = memo(
  props => {
    const { duration, animatedValue, amountRef, isMove, point, notMove, index, potsCount, isTwain } = props

    const animatedStyles = useMemo(
      () => {
        // const opacity = Animated.multiply(
        //   isMove.interpolate({
        //     inputRange: [0.95, 1],
        //     outputRange: [1, 0],
        //     extrapolate: 'clamp',
        //   }),
        //   animatedValue.interpolate({
        //     inputRange: [duration.MOVE_CHIPS_POTS_HIDDEN, duration.MOVE_CHIPS_POTS_ACTIVE],
        //     outputRange: [0, 1],
        //     extrapolate: 'clamp',
        //   }),
        // )

        const scale = animatedValue.interpolate({
          inputRange: [duration.MOVE_CHIPS_POTS_HIDDEN, duration.MOVE_CHIPS_POTS_ACTIVE, duration.MOVE_CHIPS_POTS_BUMP],
          outputRange: [0, 1, 1.4],
          extrapolate: 'clamp',
        })

        return {
          // chip: {
          //   opacity,
          //   transform: [
          //     {
          //       translateX: Animated.subtract(point.x, Animated.multiply(notMove, textWidth / 2)),
          //     },
          //     { translateY: point.y },
          //     { scale },
          //   ],
          // },
          // container: {
          //   opacity: Animated.multiply(
          //     opacity,
          //     isMove.interpolate({
          //       inputRange: [0, 0.5],
          //       outputRange: [1, 0],
          //       extrapolate: 'clamp',
          //     }),
          //   ),
          //   transform: [{ translateX: point.x }, { translateY: point.y }, { scale }],
          // },
          background: {
            opacity: isMove.interpolate({
              inputRange: [0, 0.5],
              outputRange: [1, 0],
              extrapolate: 'clamp',
            }),
            transform: [{ translateX: point.x }, { translateY: point.y }, { scale }],
          },
        }
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [],
    )
    return (
    // <>
    //   {/* <Animated.View style={[styles.Container, styles.PotContainer, animatedStyles.background]} /> */}
    //   {/* /!* <Animated.View style={[styles.Container, styles.TextContainer, animatedStyles.container]}> *!/ */}
    //   {/* <AnimatedTextInput ref={amountRef} style={[styles.Text, styles.Container, styles.PotContainer, animatedStyles.background]} editable={false} underlineColorAndroid={null} /> */}
    //   {/* /!* </Animated.View> *!/ */}
    //   {/* <IconChip */}
    //   {/*  animated={true} */}
    //   {/*  type={getChipType(potsCount < 2 ? 1 : index)} */}
    //   {/*  style={[styles.WinContainer, animatedStyles.chip, styles.Image]} */}
    //   {/* /> */}

      <Animated.View style={[styles.Container, styles.PotContainer, animatedStyles.background]} >
        <IconChip type={getChipType(potsCount < 2 ? 1 : index)} style={styles.Image} />
        <TextInput ref={amountRef} style={styles.Text} editable={false} underlineColorAndroid={null} />
      </Animated.View>
      // </>
    )
  },
  (prevProps, nextProps) => nextProps.amount === prevProps.amount,
)

const Chip: React.FunctionComponent<ChipProps> = memo(
  (props: ChipProps) => {
    const { point, duration, pointPot, amountRef, animatedBump, animatedValue, blockOpacity } = props

    const animatedCollectionStyles = useMemo(() => {
      const _animatedValue = animatedValue.interpolate({
        inputRange: [
          duration.MOVE_CHIPS_CHIP_BET,
          duration.MOVE_CHIPS_CHIP_COLLECTION,
          duration.MOVE_CHIPS_CHIP_WIN,
        ],
        outputRange: [0, 1, 2],
        extrapolate: 'clamp',
      })
      const animatedChipMoving = _animatedValue.interpolate({
        inputRange: [0, 1, 2],
        outputRange: [0, 1, 0],
        extrapolate: 'clamp',
      })

      return {
        opacity: Animated.multiply(blockOpacity, _animatedValue.interpolate({
          inputRange: [0, 0.7, 1.2, 2],
          outputRange: [1, 0, 0, 1],
        })),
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
              inputRange: [duration.MOVE_CHIPS_BUMP_START, duration.MOVE_CHIPS_BUMP_BUMP],
              outputRange: [1, 1.4],
              extrapolate: 'clamp',
            }),
          },
        ],
      }
    }, [])

    const animatedBetStyle = useMemo(() => {
      const animatedBet = animatedValue.interpolate({
        inputRange: [duration.MOVE_CHIPS_CHIP_START, duration.MOVE_CHIPS_CHIP_BET],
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
    }, [])

    return (
      <Animated.View style={[styles.Container, animatedCollectionStyles]}>
        <Animated.View style={[styles.ChipContainer, styles.Background, animatedBetStyle.background]} />
        <IconChip animated={true} style={[styles.Image, animatedBetStyle.image]} />
        <AnimatedTextInput
          ref={amountRef}
          // @ts-ignore
          style={[styles.Text, animatedBetStyle.text]}
          editable={false}
          underlineColorAndroid={null}
        />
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
      duration,
      onBetAnimationStart,
      onBetAnimationEnd,
      onCollectAnimationStart,
      onCollectAnimationEnd,
    } = props

    const userAnimatedPoints = points.playerChips
    const bankAnimatedPoint = points.bank

    const animations = useRef({
      bet: null,
      update: null,
      collect: null,
      win: null,
      pot: null,
    }).current

    const animationRequests = useRequestAnimationFrames()

    const totalPotAmountRef = useRef<TextInput>(null)
    const totalChipsAmounts = useRef(initialChips.map(() => []))
    const potsAmounts = useRef([])

    const metadata = useRef({
      chips: initialChips.map(index => {
        const amountCache = { current: null }
        const amountRef = { current: null }
        const setAmount = (amount: number) => {
          if (amountRef.current) {
            amountCache.current = amount
            const text = `${amount} `
            amountRef.current.setNativeProps({ text })
          }
        }
        return {
          amountRef,
          setAmount,
          amount: amountCache,
          move: new Value(0),
          bump: new Value(0),
        }
      }),
      movePots: new Value(0),
      pots: initialPots.map((_, i) => {
        const amountCache = { current: null }
        const amountRef = { current: null }
        const setAmount = (amount: number) => {
          if (amountRef.current) {
            amountCache.current = amount
            const text = `${amount} `
            amountRef.current.setNativeProps({ text })
          }
        }
        return {
          amountRef,
          setAmount,
          amount: amountCache,
          pointWin: points.pots[i],
          visible: new Value(0),
          move: new Value(i === 0 ? duration.MOVE_CHIPS_POTS_ACTIVE : duration.MOVE_CHIPS_POTS_HIDDEN),
        }
      }),
      wins: {
        move: new Value(0),
        twain: new Value(0),
        chips: points.playerImages.map((seat, id) => ({
          id,
          visible: new Value(0),
          rit: new Value(0),
          seat,
        })),
      },
    }).current

    const resetChips = useCallback(() => {
      metadata.chips.forEach(meta => {
        meta.move.setValue(0)
        meta.setAmount(0)
      })
    }, [metadata.chips])

    const resetPots = () => {
      metadata.movePots.setValue(0)
      metadata.pots.forEach((meta, i) => {
        meta.visible.setValue(0)
        meta.setAmount(0)
      })
      metadata.wins.move.setValue(0)
      metadata.wins.chips.forEach((meta, i) => {
        meta.visible.setValue(0)
        meta.rit.setValue(0)
      })
      potsAmounts.current = [0]
      totalChipsAmounts.current = initialChips.map(() => [])
    }

    const setTotalPotAmount = amount => {
      totalPotAmountRef.current &&
        totalPotAmountRef.current.setNativeProps({ text: `Pot: ${amount}` })
    }

    const reset = () => {
      resetChips()
      resetPots()
      setTotalPotAmount(0)
    }

    const betChips = useCallback(
      (time, chips = []) => {
        if (!chips.length) {
          return null
        }

        const currentChips = {
          update: [],
          create: [],
        }

        chips.forEach(({ seatId, amount }) => {
          const meta = metadata.chips[seatId]
          if (!meta) {
            return null
          }

          if (meta.amount.current && meta.amount.current !== amount) {
            currentChips.update.push(meta.bump)
          } else {
            currentChips.create.push(meta.move)
          }

          const seatAmounts = totalChipsAmounts.current[seatId]

          if (!seatAmounts.length) {
            seatAmounts.push(Number(amount))
          } else {
            seatAmounts[seatAmounts.length - 1] = Number(amount)
          }
          meta.setAmount(amount)
        })

        if (isNumber(time) && currentChips.update.length && time < duration.MOVE_CHIPS_BUMP_BUMP * 2) {
          if (time) {
            currentChips.update.forEach(value => {
              value.setValue(duration.MOVE_CHIPS_BUMP_BUMP > time ? time : time - duration.MOVE_CHIPS_BUMP_BUMP)
            })
          }

          animationRequests.create('updateChips', () => {
            animations.update = Animated.parallel(
              currentChips.update.map(value =>
                Animated.sequence([
                  Animated.timing(value, {
                    toValue: duration.MOVE_CHIPS_BUMP_BUMP,
                    duration: duration.MOVE_CHIPS_BUMP_BUMP - time > 0 ? duration.MOVE_CHIPS_BUMP_BUMP - time : 0,
                    useNativeDriver: true,
                  }),
                  Animated.timing(value, {
                    toValue: duration.MOVE_CHIPS_BUMP_START,
                    duration:
                      time - duration.MOVE_CHIPS_BUMP_BUMP < 0
                        ? duration.MOVE_CHIPS_BUMP_BUMP * 2 - time
                        : duration.MOVE_CHIPS_BUMP_BUMP,
                    useNativeDriver: true,
                  }),
                ]),
              ),
            )
            animations.update.start(() => {
              animationRequests.clear('updateChips')
            })
          })
        }

        if (currentChips.create.length) {
          if (isNumber(time) && time < duration.MOVE_CHIPS_CHIP_BET) {
            if (time) {
              currentChips.create.forEach(value => {
                value.setValue(time)
              })
            }

            !!onBetAnimationStart && onBetAnimationStart()

            animations.bet = Animated.parallel(
              currentChips.create.map(value =>
                Animated.timing(value, {
                  toValue: duration.MOVE_CHIPS_CHIP_BET,
                  duration: duration.MOVE_CHIPS_CHIP_BET - time,
                  useNativeDriver: true,
                }),
              ),
            )
            animations.bet.start(() => {
              animations.bet = null
              !!onBetAnimationEnd && onBetAnimationEnd()
            })
          } else {
            currentChips.create.forEach(value => {
              value.setValue(duration.MOVE_CHIPS_CHIP_BET)
            })
          }
        }
      },
      [metadata],
    )

    const collectChips = useCallback(
      time => {
        totalChipsAmounts.current.forEach(seatAmounts => {
          seatAmounts.push([])
        })

        if (animations.collect) {
          animations.collect.stop()
          animations.collect = null
        }

        if (animations.bet) {
          animations.bet.stop()
          animations.bet = null
        }

        const fromValue = duration.MOVE_CHIPS_CHIP_BET
        const toValue = duration.MOVE_CHIPS_CHIP_COLLECTION

        const chips = []
        metadata.chips.forEach(meta => {
          if (meta.amount.current) {
            chips.push(meta.move)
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
          )
          animations.collect.start(() => {
            resetChips()
            animations.collect = null
            !!onCollectAnimationEnd && onCollectAnimationEnd()
          })
        } else {
          chips.forEach(value => value.setValue(toValue))
        }
      },
      [metadata.chips],
    )

    const winChips = useCallback(
      (time, chips = []) => {
        const DURATION = potsAmounts.current.length > maxSectionStacks
          ? duration.MOVE_CHIPS_POTS_WIN_END_RIT
          : duration.MOVE_CHIPS_POTS_WIN_END

        chips.forEach(({ seatId, profit, winAmount }) => {
          const meta = metadata.wins.chips[Number(seatId)]
          if (meta) {
            meta.visible.setValue(1)
            if (potsAmounts.current.length > maxSectionStacks) {
              meta.rit.setValue(1)
            }
          }
        })
        if (isNumber(time) && time < DURATION) {
          time > 0 && metadata.wins.move.setValue(time / DURATION)
          animationRequests.create('winChips', () => {
            animations.win = Animated.timing(metadata.wins.move, {
              toValue: DURATION,
              duration: DURATION - time,
              useNativeDriver: true,
              easing: Easing.linear,
            })
            animations.win.start(() => {
              resetChips()
              animations.win = null
              animationRequests.clear('winChips')
            })
          })
        } else {
          resetChips()
          metadata.wins.move.setValue(1)
        }
      },
      [metadata.wins],
    )

    const updatePotsAmounts = useCallback(
      (time, newPots) => {
        if (!newPots.length) {
          return null
        }

        animationRequests.clear('stack')

        // update -> create && remove
        const currentAnimatedPots = {
          create: [], // 200ms
          remove: [], // 200ms
          update: [], // 100ms = 50 + 50
        }

        newPots.forEach((amount, index) => {
          const meta = metadata.pots[index]
          const update = () => {
            // if (amount > 0) {
            meta.setAmount(amount)
            meta.visible.setValue(index === 0 ? duration.MOVE_CHIPS_POTS_ACTIVE : duration.MOVE_CHIPS_POTS_HIDDEN)
            // }
          }

          if (!isNumber(potsAmounts.current[index])) {
            update()
            currentAnimatedPots.create.push(meta.visible)
          } else if (potsAmounts.current[index] !== amount) {
            update()
            currentAnimatedPots.update.push(meta.visible)
          }
        })

        // find pots which should be removed
        potsAmounts.current.forEach((amount, index) => {
          if (!newPots[index]) {
            const visible = metadata.pots[index].visible
            currentAnimatedPots.remove.push(visible)
          }
        })

        potsAmounts.current = newPots

        if (animations.pot) {
          animations.pot.stop()
          animations.pot = null
        }

        const updateDuration = currentAnimatedPots.update.length ? POT_UPDATE_DURATION : 0
        const createAndRemoveDuration =
          currentAnimatedPots.create.length || currentAnimatedPots.remove.length ? POT_CREATE_DURATION : 0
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
                        toValue: duration.MOVE_CHIPS_POTS_BUMP,
                        duration: updateDuration / 2,
                        useNativeDriver: true,
                      }),
                      Animated.timing(value, {
                        toValue: duration.MOVE_CHIPS_POTS_ACTIVE,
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
                      toValue: duration.MOVE_CHIPS_POTS_ACTIVE,
                      duration: createAndRemoveDuration,
                      useNativeDriver: true,
                    }),
                  ),
                  ...currentAnimatedPots.remove.map(value =>
                    Animated.timing(value, {
                      toValue: duration.MOVE_CHIPS_POTS_HIDDEN,
                      duration: createAndRemoveDuration,
                      useNativeDriver: true,
                    }),
                  ),
                ]),
              )
            }

            animations.pot = Animated.sequence(arr)
            animations.pot.start(() => {
              animations.pot = null
              // if (!animations.bet) {
              //   resetChips()
              // }
              animationRequests.clear('stack')
            })
          })
        } else {
          // if (!animations.bet) {
          //   resetChips()
          // }
          currentAnimatedPots.create.forEach(value => value.setValue(duration.MOVE_CHIPS_POTS_ACTIVE))
          currentAnimatedPots.remove.forEach(value => value.setValue(duration.MOVE_CHIPS_POTS_HIDDEN))
        }
      },
      [metadata.pots],
    )

    const updateTotalPotAmount = newTotalPotAmount => {
      if (!newTotalPotAmount) {
        return null
      }
      setTotalPotAmount(newTotalPotAmount)
    }

    useImperativeHandle(ref, () => ({
      betChips,
      collectChips,
      winChips,
      updatePotsAmounts,
      updateTotalPotAmount,
      reset,
    }))

    const potsPositions = useMemo(() => {
      const rows = []

      metadata.pots.forEach((_, i) => {
        const { row } = getPotInfo(i)

        if (!rows[row]) {
          rows[row] = []
        }

        rows[row].push(i)
      })

      const chipsWidthWithMargin = chipWidth + horizontalMargin
      const notTwain = Animated.subtract(1, metadata.wins.twain)
      const move = metadata.wins.move.interpolate({
        inputRange: [
          duration.MOVE_CHIPS_POTS_WIN_START,
          duration.MOVE_CHIPS_POTS_WIN_BANC
        ],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })

      const moveRit = metadata.wins.move.interpolate({
        inputRange: [
          duration.MOVE_CHIPS_POTS_WIN_START_RIT,
          duration.MOVE_CHIPS_POTS_WIN_BANC_RIT
        ],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })

      const notMove = Animated.subtract(1, move)
      const notMoveRit = Animated.subtract(1, moveRit)

      return metadata.pots.map((meta, i) => {
        const { row, section } = getPotInfo(i)
        const winMove = section ? moveRit : move
        const notWinMove = section ? notMoveRit : notMove
        const columns = rows[row]
        const columnGrid = [
          [0, chipsWidthWithMargin / 2, chipsWidthWithMargin],
          (row === 1 || row === 4
            ? [-chipsWidthWithMargin, chipsWidthWithMargin, 0]
            : [-chipsWidthWithMargin / 2, chipsWidthWithMargin / 2, 0]),
          [-chipsWidthWithMargin, 0, chipsWidthWithMargin],
        ]
        const indexColumn = columns.findIndex(el => i === el)
        const totalItemsColumn = columns.reduce((prev, c) => {
          const animatedPot = metadata.pots[c].visible.interpolate({
            inputRange: [duration.MOVE_CHIPS_POTS_HIDDEN, duration.MOVE_CHIPS_POTS_ACTIVE],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          })
          return prev ? add(prev, animatedPot || 0) : animatedPot
        }, 0)

        const offsetY = Animated.subtract(
          chipHeight + margin,
          Animated.multiply(notWinMove, section * (chipHeight + margin)),
        )

        const offsetX = Animated.multiply(
          notWinMove,
          add(
            totalItemsColumn.interpolate({
              inputRange: [1, 2, 3],
              outputRange: columnGrid.map(positions => positions[indexColumn]),
              extrapolate: 'clamp',
            }),
            row % maxRowStacks * margin,
          ),
        )

        return {
          winMove,
          notWinMove,
          notTwain,
          isTwain: metadata.wins.twain,
          point: {
            x: add(bankAnimatedPoint.x, offsetX),
            y: add(bankAnimatedPoint.y, offsetY),
          },
        }
      })
    }, [metadata, bankAnimatedPoint])

    const winComponents = useMemo(() => {
      return metadata.wins.chips.map((meta) => {

        const win = metadata.wins.move.interpolate({
          inputRange: [
            duration.MOVE_CHIPS_POTS_WIN_BANC,
            duration.MOVE_CHIPS_POTS_WIN_END
          ],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })

        const winRit = metadata.wins.move.interpolate({
          inputRange: [
            duration.MOVE_CHIPS_POTS_WIN_BANC_RIT,
            duration.MOVE_CHIPS_POTS_WIN_END_RIT
          ],
          outputRange: [0, 1],
          extrapolate: 'clamp',
        })

        const move = Animated.multiply(
          meta.visible,
          Animated.add(
            Animated.multiply(
              Animated.subtract(1, meta.rit), win
            ),
            Animated.multiply(
              meta.rit, winRit
            )
          )
        )
        const opacity = move.interpolate({
          inputRange: [0, 0.99, 1],
          outputRange: [0, 1, 0],
          extrapolate: 'clamp',
        })
        const translateX = add(
          bankAnimatedPoint.x,
          Animated.multiply(move, Animated.subtract(meta.seat.x, bankAnimatedPoint.x)),
        )
        const translateY = Animated.add(
          add(bankAnimatedPoint.y, Animated.multiply(move, Animated.subtract(meta.seat.y, bankAnimatedPoint.y))),
          chipHeight + margin,
        )

        return (
          <IconChip
            animated={true}
            key={`winChips-${meta.id}`}
            style={[
              styles.WinContainer,
              {
                opacity,
                transform: [{ translateX }, { translateY }],
              },
            ]}
          />
        )
      })
    }, [])

    const potsComponents = useMemo(
      () =>
        metadata.pots.map((meta, index) => {
          const { point, notTwain, isTwain, notWinMove, winMove } = potsPositions[index]

          return (
            <Pot
              key={index}
              index={index}
              duration={duration}
              potsCount={potsAmounts.current.length}
              point={point}
              isMove={winMove}
              notMove={notWinMove}
              notTwain={notTwain}
              isTwain={isTwain}
              animatedValue={meta.visible}
              amountRef={meta.amountRef}
            />
          )
        }),
      [potsAmounts],
    )

    const chipsComponents = useMemo(
      () =>
        metadata.chips.map((meta, index) => {
          return (
            <Chip
              key={index}
              duration={duration}
              point={userAnimatedPoints[index] || pointDefault}
              pointPot={bankAnimatedPoint}
              animatedValue={meta.move}
              animatedBump={meta.bump}
              amount={meta.amount.current}
              amountRef={meta.amountRef}
              blockOpacity={points.seatOpacity}
            />
          )
        }),
      [],
    )

    return (
      <>
        <TextInput
          ref={totalPotAmountRef}
          style={styles.TextTotalPot}
          editable={false}
          underlineColorAndroid={null}
        />
        {winComponents}
        {potsComponents}
        {chipsComponents}
      </>
    )
  }),
  () => true,
)
