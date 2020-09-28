import React, { forwardRef, memo, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, InteractionManager, Text, View } from 'react-native'

import { convertNumberToCommasKLC, interpolate, isNumber, useRequestAnimationFrames } from '@utils'
import { chipHeight, chipWidth, styles, textWidth } from './block-move-chips.style'

import ChipIcon from './assets/chip.svg'
import ChipBlueIcon from './assets/chip-blue.svg'
import ChipMaroonIcon from './assets/chip-maroon.svg'
import ChipPinkIcon from './assets/chip-pink.svg'
import ChipPurpleIcon from './assets/chip-purple.svg'
import ChipYellowIcon from './assets/chip-yellow.svg'

import { ChipProps, MoveChipsProps, PotProps } from './block-move-chips.props'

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

const maxSectionStacks = 9
const maxRowStacks = 3

const margin = 4
const horizontalMargin = 12

const getPotInfo = i => {
  const section = Math.floor(i / maxSectionStacks)
  const row = Math.floor((i - section * maxSectionStacks) / maxRowStacks) + section * maxRowStacks
  return { section, row }
}

const renderChipIcon = (index, potsCount) => {
  if (potsCount > 1) {
    switch (index) {
      case 0: return (<ChipYellowIcon/>)
      case 1: return (<ChipIcon/>)
      case 2: return (<ChipPurpleIcon/>)
      case 3: return (<ChipPinkIcon/>)
      case 4: return (<ChipMaroonIcon/>)
      case 5: return (<ChipBlueIcon/>)
      default: return (<ChipIcon/>)
    }
  } else {
    return (<ChipIcon/>)
  }
}

const Pot: React.FunctionComponent<PotProps> = memo(
  (props: PotProps) => {
    const {
      pointPot, animatedValue, amount,
      pointWin,
      move,
      isMove,
      index,
      potsCount,
    } = props

    const animatedStyles = useMemo(
      () => {
        const _move = Animated.multiply(isMove, move)
        const moveX = Animated.multiply(_move, Animated.subtract(pointWin.x, pointPot.x))
        const moveY = Animated.multiply(_move, Animated.subtract(pointWin.y, pointPot.y))
        const translateX = Animated.add(pointPot.x, moveX)
        const translateY = Animated.add(pointPot.y, moveY)

        const opacity = Animated.multiply(
          _move.interpolate({
            inputRange: [0.9, 1],
            outputRange: [1, 0],
            extrapolate: 'clamp',
          }),
          animatedValue.interpolate({
            inputRange: [potsSteps.HIDDEN, potsSteps.ACTIVE],
            outputRange: [0, 1],
            extrapolate: 'clamp',
          })
        )
        const transform = [
          { translateX },
          { translateY },
          {
            scale: animatedValue.interpolate({
              inputRange: [potsSteps.HIDDEN, potsSteps.ACTIVE, potsSteps.BUMP],
              outputRange: [0, 1, 1.4],
              extrapolate: 'clamp',
            }),
          },
        ]
        return {
          Container: {
            opacity,
            transform
          },
          background: {
            opacity: Animated.multiply(opacity, _move.interpolate({
              inputRange: [0, 0.05],
              outputRange: [1, 0],
              extrapolate: 'clamp',
            })),
            transform
          }
        }
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [],
    )

    const image = useMemo(
      () => (
        <Animated.View style={[
          styles.Container,
          styles.ChipContainer,
          animatedStyles.Container,
          styles.Image,
          styles.ChipInd
        ]}>
          {renderChipIcon(index, potsCount)}
        </Animated.View>
      ),
      [],
    )

    return (<>
      <Animated.View style={[
        styles.Container,
        styles.ChipContainer,
        styles.TextContainer,
        animatedStyles.background
      ]}>
        <Text style={styles.Text}>{`${convertNumberToCommasKLC(amount)}  `}</Text>
      </Animated.View>
      {image}
    </>)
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
    }, [])

    const backgroundAndImage = useMemo(
      () => (
        <>
          <Animated.View style={[styles.ChipContainer, styles.Background, animatedBetStyle.background]} />
          <Animated.View style={[styles.Image, animatedBetStyle.image]}>
            <ChipIcon />
          </Animated.View>
        </>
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
    const potsAnimatedPoints = points.pots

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
    // const animatedPots = useRef(
    //   initialPots.map((_, i) => new Value(i === 0 ? potsSteps.ACTIVE : potsSteps.HIDDEN))
    // ).current

    const metadata = useRef({
      movePots: new Value(0),
      pots: initialPots.map((_, i) => ({
        pointWin: points.pots[i],
        visible: new Value(i === 0 ? potsSteps.ACTIVE : potsSteps.HIDDEN),
        isMove: new Value(0)
      }))

    }).current

    // const animatedMovePots = useRef(
    //   initialPots.map(() => new Value(0))).current

    const resetChips = () => {
      animatedChips.forEach(value => value.setValue(0))
      setChipsAmounts([...initialChips])
    }

    const resetPots = () => {
      metadata.movePots.setValue(0)
      metadata.pots.forEach((meta, i) => {
        meta.isMove.setValue(0)
        meta.visible.setValue(i === 0 ? potsSteps.ACTIVE : potsSteps.HIDDEN)
      })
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
      if (animations.win) {
        animations.win.stop()
        animations.win = null
        animationRequests.clear('win')
      }
      chips.forEach(({ seatId, profit, winAmount }, index) => {
        const meta = metadata.pots[index]
        if (meta) {
          meta.isMove.setValue(1)
          newChipsAmounts[seatId] = winAmount
          points.shiftPoint(seatId, potsAnimatedPoints[index])
        }
      })
      InteractionManager.runAfterInteractions(() => {
        setChipsAmounts(newChipsAmounts)
      })
      if (isNumber(time) && time < chipsSteps.WIN) {
        time > 0 && metadata.movePots.setValue(time / chipsSteps.WIN)
        animationRequests.create('win', () => {
          !!onWinAnimationStart && onWinAnimationStart()
          animations.win = Animated.timing(metadata.movePots, {
            toValue: 1,
            duration: chipsSteps.WIN - time,
            useNativeDriver: true,
          })
          animations.win.start(() => {
            animationRequests.clear('bet')
            animations.win = null
            !!onWinAnimationEnd && onWinAnimationEnd()
          })
        })
      } else {
        metadata.movePots.setValue(1)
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
          currentAnimatedPots.create.push(metadata.pots[index].visible)
        } else if (potsAmounts[index] !== amount) {
          currentAnimatedPots.update.push(metadata.pots[index].visible)
        }
      })

      // find pots which should be removed
      potsAmounts.forEach((amount, index) => {
        if (!newPots[index]) {
          currentAnimatedPots.remove.push(metadata.pots[index].visible)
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

      metadata.pots.forEach((_, i) => {
        const { row } = getPotInfo(i)

        if (!rows[row]) {
          rows[row] = []
        }

        rows[row].push(i)
      })

      const chipsWidthWithMargin = chipWidth + horizontalMargin
      const columnPositions = [
        [0, chipsWidthWithMargin / 2, chipsWidthWithMargin],
        [-chipsWidthWithMargin / 2, chipsWidthWithMargin / 2, 0],
        [-chipsWidthWithMargin, 0, chipsWidthWithMargin],
      ]

      return metadata.pots.map((meta, i) => {
        const { row } = getPotInfo(i)
        const columns = rows[row]

        const indexColumn = columns.findIndex(el => i === el)
        const totalItemsColumn = columns.reduce((prev, c) => {
          const animatedPot = metadata.pots[c].visible.interpolate({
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
    }, [metadata, bankAnimatedPoint])

    const potsComponents = useMemo(
      () =>
        metadata.pots.map((meta, index) => {
          const amount = potsAmounts[index] || 0
          const potAnimatedPoint = potsPositions[index]

          return amount > 0 ? (
            <Pot
              key={index}
              index={index}
              potsCount={potsAmounts.length}
              pointWin={meta.pointWin}
              isMove={meta.isMove}
              move={metadata.movePots}
              pointPot={potAnimatedPoint}
              animatedValue={meta.visible}
              amount={amount}
            />
          ) : null
        }),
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
        }),
      [chipsAmounts],
    )

    return (
      <>
        <Animated.Text style={styles.TextTotalPot}>Pot: {totalPotAmount}</Animated.Text>
        {potsComponents}
        {chipsComponents}
      </>
    )
  }),
  () => true,
)
