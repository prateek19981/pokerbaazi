import { createLazyLoadedModal, CustomView, ILazyLoadedModalChildProps } from '@components'
import { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { runOnJS, useSharedValue, withTiming } from 'react-native-reanimated'
import { FTLottie } from './components/ft-lottie/ft-lottie'
import { FT_TIMELINE } from './poker-modal-ft-animation.props'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: Device.screenWidth,
    height: Device.screenHeight,
    zIndex: Z_INDEX_MODALS.FT_ANIMATION
  } as ViewStyle
})

export interface IPokerModalFTAnimationRef {
  show: () => void
  hide: () => void
}

interface IPokerModalFTAnimationProps extends ILazyLoadedModalChildProps {
  table: PokerTableViewNew
}

const PokerModalFTAnimationComponent = forwardRef((props: IPokerModalFTAnimationProps, ref: ForwardedRef<IPokerModalFTAnimationRef>) => {
  const { table, onModalUnmount } = props
  const [isVisible, setIsVisible] = useState<boolean>(false)
  const anim = useSharedValue(0, true)

  const hide = useRef(() => {
    anim.value = 0
    setIsVisible(false)
    onModalUnmount?.()
  }).current

  const show = useRef(() => {
    setIsVisible(true)
  }).current

  const onAnimationAssetsLoaded = useRef(() => {
    anim.value = 0
    anim.value = withTiming(FT_TIMELINE.FADE, { duration: FT_TIMELINE.FADE }, (finished) => {
      if (finished) {
        runOnJS(hide)()
      }
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <CustomView style={styles.Container} pointerEvents={'none'}>
      <FTLottie animVal={anim} onAnimationAssetsLoaded={onAnimationAssetsLoaded} table={table} />
    </CustomView>
  )
})

export const PokerModalFTAnimation = createLazyLoadedModal(PokerModalFTAnimationComponent, true)
