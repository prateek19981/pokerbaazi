import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, LoadProgress, CustomImage, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { DIALOG_STATE } from '@constants'
import { config } from '@config'

import { CashierBalanceItem, CashierOtherItem, CashierSectionHeader } from './components'

import { styles } from './cashier-add-cash.styles'
import { BonusReleaseDocType, KycScreenComponentKey } from '../drawer-kyc-stepwise/kyc-constants'

export interface CashierMain {}

const screenId = 'CashierMain'

const otherSectionItems = [
  {
    title: translate('accountApi.cashierMyTransactionsTitle'),
    description: translate('accountApi.cashierMyTransactionsSubText'),
    icon: 'image_transactions',
    navigateTo: 'CashierTransactions'
  },
  {
    title: translate('accountApi.cashierOffersTitle'),
    description: translate('accountApi.cashierOffersSubText'),
    icon: 'image_offers',
    navigateTo: 'CashierOffers'
  },
  {
    title: translate('accountApi.cashierCoinsEnquiryTitle'),
    description: translate('accountApi.cashierCoinsEnquirySubText'),
    icon: 'image_coins_summary',
    navigateTo: 'CashierCoinEnquiry'
  },
  {
    title: translate('accountApi.cashierAccountSecurity'),
    description: translate('accountApi.cashierAccountSecuritySubText'),
    icon: 'image_account_security',
    navigateTo: 'DrawerAccountSecurity'
  },
  {
    title: translate('accountApi.cashierResponsibleGamingTitle'),
    description: translate('accountApi.cashierResponsibleGamingSubText'),
    icon: 'image_lock',
    navigateTo: 'ResponsibleGaming'
  },
  {
    title: translate('accountApi.cashierTdsCertificateDownload'),
    description: translate('accountApi.cashierTdsCertificateDownloadSubtext'),
    icon: 'image_tds_certificate',
    navigateTo: 'CashierTdsCertificate'
  },
  {
    title: translate('accountApi.cashierGiftCardTitle'),
    description: translate('accountApi.cashierGiftCardSubText'),
    icon: 'image_redeem_gift_card',
    navigateTo: 'CashierGiftCard'
  }
]

const getTitle = (bonusType) => {
  switch (bonusType) {
    case 'ftd':
      return translate('cashier.ftd')
    case 'signup':
      return translate('cashier.signup')
    case 'voucher':
      return translate('cashier.voucher')
    default:
      return translate('cashier.bonus')
  }
}

export const CashierMain: React.FunctionComponent<CashierMain> = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const isMounted = useRef(false)

  const { avatarImage } = store.AuthStore
  const { kycRemainingSteps: kyc, personalInformation } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore

  const {
    isPracticeChipsClaimed,
    totalBalance,
    withdrawableAmount,
    bonus,
    lockedAmount,
    commission,
    practiceChips,
    pendingBonuses,
    /* rewardPoints */
  } = store.CashierStore

  const { activeMethod = "", kycRemainingStep = 4 } = kyc
  const { firstName = '' } = personalInformation

  const initCashierInfo = async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setLoading
    loaderSetter(true)

    await store.UserStore.getCashierRelatedData(screenId)
    await store.CashierStore.getCashierData(screenId, true)
    store.CashierStore.getPendingBonus(false)

    loaderSetter(false)
  }

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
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
          isMounted.current && setLoading(true)
          task.cancel()
        })
      }
    }, []),
  )

  const onRefresh = useCallback(async () => {
    await initCashierInfo(true)
  }, [])

  const onNavigation = () => {
    if (kycRemainingStep === 4) {
      navigation.navigate('CashierVerifyAccount')
    } else {
      if (activeMethod === 'invoid') {
        navigation.navigate('DrawerKyc')
      } else if (activeMethod === 'manual') {
        navigation.navigate('DrawerKycPb')
      } else if (activeMethod === 'invoid-stepwise') {
        navigation.navigate('DrawerKycStepwise')
      }
    }
  }

  const onWithdrawPress = (isCommission = false) => {
    if (!kycRemainingStep) {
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

  const onClaimPracticeChipsPress = () => {
    store.CashierStore.claimPracticeChips(screenId)
  }

  const onAddCashPress = () => {
    if (firstName && firstName !== 'none') {
      navigation.navigate('CashierAddCash')
    } else {
      navigation.navigate('CashierAddName')
    }
  }

  const onPendingBonusInfoIconPress = (bonusType) => {
    switch (bonusType) {
      case 'ftd':
        openDialog('accountApi.ftdHeader', 'accountApi.ftdMessage')
        break
      case 'signup':
        openDialog('accountApi.signupHeader', 'accountApi.signupMessage')
        break
      case 'voucher':
        openDialog('accountApi.voucherHeader', 'accountApi.voucherMessage')
        break
    }
  }
  const onBonusItemClaimPress = (releaseDocument) => {
    const params = releaseDocument === BonusReleaseDocType.PAN ? { kycType: KycScreenComponentKey.PAN } : { releaseDocument }
    if (kycRemainingStep === 4 && releaseDocument !== BonusReleaseDocType.PAN) {
      navigation.navigate('CashierVerifyAccount', params)
    } else {
      navigation.navigate('DrawerKycStepwise', params)
    }
  }

  const RightHeaderComponent = () => (
    <TouchableOpacity disabled={isLoading || isRefreshing} onPress={onAddCashPress} style={styles.RightComponent}>
      <Text style={styles.RightComponentText}>{translate('cashier.addCash')}</Text>
    </TouchableOpacity>
  )

  const CashBalanceSection = () => {
    return (
      <>
        <CashierSectionHeader title={translate('cashier.cashBalance')} amount={totalBalance}/>
        <CardView style={styles.CardView}>
          <View style={styles.FirstColumnCustom}>
            <View style={styles.CardViewContent}>

              <View style={styles.FieldTextContainer}>
                <TouchableOpacity style={styles.LeftColumn} onPress={openWithdrawableModal}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={styles.ContentText}>{translate('cashier.withdrawable')}</Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </TouchableOpacity>
                {
                  !!kycRemainingStep &&
                    <TouchableOpacity onPress={onNavigation} activeOpacity={config.BUTTON_ACTIVE_OPACITY} style={styles.VerifyButton}>
                      <Text style={styles.VerifyNowText}>{translate('cashier.verify')}</Text>
                    </TouchableOpacity>
                }
              </View>

              <Text style={styles.AmountText}>
                {`\u20B9${convertNumberToCommasKLC(withdrawableAmount, false, true)}`}
              </Text>

            </View>
          </View>

          <View style={styles.SecondColumnCustom}>
            <View style={styles.CardViewContent}>

              <TouchableOpacity onPress={openRealCashBonusModal} style={styles.FieldTextContainer}>
                <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                <Text numberOfLines={1} style={styles.ContentText}>{translate('cashier.realCashBonus')}</Text>
                <CustomImage style={styles.InfoIcon} source={images['image_info']} />
              </TouchableOpacity>

              <Text style={styles.AmountText}>
                {`\u20B9${convertNumberToCommasKLC(bonus, false, true)}`}
              </Text>

            </View>
          </View>
          <View style={styles.TableTopButtons}>

            <TouchableOpacity
              onPress={onAddCashPress}
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.LeftButton]}
            >
              <Text style={styles.ButtonText}>{translate('cashier.addCash')}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => onWithdrawPress(false)}
              activeOpacity={config.BUTTON_ACTIVE_OPACITY}
              style={[styles.Button, styles.RightButton]}
            >
              <Text style={styles.ButtonText}>{translate('cashier.withdraw')}</Text>
            </TouchableOpacity>

          </View>

          {
            !!kycRemainingStep &&
            <View style={styles.VerifyTextContainer}>
              <Text style={styles.VerifyText}>{translate('cashier.verifyAccountMessage')}</Text>
            </View>
          }

        </CardView>
      </>
    )
  }

  const CommissionBalanceSection = () => {
    return !commission || commission <= 0 ? null : (
      <>
        <CardView style={styles.CardViewCommission}>
          <View style={styles.CardViewContentContainer}>
            <View style={styles.CardViewContent}>
              <View style={styles.FieldTextContainer}>
                <TouchableOpacity onPress={openCommissionAmountModal} style={styles.LeftColumn}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={styles.FieldLabel}>
                    {translate('cashier.commissionBalance')}
                  </Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => onWithdrawPress(true)}
                  activeOpacity={config.BUTTON_ACTIVE_OPACITY}
                  style={styles.VerifyButton}
                >
                  <Text style={styles.VerifyNowText}>{translate('cashier.withdraw')}</Text>
                </TouchableOpacity>
              </View>
              <View>
                <Text style={styles.AmountText}>
                  {`\u20B9${convertNumberToCommasKLC(commission, false, true)}`}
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

  const OtherBalanceSection = () => {
    return (
      <>
        <CashierSectionHeader title={translate('cashier.otherBalances')} />
        <CardView style={styles.OtherBalanceCardView}>
          <CashierBalanceItem
            title={translate('cashier.practiceChips')}
            actionButtonLabel={translate('cashier.claim')}
            value={practiceChips}
            isRealMoney={false}
            onInfoIconPress={openPracticeChipsModal}
            onActionButtonPress={onClaimPracticeChipsPress}
            isActionButtonDisabled={isPracticeChipsClaimed}
          />

          {/* <CashierBalanceItem */}
          {/*  title={ translate('cashier.rewardPoints')} */}
          {/*  actionButtonLabel={ translate('cashier.store')} */}
          {/*  value={ rewardPoints} */}
          {/*  isRealMoney={ false} */}
          {/*  onInfoIconPress={ openRewardPointsModal} */}
          {/*  onActionButtonPress={ () => {}} */}
          {/*  isActionButtonDisabled={ true} */}
          {/*  TitleSvg={StarIcon} */}
          {/* /> */}

          {
            !!lockedAmount &&
              <CashierBalanceItem
                title={translate('cashier.lockedAmount')}
                actionButtonLabel={translate('cashier.detail')}
                value={lockedAmount}
                isRealMoney={true}
                onInfoIconPress={openLockedAmountModal}
                onActionButtonPress={ () => navigation.navigate('LockedAmountDetail')}
              />
          }
        </CardView>
      </>
    )
  }

  const PendingBonusSection = () => {

    if (!pendingBonuses.length) return null

    return (
      <>
        <CashierSectionHeader title={translate('cashier.claimYourBonus')}/>
        {
          pendingBonuses.map((bonusItem, index) =>
            <CardView style={styles.BonusCardView} key={`${bonusItem.title}-${index}`}>
              <CashierBalanceItem
                title={getTitle(bonusItem.bonusType)}
                actionButtonLabel={translate('cashier.claim')}
                value={`${bonusItem.amount} ${bonusItem.amountType}`}
                isRealMoney={false}
                onInfoIconPress={() => { onPendingBonusInfoIconPress(bonusItem.bonusType) }}
                onActionButtonPress={() => onBonusItemClaimPress(bonusItem.releaseDocument)}
                expiryText={translate('cashier.expiryMessage').replace('__DAYS__', bonusItem.expiryDays)}
                note={translate('cashier.panVerificationRequired').replace('__DOC__', (bonusItem.releaseDocument || 'KYC').toUpperCase())}
              />
            </CardView>
          )
        }
      </>
    )
  }

  const OthersSection = () => (
    <>
      <CashierSectionHeader title={translate('cashier.others')}/>
      {
        otherSectionItems
          .filter(item => item.navigateTo !== 'DrawerAccountSecurity' || !!passwordStatus)
          .map((item, index) => (
            <CashierOtherItem
              key={`${item.title}-${index}`}
              title={item.title}
              description={item.description}
              icon={item.icon}
              navigateTo={item.navigateTo}
            />
          ))
      }
    </>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader avatarImage={avatarImage} rightComponent={<RightHeaderComponent/>} title={translate('cashier.title')} />

      {
        isLoading && !isRefreshing
          ? <LoadProgress visible={true} />
          : <ScrollView refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}>

            <CashBalanceSection/>
            <PendingBonusSection/>
            <CommissionBalanceSection/>
            <OtherBalanceSection/>
            <OthersSection/>

            <View style={styles.PaddingBottom} />
          </ScrollView>
      }
    </View>
  )
})
