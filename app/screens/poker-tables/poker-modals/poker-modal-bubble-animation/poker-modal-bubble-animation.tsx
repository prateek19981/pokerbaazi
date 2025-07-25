import { createLazyLoadedModal, CustomView, ILazyLoadedModalChildProps } from '@components'
import { Device } from '@utils'
import { ForwardedRef, forwardRef, useImperativeHandle, useRef } from 'react'
import { StyleSheet, ViewStyle } from 'react-native'
import { runOnJS, useSharedValue, withTiming } from 'react-native-reanimated'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'
import { BubbleLottie } from './components/bubble-lottie/bubble-lottie'
import { BUBBLE_TIMELINE } from './poker-modal-bubble-animation.props'

const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
    left: Device.tableShiftHorizontal,
    zIndex: Z_INDEX_MODALS.BUBBLE_LOTTIE
  } as ViewStyle
})

export interface IPokerModalBubbleAnimationRef {
  show: () => void
  hide: () => void
}

interface IPokerModalBubbleAnimCompProps extends ILazyLoadedModalChildProps {
  table: PokerTableViewNew
}

const PokerModalBubbleAnimComp = forwardRef((props: IPokerModalBubbleAnimCompProps, ref: ForwardedRef<IPokerModalBubbleAnimationRef>) => {
  const { table, onModalUnmount } = props
  const anim = useSharedValue(0, true)

  const hide = useRef(() => {
    anim.value = 0
    onModalUnmount?.()
  }).current

  const show = useRef(() => {
    anim.value = 0
  }).current

  const onAnimationAssetsLoaded = useRef(() => {
    anim.value = 0
    anim.value = withTiming(BUBBLE_TIMELINE.FADE, { duration: BUBBLE_TIMELINE.FADE }, (finished) => {
      if (finished) {
        runOnJS(hide)()
      }
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  return  <CustomView style={styles.Container} pointerEvents='none'>
    <BubbleLottie animVal={anim} onAnimationAssetsLoaded={onAnimationAssetsLoaded} onLottieFailure={hide} table={table} />
  </CustomView>

})

export const PokerModalBubbleAnimation = createLazyLoadedModal(PokerModalBubbleAnimComp, true)
