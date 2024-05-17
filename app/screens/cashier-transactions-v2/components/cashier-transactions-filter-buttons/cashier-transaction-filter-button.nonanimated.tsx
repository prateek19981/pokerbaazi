import React from 'react'

import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { useTheme } from '@theme'
import { SVGS } from '@assets'
import { ViewStyle } from 'react-native'
import { makeStyles } from './cashier-transactions-filter-buttons-new.styles'

export interface ButtonChildProps {
  onPress: any
  title: any
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: any
  iconStyle?: ViewStyle
  filterKey?: string
  isSelected?: boolean
  resetFilters?: FunctionType
}

const FilterButtonComponent = (props: ButtonChildProps) => {
  const { onPress, title, iconPosition, totalFilterCount, filterKey = '', icon, iconStyle, isSelected, resetFilters = () => {} } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (iconPosition === 'left') {
    return (
      <CustomView style={styles.ButtonContainer}>
        <CustomTouchableOpacity
          key={filterKey}
          onPress={() => !!onPress && onPress(filterKey)}
        >
          <CustomView style={[styles.ButtonLeft, totalFilterCount > 0 && styles.ActiveFilterContainer]}>
            {<CustomView style={[styles.FiltersOverlayCountContainer, styles.FilterOverlayIconContainer]}>
              {totalFilterCount > 0 ? <SVGS.ActiveFilterIcon style={styles.FilterOverlayIcon}/>
                : <SVGS.FilterIcon
                  height={14}
                  width={14}
                  style={styles.FilterOverlayIcon}
                  fill={totalFilterCount > 0 ? colors.palette.blue67 : colors.filterIconColor}
                />
              }
              {totalFilterCount > 0 && <CustomView style={styles.NumberOfFiltersContainer}>
                <CustomText style={styles.NumberOfFiltersText}>{totalFilterCount}</CustomText>
              </CustomView>}
            </CustomView>
            }
            <CustomText style={[styles.TableButtonTitleMain, totalFilterCount > 0 ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}>{title}</CustomText>
            {totalFilterCount > 0 && <CustomTouchableOpacity style={styles.IconContainer} onPress={resetFilters}>
                <Icon
                  name={'header-cross-filled'}
                  style={styles.TableRoundButton}
                  color={colors.palette.blue67}
                  size={18}
                />
              </CustomTouchableOpacity>
            }
          </CustomView>
        </CustomTouchableOpacity>
      </CustomView>
    )
  }

  return (
    <CustomTouchableOpacity
      testID={filterKey}
      key={filterKey}
      style={[styles.ButtonBorder, styles.ButtonBorderNormal, isSelected ? styles.ButtonBorderSelected : styles.ButtonBorderNotSelected]}
      onPress={() => !!onPress && onPress(filterKey)}
    >
      {icon ? <CustomImage source={icon} style={[styles.FilterIconStyle, iconStyle]} /> : null}
      <CustomText style={[styles.TableButtonTitle, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}>{title}</CustomText>
    </CustomTouchableOpacity>
  )
}

export const CashierTransactionFilterButton = React.memo(FilterButtonComponent)
