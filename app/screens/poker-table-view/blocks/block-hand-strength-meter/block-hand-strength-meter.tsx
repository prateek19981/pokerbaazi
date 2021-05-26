import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { Animated, TouchableOpacity, View } from 'react-native'
import { styles } from './block-hand-strength-meter.styles'
import { BlockHandStrengthMeterProps, BlockHandStrengthMeterRef } from './block-hand-strength-meter.props'
import { Device, images } from '@utils'
import { CustomImage } from '@components'
import { colors } from '@theme'

export const BlockHandStrengthMeter: React.FunctionComponent<any> = memo(
  forwardRef((props: BlockHandStrengthMeterProps, ref: Ref<BlockHandStrengthMeterRef>) => {

    const handStrengthDetails = useRef([
      'High card',
      'One pair',
      'Two pair',
      'Three of a kind',
      'Straight',
      'Flush',
      'Full house',
      'Four of a kind',
      'Straight flush',
      'Royal flush',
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
      rank: 'Four of a kind',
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
    const selectionRef = useRef<View>(null)
    const barContainerRef = useRef<TouchableOpacity>(null)
    const overlayRef = useRef<TouchableOpacity>(null)
    const isRankModalOpen = useRef(false)
    const prvRankIndex = useRef(null)

    const translateY = useRef(new Animated.Value(0)).current

    const updateHandStrengthSelection = (index) => {
      translateY.setValue((Device.tableHeight - 74 * Device.tableScale) - (index * 30 * Device.tableScale))
    }

    const update = useRef((rank: string, forceShowSelection = true) => {
      if (rank) {
        for (let i = barColors.length - 1; i >= 0; i--) { // Updating bar color
          barColors[i].ref.current && barColors[i].ref.current.setNativeProps({ style: { backgroundColor: barColors[i].color } })
          // setTimeout(() => {}, 10 / (i || 1))
          if (barColors[i].rank.toLowerCase() === rank.toLowerCase()) break
        }
        const handIndex = handStrengthDetails.findIndex(hand => hand === rank)
        if (handIndex >= 0) {
          updateHandStrengthSelection(handIndex)
          if (forceShowSelection && selectionRef.current && isRankModalOpen.current) {
            selectionRef.current && selectionRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute', borderWidth: Device.tableScale } })
          }
          prvRankIndex.current = handIndex
        }
      }
    }).current

    const reset = useRef(() => {
      barColors.forEach(colorDetails => {
        colorDetails.ref.current && colorDetails.ref.current.setNativeProps({ style: { backgroundColor: colors.palette.grey557 } })
      })

      selectionRef.current && selectionRef.current.setNativeProps({ display: 'none', style: { position: 'relative', borderWidth: 0 } })
      translateY.setValue(0)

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
      update(rank, false)
    }).current

    const toggleRankModal = () => {
      const display = isRankModalOpen.current ? 'none' : 'flex'
      const position = isRankModalOpen.current ? 'relative' : 'absolute'
      const borderWidth = isRankModalOpen.current ? 0 : Device.tableScale

      modalContainerRef.current && modalContainerRef.current.setNativeProps({ display, style: { position } })
      overlayRef.current && overlayRef.current.setNativeProps({ display, style: { position } })

      if (prvRankIndex.current || prvRankIndex.current === 0) {
        selectionRef.current.setNativeProps({ display, style: { position, borderWidth } })
      }

      isRankModalOpen.current = !isRankModalOpen.current
    }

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
        <CustomImage
          ref={modalContainerRef}
          source={images['image_hand_strength_meter']}
          style={styles.ModalContainer}
        />
        <Animated.View ref={selectionRef} style={[styles.Selection, { transform: [{ translateY }] }]}/>
        <TouchableOpacity ref={overlayRef} style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}/>
      </>
    )
  })
)
