import { observer } from 'mobx-react-lite'
import React, { useCallback, useState } from 'react'

import { ModalBottomSlides } from '@components'
import { useTheme } from '@theme'

import { RgOtpSuccess } from '@components'
import { BaaziCareModal } from '../baazi-care-modal'
import { makeStyles } from './raise-a-request.styles'
import { useStores } from '@models'
import { Keyboard } from 'react-native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
interface RaiseARequestProps {
  isVisible: boolean
  onModalHide: FunctionType
  successCallback?: FunctionType
  placeHolders: {
    heading: string
    subHeading?: string
  }
  activeStep?: number
  enableBackdrop?: boolean
}

export const RaiseARequest: React.FunctionComponent<RaiseARequestProps> = observer((props) => {
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, placeHolders, enableBackdrop, activeStep} = props
  const [verificationState, setVerificationState] = useState(activeStep || 0)
  const { postRaiseRequest, updateIsLoading } = store.ResponsibleGamingStore.BaaziCareStore

  const enableSwipe = enableBackdrop

  const onModalClose = useCallback(() => {
    if (enableSwipe) {
      onModalHide()
    }
  }, [verificationState])

  const onSubmit = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.RG_GET_HELP_REQUEST_RAISED, store.AuthStore)
    updateIsLoading(true)
    const status = await postRaiseRequest()
    if (!status?.error) {
      Keyboard.dismiss()
      setVerificationState(1)
    }
    updateIsLoading(false)
  }

  const renderData = [
    <BaaziCareModal
      key={1}
      onSubmit={() => {
        onSubmit()
      }}
    />,
    <RgOtpSuccess key={2} onModalHide={onModalHide} placeHolders={placeHolders} />
  ]

  return (
    <ModalBottomSlides
      activeSlide={verificationState}
      isVisible={isVisible}
      onModalHide={onModalClose}
      tag={'raise-a-request'}
      renderData={renderData}
      containerStyle={styles.Container}
      enableSwipe={enableSwipe}
    >
      <></>
    </ModalBottomSlides>
  )
})
