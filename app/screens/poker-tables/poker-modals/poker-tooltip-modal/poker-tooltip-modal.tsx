import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { Text } from 'react-native'

import { CustomImageBackground, SwipeModal } from '@components'
import { colors } from '@theme'

import { styles } from './poker-tooltip-modal.styles'
import { observer } from 'mobx-react-lite'
import { images } from '@utils'
import { useStores } from '@models'

const INITIAL_STATE = {
  customImageName: '',
  slideInDirection: 'right',
  modalContainerStyle: {},
  title: '',
}

interface PokerToolTipModalProps {}

export const PokerToolTipModal = observer(
  forwardRef((props: PokerToolTipModalProps, ref) => {
    const store = useStores()
    const [state, setState] = useState(INITIAL_STATE)
    const { customImageName, slideInDirection, modalContainerStyle, title } = state
    const tooltipModalRef = useRef(null)
    const { muteTutorialAudio } = store.AppStateStore

    const show = (data) => {
      const { pauseGameplay } = store.PokerTables.activeTable

      if (data.title === 'sound') {
        data.title = muteTutorialAudio ? 'Unmute  ' : 'Mute  '
      }
      if (data.title === 'pause') {
        data.title = pauseGameplay ? '  Play' : '  Pause'
      }
      setState(() => {
        return { ...state, ...data }
      })
      tooltipModalRef.current?.show()
    }

    const hide = () => {
      tooltipModalRef.current?.hide()
    }

    useImperativeHandle(ref, () => ({ show, hide }))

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
        slideDirection={slideInDirection as any}
      >
        <CustomImageBackground source={images[customImageName]} resizeMode={'contain'} style={styles.TextContainer}>
          <Text style={styles.ToolTipText}>{title}</Text>
        </CustomImageBackground>
      </SwipeModal>
    )
  }),
)
