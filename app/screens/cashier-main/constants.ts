import { translate } from '@translate'
import { config } from '@config'
import { Device } from '@utils'
import { SVGS } from '@assets'
import { BonusType } from '@constants'

export const TRANSFER_BUTTON_ANIMATION_DURATION = 1000
export const NUMBER_ANIMATION_DURATION = 1000

export const OTHER_SECTION_ITEMS = [
  {
    title: translate('cashier.cashierTdsApplicableTitle'),
    description: translate('cashier.cashierTdsApplicableSubText'),
    icon: 'image_tds_applicable',
    Icon1: SVGS.TdsCertificate,
    navigateTo: 'TaxLedgerReset'
  },
  {
    title: translate('cashier.cashierAicTitle'),
    description: translate('cashier.cashierAicSubText'),
    icon: 'image_aic_transaction_icon',
    Icon1: SVGS.MyTransactionsIcon,
    navigateTo: 'AICScreen'
  },
  {
    title: translate('cashier.cashierFAQ'),
    description: translate('cashier.cashierFaqDescription'),
    icon: 'image_cashier_faq',
    Icon1: SVGS.FaqIcon,
    navigateTo: 'BrowserView',
    options: {
      title: 'Helpdesk',
      uri: config.CASHIER_FAQ_MSITE,
      showHeader: false,
      avoidKeyboard: Device.isAndroid
    }
  },
  {
    title: translate('cashier.cashierMyTransactionsTitle'),
    description: translate('cashier.cashierMyTransactionsSubText'),
    icon: 'image_transactions',
    Icon1: SVGS.MyTransactionsIcon,
    navigateTo: 'CashierTransactions'
  },
  {
    title: translate('cashier.ftdBonusTitle'),
    description: translate('cashier.ftdBonusSubText'),
    icon: 'image_bonus',
    Icon1: SVGS.BonusEnquiry,
    navigateTo: 'FTDBonusDetails'
  },
  {
    title: translate('cashier.cashierOffersTitle'),
    description: translate('accountApi.cashierOffersSubText'),
    icon: 'image_offers',
    Icon1: SVGS.OffersIcon,
    navigateTo: 'CashierOffers'
  },
  {
    title: translate('cashier.cashierCoinsEnquiryTitle'),
    description: translate('cashier.cashierCoinsEnquirySubText'),
    icon: 'image_coins_summary',
    Icon1: SVGS.CoinEnquiry,
    navigateTo: 'CashierCoinsEnquiry'
  },
  {
    title: translate('cashier.cashierAccountSecurity'),
    description: translate('cashier.cashierAccountSecuritySubText'),
    icon: 'image_account_security',
    Icon1: SVGS.AccountSecurity,
    navigateTo: 'DrawerAccountSecurity'
  },
  {
    title: translate('cashier.cashierResponsibleGamingTitle'),
    description: translate('cashier.cashierResponsibleGamingSubText'),
    icon: 'image_lock',
    Icon1: SVGS.ResponsibleGaming,
    navigateTo: 'ResponsibleGaming'
  },
  {
    title: translate('cashier.cashierTdsCertificateDownload'),
    description: translate('cashier.cashierTdsCertificateDownloadSubtext'),
    icon: 'image_tds_certificate',
    Icon1: SVGS.TdsCertificate,
    navigateTo: 'CashierTdsCertificate'
  },
  {
    title: translate('cashier.postSignupBonusCodeHeader'),
    description: translate('cashier.postSignupBonusCodeMsg'),
    icon: 'post_signup_bonus_icon',
    Icon1: SVGS.ReferralIcon,
    navigateTo: 'PostSignupBonus'
  },
  {
    title: translate('cashier.cashierGiftCardTitle'),
    description: translate('cashier.cashierGiftCardSubText'),
    icon: 'image_redeem_gift_card',
    Icon1: SVGS.RedeemIcon,
    navigateTo: 'CashierGiftCard'
  }
]

export const CASHIER_SECTIONS = [
  'RE_KYC',
  'TDS_APPLICABLE',
  'CASHBACK_SAVINGS',
  'BANNERS',
  'FTD',
  'PENDING_BONUS',
  'OTHER_BALANCE',
  'OTHER_SECTION',
  'FOOTER_IMAGE'
]
export const CASHIER_LOADING_SECTIONS = new Array(5).fill('LOADING')

export const getTitle = (bonusType: string): string => {
  switch (bonusType) {
    case BonusType.FTD:
      return translate('cashier.ftd')
    case BonusType.SIGN_UP:
      return translate('cashier.signup')
    case BonusType.VOUCHER:
      return translate('cashier.voucher')
    default:
      return translate('cashier.bonus')
  }
}

export const getBonusText = (bonusType: string): ObjectType => {
  switch (bonusType) {
    case BonusType.FTD:
      return { header: 'accountApi.ftdHeader', message: 'accountApi.ftdMessage' }
    case BonusType.SIGN_UP:
      return { header: 'accountApi.signupHeader', message: 'accountApi.signupMessage' }
    case BonusType.VOUCHER:
      return { header: 'accountApi.voucherHeader', message: 'accountApi.voucherMessage' }
    default:
      return { header: '', message: '' }
  }
}
