import { CustomImage, CustomTouchableOpacity } from '@components'
import { colors, fonts } from '@theme'
import { images } from '@utils'
import React, { useState } from 'react'
import {View, Text} from 'react-native'
import { OverallStats } from './overall-stats/overall-stats'

export const TargetSummaryStats = () => {

    const [showStats, setShowStats] = useState(false)

    const handleWinningPress = () => {
        setShowStats(!showStats)
    }

    return(
        <View style={{
            marginTop: 40,
            marginHorizontal: 30
        }}>
            <View style={{
                flexDirection: 'row',
            }}>
                <CustomImage resizeMode={'contain'} source={images['target_icon']} style={{
                    width: 169,
                    height: 124
                }} />
                <View style={{
                    marginLeft: 8
                }}>
                    <Text style={{
                        fontFamily: fonts.medium,
                        fontSize: 32,
                        lineHeight: 38.4,
                        color: colors.palette.white
                    }}>
                        ₹ 3,45,000
                    </Text>
                    <CustomTouchableOpacity onPress={handleWinningPress} style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginTop: 4
                    }}>
                        <Text style={{
                            fontSize: 14,
                            lineHeight: 16.8,
                            color: colors.palette.white
                        }}>
                            Total Winnings 
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={{
                            height: 6,
                            width: 11.25,
                            marginLeft: 6,
                            transform: [{rotate: showStats ? '180deg' : '0deg'}]
                        }} />
                    </CustomTouchableOpacity>
                    <View style={{
                        flexDirection: 'row',
                        backgroundColor: colors.palette.green22,
                        height: 24,
                        marginTop: 12,
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingHorizontal: 10,
                        borderRadius: 4
                    }}>
                        <Text style={{
                            fontFamily: fonts.medium,
                            fontSize: 14,
                            lineHeight: 16.8,
                            color: colors.palette.white
                        }}>
                            Check Coins earned
                        </Text>
                        <CustomImage resizeMode={'contain'} source={images['thin_arrow_down']} style={{
                            height: 4.5,
                            width: 8,
                            marginLeft: 6,
                            transform: [{rotate: '-90deg'}]
                        }} />
                    </View>
                </View>
            </View>
            {
                showStats && <OverallStats />
            }
        </View>
    )
}