import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomImageBackground, SwipeModal } from '@components'
import { colors } from '@theme'
import { images } from '@utils'
import { useStores } from '@models'

import { TOOLTIP_CONFIG } from './poker-modal-tooltip.config'

import { styles } from './poker-tooltip-modal.styles'

const INITIAL_STATE = {
  customImageName: '',
  modalContainerStyle: {},
  title: '',
  imageContainerStyle: {}
}

//eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface PokerToolTipModalProps {}

export const PokerToolTipModal = observer(
  forwardRef((props: PokerToolTipModalProps, ref) => {
    const store = useStores()
    const [state, setState] = useState(INITIAL_STATE)
    const { customImageName, modalContainerStyle, title, imageContainerStyle } = state
    const tooltipModalRef = useRef(null)
    const { muteTutorialAudio } = store.AppStateStore

    const show = (data) => {
      const { playingTutorial } = store.PokerTables.activeTable

      if (data.title === 'sound') {
        data.title = muteTutorialAudio ? 'Unmute  ' : 'Mute  '
      }
      if (data.title === 'pause') {
        data.title = !playingTutorial ? 'Play' : 'Pause'
      }
      setState(() => ({ ...state, ...data }))
      tooltipModalRef.current?.show()
    }

    const showCustomToolTip = (params) => {
      if (!params?.key) return
      const data = TOOLTIP_CONFIG[params.key]
      setState(() => ({ ...state, ...data }))
      tooltipModalRef.current?.show()
    }

    const hide = async () => {
      await tooltipModalRef.current?.hide()
      setState(INITIAL_STATE)
    }

    useImperativeHandle(ref, () => ({ show, showCustomToolTip, hide }))

    return (
      <SwipeModal
        tag={'PokerToolTipModal'}
        ref={tooltipModalRef}
        animationOffset={-500}
        modalStyle={[styles.Modal, modalContainerStyle]}
        showHeader={false}
        avoidKeyboard={true}
        keyboardVerticalOffset={-140}
        enableSwipe={false}
        backdropColor={colors.transparent}
        containerStyle={styles.Container}
      >
        <CustomImageBackground source={images[customImageName]} contentFit={'contain'} style={[styles.TextContainer, imageContainerStyle]}>
          <CustomFastText style={styles.ToolTipText}>{title}</CustomFastText>
        </CustomImageBackground>
      </SwipeModal>
    )
  })
)

PokerToolTipModal.displayName = 'PokerToolTipModal'
