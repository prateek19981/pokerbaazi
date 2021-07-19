import React, { useRef, useState } from 'react'
import { Text, TouchableOpacity, View, Animated, ScrollView, FlatList } from 'react-native'

import { ScreenHeader } from '@components'
import { useStores } from '@models'

import { HowItWorksModal, LobbyRewardsHeader, RewardsCommonModal } from './components'
import { LobbyRewardsTopNavigator } from '../../navigation/lobby-rewards-navigator'
import { styles } from './lobby-rewards.styles'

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
  const authDetails = store.AuthStore

  // Pull in navigation via hook
  const scrollY = useRef(new Animated.Value(0)).current
  const [worksModal, setWorksModal] = useState(false)
  const [commonModal, setCommonModal] = useState(false)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const [diamondBalance, setDiamondBalance] = useState(0)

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
