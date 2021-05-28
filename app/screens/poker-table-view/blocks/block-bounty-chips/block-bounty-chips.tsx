import React, { forwardRef, memo, useImperativeHandle, useMemo } from 'react'
import { Animated, TextInput, View } from 'react-native'
import { Device, images } from '@utils'
import { CustomImage } from '@components'
import { styles } from './block-bounty-chips.styles'
import { BlockBountyChipsProps, ChipProps } from './block-bounty-chips.props'

const { add, Value } = Animated

const Chip: React.FunctionComponent<ChipProps> = memo(
  (props: ChipProps) => {
    const { point, amountRef, visible, amount } = props
    const pointXY = Animated.multiply(point.x, point.y)
    const isMiddleSeat = pointXY.interpolate({
      inputRange: [-1, 0, 1],
      outputRange: [0, 1, 0],
      extrapolate: 'clamp'
    })

    const positionOnY = point.y.interpolate({
      inputRange: [-1, 1],
      outputRange: [-1, 1],
      extrapolate: 'clamp'
    })

    const bountyChipStyle = useMemo(() => {
      return {
        container: {
          transform: [
            {
              translateX: Animated.add(point.x,
                Animated.multiply(Animated.multiply(isMiddleSeat, positionOnY), -60 * Device.tableScale),
              )
            },
            {
              translateY: Animated.add(point.y, Animated.add(
                Animated.multiply(Animated.diffClamp(point.x, -1, 0), -17 * Device.tableScale),
                Animated.multiply(Animated.diffClamp(point.x, 0, 1), 17 * Device.tableScale)
              ))
            }
          ],
          opacity: visible
        },
      }
    }, [])
    return (
      <Animated.View
        style={[styles.Container, bountyChipStyle.container]}
      >
        <View style={styles.Background} />
        <CustomImage
          source={images['image_bounty_chip']}
          style={styles.Image}
        />
        <TextInput
          ref={amountRef}
          style={styles.Text}
          editable={false}
          underlineColorAndroid={null}
        />
      </Animated.View>
    )
  })

export const BlockBountyChips: React.FunctionComponent<BlockBountyChipsProps> = memo(
  forwardRef((props: BlockBountyChipsProps, ref) => {
    const {
      points,
      duration
    } = props

    const initialChips = new Array(points.numberOfSeats).fill(0)

    const userAnimatedPoints = points.playerImages

    const metadata = useMemo(
      () => points.playerImages.map(point => {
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
          visible: new Value(0),
          point
        }
      }), [points]
    )

    const show = (bountyArr) => {
      bountyArr.forEach((bounty, index) => {
        const meta = metadata[bounty.seatId]
        if (meta) {
          if (bounty.showBounty) {
            meta.visible.setValue(1)
            meta.setAmount(bounty.bountyAmount)
          }
          else {
            meta.visible.setValue(0)
            meta.setAmount(0)
          }
        }
      })
    }

    const hide = () => {
      metadata.forEach(meta => {
        if (meta) {
          meta.visible.setValue(0)
          meta.setAmount(0)
        }
      })
    }

    const hideChip = (seatId) => {
      const meta = metadata[seatId]
      if (meta) {
        meta.visible.setValue(0)
      }
    }

    useImperativeHandle(ref, () => ({ show, hide, hideChip }))

    const chipsComponents = useMemo(
      () =>
        metadata.map((meta, index) => {
          return (
            <Chip
              key={index}
              duration={duration}
              point={meta.point}
              visible={meta.visible}
              amount={meta.amount.current}
              amountRef={meta.amountRef}
            />
          )
        }),
      [],
    )

    return (
      <>
        {chipsComponents}
      </>
    )
  }))
