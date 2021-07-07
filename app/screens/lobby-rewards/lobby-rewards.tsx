import React, { useRef, useState } from 'react'
import { Text, TouchableOpacity, View, Animated, FlatList } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { ScreenHeader } from '@components'

import { styles } from './lobby-rewards.styles'
import { LobbyRewardsTopNavigator } from '../../navigation/lobby-rewards-navigator'

import { useStores } from '@models'
import { HowItWorksModal, LobbyRewardsHeader, RewardsCommonModal } from './components'

interface LobbyRewardsProps {
  route: {
    params: {
      tab?: string
    }
  }
  containerStyle: {}
}

export const LobbyRewards: React.FunctionComponent<LobbyRewardsProps> = (props) => {
  const store = useStores()
  const authDetails = store.AuthDetails

  // Pull in navigation via hook
  const navigation = useNavigation()
  const scrollY = useRef(new Animated.Value(0)).current
  const [worksModal, setWorksModal] = useState(false)
  const [commonModal, setCommonModal] = useState(false)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const [daimondBalance, setDaimondBalance] = useState(0)

  const showModal = (modalData, modalType) => {
    setCommonModal(true)
    setData(modalData)
    setModalType(modalType)
  }

  const hideModal = () => {
    setCommonModal(false)
  }

  const modalChange = (modalData, modalType) => {
    setData(modalData)
    setModalType(modalType)
  }

  const howItWorksModalHandler = (value) => {
    setWorksModal(value)
  }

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
      <LobbyRewardsHeader balance={daimondBalance || 0 }/>
      <View style={styles.NavigationContainer}>
        <LobbyRewardsTopNavigator {...props}
          onClaim={showModal}
          setDaimondBalance={(balance) => setDaimondBalance(balance)}
          scrollY={scrollY}
        />
      </View>
      <HowItWorksModal
        visible={worksModal}
        onBackDropPress={howItWorksModalHandler}
      />
      <RewardsCommonModal
        visible={commonModal}
        onShowModal={showModal}
        onHideModal={hideModal}
        onModalChange={modalChange}
        type={modalType}
        claimData={data}
      />
    </View>
  )
}
