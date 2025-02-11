import { getImage } from '@assets'
import { CustomImage, ModalBottomSlides } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import React, { useState } from 'react'
import { AicInviteStep1 } from '../aic-invite-step-1/aic-invite-step-1.tsx'
import { AicInviteStep2 } from '../aic-invite-step-2/aic-invite-step-2.tsx'
import { makeStyle } from './aic-invite-modal.styles'
import { Keyboard } from 'react-native'

interface IAicInviteModal {
  isVisible: boolean
  onModalHide: () => void
  refreshPage: FunctionType
}

export const AicInviteModal: React.FC<IAicInviteModal> = ({ isVisible, onModalHide, refreshPage }) => {
  const { colors } = useTheme()
  const styles = makeStyle(colors)
  const [verificationState, setVerificationState] = useState(0)
  const [email, setEmail] = useState('')
  const store = useStores()
  const { updateInviteErrorMessage } = store.AICStore

  const handleClose = (): void => {
    onModalHide()
    Keyboard.dismiss()
    setTimeout(() => {
      setVerificationState(0)
      setEmail('')
      updateInviteErrorMessage('')
    }, 100)
  }

  const renderData = [
    <AicInviteStep1 refreshPage={refreshPage} email={email} setEmail={setEmail} setVerificationState={setVerificationState} />,
    <AicInviteStep2 handleClose={handleClose} />
  ]
  return (
    <ModalBottomSlides
      activeSlide={verificationState}
      isVisible={isVisible}
      onModalHide={handleClose}
      tag={'aic-invite-modal'}
      renderData={renderData}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomImage source={getImage('image_aic_benefits_modal_bg')} style={styles.HeaderBg} resizeMode={'contain'} />
    </ModalBottomSlides>
  )
}
