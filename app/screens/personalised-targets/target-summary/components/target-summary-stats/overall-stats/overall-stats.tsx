import { CustomImage, CustomTouchableOpacity } from '@components'
import { colors, fonts } from '@theme'
import { images } from '@utils'
import React from 'react'
import {View, Text} from 'react-native'

export const OverallStats = () => {

    const statsMapping = {
        tickets: {
            title: 'Tickets',
            amount: '₹ 7,800',
        },
        rcc: {
            title: 'RCC',
            amount: '₹ 800',
        },
        rcb: {
            title: 'RCB',
            amount: '₹ 800'
        },
        cash: {
            title: 'Cash',
            amount: '₹ 7,8000'
        }
    }

    return(
        <View style={{
            marginBottom: 32,
            flexDirection: 'row',
            minHeight: 43,
            justifyContent: 'space-between' 
        }}>
            {
                Object.keys(statsMapping).map(stat => {
                    const showInfoIcon = stat === "tickets"
                    return(
                        <View>
                            <Text style={{
                                fontFamily: fonts.medium,
                                fontSize: 18,
                                lineHeight: 21.6,
                                color: colors.palette.white
                            }}>
                                {statsMapping[stat].amount}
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
                                }}>
                                {statsMapping[stat].title} 
                                </Text>
                                {
                                    showInfoIcon ? 
                                    <CustomTouchableOpacity>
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
                })
            }
        </View>
    )
}