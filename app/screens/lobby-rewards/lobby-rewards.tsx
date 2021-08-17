import React, { useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View, ScrollView, RefreshControl } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader } from '@components'
import { useStores } from '@models'
import { config } from '@config'

import {
  AllTiers, Faqs,
  History,
  HowItWorksModal,
  LobbyRewardsHeader,
  RewardsCommonModal,
  StatusBenefits,
  Store, TermsConditions,
  BannedUser
} from './components'
import { LobbyRewardsTopNavigator } from '../../navigation/lobby-rewards-navigator'

import { styles } from './lobby-rewards.styles'
import { styles as ModalButtonStyle } from './components/rewards-common-modal/rewards-common-modal.styles'

import { StoreRewardPowerUpModalUI } from './components/rewards-common-modal/components/store-rewards-powerup-modal'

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
  const scrollViewRef = useRef<ScrollView>()

  const {
    postRewardClaimDetails,
    isLoading,
    toggleDialog,
    isDialogOpen,
    successModalMessage,
    openSuccessModal,
    rewardDiamondBalance,
    isUserEligible,
    powerUpModalState,
    updatePowerUpModalState,
    postActivatePowerUp
  } = rootStore.MyRewardStore

  // Pull in navigation via hook
  const [worksModal, setWorksModal] = useState(false)
  const [data, setData] = useState(null)
  const [modalType, setModalType] = useState('')
  const [diamondBalance, setDiamondBalance] = useState(0)
  const [activeTab, setActiveTab] = useState('status')
  const [headerCarouselBenefits, setHeaderCarouselBenefit] = useState([])
  const [activeOffsetCard, setActiveOffsetCard] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [cardData, setCardData] = useState({})
  const [modalSubmitButtonLoader, setModalSubmitButtonLoader] = useState(false)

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

  useEffect(() => {
    setDiamondBalance(rewardDiamondBalance)
  }, [rewardDiamondBalance])

  const onSubmit = async (productId) => {
    const payload = {
      'reward_id': productId,
    }
    await postRewardClaimDetails(screenId, payload)
  }

  const howItWorksModalHandler = (value) => {
    setWorksModal(value)
  }

  const onRefresh = async(triggerfunc) => {
    if (triggerfunc) {
      await triggerfunc()
    }
    setIsRefreshing(false)
  }

  const scrollToItem = (index) => {
    if (scrollViewRef && scrollViewRef.current && cardData[index]) {
      scrollViewRef.current.scrollTo({ x: 0, y: cardData[index], animated: true })
    }
  }

  useEffect(() => {
    if (activeOffsetCard) {
      scrollToItem(activeOffsetCard)
    }
  }, [activeOffsetCard])

  const onScreenPull = () => {
    setIsRefreshing(true)
  }

  const handleHidePowerUpModal = () => {
    updatePowerUpModalState(false)
  }

  const tabs = {
    status: {
      name: 'Status & Benefits',
      component: <StatusBenefits
        setBalance={(balance) => setDiamondBalance(balance)}
        onClaim={showModal}
        setActiveTab={(tab) => setActiveTab(tab)}
        setHeaderCarouselBenefit={(data) => setHeaderCarouselBenefit(data)}
        activeOffsetCard = {activeOffsetCard}
        activeTab={activeTab}
        onRefresh={(triggerFunc) => onRefresh(triggerFunc)}
        isRefreshing={isRefreshing}
        cardData={cardData}
        setCardData={(data) => setCardData(data)}
      />
    },
    store: {
      name: 'Store',
      component: <Store
        onClaim={showModal}
        activeTab={activeTab}
        onRefresh={(triggerFunc) => onRefresh(triggerFunc)}
        isRefreshing={isRefreshing}
      />
    },
    history:
      {
        name: 'History',
        component: <History
          activeTab={activeTab}
          onRefresh={(triggerFunc) => onRefresh(triggerFunc)}
          isRefreshing={isRefreshing}
        />
      },
    tiers: { name: 'All Tiers', component: <AllTiers /> },
    conditions: { name: 'Terms & Conditions', component: <TermsConditions /> },
    faq: { name: 'FAQ\'s', component: <Faqs /> }
  }

  const renderTabsComp = ({ item, index }) => <View style={{ display: item === activeTab ? 'flex' : 'none' }} key={`rewards-tabs-${index}`}>
    {tabs[item].component}
  </View>

  function renderTabComponents() {
    return Object.keys(tabs).map((item, index) =>
    { return renderTabsComp({ item, index }) }
    )
  }

  const handleActivatePowerUp = async() => {
    await setModalSubmitButtonLoader(true)
    await postActivatePowerUp(screenId)
    setModalSubmitButtonLoader(false)
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={'My Rewards'}
        avatarImage={authDetails.isLoggedIn && authDetails.avatarImage}
        rightComponent={
          <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => howItWorksModalHandler(true)}>
            <Text style={styles.RightComponentText}>How it works?</Text>
          </TouchableOpacity>
        }
      />
      {/* /> */}
      {
        !isUserEligible
          ? <BannedUser />
          : <ScrollView
            stickyHeaderIndices={[1]}
            ref={scrollViewRef}
            refreshControl={<RefreshControl
              onRefresh={onScreenPull}
              refreshing={isRefreshing}
            />}
          >
            <LobbyRewardsHeader
              balance={diamondBalance || 0}
              setActiveTab={(tab) => setActiveTab(tab)}
              headerCarouselBenefits={headerCarouselBenefits}
              setActiveOffsetCard ={(offset) => setActiveOffsetCard(offset)}
            />
            <View style={styles.NavigationContainer}>
              <LobbyRewardsTopNavigator {...props}
                onClaim={showModal}
                setDiamondBalance={(balance) => setDiamondBalance(balance)}
                setActiveTab={(tab) => setActiveTab(tab)}
                activeTab={activeTab}
              />
            </View>
            {
              renderTabComponents()
            }
          </ScrollView>
      }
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
      <StoreRewardPowerUpModalUI
        visible={powerUpModalState}
        crossIconHandler={handleHidePowerUpModal}
        note={'Please confirm do you wish to continue.'}
        buttons={[
          {
            actionText: 'No',
            action: () => handleHidePowerUpModal(),
            style: { button: ModalButtonStyle.Button, text: ModalButtonStyle.ButtonText },
          },
          {
            actionText: 'Yes',
            action: () => handleActivatePowerUp(),
            style: { button: {}, text: {} },
          },
        ]}
        isLoading={modalSubmitButtonLoader}
      />
    </View>
  )
})
