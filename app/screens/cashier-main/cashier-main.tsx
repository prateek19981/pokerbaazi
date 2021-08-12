import { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, InfoButton, LoadProgress, CustomImage, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import * as React from 'react'
import { styles } from './cashier-add-cash.styles'
import { translate } from '@translate'

import { DIALOG_STATE } from '@constants'

export interface CashierMain {}

interface SectionCard {
  onPress: () => void
  icon: any
  text: string
  subText: string
}

const screenId = 'CashierMain'
const BUTTON_ACTIVE_OPACITY = 0.6

const SectionCard: React.FunctionComponent<SectionCard> = ({ onPress, icon, text, subText }) => (
  <CardView isTouchable={true} style={styles.SmallCardView} onPress={onPress}>
    <View style={styles.Row}>
      <CustomImage source={images[icon]} style={styles.CardIconOffset} />
      <View style={styles.ButtonTextContainer}>
        <Text style={styles.OtherGreyStaticText}>{text}</Text>
        <Text style={styles.OtherGreySubText}>{subText}</Text>
      </View>
    </View>
    <View style={styles.ArrowContainer}>
      <View style={styles.Arrow} />
    </View>
  </CardView>
)

export const CashierMain: React.FunctionComponent<CashierMain> = observer(() => {
  const [loader, setLoader] = useState(true)
  const [isPullToRefresh, setPullToRefreshBool] = useState(false)
  const isMounted = useRef(false)
  const navigation = useNavigation()
  const store = useStores()
  const { getKycRemainingSteps, kycRemainingSteps } = store.UserStore
  const { getCashierData, claimPracticeChips, isPracticeChipsClaimed } = store.CashierStore
  const { isLoggedIn, avatarImage } = store.AuthStore
  const { getPasswordStatus, passwordStatus } = store.ChangePasswordStore
  const { personalInformation, getProfileDetails } = store.UserStore
  const { showDialog } = store.ToasterStore

  const initCashierInfo = async (isPullToRefresh = false) => {
    const loaderSetter = isPullToRefresh ? setPullToRefreshBool : setLoader
    loaderSetter(true)
    !isPullToRefresh && (await getPasswordStatus(screenId))
    await getCashierData(screenId, true)
    await getKycRemainingSteps(screenId)
    await getProfileDetails(screenId, ['personal_info'])
    loaderSetter(false)
  }

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    showDialog({ id: screenId, status, header, message, note, buttons })
  }

  const openWithdrawableModal = () => {
    openDialog(
      'accountApi.withdrawableBalanceInfoHeader',
      'accountApi.withdrawableBalanceInfoMessage',
      // 'accountApi.withdrawableBalanceInfoNote',
    )
  }

  const openRealCashBonusModal = () => {
    openDialog(
      'accountApi.realCashInfoHeader',
      'accountApi.realCashInfoMessage',
      // 'accountApi.realCashInfoNote',
    )
  }

  const openPracticeChipsModal = () => {
    openDialog('accountApi.practiceChipInfoHeader', 'accountApi.practiceChipInfoMessage')
  }

  // const openRewardPointsModal = () => {
  //   openDialog('accountApi.rewardsPointsInfoHeader', 'accountApi.rewardsPointsInfoMessage',)
  // }

  const openLockedAmountModal = () => {
    openDialog(
      'accountApi.lockedAmountInfoHeader',
      'accountApi.lockedAmountInfoMessage',
      // 'accountApi.lockedAmountInfoNote'
    )
  }

  const openCommissionAmountModal = () => {
    openDialog('accountApi.commissionInfoHeader', 'accountApi.commissionInfoMessage')
  }

  useEffect(() => {
    isMounted.current = true
    return () => {
      isMounted.current = false
    }
  }, [])

  useFocusEffect(
    useCallback(() => {
      (async () => {
        await initCashierInfo()
      })()
      return () => {
        const task = InteractionManager.runAfterInteractions(() => {
          isMounted.current && setLoader(true)
          task.cancel()
        })
      }
    }, []),
  )

  const onRefresh = useCallback(async () => {
    await initCashierInfo(true)
  }, [])

  const onNavigation = () => {
    if (kycRemainingSteps.kycRemainingStep === 4) {
      navigation.navigate('CashierVerifyAccount')
    } else {
      if (kycRemainingSteps.activeMethod === 'invoid') {
        navigation.navigate('DrawerKyc')
      } else if (kycRemainingSteps.activeMethod === 'manual') {
        navigation.navigate('DrawerKycPb')
      }
    }
  }

  const onWithdraw = (isCommission = false) => {
    if (!kycRemainingSteps.kycRemainingStep) {
      if (isCommission) {
        navigation.navigate('CashierCommission')
      } else {
        navigation.navigate('CashierWithdrawFunds')
      }
    } else {
      openDialog(
        'accountApi.kycPendingHeader',
        'accountApi.kycPendingMessage',
        null,
        DIALOG_STATE.FAILURE,
        [
          {
            actionText: 'PROCEED',
            action: onNavigation,
          },
          {
            actionText: 'CANCEL',
            action: () => {},
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ],
      )
    }
  }

  const onClaimPracticeChips = () => {
    claimPracticeChips(screenId)
  }

  const onAddCash = () => {
    if (personalInformation.firstName && personalInformation.firstName !== 'none') {
      navigation.navigate('CashierAddCash')
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  const cashBalanceCard = () => {
    const { CashierStore } = store
    return (
      <>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Cash Balance</Text>
          </View>
          <View style={styles.CashBalanceValue}>
            <Text style={styles.BalanceText}>
              {'\u20B9'}
              {convertNumberToCommasKLC(CashierStore.totalBalance, false, true)}
            </Text>
          </View>
        </View>
        <CardView style={styles.CardView}>
          <View style={[styles.CardViewContentContainer, styles.FirstColumnCustom]}>
            <View style={styles.CardViewContent}>
              <View style={styles.FieldTextContainer}>
                <TouchableOpacity style={styles.LeftColumn} onPress={openWithdrawableModal}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={styles.ContentText}>
                    Withdrawable
                  </Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </TouchableOpacity>
                {!!kycRemainingSteps.kycRemainingStep && (
                  <TouchableOpacity
                    onPress={onNavigation}
                    activeOpacity={BUTTON_ACTIVE_OPACITY}
                    style={styles.VerifyButton}
                  >
                    <Text style={styles.VerifyNowText}>VERIFY</Text>
                  </TouchableOpacity>
                )}
              </View>
              <View>
                <Text style={styles.AmountText}>
                  {'\u20B9'}
                  {convertNumberToCommasKLC(CashierStore.withdrawableAmount, false, true)}
                </Text>
              </View>
            </View>
          </View>
          <View style={[styles.CardViewContentContainer, styles.SecondColumnCustom]}>
            <View style={styles.CardViewContent}>
              <TouchableOpacity onPress={openRealCashBonusModal} style={styles.FieldTextContainer}>
                <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                <Text numberOfLines={1} style={styles.ContentText}>
                  Real Cash Bonus
                </Text>
                <CustomImage style={styles.InfoIcon} source={images['image_info']} />
              </TouchableOpacity>
              <View>
                <Text style={styles.AmountText}>
                  {'\u20B9'}
                  {convertNumberToCommasKLC(CashierStore.bonus, false, true)}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.TableTopButtons}>
            <TouchableOpacity
              onPress={onAddCash}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.LeftButton]}
            >
              <Text style={styles.ButtonText}>ADD CASH</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                onWithdraw()
              }}
              activeOpacity={BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.RightButton]}
            >
              <Text style={styles.ButtonText}>WITHDRAW</Text>
            </TouchableOpacity>
          </View>
          {!!kycRemainingSteps.kycRemainingStep && (
            <View style={styles.VerifyTextContainer}>
              <Text style={styles.VerifyText}>Verify your account before making a withdrawal</Text>
            </View>
          )}
        </CardView>
      </>
    )
  }

  const commissionBalanceCard = () => {
    const { CashierStore } = store
    return !CashierStore.commission || CashierStore.commission <= 0 ? null : (
      <>
        <CardView style={styles.CardViewCommission}>
          <View style={styles.CardViewContentContainer}>
            <View style={styles.CardViewContent}>
              <View style={styles.FieldTextContainer}>
                <TouchableOpacity onPress={openCommissionAmountModal} style={styles.LeftColumn}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={[styles.ContentText, styles.FieldLabelContainer]}>
                    Commission Balance
                  </Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    onWithdraw(true)
                  }}
                  activeOpacity={BUTTON_ACTIVE_OPACITY}
                  style={styles.VerifyButton}
                >
                  <Text style={styles.VerifyNowText}>WITHDRAW</Text>
                </TouchableOpacity>
              </View>
              <View>
                <Text style={styles.AmountText}>
                  {'\u20B9'}
                  {convertNumberToCommasKLC(CashierStore.commission, false, true)}
                </Text>
              </View>
            </View>
          </View>
          {/* <View style={[styles.TableTopButtons, styles.CommissionBalanceButtons]}> */}
          {/*  <TouchableOpacity */}
          {/*    onPress={() => navigation.navigate('CashierTransferFunds')} */}
          {/*    style={[styles.Button, styles.LeftButton]} */}
          {/*  > */}
          {/*    <Text style={styles.ButtonText}>TRANSFER</Text> */}
          {/*  </TouchableOpacity> */}
          {/*  <TouchableOpacity onPress={() => navigation.navigate('CashierWithdrawFunds')} */}
          {/*    style={[styles.Button, styles.RightButton]}> */}
          {/*    <Text style={styles.ButtonText}>WITHDRAW</Text> */}
          {/*  </TouchableOpacity> */}
          {/* </View> */}
        </CardView>
      </>
    )
  }

  const balancesField = ({
    title,
    infoButtonText,
    value,
    isRealMoney,
    onInfoIconPress,
    onFieldAction,
    isGreyedOutAction = false,
    IconSvg = undefined,
    style = {}
  }) => {
    return (
      <View style={[styles.BalanceFieldWrapper, style]}>
        <View style={styles.FieldTextContainer}>
          <TouchableOpacity style={styles.LeftColumn} onPress={onInfoIconPress}>
            {IconSvg ? (
              <IconSvg style={styles.ChipIcon} />
            ) : (
              <CustomImage style={styles.ChipIcon} source={images['image_chip']} />
            )}
            <Text numberOfLines={1} style={styles.ContentText}>
              {title}
            </Text>
            <CustomImage style={styles.InfoIcon} source={images['image_info']} />
          </TouchableOpacity>
          {!!infoButtonText && (
            <InfoButton
              style={isGreyedOutAction && styles.GreyedOutButton}
              onPress={onFieldAction}
              label={infoButtonText}
            />
          )}
        </View>
        <Text style={styles.AmountText}>
          {isRealMoney ? '\u20B9' : ''}
          {convertNumberToCommasKLC(value, false, true)}
        </Text>
      </View>
    )
  }

  const otherBalancesCard = () => {
    const { CashierStore } = store
    let shouldShowLockedAmount = true
    if (!CashierStore.lockedAmount) shouldShowLockedAmount = false
    return (
      <>
        <View style={styles.CashBalanceHeader}>
          <View style={styles.CashBalanceTitle}>
            <Text style={styles.StaticText}>Other Balances</Text>
          </View>
        </View>
        <CardView style={styles.OtherBalanceCardView}>
          {balancesField({
            title: 'Practice Chips',
            infoButtonText: 'CLAIM',
            value: CashierStore.practiceChips,
            isRealMoney: false,
            onInfoIconPress: openPracticeChipsModal,
            onFieldAction: onClaimPracticeChips,
            isGreyedOutAction: isPracticeChipsClaimed,
          })}
          {/* {balancesField({ */}
          {/*  title: "Reward Points", */}
          {/*  infoButtonText: 'STORE', */}
          {/*  value: CashierStore.rewardPoints, */}
          {/*  isRealMoney: false, */}
          {/*  onInfoIconPress: openRewardPointsModal, */}
          {/*  onFieldAction: () => {}, */}
          {/*  isGreyedOutAction: true, */}
          {/*  IconSvg: StarIcon */}
          {/* })} */}
          {shouldShowLockedAmount &&
            balancesField({
              title: 'Locked Amount',
              infoButtonText: 'DETAIL',
              value: CashierStore.lockedAmount,
              isRealMoney: true,
              onInfoIconPress: openLockedAmountModal,
              onFieldAction: () => {
                navigation.navigate('LockedAmountDetail')
              },
              style: { marginTop: 30 }
            })}
        </CardView>
      </>
    )
  }

  const goToOffers = () => {
    navigation.navigate('CashierOffers', { goBackRoute: 'Cashier' })
  }

  const renderRightHeaderComponent = () => (
    <TouchableOpacity disabled={loader || isPullToRefresh} onPress={onAddCash} style={styles.RightComponent}>
      <Text style={styles.RightComponentText}>ADD CASH</Text>
    </TouchableOpacity>
  )

  const otherSections = () => (
    <>
      <SectionCard
        onPress={() => navigation.navigate('CashierTransactions')}
        icon={'image_transactions'}
        text={translate('accountApi.cashierMyTransactionsTitle')}
        subText={translate('accountApi.cashierMyTransactionsSubText')}
      />
      <SectionCard
        onPress={goToOffers}
        icon={'image_offers'}
        text={translate('accountApi.cashierOffersTitle')}
        subText={translate('accountApi.cashierOffersSubText')}
      />

      <SectionCard
        onPress={() => navigation.navigate('CashierCoinEnquiry')}
        icon={'image_coins_summary'}
        text={translate('accountApi.cashierCoinsEnquiryTitle')}
        subText={translate('accountApi.cashierCoinsEnquirySubText')}
      />
      {!!passwordStatus && (
        <SectionCard
          onPress={() => navigation.navigate('DrawerAccountSecurity', { passwordStatus })}
          icon={'image_account_security'}
          text={translate('accountApi.cashierAccountSecurity')}
          subText={translate('accountApi.cashierAccountSecuritySubText')}
        />
      )}
      <SectionCard
        onPress={() => navigation.navigate('ResponsibleGaming')}
        icon={'image_lock'}
        text={translate('accountApi.cashierResponsibleGamingTitle')}
        subText={translate('accountApi.cashierResponsibleGamingSubText')}
      />
      <SectionCard
        onPress={() => navigation.navigate('CashierTdsCertificate')}
        icon={'image_tds_certificate'}
        text={translate('accountApi.cashierTdsCertificateDownload')}
        subText={translate('accountApi.cashierTdsCertificateDownloadSubtext')}
      />
      <SectionCard
        onPress={() => { navigation.navigate('CashierGiftCard') }}
        icon={'image_redeem_gift_card'}
        text={translate('accountApi.cashierGiftCardTitle')}
        subText={translate('accountApi.cashierGiftCardSubText')}
      />
    </>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        showUserAvatar={isLoggedIn}
        avatarImage={avatarImage}
        rightComponent={renderRightHeaderComponent()}
        title={'Cashier'}
      />
      {loader && !isPullToRefresh ? (
        <LoadProgress visible={true} />
      ) : (
        <ScrollView
          refreshControl={<RefreshControl refreshing={isPullToRefresh} onRefresh={onRefresh} />}
          style={styles.ContentContainer}
        >
          {cashBalanceCard()}
          {commissionBalanceCard()}
          {otherBalancesCard()}
          <View style={styles.CardsContainer}>
            <View style={[styles.CashBalanceTitle, styles.OthersTitleWrapper]}>
              <Text style={styles.StaticText}>Others</Text>
            </View>
            {otherSections()}
          </View>
          <View style={styles.PaddingBottom} />
        </ScrollView>
      )}
    </View>
  )
})
