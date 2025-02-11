import { AicStrip } from '@components'
import React from 'react'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

export const AicHomeStrip: React.FC = observer(() => {
  const store = useStores()
  const { aicMemberData } = store.AICStore
  return (
    <AicStrip
      membershipExpiryDate={aicMemberData?.membershipExpiryDate}
      isPowerActive={aicMemberData?.isPowerActive}
      powerUpEndTime={aicMemberData?.powerUpEndTime}
      isAicMember={aicMemberData?.aicMember}
      isFromHomeScreen
    />
  )
})
