import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import { styles } from './block-hand-strength-meter.styles'
import { BlockHandStrengthMeterProps, BlockHandStrengthMeterRef } from './block-hand-strength-meter.props'
import { Device } from '@utils'
import { IconCard } from '@components'
import { colors } from '@theme'

export const BlockHandStrengthMeter: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockHandStrengthMeterProps, ref: Ref<BlockHandStrengthMeterRef>) => {

    const handStrengthDetails = useRef([
      { rank: 'Royal flush', cards: ['AS', 'KS', 'QS', 'JS', '10S', null], fadedCardsPosition: [], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Straight flush', cards: ['10H', '9H', '8H', '7H', '6H', null], fadedCardsPosition: [], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Quads', cards: ['9S', '9D', '9C', '9H', '4S', null], fadedCardsPosition: [4], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Full house', cards: ['QS', 'QH', 'QD', '8S', '8H', null], fadedCardsPosition: [], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Flush', cards: ['KH', 'JH', '8H', '6H', '4H', null], fadedCardsPosition: [], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Straight', cards: ['9D', '8C', '7H', '6S', '5D', null], fadedCardsPosition: [], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Three of a kind', cards: ['JH', 'JS', 'JD', '9C', '4D', null], fadedCardsPosition: [3, 4], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'Two pair', cards: ['AS', 'AD', 'JC', 'JH', '2C', null], fadedCardsPosition: [4], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'One pair', cards: ['KH', 'KD', '6C', '4S', '2H', null], fadedCardsPosition: [2, 3, 4], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } },
      { rank: 'High card', cards: ['AH', 'KD', '9H', '6C', '2H', null], fadedCardsPosition: [1, 2, 3, 4], cardsRef: [{ current: null }, { current: null }, { current: null }, { current: null }, { current: null }], containerRef: { current: null } }
    ]).current

    const barColors = useRef([{
      rank: 'Royal flush',
      color: colors.palette.green2A,
      ref: { current: null }
    }, {
      rank: 'Straight flush',
      color: colors.palette.green2A,
      ref: { current: null }
    }, {
      rank: 'Quads',
      color: colors.palette.green337,
      ref: { current: null }
    }, {
      rank: 'Full house',
      color: colors.palette.green600,
      ref: { current: null }
    }, {
      rank: 'Flush',
      color: colors.palette.greenF00,
      ref: { current: null }
    }, {
      rank: 'Straight',
      color: colors.palette.orange10,
      ref: { current: null }
    }, {
      rank: 'Three of a kind',
      color: colors.palette.orange205,
      ref: { current: null }
    }, {
      rank: 'Two pair',
      color: colors.palette.orange505,
      ref: { current: null }
    }, {
      rank: 'One pair',
      color: colors.palette.orange805,
      ref: { current: null }
    }, {
      rank: 'High card',
      color: colors.palette.orange05,
      ref: { current: null }
    }]).current

    const modalContainerRef = useRef<View>(null)
    const barContainerRef = useRef<TouchableOpacity>(null)
    const overlayRef = useRef<TouchableOpacity>(null)
    const isRankModalOpen = useRef(false)
    const prvRankIndex = useRef(null)

    const update = useRef((rank: string) => {
      if (rank) {
        for (let i = barColors.length - 1; i >= 0; i--) {
          barColors[i].ref.current && barColors[i].ref.current.setNativeProps({ style: { backgroundColor: barColors[i].color } })
          // setTimeout(() => {}, 10 / (i || 1))
          if (barColors[i].rank.toLowerCase() === rank.toLowerCase()) break
        }
        const handIndex = handStrengthDetails.findIndex(hand => hand.rank === rank)
        if (handIndex >= 0) {
          (prvRankIndex.current !== null || prvRankIndex.current === 0) &&
          handStrengthDetails[prvRankIndex.current]?.containerRef?.current && handStrengthDetails[prvRankIndex.current].containerRef.current.setNativeProps({ style: { borderColor: colors.palette.black1C } })

          handStrengthDetails[handIndex]?.containerRef?.current && handStrengthDetails[handIndex].containerRef.current.setNativeProps({ style: { borderColor: colors.palette.orange59 } })
          prvRankIndex.current = handIndex
        }
      }
    }).current

    const reset = useRef(() => {
      barColors.forEach(colorDetails => {
        colorDetails.ref.current && colorDetails.ref.current.setNativeProps({ style: { backgroundColor: colors.palette.grey557 } })
      })

      if (prvRankIndex.current !== null || prvRankIndex.current >= 0) {
        handStrengthDetails[prvRankIndex.current]?.containerRef?.current && handStrengthDetails[prvRankIndex.current].containerRef.current.setNativeProps({ style: { borderColor: 'black' } })
      }

      prvRankIndex.current = null
    }).current

    const hide = useRef(() => {
      barContainerRef.current && barContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
      reset()
      isRankModalOpen.current = false
    }).current

    const show = useRef((rank: string) => {
      barContainerRef.current && barContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      update(rank)
    }).current

    const toggleRankModal = () => {
      const display = isRankModalOpen.current ? 'none' : 'flex'
      const position = isRankModalOpen.current ? 'relative' : 'absolute'

      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display, style: { position } })
      overlayRef.current && overlayRef.current.setNativeProps({ display, style: { position } })

      isRankModalOpen.current = !isRankModalOpen.current
    }

    useEffect(() => {
      handStrengthDetails.forEach((hand, index) => {
        for (let i = 0; i < hand.fadedCardsPosition.length; i++) {
          hand.cardsRef[hand.fadedCardsPosition[i]]?.current && hand.cardsRef[hand.fadedCardsPosition[i]].current.setDim(true, 0, 0)
        }
      })
    }, [])

    useImperativeHandle(ref, () => ({ show, hide, update, reset }))

    return (
      <>
        <TouchableOpacity ref={barContainerRef} activeOpacity={0.6} style={styles.Container} onPress={toggleRankModal}>
          {barColors.map((colorDetails, index) =>
            <View
              key={colorDetails.color + index}
              ref={colorDetails.ref}
              style={styles.Bars}
            />
          )}
        </TouchableOpacity>
        <View ref={modalContainerRef} style={styles.ModalContainer}>
          {handStrengthDetails.map(hand => (
            <View key={hand.rank} ref={hand.containerRef} style={styles.CardsContainer}>
              {hand.cards.map((card, index) => {
                if (card) {
                  return (
                    <View key={card + hand.rank}>
                      <IconCard
                        ref={ref => { hand.cardsRef[index].current = ref }}
                        card={card}
                        supportDim={true}
                        style={styles.Card}
                        deckType={'fourColor'}
                      />
                    </View>
                  )
                }
                else {
                  return (<Text
                    key={hand.rank}
                    style={styles.Rank}>
                    {hand.rank}
                  </Text>)
                }
              })}
            </View>
          ))}
        </View>
        <TouchableOpacity ref={overlayRef} style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}/>
      </>
    )
  })
)
