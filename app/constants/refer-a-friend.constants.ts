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
export enum RAF_SHARE_IMAGE {
  EN = 'EN',
  HI = 'hi'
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
  ACTIVE_CARD_EARNING = 'raf-weekly-active-card-earning',
  ACTIVE_CARD_REMIND = 'raf-weekly-active-card-remind',
  PRIVATE_BANNER = 'private-banner',
  PAST_REFERRAL = 'past-referral'
}

/** isTab initial params is needed for screen to handle extra bottom paddings in case of home bottom tabs. */
export const RAF_FROM_BOTTOM_TABS = {isTab: true}
export const RAF_FROM_OTHER_NAVIGATION = {isTab: false}