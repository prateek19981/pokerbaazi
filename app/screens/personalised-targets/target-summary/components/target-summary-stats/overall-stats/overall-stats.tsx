import { observer } from 'mobx-react-lite'
import React, { useRef } from 'react'
import {View, Text} from 'react-native'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { useStores } from '@models'
import { colors, fonts } from '@theme'
import { addCommasToNumber, images } from '@utils'
import { useNavigation } from '@react-navigation/native'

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
        <View style={{
            marginBottom: 32,
            flexDirection: 'row',
            minHeight: 43,
            justifyContent: 'space-around'
        }}>
            {
                Object.keys(statsMapping).map((stat, index) => {
                    if(statsMapping[stat].displayAmount) {
                        const showInfoIcon = stat === "tickets"
                        return(
                            <View key={`overall-target-stat-${stat}-${index}`}>
                                <Text style={{
                                    fontFamily: fonts.medium,
                                    fontSize: 18,
                                    lineHeight: 21.6,
                                    color: colors.palette.white,
                                    textAlign: 'center'
                                }}>
                                    {statsMapping[stat].displayAmount}
                                </Text>
                                <View style={{
                                    flexDirection: 'row',
                                    marginTop: 6,
                                    justifyContent: 'center'
                                }}>
                                    <Text style={{
                                        fontSize: 12,
                                        lineHeight: 14.4,
                                        color: colors.palette.grey050,
                                        textAlign: 'center'
                                    }}>
                                    {statsMapping[stat].title}
                                    </Text>
                                    {
                                        showInfoIcon ?
                                        <CustomTouchableOpacity onPress={handleTicketsOnPress}>
                                            <CustomImage tintColor={colors.palette.grey050} source={images['image_info']} style={{
                                                width: 13.3,
                                                height: 13.3,
                                                marginLeft: 4.3
                                            }}  />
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
