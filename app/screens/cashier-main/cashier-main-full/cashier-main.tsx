import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Animated, RefreshControl, ScrollView, Text, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CustomImage,
  CustomTouchableOpacity,
  FTDBonusTileView,
  LoadProgress,
  ScreenHeader,
} from '@components'
import {
  convertNumberToCommasKLC,
  DATE_FORMAT,
  getDateDifferenceWithInputFormat,
  images,
  TIME_HANDS,
  TRACK_EVENTS,
  trackCustomEventFirebase,
} from '@utils'

import { useStores } from '@models'
import { translate } from '@translate'
import { DIALOG_STATE, SnackbarStatus } from '@constants'
import { useTheme } from '@theme'

import { CashierBalanceItem, CashierOtherItem, CashierSectionHeader } from '../components'

import { makeStyles } from './cashier-main.styles'

export interface CashierMainFullProps {}

const screenId = 'CashierMain'

const otherSectionItems = [
  {
    title: translate('accountApi.cashierMyTransactionsTitle'),
    description: translate('accountApi.cashierMyTransactionsSubText'),
    icon: 'image_transactions',
    navigateTo: 'CashierTransactions'
  },
  {
    title: translate('accountApi.ftdBonusTitle'),
    description: translate('accountApi.ftdBonusSubText'),
    icon: 'image_bonus',
    navigateTo: 'FTDBonusDetails'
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
    title: translate('accountApi.postSignupBonusCodeHeader'),
    description: translate('accountApi.postSignupBonusCodeMsg'),
    icon: 'post_signup_bonus_icon',
    navigateTo: 'PostSignupBonus'
  },
  {
    title: translate('accountApi.cashierGiftCardTitle'),
    description: translate('accountApi.cashierGiftCardSubText'),
    icon: 'image_redeem_gift_card',
    navigateTo: 'CashierGiftCard'
  },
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

export const CashierMain: React.FunctionComponent<CashierMainFullProps> = observer(() => {

  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFocused = useIsFocused()

  const [isLoading, setLoading] = useState(true)
  const [isRefreshing, setRefreshing] = useState(false)

  const isInitialDataFetched = useRef(false)

  const { avatarImage } = store.AuthStore
  const { kycRemainingSteps: kyc, postSignupBonusCode } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore
  const { bonusExpiry = '', isBonusApplicable = false } = postSignupBonusCode

  const {
    isPracticeChipsClaimed,
    totalBalance,
    withdrawableAmount,
    bonus,
    lockedAmount,
    commission,
    practiceChips,
    pendingBonuses,
    ftdBonusAmount,
    showBonusEnquiry,
    /* rewardPoints */
  } = store.CashierStore

  const { kycRemainingStep = 4 } = kyc

  const { ftdBonus } = store.UserStore
  const showFtdTile = !ftdBonus.ftdStatus && ftdBonus.ftdFeaturedCode && store.AppStaticConfigStore.ftdHomeTileConfig.showBannerOnCashier

  const initCashierInfo = async () => {
    await store.UserStore.getCashierRelatedData()
    await store.CashierStore.getCashierData(screenId, true)
    if (store.AppStaticConfigStore.ftdHomeTileConfig.showBannerOnCashier) {
      store.UserStore.getProfileDetails("Cashier", ['ftd_details'])
    }
    store.CashierStore.getPendingBonus(false)
  }

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    const dynamicValues = {
      header: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips },
      message: { '__DAILY_CLAIM_PRACTICE_CHIPS__': store.AppStaticConfigStore.practiceGamesConfig.dailyClaimChips }
    }
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons, dynamicValues })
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

  const openLockedBonusModal = () => {
    openDialog(
      'cashier.lockedFtdBonusInfoHeader',
      'cashier.lockedFtdBonusInfoMessage',
    )
  }

  const openCommissionAmountModal = () => {
    openDialog('accountApi.commissionInfoHeader', 'accountApi.commissionInfoMessage')
  }

  useEffect(() => {
    (async () => {
      if (isFocused) {
        const loaderSetter = isInitialDataFetched.current ? setRefreshing : setLoading
        loaderSetter(true)
        await initCashierInfo()
        loaderSetter(false)
        isInitialDataFetched.current = true
      }
    })()
  }, [isFocused])

  const animatedHeight = useRef(new Animated.Value(0)).current
  const ftdAnimatedStyle = useRef({
    height: Animated.multiply(animatedHeight, 104),
    marginBottom: Animated.multiply(animatedHeight, 0),
    marginTop: Animated.multiply(animatedHeight, 12),
    opacity: animatedHeight,
  }).current

  useEffect(() => {
    if (isFocused) {
      Animated.timing(animatedHeight, {
        delay: 1000,
        duration: 500,
        toValue: showFtdTile ? 1 : 0,
        useNativeDriver: false,
      }).start()
    }
  }, [isFocused, showFtdTile])

  const onRefresh = useCallback(async () => {
    await initCashierInfo()
  }, [])

  const onNavigation = () => {
    trackCustomEventFirebase(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
      {
        clicked_item_text: 'PROCEED'
      }
    )
    navigation.navigate('DrawerKycWrapper')
  }

  const onWithdrawPress = (isCommission = false, text, section) => {
    trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )
    if (isCommission) {
      navigation.navigate('CashierCommission', { fetchData: false })
    } else if (!kycRemainingStep) {
      navigation.navigate('CashierWithdrawFunds', { fetchData: false })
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
            action: () => {
              trackCustomEventFirebase(TRACK_EVENTS.KYC_POPUP_CLICK, store.AuthStore,
                {
                  clicked_item_text: 'CANCEL'
                }
              )
            },
            style: { button: styles.CancelKYCButton, text: styles.CancelKYCText },
          },
        ],
      )
    }
  }

  const onClaimPracticeChipsPress = () => {
    store.CashierStore.claimPracticeChips(screenId)
  }

  const onAddCashPress = (text, section) => {
    trackCustomEventFirebase(TRACK_EVENTS.ADD_CASH_BUTTON_CLICK, store.AuthStore,
      {
        clicked_item_text: text,
        clicked_item_section: section
      }
    )
    navigation.navigate('CashierAddCash')
  }

  const getBonusText = (bonusType) => {
    switch (bonusType) {
      case 'ftd':
        return { header: 'accountApi.ftdHeader', message: 'accountApi.ftdMessage' }
      case 'signup':
        return { header: 'accountApi.signupHeader', message: 'accountApi.signupMessage' }
      case 'voucher':
        return { header: 'accountApi.voucherHeader', message: 'accountApi.voucherMessage' }
      default: return { header: '', message: '' }
    }
  }

  const onPendingBonusInfoIconPress = (bonusType) => {
    const { header, message } = getBonusText(bonusType)
    if (header && message) {
      openDialog(header, message)
    }
  }

  const onBonusItemClaimPress = (bonusItem) => {
    const { releaseDocument, aadharDigilockerUrl, releaseMessage, bonusType, digiLockerUrlError } = bonusItem
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      const { header } = getBonusText(bonusType)
      if (header) {
        store.ToasterStore.showDialog({
          id: screenId,
          status: DIALOG_STATE.REQUESTED,
          header: translate(header),
          message: releaseMessage,
          note: null,
          buttons: []
        }, {
          translate: false
        })
      }
    } else {
      navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }

  const RightHeaderComponent = () => (
    <CustomTouchableOpacity disabled={isLoading || isRefreshing} onPress={() => onAddCashPress(translate('cashier.addCash'), "header")} style={styles.RightComponent}>
      <Text style={styles.RightComponentText}>{translate('cashier.addCash')}</Text>
    </CustomTouchableOpacity>
  )

  const CashBalanceSection = () => {
    return (
      <>
        <CashierSectionHeader title={translate('cashier.cashBalance')} amount={totalBalance}/>
        <CardView style={styles.CardView}>
          <View style={styles.FirstColumnCustom}>
            <View style={styles.CardViewContent}>

              <View style={styles.FieldTextContainer}>
                <CustomTouchableOpacity style={styles.LeftColumn} onPress={openWithdrawableModal}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={styles.ContentText}>{translate('cashier.withdrawable')}</Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </CustomTouchableOpacity>
                {
                  !!kycRemainingStep &&
                    <CustomTouchableOpacity onPress={onNavigation} style={styles.VerifyButton}>
                      <Text style={styles.VerifyNowText}>{translate('cashier.verify')}</Text>
                    </CustomTouchableOpacity>
                }
              </View>

              <Text style={styles.AmountText}>
                {`\u20B9${convertNumberToCommasKLC(withdrawableAmount, false, true)}`}
              </Text>

            </View>
          </View>

          <View style={styles.SecondColumnCustom}>
            <View style={styles.CardViewContent}>

              <CustomTouchableOpacity onPress={openRealCashBonusModal} style={styles.FieldTextContainer}>
                <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                <Text numberOfLines={1} style={styles.ContentText}>{translate('cashier.realCashBonus')}</Text>
                <CustomImage style={styles.InfoIcon} source={images['image_info']} />
              </CustomTouchableOpacity>

              <Text style={styles.AmountText}>
                {`\u20B9${convertNumberToCommasKLC(bonus, false, true)}`}
              </Text>

            </View>
          </View>
          <View style={styles.TableTopButtons}>

            <CustomTouchableOpacity onPress={() => onAddCashPress(translate('cashier.addCash'), "Cash Balance Section")} style={[styles.Button, styles.LeftButton]}>
              <Text style={styles.ButtonText}>{translate('cashier.addCash')}</Text>
            </CustomTouchableOpacity>

            <CustomTouchableOpacity onPress={() => onWithdrawPress(false, translate('cashier.withdraw'), "Cash Balance Section")} style={[styles.Button, styles.RightButton]}>
              <Text style={styles.ButtonText}>{translate('cashier.withdraw')}</Text>
            </CustomTouchableOpacity>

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

    return (commission && commission > 0) ? (
      <>
        <CardView style={styles.CardViewCommission}>
          <View style={styles.CardViewContentContainer}>
            <View style={styles.CardViewContent}>
              <View style={styles.FieldTextContainer}>
                <CustomTouchableOpacity onPress={openCommissionAmountModal} style={styles.LeftColumn}>
                  <CustomImage style={styles.BuyInIcon} source={images['image_cash_games_buy_in_icon']} />
                  <Text numberOfLines={1} style={styles.FieldLabel}>
                    {translate('cashier.commissionBalance')}
                  </Text>
                  <CustomImage style={styles.InfoIcon} source={images['image_info']} />
                </CustomTouchableOpacity>
                <CustomTouchableOpacity onPress={() => onWithdrawPress(true, translate('cashier.withdraw'), "Commission Balance Section")} style={styles.VerifyButton}>
                  <Text style={styles.VerifyNowText}>{translate('cashier.withdraw')}</Text>
                </CustomTouchableOpacity>
              </View>
              <View>
                <Text style={styles.AmountText}>
                  {`\u20B9${convertNumberToCommasKLC(commission, false, true)}`}
                </Text>
              </View>
            </View>
          </View>
        </CardView>
      </>
    ) : null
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
                titlePng={'releasable_deposit'}
              />
          }
          {
            (ftdBonusAmount > 0) &&
            <CashierBalanceItem
              title={translate('cashier.ftdBonusAmount')}
              actionButtonLabel={translate('cashier.detail')}
              value={ftdBonusAmount}
              isRealMoney={true}
              onInfoIconPress={openLockedBonusModal}
              onActionButtonPress={ () => navigation.navigate('FTDBonusDetails')}
              titlePng={'releasable_bonus'}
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
          pendingBonuses.map((bonusItem, index) => {
            if (bonusItem.amount > 0) {
              return (
                <CardView style={styles.BonusCardView} key={`${bonusItem.title}-${index}`}>
                  <CashierBalanceItem
                    title={getTitle(bonusItem.bonusType)}
                    actionButtonLabel={translate('cashier.claim')}
                    value={`${bonusItem.amount} ${bonusItem.amountType}`}
                    isRealMoney={false}
                    onInfoIconPress={() => { onPendingBonusInfoIconPress(bonusItem.bonusType) }}
                    onActionButtonPress={() => onBonusItemClaimPress(bonusItem)}
                    expiryText={translate('cashier.expiryMessage').replace('__DAYS__', bonusItem.expiryDays)}
                    note={translate('cashier.panVerificationRequired').replace('__DOC__', (bonusItem.releaseDocument || 'KYC').toUpperCase())}
                  />
                </CardView>
              )
            } else {
              return null
            }
          })
        }
      </>
    )
  }

  const timer = bonusExpiry && isBonusApplicable ? getDateDifferenceWithInputFormat(bonusExpiry, null, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : 0

  const OthersSection = () => (
    <>
      <CashierSectionHeader title={translate('cashier.others')}/>
      {
        otherSectionItems
          .filter(item => {
            return (
              (item.navigateTo !== 'DrawerAccountSecurity' || passwordStatus) &&
              (item.navigateTo !== 'FTDBonusDetails' || showBonusEnquiry) &&
              (item.navigateTo !== 'PostSignupBonus' || (isBonusApplicable && timer > 0))
            )
          })
          .map((item, index) => (
            <CashierOtherItem
              key={`${item.title}-${index}`}
              title={item.title}
              description={item.description}
              icon={item.icon}
              navigateTo={item.navigateTo}
              timer={ item.navigateTo === 'PostSignupBonus' ? timer : 0}
            />
          ))
      }
    </>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={avatarImage}
        rightComponent={<RightHeaderComponent/>}
        containerStyle={styles.HeaderContainer}
        title={translate('cashier.title')}
        titleColor={colors.headerTitleColor}
      />

      {
        isLoading && !isRefreshing
          ? <LoadProgress visible={true} />
          : <ScrollView refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} />}>

            <CashBalanceSection/>
            <Animated.View style={ftdAnimatedStyle}>
              <FTDBonusTileView />
            </Animated.View>
            <PendingBonusSection/>
            <CommissionBalanceSection/>
            <OtherBalanceSection/>
            <OthersSection/>
            <CustomImage source={images.image_cashier_footer} style={styles.FooterImage}/>
            <View style={styles.PaddingBottom} />
          </ScrollView>
      }
    </View>
  )
})
