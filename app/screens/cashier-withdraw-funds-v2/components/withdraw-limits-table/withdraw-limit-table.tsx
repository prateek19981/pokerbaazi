import React from "react"
import { CustomText, CustomView } from "@components"
import { useTheme } from "@theme"
import { makeStyles } from "./withdraw-limit-table.styles"

export const WithdrawLimitTable = ({ containerStyle, withdrawalCountLimits, withdrawCountLimitThreshold }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const instantLimits = withdrawalCountLimits?.instant
  const standardLimits = withdrawalCountLimits?.standard

  const renderLimitCell = (available, total, style = {}) => {
    return (
        <CustomView style={[styles.ColumnFlex, styles.RowItemContainer, style, available < withdrawCountLimitThreshold && styles.ErrorContainer]}>
            <CustomText style={[styles.SubHeading, available < withdrawCountLimitThreshold && styles.ErrorText]}>{available}/{total}</CustomText>
        </CustomView>
    )
  }

  return (
    <CustomView style={containerStyle}>
        <CustomView style={styles.RowCenter}>
            <CustomView style={[styles.HeadingColumnFlex, styles.HeadingItemContainer, styles.BorderTopLeftRadius]}>
                <CustomText style={styles.Heading}>{'Withdrawal Type'}</CustomText>
            </CustomView>
            <CustomView style={[styles.ColumnFlex, styles.HeadingItemContainer]}>
                <CustomText style={styles.Heading}>{'Daily'}</CustomText>
            </CustomView>
            <CustomView style={[styles.ColumnFlex, styles.HeadingItemContainer]}>
                <CustomText style={styles.Heading}>{'Weekly'}</CustomText>
            </CustomView>
            <CustomView style={[styles.ColumnFlex, styles.HeadingItemContainer, styles.BorderTopRightRadius]}>
                <CustomText style={styles.Heading}>{'Monthly'}</CustomText>
            </CustomView>
        </CustomView>
        <CustomView style={styles.RowCenter}>
            <CustomView style={[styles.HeadingColumnFlex, styles.RowItemContainer]}>
                <CustomText style={styles.SubHeading}>{'Instant'}</CustomText>
            </CustomView>
            {renderLimitCell(instantLimits?.daily.available, instantLimits?.daily.total)}
            {renderLimitCell(instantLimits?.weekly.available, instantLimits?.weekly.total)}
            {renderLimitCell(instantLimits?.monthly.available, instantLimits?.monthly.total)}
        </CustomView>
        <CustomView style={styles.RowCenter}>
            <CustomView style={[styles.HeadingColumnFlex, styles.RowItemContainer, styles.BorderBottomLeftRadius]}>
                <CustomText style={styles.SubHeading}>{'Standard'}</CustomText>
            </CustomView>
            {renderLimitCell(standardLimits?.daily.available, standardLimits?.daily.total)}
            {renderLimitCell(standardLimits?.weekly.available, standardLimits?.weekly.total)}
            {renderLimitCell(standardLimits?.monthly.available, standardLimits?.monthly.total, styles.BorderBottomRightRadius)}
        </CustomView>
    </CustomView>
  )
}
