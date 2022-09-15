import React, { useRef } from 'react'
import {View, Text} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { addCommasToNumber, images } from '@utils'
import {styles} from './overall-stats.styles'

export const OverallStats = observer((props: any) => {
    const store = useStores()
    const navigation = useNavigation()

    const {
        totalTicketsAmount = 0,
        totalRccAmount = 0,
        totalRcbAmount = 0,
        totalCashAmount = 0,
      } = store.PersonalisedTargetStore

    const statsMapping = {
        tickets: {
            title: 'Tickets',
            amount: totalTicketsAmount,
            displayAmount: `₹ ${addCommasToNumber(totalTicketsAmount)}`,
        },
        rcc: {
            title: 'RCC',
            displayAmount: `₹ ${addCommasToNumber(totalRccAmount)}`,
            amount: totalRccAmount
        },
        rcb: {
            title: 'RCB',
            displayAmount: `₹ ${addCommasToNumber(totalRcbAmount)}`,
            amount: totalRcbAmount
        },
        cash: {
            title: 'Cash',
            displayAmount: `₹ ${addCommasToNumber(totalCashAmount)}`,
            amount: totalCashAmount
        }
    }

    const handleTicketsOnPress = useRef(() => navigation.navigate('AllTickets')).current

    return(
        <View style={styles.Container}>
            {
                Object.keys(statsMapping).map((stat, index) => {
                    if(statsMapping[stat].displayAmount) {
                        const showInfoIcon = stat === "tickets"
                        return(
                            <View key={`overall-target-stat-${stat}-${index}`}>
                                <Text style={styles.DisplayAmount}>
                                    {statsMapping[stat].displayAmount}
                                </Text>
                                <View style={styles.StatContainer}>
                                    <Text style={styles.StatTitle}>
                                    {statsMapping[stat].title}
                                    </Text>
                                    {
                                        showInfoIcon ?
                                        <CustomTouchableOpacity onPress={handleTicketsOnPress}>
                                            <CustomImage tintColor={colors.palette.grey050} source={images['image_info']} style={styles.InfoIcon}  />
                                        </CustomTouchableOpacity> : null
                                    }
                                </View>
                            </View>
                        )
                    }
                    return null
                })
            }
        </View>
    )
})
