import { formatNumber } from '@baazi-games/js-common-utils'
import { CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { StoreRef } from '@models'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useState } from 'react'
import { makeStyles } from './limit-breakup.styles.ts'

const tabs = [
  {
    id: 1,
    title: 'Weekly Limit'
  },
  {
    id: 2,
    title: 'Monthly Limit'
  }
]
export interface ITabBars {
  title: string
  id: number
  isActive: boolean
  setActiveTab: (id: number) => void
}

const TabBars: React.FunctionComponent<ITabBars> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { title = '', id, isActive, setActiveTab } = props
  return (
    <CustomTouchableOpacity
      onPress={() => {
        setActiveTab(id)
      }}
      style={[styles.TabBarCell, isActive && styles.TabBarCellActive]}
    >
      <CustomText style={[styles.TabBarText, isActive && styles.TabBarTextActive]}>{title}</CustomText>
    </CustomTouchableOpacity>
  )
}

interface DepositLimit {
  numberOfTransactions: string
  depositLimitAmount: string
}
export interface ILimitBreakup {
  perDayLimit: number
  limitPerDay: DepositLimit
  limitPerWeek: DepositLimit
  limitPerMonth: DepositLimit
  isKycDone: boolean
  preKycLimitMax: number
}

const LimitBreakup: React.FunctionComponent<ILimitBreakup> = (props) => {
  const { perDayLimit = 0, limitPerDay, limitPerWeek, limitPerMonth, isKycDone, preKycLimitMax = 125000 } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const isLimitChanged = perDayLimit !== Number(limitPerDay?.depositLimitAmount)
  let calculateAmount = Number(activeTab === 1 ? limitPerWeek?.depositLimitAmount : limitPerMonth?.depositLimitAmount)
  if (isLimitChanged) {
    calculateAmount = perDayLimit * (activeTab === 1 ? 7 : 30)
    calculateAmount = isKycDone ? calculateAmount : Math.min(calculateAmount, preKycLimitMax)
  }

  const clickOnTab = (id): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_DEPOSIT_LIMIT_TAB_CLICKED, StoreRef.store.AuthStore, { tabs: tabs[id - 1]?.title })
    setActiveTab(id)
  }

  return (
    <>
      <CustomView style={styles.TabBarStyle}>
        {tabs.map(({ id, title }) => (
          <TabBars id={id} key={id} title={title} isActive={id === activeTab} setActiveTab={clickOnTab} />
        ))}
      </CustomView>

      <CustomView style={[styles.LimitRow, styles.LimitFirstRow]}>
        <CustomText style={styles.LimitText}>Deposit Count</CustomText>
        <CustomText
          style={styles.LimitText}
        >{`${activeTab === 1 ? limitPerWeek?.numberOfTransactions : limitPerMonth?.numberOfTransactions}`}</CustomText>
      </CustomView>
      <CustomView style={[styles.LimitRow, styles.LimitSecondRow]}>
        <CustomText style={styles.LimitText}>Deposit Amount</CustomText>
        <CustomText style={styles.LimitText}>{`₹${formatNumber(calculateAmount)}`}</CustomText>
      </CustomView>
    </>
  )
}

export default LimitBreakup
