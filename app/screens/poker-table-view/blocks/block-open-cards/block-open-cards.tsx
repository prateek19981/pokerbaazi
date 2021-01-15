import React, { forwardRef, memo, Ref, useRef, useCallback, useImperativeHandle, useMemo } from 'react'
import { colors } from '@theme'
import { Animated, Easing } from 'react-native'

import Card from './components/card'
import { distanceToTable, perspective, scaleRatio, size, styles } from './block-open-cards.styles'
import { Device, translateZ, isNumber } from '@utils'
import { OpenCardsRef, OpenCardsProps } from './block-open-cards.props'

const center = {
  y: Device.tableHeight / 2 - size.height / 2,
  x: Device.tableWidth / 2,
}

const and = (...args) =>
  args
    .reduce((prev, c) => (prev ? Animated.multiply(prev, c) : c), null)
    .interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

export const BlockOpenCards: React.FunctionComponent<OpenCardsProps> = memo(
  forwardRef((props: OpenCardsProps, ref: Ref<OpenCardsRef>) => {
    const {
      onAnimationStart,
      onAnimationEnd,
      onHighlightAnimationStart,
      onHighlightAnimationEnd,
      pointInitial = { y: center.y + 120, x: center.x },
      pointOpened = { y: center.y - 14, x: center.x },
      marginX = 3,
      duration,
      cardsTemplate = ['flop', 'flop', 'flop', 'turn', 'river', 'flop', 'flop', 'flop', 'turn', 'river'],
    } = props

    const STEPS = [
      { key: 'START', value: 0 },

      { key: 'FLOP_START', value: 0 },
      { key: 'FLOP_POSITION', value: duration.OPEN_CARDS_FLOP_MOVE_1 },
      { key: 'FLOP_END', value: duration.OPEN_CARDS_FLOP_OPEN_1 },

      { key: 'TURN_START', value: 0 },
      { key: 'TURN_POSITION', value: duration.OPEN_CARDS_TURN_MOVE_1 },
      { key: 'TURN_END', value: duration.OPEN_CARDS_TURN_OPEN_1 },

      { key: 'RIVER_START', value: 0 },
      { key: 'RIVER_POSITION', value: duration.OPEN_CARDS_RIVER_MOVE_1 },
      { key: 'RIVER_END', value: duration.OPEN_CARDS_RIVER_OPEN_1 },

      { key: 'END', value: 1 },
      { key: 'START_RIT', value: 0 },

      { key: 'FLOP_START_RIT', value: 0 },
      { key: 'FLOP_POSITION_RIT', value: 0 },
      { key: 'FLOP_END_RIT', value: duration.OPEN_CARDS_FLOP_OPEN_2 },

      { key: 'TURN_START_RIT', value: 0 },
      { key: 'TURN_POSITION_RIT', value: 0 },
      { key: 'TURN_END_RIT', value: duration.OPEN_CARDS_TURN_OPEN_2 },

      { key: 'RIVER_START_RIT', value: 0 },
      { key: 'RIVER_POSITION_RIT', value: 0 },
      { key: 'RIVER_END_RIT', value: duration.OPEN_CARDS_RIVER_OPEN_2 },

      { key: 'END_RIT', value: 1 },
    ]
      .reduce((total, delay, index) => {
        const prev = total[index - 1]
        delay.value = ((prev && prev.value) || 0) + delay.value
        total.push(delay)
        return total
      }, [])
      .reduce((total, delay) => {
        total[delay.key] = delay.value
        return total
      }, {})

    const cards = useRef<string[]>([])

    const metadata = useMemo(() => {
      const reset = new Animated.Value(0)
      const timeline = new Animated.Value(STEPS.START)
      const highlight = {
        main: new Animated.Value(0),
        enabled: cardsTemplate.map(() => new Animated.Value(0)),
      }

      const getValue = (id: number, rit = false) => {
        switch (id) {
          case 4:
            return timeline.interpolate({
              inputRange: rit
                ? [STEPS.RIVER_START_RIT, STEPS.RIVER_POSITION_RIT, STEPS.RIVER_END_RIT]
                : [STEPS.RIVER_START, STEPS.RIVER_POSITION, STEPS.RIVER_END],
              outputRange: [0, 1, 1],
              extrapolate: 'clamp',
            })
          case 3:
            return timeline.interpolate({
              inputRange: rit
                ? [STEPS.TURN_START_RIT, STEPS.TURN_POSITION_RIT, STEPS.TURN_END_RIT]
                : [STEPS.TURN_START, STEPS.TURN_POSITION, STEPS.TURN_END],
              outputRange: [0, 1, 2],
              extrapolate: 'clamp',
            })
          default:
            return timeline.interpolate({
              inputRange: rit
                ? [STEPS.FLOP_START_RIT, STEPS.FLOP_POSITION_RIT, STEPS.FLOP_END_RIT]
                : [STEPS.FLOP_START, STEPS.FLOP_POSITION, STEPS.FLOP_END],
              outputRange: [0, 1, 2],
              extrapolate: 'clamp',
            })
        }
      }

      const getOpacity = (id: number, card) => {
        switch (id) {
          case 4:
          case 3:
            return card.interpolate({
              inputRange: [0, 0.4, 1],
              outputRange: [0, 1, 1],
              extrapolate: 'clamp',
            })
          case 1:
          case 0:
            return card.interpolate({
              inputRange: [0, 0.99, 1, 2],
              outputRange: [0, 0, 1, 1],
              extrapolate: 'clamp',
            })
          default:
            return card.interpolate({
              inputRange: [0, 0.4, 2],
              outputRange: [0, 1, 1],
              extrapolate: 'clamp',
            })
        }
      }

      const getScale = (id: number, card) => {
        let inputRange = []
        switch (id) {
          case 4:
            inputRange = [0, 0.75, 1]
            break
          case 3:
            inputRange = [0, 0.75, 1]
            break
          case 2:
            inputRange = [0, 1.65, 2]
            break
          case 1:
            inputRange = [0, 1.325, 1.65]
            break
          default:
            inputRange = [0, 1, 1.325]
            break
        }

        return translateZ(
          perspective,
          Animated.multiply(
            distanceToTable,
            card.interpolate({
              inputRange,
              outputRange: [1, 1, 0],
              extrapolate: 'clamp',
            }),
          ),
        )
      }

      const getTranslateX = (id: number, rit: boolean, coordinates, card) => {
        const { x, width } = coordinates
        switch (id) {
          case 4:
          case 3:
            return rit
              ? x.firstCard + (width + marginX) * id
              : card.interpolate({
                inputRange: [0, 0.65],
                outputRange: [x.initial, x.firstCard + (width + marginX) * id],
                extrapolate: 'clamp',
              })
          case 2:
            return card.interpolate({
              inputRange: [0, 0.65, 1, 1.325, 1.65],
              outputRange: [
                rit ? x.firstCard : x.initial,
                x.firstCard,
                x.firstCard,
                x.firstCard + (width + marginX),
                x.firstCard + (width + marginX) * id,
              ],
              extrapolate: 'clamp',
            })
          case 1:
            return card.interpolate({
              inputRange: [0, 0.65, 1, 1.325],
              outputRange: [
                rit ? x.firstCard : x.initial,
                x.firstCard,
                x.firstCard,
                x.firstCard + (width + marginX) * id,
              ],
              extrapolate: 'clamp',
            })
          default:
            return rit
              ? x.firstCard
              : card.interpolate({
                inputRange: [0, 0.65],
                outputRange: [x.initial, x.firstCard],
                extrapolate: 'clamp',
              })
        }
      }

      const getTranslateY = (id: number, rit: boolean, coordinates, card) => {
        const { y } = coordinates
        if (rit) {
          return y.opened
        }
        switch (id) {
          case 4:
          case 3:
            return card.interpolate({
              inputRange: [0, 0.65],
              outputRange: [y.initial, y.opened],
              extrapolate: 'clamp',
            })
          default:
            return card.interpolate({
              inputRange: [0, 0.65],
              outputRange: [y.initial, y.opened],
              extrapolate: 'clamp',
            })
        }
      }

      const geOpenValue = (id: number, rit = false) => {
        switch (id) {
          case 4:
            return timeline.interpolate({
              inputRange: rit
                ? [STEPS.RIVER_POSITION_RIT, STEPS.RIVER_END_RIT]
                : [STEPS.RIVER_POSITION, STEPS.RIVER_END],
              outputRange: [0, 1],
              extrapolate: 'clamp',
            })
          case 3:
            return timeline.interpolate({
              inputRange: rit ? [STEPS.TURN_POSITION_RIT, STEPS.TURN_END_RIT] : [STEPS.TURN_POSITION, STEPS.TURN_END],
              outputRange: [0, 1],
              extrapolate: 'clamp',
            })
          default:
            return timeline.interpolate({
              inputRange: rit ? [STEPS.FLOP_POSITION_RIT, STEPS.FLOP_END_RIT] : [STEPS.FLOP_POSITION, STEPS.FLOP_END],
              outputRange: [0, 1],
              extrapolate: 'clamp',
            })
        }
      }

      const getShadow = card => ({
        backgroundColor: 'transparent',
        shadowColor: colors.palette.shadowColor,
        shadowOpacity: card.interpolate({
          inputRange: [0, 1],
          outputRange: [0.34, 0.58],
        }),
        shadowRadius: card.interpolate({
          inputRange: [0, 1],
          outputRange: [6.27, 16.0],
        }),
        shadowOffset: {
          width: 0,
          height: card.interpolate({
            inputRange: [0, 1],
            outputRange: [5, 12],
          }),
        },

        elevation: card.interpolate({
          inputRange: [0, 1],
          outputRange: [10, 24],
        }),
      })

      const isReset = reset.interpolate({
        inputRange: [duration.OPEN_CARDS_RESET_START, duration.OPEN_CARDS_RESET_END],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      })
      const notReset = reset.interpolate({
        inputRange: [duration.OPEN_CARDS_RESET_START, duration.OPEN_CARDS_RESET_END],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      })

      const items = cardsTemplate.map((template, index) => {
        const id = index % 5
        const rit = index > 4
        const ratio = rit ? 0.8 : 1
        const width = size.width * ratio
        const height = size.height * ratio
        const cardRef = { current: null }

        const coordinates = {
          width,
          height,
          ratio,
          x: {
            initial: pointOpened.x - width / 2,
            firstCard: pointOpened.x - (width * 2.5 + marginX * 2),
          },
          y: {
            initial: pointInitial.y - height / 2,
            opened: pointOpened.y - height / 2,
          },
        }
        const enabled = new Animated.Value(0)
        const card = getValue(id, rit)
        const isOpen = geOpenValue(id, rit)

        const opacity = Animated.multiply(Animated.multiply(getOpacity(id, card), enabled), isReset)

        const shadow = getShadow(
          isOpen.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 1, 0],
            extrapolate: 'clamp',
          }),
        )
        const isHighlight = and(
          highlight.main,
          highlight.enabled[index],
          isOpen.interpolate({
            inputRange: [0, 0.9, 1],
            outputRange: [0, 0, 1],
            extrapolate: 'clamp',
          }),
          notReset.interpolate({
            inputRange: [0, 0.2],
            outputRange: [1, 0],
            extrapolate: 'clamp',
          }),
        )

        const offsetY = rit ? 60 : 0
        const offsetX = id >= 4 ? Animated.add(rit ? marginX : 0, Animated.multiply(width / 4, notReset)) : 0

        const scale = Animated.multiply(Animated.multiply(getScale(id, card), ratio), isReset)
        const translateXLeft = Animated.multiply(notReset, coordinates.x.initial)
        const translateX = Animated.multiply(getTranslateX(id, rit, coordinates, card), isReset)
        const translateY = Animated.add(
          Animated.add(offsetY, getTranslateY(id, rit, coordinates, card)),
          Animated.multiply(rit ? -33 : 33, notReset),
        )

        const transform = [
          { translateX: translateXLeft },
          { translateX: Animated.add(translateX, offsetX) },
          { translateY },
          { scale },
        ]

        const setCard = (icon: string, frontDeckType?: string, backDeckType?: string) => {
          cardRef.current && cardRef.current.setIcon(icon, frontDeckType, backDeckType)
        }

        const updateDeckType = (frontDeckType: string, backDeckType: string) => {
          cardRef.current && cardRef.current.setDeckType(frontDeckType, backDeckType)
        }

        return {
          isOpen,
          template,
          enabled,
          cardRef,
          setCard,
          updateDeckType,
          style: {
            highlight: {
              transform,
              opacity: isHighlight,
            },
            shadow,
            card: { opacity, transform },
          },
        }
      })

      return {
        animations: {
          open: null,
        },
        timeline,
        highlight,
        reset,
        items,
      }
    }, [])

    /* Api
    ------------------------------ */
    const open = useCallback(
      (time: number|null, newCards: string[], frontDeckType: string, backDeckType: string) => {
        if (!newCards.length) {
          return null
        }
        // console.log('newCards', JSON.stringify(newCards))
        const { timeline } = metadata

        const getValue = cardsLength => {
          let value = 0
          if (cardsLength > 0 && cardsLength <= 3) {
            value = STEPS.FLOP_END
          }

          if (cardsLength === 4) {
            value = STEPS.TURN_END
          }

          if (cardsLength === 5) {
            value = STEPS.RIVER_END
          }

          if (cardsLength > 5 && cardsLength < 9) {
            value = STEPS.FLOP_END_RIT
          }

          if (cardsLength === 9) {
            value = STEPS.TURN_END_RIT
          }

          if (cardsLength === 10) {
            value = STEPS.RIVER_END_RIT
          }
          return value
        }

        const oldCardsLength = cards.current.length
        const toValue = getValue(newCards.length)
        let fromValue = getValue(oldCardsLength) + time

        let durationOpen = toValue - fromValue
        const DURATION_END = newCards.length > 5 ? STEPS.END_RIT : STEPS.END
        cards.current = newCards

        newCards.slice(oldCardsLength).forEach((card, index) => {
          const id = oldCardsLength + index
          const meta = metadata.items[id]
          if (card && meta) {
            meta.enabled.setValue(1)
            meta.setCard(card, frontDeckType, backDeckType)
          }

          if (!card) {
            fromValue = getValue(id) + time
            durationOpen = toValue - fromValue
          }
        })

        if (isNumber(time) && DURATION_END > durationOpen) {
          !!onAnimationStart && onAnimationStart()

          if (!metadata.animations.open && fromValue > 0) {
            timeline.setValue(fromValue)
          }

          const animation = () => {
            metadata.animations.open = Animated.timing(timeline, {
              toValue,
              duration: durationOpen,
              easing: Easing.linear,
              useNativeDriver: true,
            })

            metadata.animations.open.start(({ finished }) => {
              if (finished) {
                metadata.animations.open = null
              }
              !!onAnimationEnd && onAnimationEnd()
            })
          }

          metadata.animations.open ? metadata.animations.open.start(animation) : animation()
        } else {
          timeline.setValue(toValue)
        }
      },
      [cards, metadata.animations.open],
    )

    const updateCards = useCallback((frontDeckType: string, backDeckType: string) => {
      cards.current.forEach((card, index) => {
        const meta = metadata.items[index]
        if (card && meta) {
          meta.updateDeckType(frontDeckType, backDeckType)
        }
      })
    }, [cards.current])

    const highlight = useCallback(
      (time, bestHandCards) => {
        const { main, enabled } = metadata.highlight
        const indexes = bestHandCards
          .map(bestHandCard => cards.current.findIndex(card => card === bestHandCard))
          .filter(index => index !== -1)

        if (!indexes.length) {
          return null
        }
        indexes.forEach(index => enabled[index].setValue(1))

        if (isNumber(time) && time < duration.OPEN_CARDS_HIGHLIGHT) {
          time > 0 && main.setValue(time / duration.OPEN_CARDS_HIGHLIGHT)
          requestAnimationFrame(() => {
            !!onHighlightAnimationStart && onHighlightAnimationStart()
            Animated.timing(main, {
              toValue: 1,
              duration: duration.OPEN_CARDS_HIGHLIGHT - time,
              useNativeDriver: true,
              easing: Easing.linear,
            }).start(() => {
              !!onHighlightAnimationEnd && onHighlightAnimationEnd()
            })
          })
        } else {
          main.setValue(1)
        }
      },
      [cards],
    )

    const reset = useCallback((time = 0) => {
      const { reset, timeline, highlight } = metadata
      const cleanup = () => {
        timeline.setValue(STEPS.START)
        reset.setValue(duration.OPEN_CARDS_RESET_START)
        highlight.main.setValue(0)
        highlight.enabled.forEach(enabled => enabled.setValue(0))
        metadata.items.forEach(meta => {
          meta.enabled.setValue(0)
          meta.setCard('CB')
        })
        cards.current = []
      }
      if (isNumber(time) && time < duration.OPEN_CARDS_RESET_END) {
        if (time) {
          metadata.reset.setValue(time)
        }
        Animated.timing(reset, {
          toValue: duration.OPEN_CARDS_RESET_END,
          duration: duration.OPEN_CARDS_RESET_END - time,
          useNativeDriver: true,
        }).start(cleanup)
      } else {
        cleanup()
      }
    }, [])

    useImperativeHandle(ref, () => ({ open, updateCards, highlight, reset }))

    /* Render
    ------------------------------ */
    const renderCard = (meta, key) => (
      <Card
        {...size}
        cardRef={meta.cardRef}
        type={meta.template}
        style={meta.style.card}
        shadow={meta.style.shadow}
        key={`card-${key}`}
        scaleRatio={scaleRatio}
        perspective={perspective}
        translateZValue={distanceToTable}
        animatedValue={meta.isOpen}
      />
    )

    const preRenderHighlights = useMemo(
      () => (
        <>
          {metadata.items.map((meta, key) => (
            <Animated.View key={`highlight-${key}`} style={[styles.Highlight, meta.style.highlight]} />
          ))}
        </>
      ),
      [],
    )

    const preRenderCards = useMemo(() => <>{metadata.items.map(renderCard)}</>, [])

    return (
      <>
        {preRenderHighlights}
        {preRenderCards}
      </>
    )
  }),
  () => true,
)
