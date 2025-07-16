import { createLazyLoadedModal, CustomView, ILazyLoadedModalChildProps } from '@components'
import { ForwardedRef, forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { runOnJS, useSharedValue, withTiming } from 'react-native-reanimated'
import { ITMChips } from './components/itm-chips/itm-chips'
import { ITMLottie } from './components/itm-lottie/itm-lottie'
import { ITM_TIMELINE } from './poker-modal-itm-animation.props'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'
import { PlayerPoints } from '../../poker-table-view/import/use-game-points'
import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { Z_INDEX_MODALS } from '../../poker-table-view/poker-table-view.config'

const styles = StyleSheet.create({
  Container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: Device.tableWidth,
    height: Device.tableHeight,
    marginTop: Device.tableShift,
    left: Device.tableShiftHorizontal,
    zIndex: Z_INDEX_MODALS.ITM_ANIMATION
  } as ViewStyle
})

export interface IPokerModalITMAnimationRef {
  show: () => void
  hide: () => void
}

interface IPokerModalITMAnimationProps extends ILazyLoadedModalChildProps {
  points: PlayerPoints
  table: PokerTableViewNew
}

const PokerModalITMAnimationComponent = forwardRef((props: IPokerModalITMAnimationProps, ref: ForwardedRef<IPokerModalITMAnimationRef>) => {
  const { points, table, onModalUnmount } = props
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
    anim.value = withTiming(ITM_TIMELINE.FADE, { duration: ITM_TIMELINE.FADE }, (finished) => {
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
      <ITMChips animVal={anim} points={points} table={table} />
      <ITMLottie animVal={anim} onAnimationAssetsLoaded={onAnimationAssetsLoaded} table={table} />
    </CustomView>
  )
})

export const PokerModalITMAnimation = createLazyLoadedModal(PokerModalITMAnimationComponent, true)
