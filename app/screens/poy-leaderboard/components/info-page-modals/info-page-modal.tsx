import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import React from 'react'
import PoyInfoModal from '../info-modal/poy-info-modal'

const InfoPageModal = observer(() => {
  const store = useStores()
  const { isListInfoModal1Open, isListInfoModal2Open, updateIsListInfoModal1Open, updateIsListInfoModal2Open } = store.PoyLeaderboardStore
  const { poyLeaderboardConfig } = store.AppStaticConfigStore
  const { userListScreen } = poyLeaderboardConfig

  return (
    <>
      <PoyInfoModal
        isVisible={isListInfoModal1Open}
        onModalHide={() => updateIsListInfoModal1Open(false)}
        title={userListScreen?.prizeInfoTitle}
        subTitle={userListScreen?.prizeInfoMessage}
      />
      <PoyInfoModal
        isVisible={isListInfoModal2Open}
        onModalHide={() => updateIsListInfoModal2Open(false)}
        title={userListScreen?.tieCaseInfoTitle}
        subTitle={userListScreen?.tieCaseInfoMessage}
      />
    </>
  )
})

export default InfoPageModal
