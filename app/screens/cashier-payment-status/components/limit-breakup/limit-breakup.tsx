import { CustomShadowedView, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { useTheme } from '@theme'
import { convertNumberToCommasKLC, Device } from '@utils'
import React, { useState } from 'react'
import { makeStyles } from './limit-breakup.styles.ts'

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

interface IDepositLimitsItem {
  availableAmount: number
  consumedAmount: number
  availableCount: number
  consumedCount: number
  type: string
}

interface ILimitBreakup {
  depositLimits: IDepositLimitsItem[]
}

const LimitBreakup: React.FunctionComponent<ILimitBreakup> = (props: ILimitBreakup) => {
  const { depositLimits } = props
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const [activeTab, setActiveTab] = useState(0)

  const clickOnTab = (id): void => {
    setActiveTab(id)
  }
  const activeElement = depositLimits[activeTab]
  return (
    <CustomShadowedView style={[Device.isAndroid && styles.ShadowContainer, styles.Container]}>
      <CustomView style={styles.TabBarStyle}>
        {depositLimits.map(({ type }: IDepositLimitsItem, index) => (
          <TabBars id={index} key={index} title={type} isActive={index === activeTab} setActiveTab={clickOnTab} />
        ))}
      </CustomView>

      <CustomView style={[styles.LimitRow, styles.LimitFirstRow]}>
        <CustomText style={styles.LimitText}>Deposit Count</CustomText>
        <CustomText style={styles.LimitText}>
          <CustomText style={styles.LimitBoldText}>{activeElement.consumedCount}/</CustomText>
          {activeElement.availableCount}
        </CustomText>
      </CustomView>
      <CustomView style={[styles.LimitRow, styles.LimitSecondRow]}>
        <CustomText style={styles.LimitText}>Deposit Amount</CustomText>
        <CustomText style={styles.LimitText}>
          <CustomText style={styles.LimitBoldText}>{`₹${convertNumberToCommasKLC(activeElement.consumedAmount)}`}</CustomText>
          {`/₹${convertNumberToCommasKLC(activeElement.availableAmount)}`}
        </CustomText>
      </CustomView>
    </CustomShadowedView>
  )
}

export default LimitBreakup
