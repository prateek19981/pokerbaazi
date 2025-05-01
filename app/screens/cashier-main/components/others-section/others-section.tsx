import React from 'react'
import { CashierSectionHeader } from '../cashier-section-header/cashier-section-header'
import { translate } from '@translate'
import { OTHER_SECTION_ITEMS } from '../../constants'
import { CashierOtherItem } from '../cashier-other-item/cashier-other-item'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { DATE_FORMAT, getDateDifferenceWithInputFormat, TIME_HANDS } from '@utils'

export const OthersSection = observer(() => {
  const store = useStores()
  const { postSignupBonusCode } = store.UserStore
  const { passwordStatus } = store.ChangePasswordStore
  const { showBonusEnquiry, fyTdsSettlementSummary } = store.CashierStore
  const { bonusExpiry = '', isBonusApplicable = false } = postSignupBonusCode
  const { aicMemberData, isAicDataFetched } = store.AICStore
  const { isAicEnabled } = store.AppStaticConfigStore.aicConfig

  const { amountToBeDeducted, isDeducted } = fyTdsSettlementSummary || {}

  const timer =
    bonusExpiry && isBonusApplicable
      ? getDateDifferenceWithInputFormat(bonusExpiry, null, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss)
      : 0

  return (
    <>
      <CashierSectionHeader title={translate('cashier.others')} />
      {OTHER_SECTION_ITEMS.filter((item) => (
        (item.navigateTo !== 'DrawerAccountSecurity' || passwordStatus) &&
          (item.navigateTo !== 'FTDBonusDetails' || showBonusEnquiry) &&
          (item.navigateTo !== 'AICScreen' || (isAicEnabled && isAicDataFetched && !aicMemberData?.aicMember)) &&
          (item.navigateTo !== 'PostSignupBonus' || (isBonusApplicable && timer > 0)) &&
          (item.navigateTo !== 'TaxLedgerReset' || (fyTdsSettlementSummary && !isDeducted && !amountToBeDeducted))
      )).map((item, index) => (
        <CashierOtherItem
          testID={item.title}
          key={`${item.title}-${index}`}
          title={item.title}
          description={item.description}
          icon={item.icon}
          navigateTo={item.navigateTo}
          timer={item.navigateTo === 'PostSignupBonus' ? timer : 0}
          options={item.options}
          Icon1={item?.Icon1}
        />
      ))}
    </>
  )
})
