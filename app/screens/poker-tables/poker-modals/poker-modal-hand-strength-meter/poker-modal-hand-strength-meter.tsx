import React, { forwardRef, memo, Ref, useImperativeHandle, useRef } from 'react'
import { View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { Device, images, animateSpring, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'
import { CustomImage, CustomTextInput, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'

import { ModalHandStrengthMeterProps, ModalHandStrengthMeterRef } from './poker-modal-hand-strength-meter.props'
import { styles } from './poker-modal-hand-strength-meter.styles'
import { useStores } from '@models'
import { GameVariants, TOURNEY_TYPE, TOURNEY_TYPE_LABEL } from '@constants'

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
    rank: 'Royal Flush',
    color: colors.palette.green2A,
  },
]

const selectionEnabledStyle = { display: 'flex', style: { position: 'absolute', borderWidth: Device.tableScale } }
const selectionDisabledStyle = { display: 'none', style: { position: 'relative', borderWidth: 0 } }

const AnimatedView = Animated.createAnimatedComponent(View)

export const PokerModalHandStrengthMeter: React.FunctionComponent<any> = memo(
  forwardRef((props: ModalHandStrengthMeterProps, ref: Ref<ModalHandStrengthMeterRef>) => {
    const barColorRefs = useRef(handStrengthDetails.map((_) => ({ current: null }))).current

    const modalContainerRef = useRef<View>(null)
    const selectionRef = useRef<View>(null)
    const handStrengthTextRef = useRef(null)
    const barContainerRef = useRef<any>(null)
    const overlayRef = useRef<any>(null)
    const isRankModalOpen = useRef(false)
    const prvRankIndex = useRef(null)

    const translateY = useSharedValue(0)
    const store = useStores()

    const selectionStyle = useAnimatedStyle(() => {
      return { transform: [{ translateY: translateY.value }] }
    }, [])

    const { table, modals } = props

    const updateHandStrengthSelection = async (index) => {
      const value = (
        ((9 - index) * 30 * Device.tableScale) +
        (2 * Device.tableScale)
      )
      handStrengthTextRef?.current?.setNativeProps({ text: `${handStrengthDetails[index]?.rank}` })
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
      translateY.value = 0

      prvRankIndex.current = null
    }).current

    const hide = useRef(() => {
      barContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
      modalContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
      handStrengthTextRef?.current?.setNativeProps({ display: 'none', text: '' })
      reset()
      isRankModalOpen.current = false
    }).current

    const show = useRef((rank: string) => {
      barContainerRef?.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
      handStrengthTextRef?.current?.setNativeProps({ display: rank ? 'flex' : 'none' })
      update(rank, false)
    }).current

    const handleShowHandRankModal = useRef((params) => {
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

    const toggleRankModal = () => {
      if (table?.isTutorial) {
        return handleShowHandRankModal({ show: !isRankModalOpen.current })
      }

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const gameState = table?.c?.gameState
      const { isAllInFold, isZoomGame, gameBigBlind } = gameState
      const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
      trackCustomEventFirebase(TRACK_EVENTS.HAND_STRENGTH_METER_CLICKED, store.AuthStore, {
        big_blind: gameBigBlind,
        game_type: GameVariants[table.gameId],
        list_type: TOURNEY_TYPE_LABEL[tournamentTypeId],
        table_id: table?.id
      })

      modalContainerRef?.current?.setNativeProps(isRankModalOpen.current ? selectionDisabledStyle : selectionEnabledStyle)
      overlayRef?.current?.setNativeProps(isRankModalOpen.current ? selectionDisabledStyle : selectionEnabledStyle)

      if (prvRankIndex.current || prvRankIndex.current === 0) {
        selectionRef?.current?.setNativeProps(isRankModalOpen.current ? selectionDisabledStyle : selectionEnabledStyle)
      }

      isRankModalOpen.current = !isRankModalOpen.current
    }

    useImperativeHandle(ref, () => ({ show, hide, update, reset, toggleRankModal, handleShowHandRankModal }))

    return (
      <>
        <CustomTouchableOpacity ref={barContainerRef} style={styles.Container} onPress={toggleRankModal}>
          <CustomTextInput
            ref={handStrengthTextRef}
            style={styles.HandStrengthInput}
            editable={false}
            underlineColorAndroid={null}
          />
          <View testID='game-table-hand-strength-meter' style={styles.MeterContainer}>
          {
            handStrengthDetails.map((handStrength, index) => (
              <View key={handStrength.rank} ref={barColorRefs[index]} style={styles.Bars} />
            ))}
          </View>
        </CustomTouchableOpacity>
        <CustomImage ref={modalContainerRef} source={images['image_hand_strength_meter']} style={styles.ModalContainer} />
        <AnimatedView ref={selectionRef} style={[styles.Selection, selectionStyle]}/>
        <CustomTouchableOpacity ref={overlayRef} style={styles.Overlay} activeOpacity={1} onPress={toggleRankModal}/>
      </>
    )
  })
)
