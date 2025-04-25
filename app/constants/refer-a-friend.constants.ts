import { Device } from '@baazi-games/rn-utils-device'

export enum RAF_FILTER_LABEL {
  ACTIVE = 'Active This Week',
  INACTIVE = 'Inactive This Week'
}

export enum FOCUSED_TAB_LABEL {
  RAF_WITHOUT_REFERRAL = 'RAF_WITHOUT_REFERRAL',
  RAF_WITH_REFERRAL = 'RAF_WITH_REFERRAL',
  RAF_REFERED_BY = 'RAF_REFERED_BY'
}

export enum RAF_FILTER_ID {
  ACTIVE = 'Active_This_Week',
  INACTIVE = 'Inactive_This_Week'
}

export const filters = [
  { label: RAF_FILTER_LABEL.ACTIVE, id: RAF_FILTER_ID.ACTIVE },
  { label: RAF_FILTER_LABEL.INACTIVE, id: RAF_FILTER_ID.INACTIVE }
]

export enum RAF_TAB_NAMES {
  NO_REFERRALS = 'HowToRefer',
  REFERRED_BY = 'ReferredBy',
  MY_REFERRALS = 'MyReferrals'
}

export enum RAF_TAB_LABELS {
  NO_REFERRALS = 'How to Refer',
  REFERRED_BY = 'My Earnings',
  MY_REFERRALS = 'My Referrals'
}

export const PAGE_SIZE = 10

export enum SHARE_FROM {
  CARD = 'referral card',
  FOOTER_BUTTONS = 'footer buttons'
}

/** plotline test ids used in RAF 2.0
  Note:
  ** -using filterid as testid in filters - Active_This_Week, Inactive_This_Week
  ** -using tabname as testid in navigator - HowToRefer,ReferredBy,MyReferrals
*/
export enum RAF_PLOTLINE_TEST_ID {
  LANG_CONTAINER = 'raf-lang-toggle',
  REWARD_SLAB_NO_REFERRALS = 'raf-reward-slab-no-referral',
  REWARD_SLAB_REFERRALS = 'raf-reward-slab-referral',
  FAQ_REFERED_BY = 'raf-faq-referred-by',
  FAQ_CONTAINER_REFERED_BY = 'raf-faq-container-referred-by',
  FAQ_NO_REFERRAL = 'raf-faq-no-referral',
  FAQ_MY_REFERRAL = 'raf-faq-my-referral',
  FAQ_CONTAINER_MY_REFERRAL = 'raf-faq-container-my-referral',
  FAQ_CONTAINER_NO_REFERRAL = 'raf-faq-container-no-referral',
  FOOTER_SHARE = 'raf-footer-share',
  FOOTER_WHATSAPP = 'raf-footer-whatsapp',
  PLAY_NOW = 'raf-play-more',
  TOTAL_EARNING = 'raf-total-earning',
  ACTIVE_REFERRAL_HEADER = 'raf-filters-and-info',
  ACTIVE_CARD = 'raf-weekly-active-card-',
  ACTIVE_CARD_CURRENT_EARNING = 'raf-weekly-active-current-earning-',
  ACTIVE_CARD_EARNING = 'raf-weekly-active-card-earning-',
  ACTIVE_CARD_REMIND = 'raf-weekly-active-card-remind-',
  PRIVATE_BANNER = 'private-banner',
  PAST_REFERRAL = 'past-referral'
}

/** isTab initial params is needed for screen to handle extra bottom paddings in case of home bottom tabs. */
export const RAF_FROM_BOTTOM_TABS = { isTab: true }
export const RAF_FROM_OTHER_NAVIGATION = { isTab: false }

export enum PROGRESS_BLOCK_COLOR {
  BLUE = 'blue',
  RED = 'red'
}

export enum WEEKLY_PROGRESS_MAIN_INFO_TYPE {
  SINGLE = 'single',
  DOUBLE = 'double'
}

export enum WHATSAPP_INSTALLED_STATUS {
  NOT_CHECKED = 'NOT_CHECKED',
  INSTALLED = 'INSTALLED',
  NOT_INSTALLED = 'NOT_INSTALLED'
}

export const PERMISSION_DIALOG_ID = 'PERMISSION_DIALOG_ID'

export const RAF_PUBLIC_KEY = Device.isTest
  ? '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoXsAIZLrDVYXmrYYxf0L\nuRcA2QFQR5a7GcSCuw4vo8o/573zOQ5ZhQVoAiix4gYeAOqOdi1sC2i2CCFRm1/+\nZvjwXUbBqAzxSt77ByKHDxaOP8CTkG6xACRBD8bCYgQpBpCQSw4WwVQOhZPc2mWX\njjz/OD4JsQPRFdTJMegXXoLvWQN5GYLFueCs1Clht9/4neQ+TpoHU3vRK12tsOGt\nO2+JM/0Q+39KdFfKsIsTXESZz0CPcbQujEUB/HnasOe8pcyU0TfPI0lFRBlfTWwp\n3t1RPRtlutTmrdxG80e1P24wxDNusuFAgCoaxBZ1umtgQm7ts+iz4WF8R+6N2IRA\nLQIDAQAB\n-----END PUBLIC KEY-----'
  : '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA109ol+o1D2OuZ4eTUH/j\nKUyRjwYHTt/W1WisRAoHwTq4AcY5ZZomrtPrmJqm6L654XUtNPb/dhcP1xFqwBxi\nd4AHfwf6+/Dwd/SoR/FaFYXQEXQhNQFnY43UbP+oObRv9Aq4zBVG0o9XQs7jPW1R\nDqGsQ5KAm6VZhqOiWhdlNEy31SgtLie3VfB9MY27BwL0LY518DdNlvqXMEuiyEld\n3MA2w8SmTeerqI6KRf6DdFqQuFm7s8D9X7rmGkC5sNHDBwd5LYgxcUg9iKf/Nk7Y\nIZ8wPyp8POUdNCPDBqkrFGxm7W8ow9FD72f+FSYLtDU2Zgfw829aiqhA26PbpI4o\n1QIDAQAB\n-----END PUBLIC KEY-----'
