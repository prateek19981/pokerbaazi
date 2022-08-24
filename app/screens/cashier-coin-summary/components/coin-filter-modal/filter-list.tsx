import React from 'react'
import {View, Text} from 'react-native'

import { CustomTouchableOpacity } from '@components'
import { FILTERS } from './coin-filter-modal'
import {styles} from './coin-filter-modal.styles'

type FilterItem = {
    title: string
    component: React.ReactElement
    selected: number
}

type FilterListProps = {
    filterList: {[key: string]: FilterItem}
    selectedFilter: FILTERS | string
    setSelectedFilter: (filter: FILTERS | string) => void
}

export const FilterList = (props: FilterListProps) => {
    const {filterList = {}, selectedFilter = '', setSelectedFilter} = props
    return(
        <View>
            {
                Object.keys(filterList).map(item => {
                    return(
                        <CustomTouchableOpacity key={`filte-list-item-${item}`} onPress={() => setSelectedFilter(item)} key={item.toString()} style={[styles.FilterTabContainer, selectedFilter === item ? styles.SelectedFilterContainer : {}]}>
                            <Text style={styles.FilterTitle}>
                                {filterList[item].title}
                            </Text>
                            {
                                filterList[item].selected > 0 ? 
                                <Text style={styles.SelectedText}>
                                    {filterList[item].selected} Selected
                                </Text> : null
                            }
                        </CustomTouchableOpacity>
                    )
                })
            }
        </View>
    )
}