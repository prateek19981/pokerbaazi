import { useTheme } from '@theme'
import React, { useState } from 'react'
import { makeStyles } from './aic-current-week-summary.styles'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import Collapsible from 'react-native-collapsible'
import { getImage } from '@assets'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef } from '@models'

export const AicCurrentWeekRakebackSummary = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { currentWeekRakeback, containerStyle, testId } = props

  const [weeklySummaryCollapsed, setWeeklySummaryCollapsed] = useState(false)

  return (
    <>
      {currentWeekRakeback?.totalRakeback > 0 && (
        <CustomView style={[styles.WeeklySummaryContainer, containerStyle]} testID={testId}>
          <CustomView style={styles.Row}>
            <CustomView style={styles.TotalSavingsContainer}>
              <CustomText style={styles.WeeklySummaryTitle}>{'Cashback Breakdown - Current Week'}</CustomText>
            </CustomView>
          </CustomView>
          <CustomView>
            <CustomView style={styles.WeeklyDetailRow}>
              <CustomTouchableOpacity
                style={styles.InviteCardRow}
                onPress={() => {
                  setWeeklySummaryCollapsed(!weeklySummaryCollapsed)
                  trackEventCleverTap(TRACK_EVENTS.AIC_DB_SAVINGS_TOGGLE_CLICKED, StoreRef.store.AuthStore, {
                    widget: 'cwrb',
                    status: weeklySummaryCollapsed ? 'expanded' : 'collapsed',
                    amount_saved: currentWeekRakeback?.totalRakeback,
                    boosted_rb: currentWeekRakeback?.rakebackPowerupAmount,
                    standard_rb: currentWeekRakeback?.rakebackAmount
                  })
                }}
              >
                <CustomText style={styles.EarningDetailTitle}>{'Cashback Accumulated'}</CustomText>
                <CustomView
                  style={styles.ChevronIconContainer}
                >
                  <Icon
                    name={'play'}
                    size={6}
                    color={colors.palette.black00}
                    style={weeklySummaryCollapsed ? styles.ChevronUpIcon : styles.ChevronDownIcon}
                  />
                </CustomView>
              </CustomTouchableOpacity>
              <CustomView style={styles.Flex1} />
              <CustomText style={styles.EarningDetailValue}>
                {'₹'}
                {currentWeekRakeback?.totalRakeback}
              </CustomText>
            </CustomView>
            <Collapsible collapsed={weeklySummaryCollapsed}>
              <CustomView style={styles.WeeklyCollapsedView}>
                <CustomView style={styles.RowCenter}>
                  <CustomImage source={getImage('image_aic_enter_icon')} style={styles.EnterIcon} />
                  <CustomText style={styles.EarningCollapsedTitle}>{'Standard Cashback'}</CustomText>
                  <CustomView style={styles.Flex1} />
                  <CustomText style={styles.EarningCollapsedValue}>
                    {'₹'}
                    {currentWeekRakeback?.rakebackAmount}
                  </CustomText>
                </CustomView>
                <CustomView style={styles.Height10} />
                <CustomView style={styles.RowCenter}>
                  <CustomImage source={getImage('image_aic_enter_icon')} style={styles.EnterIcon} />
                  <CustomText style={styles.EarningCollapsedTitle}>
                    {'Boosted Cashback'}
                  </CustomText>
                  <CustomView style={styles.Flex1} />
                  <CustomText style={styles.EarningCollapsedValue}>
                    {'₹'}
                    {currentWeekRakeback?.rakebackPowerupAmount}
                  </CustomText>
                </CustomView>
              </CustomView>
            </Collapsible>
          </CustomView>
          <CustomView style={styles.WeeklyInfoContainer}>
            <CustomText style={styles.WeeklyInfoText}>
              {'Cashback is credited weekly, every Monday at 12 AM'}
            </CustomText>
          </CustomView>
          <CustomImage source={getImage('image_aic_lines_down')} resizeMode='stretch' style={styles.AicLinesBgStyle} />
        </CustomView>
      )}
    </>
  )
}
