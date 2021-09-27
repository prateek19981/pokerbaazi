import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Linking, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import {
  BonusModal,
  CardView,
  CustomImageBackground,
  CustomTouchableButton,
  LoadProgress,
  ScreenHeader,
  SwipeModal,
} from '@components'
import { ReferralTopNavigator } from '../../navigation/lobby-more-refer-a-friend-navigator'
import { InviteBanner } from './invite-banner/invite-banner'
import { ReferAndEarn } from './refer-&-earn/refer-&-earn'
import { Transactions } from './transaction-raf/transaction-raf'
import { FriendsInvited } from './friends-invited/friends-invited'
import { HowItWorks } from './how-it-works'
import { styles } from './lobby-more-refer-a-friend.styles'
import { generateBranchObjectLink, images, trackCustomEventFB, trackEventCleverTap } from '@utils'
import { DIALOG_STATE } from '@constants'
import { useStores } from '@models'
import { translate } from '@translate'
import { Sentry } from '@services'
import Share from 'react-native-share'
import { observer } from 'mobx-react-lite'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

const screenId = 'Invite And Earn'

export interface ReferralProps {
  route: {
    params: {
      tab?: string
    }
  }
}

export const Referral: React.FunctionComponent<ReferralProps> = observer(props => {
  const store = useStores()
  const [activeTab, setActiveTab] = useState('ReferAndEarn')
  const modalEarnMoreRef = useRef(null)
  const { referralCode, fetchReferralCode, shareTextInHindi } = store.ReferralStore
  const [isLoading, setIsLoading] = useState(true)
  const [isRAFLoader, setIsRAFLoader] = useState(false)
  const [isRefreshing, setRefreshing] = useState(false)
  const timerRef = useRef(null)
  const navigation = useNavigation()

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await fetchReferralCode('ReferAndEarn')
      setIsLoading(false)
    })()
  }, [])

  useFocusEffect(
    useCallback(() => {
      trackEventCleverTap(
        translate('trackingEventNames.rafInviteAndEarn'),
        store.AuthStore.userNickname,
        store.AuthStore.userId,
      )
    }, []),
  )

  useFocusEffect(
    useCallback(() => {
      if (activeTab === 'ReferAndEarn') {
        timerRef.current = setTimeout(() => {
          trackEventCleverTap(translate('trackingEventNames.rafInviteAndEarn10'), store.AuthStore.userNickname, store.AuthStore.userId)
        }, 10000)
      }
      return () => {
        timerRef.current && clearTimeout(timerRef.current)
      }

    }, [activeTab]),
  )

  const onRefresh = useCallback(async () => {
    if (activeTab !== 'HowItWorks') {
      setRefreshing(true)
    }
  }, [])

  const referShareTitle = translate(`accountApi.referShareTitle`)
  const referShareMessage = translate(shareTextInHindi ? 'accountApi.referShareMessageHindiMoreOption' : `accountApi.referShareMessageMoreOption`).replace(
    '__REFERRAL_CODE__',
    referralCode.referralCode,
  ).replace('__REFERRER_NAME__', store.AuthStore.userNickname)

  const referLinkTitle = translate(`accountApi.referLinkTitle`)
  const referLinkDescription = translate(`accountApi.referLinkDescription`).replace(
    '__REFERRAL_CODE__',
    referralCode.referralCode,
  )
  const referShareCustomMetadata = {
    'redirection_type': 'SCREEN',
    'redirection_url': 'GuestRegisterInvite',
    'sign_up_code': referralCode.referralCode,
  }

  const openEarnMoreModal = () => modalEarnMoreRef.current && modalEarnMoreRef.current.show()
  const hideEarnMoreModal = () => modalEarnMoreRef.current.hide()

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
  }

  const onPressRCBIcon = () => {
    openDialog('accountApi.rafRCBInfoHeader', 'accountApi.rafRCBInfoMessage')
  }

  const onPressCommissionIcon = () => {
    openDialog('accountApi.rafCommissionInfoHeader', 'accountApi.rafCommissionInfoMessage')
  }

  const onPressGameplayBonusIcon = () => {
    openDialog('accountApi.rafGameplayBonusInfoHeader', 'accountApi.rafGameplayBonusInfoMessage')
  }

  const onTabChange = tabName => {
    hideEarnMoreModal()
    setActiveTab(tabName)
  }
  const onShare = async (trackEvent = false) => {
    try {
      hideEarnMoreModal()
      const branchObjectLink = await generateBranchObjectLink(
        referLinkTitle,
        referLinkDescription,
        referShareCustomMetadata,
        translate(`accountApi.branchShareReferFeature`),
        translate(`accountApi.branchShareReferGenericChannel`),
        translate(`accountApi.branchShareReferCampaign`),
        translate(`accountApi.branchShareReferDesktopUrl`),
      )

      const shareOptions = {
        message: referShareMessage.replace('__LINK__', branchObjectLink.url),
        title: referShareTitle,
      }

      Share.open(shareOptions)
        .then((res) => {
          // TODO
          console.log(res)
          if (trackEvent && res.success && res.message.toLowerCase().includes('whatsapp')) {
            trackCustomEventFB(translate('rafWhatsapp'), store.AuthStore.userNickname, store.AuthStore.userId)
          }
        })
        .catch((error) => {
          Sentry.log(`Share my app using refer and earn button: ${error}`)
        })
    } catch (error) {
      Sentry.log(`Share my app using refer and earn button: ${error}`)
    }
  }

  const tabs = {
    ReferAndEarn: {
      name: 'ReferAndEarn',
      component: (
        <ReferAndEarn
          isRefreshing={isRefreshing}
          isRAFLoader={isRAFLoader}
          setRefreshing={setRefreshing}
          activeTab={activeTab}
          openEarnMoreModal={openEarnMoreModal}
          tabChange={onTabChange}
          onShare={onShare}
          setActiveTab={setActiveTab}
          onPressRCBIcon={onPressRCBIcon}
          onPressCommissionIcon={onPressCommissionIcon}
          onPressGameplayBonusIcon={onPressGameplayBonusIcon}
        />
      ),
    },
    Transactions: {
      name: 'Transactions',
      component: (
        <Transactions
          isRefreshing={isRefreshing}
          setRefreshing={setRefreshing}
          activeTab={activeTab}
          onPressRCBIcon={onPressRCBIcon}
          onPressCommissionIcon={onPressCommissionIcon}
          tabChange={onTabChange}
        />
      ),
    },
    Friends: {
      name: 'FriendsInvited',
      component: (
        <FriendsInvited
          isRefreshing={isRefreshing}
          setRefreshing={setRefreshing}
          activeTab={activeTab}
          tabChange={onTabChange}
        />
      ),
    },
    HowItWorks: { name: 'HowItWorks', component: <HowItWorks /> },
  }
  const renderTabsComp = ({ item, index }) => (
    <View style={{ display: item === activeTab ? 'flex' : 'none' }} key={`rewards-tabs-${index}`}>
      {tabs[item].component}
    </View>
  )

  const onBackButtonPress = () => {
    if (activeTab === 'ReferAndEarn') {
      navigation.goBack()
    } else {
      setActiveTab('ReferAndEarn')
    }
  }

  function renderTabComponents() {
    return Object.keys(tabs).map((item, index) => {
      return renderTabsComp({ item, index })
    })
  }

  const sendEmail = () => Linking.openURL('mailto:support@pokerbaazi.com')
  return (
    <>
      <ScreenHeader title={'Invite & Earn'} onBackButtonPress={onBackButtonPress} />
      {isLoading ? (
        <LoadProgress visible={true} />
      ) : (
        <>
          {referralCode.rafStatus === 'active' ? (
            <>
              <ScrollView
                stickyHeaderIndices={[1]}
                refreshControl={
                  <RefreshControl
                    // progressBackgroundColor={colors.palette.blue67}
                    // colors={[colors.palette.red06]}
                    // style={styles.RefreshControl}
                    refreshing={isRefreshing}
                    onRefresh={onRefresh}
                  />
                }
              >
                <InviteBanner onShare={onShare} />
                <View>
                  <ReferralTopNavigator
                    {...props}
                    setActiveTab={tab => setActiveTab(tab)}
                    activeTab={activeTab}
                    isRAFLoader={isRAFLoader}
                    setIsRAFLoader={setIsRAFLoader}
                  />
                </View>
                {renderTabComponents()}
              </ScrollView>
              <SwipeModal
                ref={modalEarnMoreRef}
                onBackdropPress={hideEarnMoreModal}
                onModalHide={hideEarnMoreModal}
                showHeader={false}
                animationOffset={-500}
                containerStyle={styles.Modal}
              >
                <View style={styles.ModalContainer}>
                  {referralCode.friendsInvited > 0 && (
                    <CardView style={styles.ModalCard}>
                      <CustomImageBackground
                        source={images['image_refer_nudge_illustration']}
                        style={styles.ModalImage}
                      >
                        <CustomTouchableButton
                          viewStyle={[styles.Button, styles.ModalNudgeButton]}
                          onPress={() => onTabChange('Friends')}
                        >
                          <Text style={styles.ButtonText}>Poke Friend</Text>
                        </CustomTouchableButton>
                      </CustomImageBackground>
                    </CardView>
                  )}
                  <CardView style={styles.ModalCard}>
                    <CustomImageBackground source={images['image_refer_invite_illustration']} style={styles.ModalImage}>
                      <CustomTouchableButton viewStyle={[styles.Button, styles.ModalInviteButton]} onPress={onShare}>
                        <Text style={styles.ButtonText}>Invite Now</Text>
                      </CustomTouchableButton>
                    </CustomImageBackground>
                  </CardView>
                </View>
              </SwipeModal>
              {/* <SwipeModal */}
              {/*  ref={modalKycRef} */}
              {/*  onBackdropPress={hideKYCModal} */}
              {/*  onModalHide={hideKYCModal} */}
              {/*  showHeader={false} */}
              {/*  animationOffset={-500} */}
              {/*  containerStyle={styles.Modal} */}
              {/* > */}
              {/*  <View style={[styles.ModalContainer, styles.ModalKYCContainer]}> */}
              {/*    <View style={styles.KYCInfo}> */}
              {/*      <CustomImage source={images['images_refer_kyc']} style={styles.ModalKYCImage} /> */}
              {/*      <View> */}
              {/*        <Text style={styles.ModalCardHeading}>Please Complete your KYC</Text> */}
              {/*        <Text style={styles.ModalCardSubText} numberOfLines={4}> */}
              {/*          Hi! Please try to complete the KYC Process to enjoy all the transactions Without any problem. */}
              {/*        </Text> */}
              {/*      </View> */}
              {/*    </View> */}
              {/*    <TouchableOpacity style={[styles.Button, styles.ModalKYCButton]}> */}
              {/*      <Text style={styles.ButtonText}>Complete KYC Process</Text> */}
              {/*    </TouchableOpacity> */}
              {/*  </View> */}
              {/* </SwipeModal> */}
              <BonusModal />
            </>
          ) : (
            <View style={styles.BlockedUserContainer}>
              <View style={styles.BlockedUserBlock}>
                <Text style={styles.BlockedUserHeading}>You are not eligible for Invite and Earn</Text>
                <View style={styles.RowCentered}>
                  <Text>Please</Text>
                  <Text style={styles.BlockedUserSupportText}> Contact Customer Support</Text>
                </View>
                <Text>in case if any queries at -</Text>
                <TouchableOpacity onPress={sendEmail}>
                  <Text style={styles.BlockedUserEmailText}>support@pokerbaazi.com</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </>
      )}
    </>
  )
})
