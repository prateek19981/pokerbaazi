import React, { FC } from 'react'
import { CustomPressable, CustomText, CustomTextInput, CustomTouchableOpacity, CustomView, Icon } from '@components'
import { styles } from './psl-leaderboard.styles'
import { colors } from '@theme'
import { SortOrder } from '@models'

interface LeaderboardHeaderProps {
  onSearch: (text: string) => void
  onSort: () => void
  sortOrder: SortOrder
}

export const LeaderboardHeader: FC<LeaderboardHeaderProps> = (props): React.JSX.Element => (
  <CustomView style={styles.HeaderMainContainer}>
    <CustomView style={styles.HeaderInputContainer}>
      <Icon style={styles.SearchIcon} name="search" size={24} color={colors.palette.grey808} />
      <CustomTextInput style={styles.SearchInput} placeholder="Search Players" placeholderTextColor={colors.palette.grayB1} onChangeText={props.onSearch} />
    </CustomView>
    <CustomView style={styles.Separator} />
    <CustomView style={styles.HeaderSortingContainer}>
      <CustomView style={styles.SortingItemRank}>
        <CustomText style={styles.SortLabel}>Rank</CustomText>
      </CustomView>
      <CustomView style={styles.SortingItemName}>
        <CustomText style={styles.SortLabel}>Player</CustomText>
      </CustomView>
      <CustomTouchableOpacity style={styles.SortingItem} onPress={props.onSort}>
        <CustomText style={styles.SortLabel}>Played</CustomText>
        <Icon name='play' size={8} style={props.sortOrder === 'ASC' ? styles.SortIconRotated : styles.SortIcon} />
      </CustomTouchableOpacity>
      <CustomView style={styles.SortingItem}>
        <CustomText style={styles.SortLabel}>Points</CustomText>
      </CustomView>
    </CustomView>
  </CustomView>
)
