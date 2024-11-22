import React, { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { BannedStateDialog } from '../banned-state-dialog/banned-state-dialog'
import { useStores } from '@models'
import { HardBannedState } from './hard-banned-state'
import { SoftBannedState } from './soft-banned-state'

interface BannedStateProps {
  isHardBannedState: boolean
  reKycCount: number
  reKycStatus: string
}

export const BannedState: React.FunctionComponent<BannedStateProps> = observer((props: BannedStateProps) => {
  const store = useStores()

  const { isHardBannedState, reKycCount, reKycStatus } = props

  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const handleOnClose = () => {
    trackEventCleverTap(
      isHardBannedState ? TRACK_EVENTS.KYC_UPLOAD_ALT_DOC_CLICKED : TRACK_EVENTS.KYC_GIVE_CONSENT_CLICKED,
      store?.AuthStore,
      {
        kyc_type: reKycStatus ? 'rekyc' : 'new',
        rekyc_count: reKycCount
      }
    )
    setIsVisible(false)
  }

  return (
    <>
      {isHardBannedState ? <HardBannedState /> : <SoftBannedState />}
      <BannedStateDialog isVisible={isVisible} onClose={handleOnClose} isHardBannedState={isHardBannedState} />
    </>
  )
})
