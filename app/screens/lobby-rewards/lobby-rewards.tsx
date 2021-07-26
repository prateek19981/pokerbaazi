import React, { useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View, Animated, FlatList } from 'react-native'

import { ScreenHeader } from '@components'
import { useStores } from '@models'

import { HowItWorksModal, LobbyRewardsHeader, RewardsCommonModal } from './components'
import { LobbyRewardsTopNavigator } from '../../navigation/lobby-rewards-navigator'
import { styles } from './lobby-rewards.styles'
import { observer } from 'mobx-react-lite'

interface LobbyRewardsProps {
  route: {
    params: {
      tab?: string
    }
  }
  containerStyle: {}
}

const screenId = 'LobbyRewards'

export const LobbyRewards: React.FunctionComponent<LobbyRewardsProps> = observer((props) => {
  const rootStore = useStores()
  const authDetails = rootStore.AuthStore

  const { postRewardClaimDetails, isLoading, toggleDialog, isDialogOpen, successModalMessage, openSuccessModal } = rootStore.MyRewardStore
  // Pull in navigation via hook
  const scrollY = useRef(new Animated.Value(0)).current
  const [worksModal, setWorksModal] = useState(false)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const [diamondBalance, setDiamondBalance] = useState(0)

  const showModal = (modalData, modalType) => {
    toggleDialog(screenId, true)
    setData(modalData)
    setModalType(modalType)
  }

  const hideModal = () => {
    toggleDialog(screenId, false)
    openSuccessModal(screenId, '')
  }

  useEffect(() => {
    if (successModalMessage[screenId]) {
      showModal(successModalMessage[screenId], 'successModal')
    }
  }, [successModalMessage[screenId]])

  const onSubmit = async (productId) => {
    const payload = {
      'reward_id': productId,
    }
    await postRewardClaimDetails(screenId, payload)
  }

  const howItWorksModalHandler = (value) => {
    setWorksModal(value)
  }

  const mainPageData = {
    1: <LobbyRewardsHeader balance={diamondBalance || 0 }/>,
    2: <View style={styles.NavigationContainer}>
      <LobbyRewardsTopNavigator {...props}
        onClaim={showModal}
        setDiamondBalance={(balance) => setDiamondBalance(balance)}
        scrollY={scrollY}
      />
    </View>
  }

  const renderItem = ({ item }) => mainPageData[item]

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Rewards'}
        showUserAvatar={authDetails.isLoggedIn}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
        rightComponent={
          <TouchableOpacity activeOpacity={0.6} onPress={() => howItWorksModalHandler(true)}>
            <Text style={styles.RightComponentText}>How it works?</Text>
          </TouchableOpacity>
        }
      />
      <FlatList
        data={[1, 2]}
        keyExtractor={(item) => item.toString()}
        renderItem={renderItem}
        stickyHeaderIndices={[1]}
        style={{
          flex: 1
        }}
      />
      <HowItWorksModal
        visible={worksModal}
        onBackDropPress={howItWorksModalHandler}
      />
      <RewardsCommonModal
        visible={isDialogOpen[screenId]}
        onShowModal={showModal}
        onHideModal={hideModal}
        type={modalType}
        claimData={data}
        isLoading={isLoading}
        onSubmit={onSubmit}
      />
    </View>
  )
})
