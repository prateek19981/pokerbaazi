import * as React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '@components'
import { useStores } from '@models'
import { ReferralTopNavigator } from '../../navigation/lobby-more-refer-a-friend-navigator'

const ScreenID = 'Referral'

export interface ReferralProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const Referral: React.FunctionComponent<ReferralProps> = observer((props) => {
  const store = useStores()
  const authDetails = store.AuthDetails

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Invite & Earn'}
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
      />
      <View style={{ flex: 1, height: 43 }}>
        <ReferralTopNavigator {...props}/>
      </View>
    </View>
  )
})
