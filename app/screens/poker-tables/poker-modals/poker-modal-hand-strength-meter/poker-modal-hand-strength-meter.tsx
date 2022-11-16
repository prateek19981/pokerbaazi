import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { Animated, View } from 'react-native'

import { Device, images } from '@utils'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'

import { ModalHandStrengthMeterProps, ModalHandStrengthMeterRef } from './poker-modal-hand-strength-meter.props'
import { styles } from './poker-modal-hand-strength-meter.styles'

export const handStrengthDetails = [
  {
    rank: 'High card',
    color: colors.palette.orange05,
  },
  {
    rank: 'One pair',
    color: colors.palette.orange805,
  },
  {
    rank: 'Two pair',
    color: colors.palette.orange505,
  },
  {
    rank: 'Three of a kind',
    color: colors.palette.orange205,
  },
  {
    rank: 'Straight',
    color: colors.palette.orange10,
  },
  {
    rank: 'Flush',
    color: colors.palette.greenF00,
  },
  {
    rank: 'Full house',
    color: colors.palette.green600,
  },
  {
    rank: 'Four of a kind',
    color: colors.palette.green337,
  },
  {
    rank: 'Straight flush',
    color: colors.palette.green2A,
  },
  {
    rank: 'Royal flush',
    color: colors.palette.green2A,
  },
]

export const PokerModalHandStrengthMeter: React.FunctionComponent<any> = memo(
  forwardRef((props: ModalHandStrengthMeterProps, ref: Ref<ModalHandStrengthMeterRef>) => {
    const barColorRefs = useRef(handStrengthDetails.map((_) => ({ current: null }))).current

    const modalContainerRef = useRef<View>(null)
    const selectionRef = useRef<View>(null)
    const barContainerRef = useRef<any>(null)
    const overlayRef = useRef<any>(null)
    const isRankModalOpen = useRef(false)
    const prvRankIndex = useRef(null)

    const translateY = useRef(new Animated.Value(0)).current

    const { table, modals } = props

    const updateHandStrengthSelection = (index) => {
      translateY.setValue(
        ((9 - index) * 30 * Device.tableScale) +
        (2 * Device.tableScale)
      )
    }

    const update = useRef((rank: string, forceShowSelection = true) => {
      if (rank) {

        let handIndex = null

        handStrengthDetails.forEach((handStrength, index) => {
          if (handIndex === null) {
            if (handStrength.rank === rank) {
              handIndex = index
            }
            // Updating bar color
            barColorRefs[index].current && barColorRefs[index].current.setNativeProps({ style: { backgroundColor: handStrength.color } })
          } else {
            barColorRefs[index].current &&
              barColorRefs[index].current.setNativeProps({ style: { backgroundColor: colors.palette.grey557 } })
          }
        })

        if (handIndex >= 0) {
          updateHandStrengthSelection(handIndex)
          if (forceShowSelection && selectionRef.current && isRankModalOpen.current) {
            selectionRef.current &&
              selectionRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute', borderWidth: Device.tableScale } })
          }
          prvRankIndex.current = handIndex
        }
      }
    }).current

    const reset = useRef(() => {
      barColorRefs.forEach((colorRef) => {
        colorRef.current && colorRef.current.setNativeProps({ style: { backgroundColor: colors.palette.grey557 } })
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

    const handleShowHandRankModal = useRef((params) => {
      if ((params.show && isRankModalOpen.current) || (!params.show && !isRankModalOpen.current)) {
        return
      }
      if (!isRankModalOpen.current) {
        modals.reviewHandRanking?.current?.hide()
      }
      const styling = params.show
        ? { display: 'flex', style: { position: 'absolute', borderWidth: Device.tableScale } }
        : { display: 'none', style: { position: 'relative', borderWidth: 0 } }

      modalContainerRef.current && modalContainerRef.current.setNativeProps(styling)
      overlayRef.current && overlayRef.current.setNativeProps(styling)
      if (prvRankIndex.current || prvRankIndex.current === 0) {
        selectionRef.current.setNativeProps(styling)
      }
      isRankModalOpen.current = !isRankModalOpen.current
    }).current

    const toggleRankModal = () => {
      if (table?.isTutorial) {
        return handleShowHandRankModal({ show: !isRankModalOpen.current })
      }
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

    useImperativeHandle(ref, () => ({ show, hide, update, reset, toggleRankModal, handleShowHandRankModal }))

    return (
      <>
        <CustomTouchableOpacity ref={barContainerRef} style={styles.Container} onPress={toggleRankModal}>
        {
            handStrengthDetails.map((handStrength, index) =>
              <View
                key={handStrength.rank}
                ref={barColorRefs[index]}
                style={styles.Bars}
              />
            )
          }
        </CustomTouchableOpacity>
        <CustomImage
          ref={modalContainerRef}
          source={images['image_hand_strength_meter']}
          style={styles.ModalContainer}
        />
        <Animated.View ref={selectionRef} style={[styles.Selection, { transform: [{ translateY }] }]}/>
        <CustomTouchableOpacity ref={overlayRef} style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}/>
      </>
    )
  })
)
