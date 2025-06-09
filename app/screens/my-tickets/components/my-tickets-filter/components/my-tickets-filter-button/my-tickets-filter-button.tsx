import { ImageStyle } from 'react-native'
import React, { FunctionComponent, JSX } from 'react'
import { SVGS } from '@assets'
import { useTheme } from '@theme'
import { makeStyles } from './my-tickets-filter-button.styles'
import { CustomView, CustomTouchableOpacity, CustomText, Icon, CustomImage } from '@components'

export interface FilterButtonProps {
  onPress: (filterKey: string) => void
  title: string
  totalFilterCount?: number
  iconPosition: 'left' | 'right'
  icon?: CustomImageSourceType
  iconStyle?: ImageStyle
  filterKey?: string
  isSelected?: boolean
  resetFilters?: FunctionType
}

const FilterButtonComponent: FunctionComponent<FilterButtonProps> = (props): JSX.Element => {
  const { onPress, title, iconPosition, totalFilterCount = 0, filterKey = '', icon, iconStyle, isSelected, resetFilters } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  if (iconPosition === 'left') {
    return (
      <CustomView style={styles.ButtonContainer}>
        <CustomTouchableOpacity key={filterKey} onPress={() => !!onPress && onPress(filterKey)}>
          <CustomView style={[styles.ButtonLeft, totalFilterCount > 0 && styles.ActiveFilterContainer]}>
            {
              <CustomView style={styles.FiltersOverlayCountContainer}>
                {totalFilterCount > 0
                  ? (
                    <SVGS.ActiveFilterIcon style={styles.FilterOverlayIcon} />
                  )
                  : (
                    <SVGS.FilterIcon
                      style={styles.FilterOverlayIcon}
                      fill={totalFilterCount > 0 ? colors.palette.blue67 : colors.filterIconColor}
                    />
                  )}
                {totalFilterCount > 0 && (
                  <CustomView style={styles.NumberOfFiltersContainer}>
                    <CustomText style={styles.NumberOfFiltersText}>{totalFilterCount}</CustomText>
                  </CustomView>
                )}
              </CustomView>
            }
            <CustomText
              style={[
                styles.TableButtonTitleMain,
                totalFilterCount > 0 ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected
              ]}
            >
              {title}
            </CustomText>
            {totalFilterCount > 0 && (
              <CustomTouchableOpacity style={styles.IconContainer} onPress={resetFilters}>
                <Icon name={'header-cross-filled'} style={styles.TableRoundButton} color={colors.palette.blue67} size={18} />
              </CustomTouchableOpacity>
            )}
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
      <CustomText style={[styles.TableButtonTitle, isSelected ? styles.TableButtonTitleSelected : styles.TableButtonTitleNotSelected]}>
        {title}
      </CustomText>
    </CustomTouchableOpacity>
  )
}

export const MyTicketsFilterButton = React.memo(FilterButtonComponent)
