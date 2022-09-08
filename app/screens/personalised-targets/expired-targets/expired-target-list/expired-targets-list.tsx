import React, { useRef } from 'react'
import {View} from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomTouchableOpacity, ScreenHeader } from '@components'
import {styles} from './expired-targets-list.styles'
import { FlatList } from '@utils'
import { ExpiredTargetItem } from './components/expired-target-item/expired-targets-item'

export const ExpiredTargetsList = () => {

    const navigation = useNavigation()

    const keyExtractor = useRef((item, index) => `expired-target-${item}-${index}` ).current

    const handleExpireTargetItemPress = () => {
        navigation.navigate('ExpiredTargetDetails')
    }

    const renderExpiredTargetItem = ({item, index}) => (
        <CustomTouchableOpacity onPress={handleExpireTargetItemPress}>
            <ExpiredTargetItem targetData={item} />
        </CustomTouchableOpacity>
    )

    return(
        <View style={styles.Container}>
            <ScreenHeader containerStyle={styles.Header} title={'Expired Targets'} />
            <FlatList
                data={[1,2,3,4,5,6,7,8]}
                renderItem={renderExpiredTargetItem} 
                keyExtractor={keyExtractor}
                style={styles.ExpiredTargetListContainer}
            />
        </View>
    )
}