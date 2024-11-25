import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { ImageBackground, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { animateSpring, Device, images } from '@utils'
import { CustomImage, CustomLottieView, CustomText, CustomTextInput, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'

import { ModalHandStrengthMeterProps, ModalHandStrengthMeterRef } from './poker-modal-hand-strength-meter.props'
import { styles } from './poker-modal-hand-strength-meter.styles'
import { getImage, Lotties } from '@assets'

const selectionEnabledStyle = { display: 'flex', style: { position: 'absolute', borderWidth: Device.tableScale } }
const selectionDisabledStyle = { display: 'none', style: { position: 'relative', borderWidth: 0 } }

const AnimatedView = Animated.createAnimatedComponent(View)

export const handStrengthDetails = [
  {
    rank: 'High card',
    color: colors.palette.orange05
  },
  {
    rank: 'One pair',
    color: colors.palette.orange805
  },
  {
    rank: 'Two pair',
    color: colors.palette.orange505
  },
  {
    rank: 'Three of a kind',
    color: colors.palette.orange205
  },
  {
    rank: 'Straight',
    color: colors.palette.orange10
  },
  {
    rank: 'Flush',
    color: colors.palette.greenF00
  },
  {
    rank: 'Full house',
    color: colors.palette.green600
  },
  {
    rank: 'Four of a kind',
    color: colors.palette.green337
  },
  {
    rank: 'Straight flush',
    color: colors.palette.green2A
  },
  {
    rank: 'Royal Flush',
    color: colors.palette.green2A
  }
]

const POSITION = {
  0: {
    top: Device.tableHeight + Device.tableShift,
    left: Device.screenWidth / 2 + 5 * Device.tableScale
  },
  1: {
    top: Device.tableHeight - 18 * Device.tableScale,
    left: 0
  },
  2: {
    top: Device.tableShift + (Device.isAndroid ? 18 : 25) * Device.tableScale,
    left: 50 * Device.tableScale
  },
  3: {
    top: Device.tableShift + 25 * Device.tableScale,
    right: 50 * Device.tableScale
  },
  4: {
    top: Device.tableHeight - (Device.isAndroid ? 10 : 18) * Device.tableScale,
    right: 0
  }
}

export const PokerModalHandStrengthMeter: React.FunctionComponent<any> = memo(
  forwardRef((props: ModalHandStrengthMeterProps, ref: Ref<ModalHandStrengthMeterRef>) => {
    const barColorRefs = useRef(handStrengthDetails.map(() => ({ current: null }))).current

    const modalContainerRef = useRef<View>(null)
    const selectionRef = useRef<View>(null)
    const handStrengthTextRef = useRef(null)
    const barContainerRef = useRef<any>(null)
    const overlayRef = useRef<any>(null)
    const isRankModalOpen = useRef(false)
    const prvRankIndex = useRef(null)
    const [showArrowRanking, setShowArrowRanking] = useState<boolean>(false)

    const translateY = useSharedValue(0, true)
    const border = useSharedValue(0, true)

    const [handRanking, setHandRanking] = useState({
      strength: '',
      sequence: '',
      seatId: 0
    })

    const selectionStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }), [])

    const borderWidth = useAnimatedStyle(() => ({ borderWidth: border.value }), [])

    const { table, modals } = props

    const updateHandStrengthSelection = async (index: number) => {
      const value = (9 - index) * 43.7 * Device.tableScale + 8 * Device.tableScale
      handStrengthTextRef?.current?.setNativeProps({ text: `${handStrengthDetails[index]?.rank}` })
      barContainerRef?.current?.setNativeProps({ style: { backgroundColor: colors.palette.gray13 } })
      await animateSpring(translateY, value)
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
          if (forceShowSelection && selectionRef?.current && isRankModalOpen?.current) {
            selectionRef?.current?.setNativeProps(selectionEnabledStyle)
          }
          updateHandStrengthSelection(handIndex)
          prvRankIndex.current = handIndex
        }
      }
    }).current

    const reset = useRef(() => {
      barColorRefs.forEach((colorRef) => {
        colorRef.current && colorRef.current.setNativeProps({ style: { backgroundColor: colors.palette.grey557 } })
      })

      selectionRef?.current?.setNativeProps(selectionDisabledStyle)
      handStrengthTextRef?.current?.setNativeProps({ display: 'none' })
      barContainerRef?.current?.setNativeProps({ style: { backgroundColor: colors.palette.transparent } })
      translateY.value = 0

      prvRankIndex.current = null
    }).current

    const hide = useRef(() => {
      barContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative', backgroundColor: colors.palette.transparent } })
      modalContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
      handStrengthTextRef?.current?.setNativeProps({ display: 'none', text: '' })
      reset()
      isRankModalOpen.current = false
    }).current

    const show = useRef((rank: string) => {
      barContainerRef?.current?.setNativeProps({ display: 'flex', style: { position: 'absolute', backgroundColor: colors.palette.transparent } })
      handStrengthTextRef?.current?.setNativeProps({ display: rank ? 'flex' : 'none' })
      update(rank, false)
    }).current

    const handleShowHandRankModal = useRef((params: { show: boolean }) => {
      if ((params.show && isRankModalOpen.current) || (!params.show && !isRankModalOpen.current)) {
        return
      }
      if (!isRankModalOpen.current) {
        modals.reviewHandRanking?.current?.hide()
      }

      modalContainerRef?.current?.setNativeProps(params.show ? selectionEnabledStyle : selectionDisabledStyle)
      overlayRef?.current?.setNativeProps(params.show ? selectionEnabledStyle : selectionDisabledStyle)
      if (prvRankIndex.current || prvRankIndex.current === 0) {
        selectionRef?.current?.setNativeProps(params.show ? selectionEnabledStyle : selectionDisabledStyle)
      }
      isRankModalOpen.current = !isRankModalOpen.current
    }).current

    const showBorder = useRef((show: boolean) => {
      border.value = show ? 3 : 0
    }).current

    const showOverlay = (show: boolean) => {
      overlayRef?.current?.setNativeProps(show ? selectionEnabledStyle : selectionDisabledStyle)
    }

    const showRankingArrow = useRef(() => {
      setShowArrowRanking(true)
    }).current

    const hideRankingArrow = useRef(() => {
      setShowArrowRanking(false)
    }).current

    const toggleRankModal = (hideModal = false) => {
      if (table.isTutorial) {
        if (isRankModalOpen.current) {
          hideRankingArrow()
        }
        return table.c.userActionPerformed(
          'userHandStrengthClicked',
          handleShowHandRankModal({ show: hideModal ? !hideModal : !isRankModalOpen.current })
        )
      } else {
        handleShowHandRankModal({ show: hideModal ? !hideModal : !isRankModalOpen.current })
      }
    }

    const disableStrengthMeter = useRef((params: { disabled: boolean }) => {
      barContainerRef?.current?.setNativeProps({ style: { opacity: params.disabled ? 0.2 : 1 } })
    }).current

    const showHandRanking = (params: { show: boolean; seatId: number; sequence: string; ranking: string }) => {
      const { show, seatId, sequence, ranking } = params
      if (show) {
        setHandRanking({
          seatId,
          sequence,
          strength: ranking
        })
      } else {
        setHandRanking({
          seatId: 0,
          sequence: '',
          strength: ''
        })
      }
    }

    const highlightStrengthMeter = useRef((params: { highlight: boolean }) => {
      handStrengthTextRef?.current?.setNativeProps({ display: params.highlight ? 'none' : 'flex' })
    }).current

    useImperativeHandle(ref, () => ({
      show,
      hide,
      update,
      reset,
      toggleRankModal,
      handleShowHandRankModal,
      showRankingArrow,
      hideRankingArrow,
      showOverlay,
      showBorder,
      showHandRanking,
      highlightStrengthMeter,
      disableStrengthMeter
    }))

    return (
      <>
        <CustomTouchableOpacity ref={barContainerRef} style={styles.Container} onPress={() => toggleRankModal()}>
          <Animated.View testID="game-table-hand-strength-meter" style={[styles.MeterContainer, borderWidth]}>
            {handStrengthDetails.map((handStrength, index) => (
              <View key={handStrength.rank} ref={barColorRefs[index]} style={styles.Bars} />
            ))}
          </Animated.View>
          <CustomTextInput ref={handStrengthTextRef} style={styles.HandStrengthInput} editable={false} />
        </CustomTouchableOpacity>
        <CustomImage ref={modalContainerRef} source={getImage('hand_rankings_chart')} style={styles.ModalContainer} />
        <AnimatedView ref={selectionRef} style={[styles.Selection, selectionStyle]} />
        <CustomTouchableOpacity ref={overlayRef} style={styles.Overlay} activeOpacity={1} onPress={() => toggleRankModal(true)} />
        {handRanking.strength && (
          <ImageBackground
            source={images.image_hand_strength_bg}
            style={[styles.HandRankingTextContainer, POSITION[handRanking.seatId]]}
          >
            <CustomText style={styles.HandRankingText}>{'- ' + handRanking.strength + ' -'}</CustomText>
            <CustomText style={styles.HandRankingSequence}>{handRanking.sequence}</CustomText>
            <CustomImage source={images.image_highlighter} style={styles.Highlighter} contentFit={'contain'} />
          </ImageBackground>
        )}
        {showArrowRanking && (
          <View style={styles.ArrowRankingContainer}>
            <CustomLottieView
              style={styles.ArrowRanking}
              source={Lotties.TutorialArrowRanking}
              resizeMode={'contain'}
              loop={false}
              autoPlay={true}
            />
          </View>
        )}
      </>
    )
  })
)

PokerModalHandStrengthMeter.displayName = 'PokerModalHandStrengthMeter'
