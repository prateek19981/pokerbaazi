import React from 'react'
import { View, ViewStyle } from 'react-native'

import { CustomImage, CustomText } from '@components'
import { images, convertNumberToCommasKLC, fixedToDecimal } from '@utils'

type MilestonePrizeViewType = {
    prizeList: Array<any>
    prizeContainerStyle: ViewStyle
    prizeTextStyle: any
    iconStyle: any
    numberOfLines?: number
}

export const MilestonePrizeView = (props: MilestonePrizeViewType) => {

    const { prizeList, prizeContainerStyle, prizeTextStyle, iconStyle, numberOfLines } = props

    const getPrizeView = (prize: any, index) => {
        const {
            commission = 0,
            tournament = '',
            rcb = 0,
            rcc = 0,
        } = prize

        return (
            <View key={`milestone-prize-view-${index}`}>
                {
                    rcc
                        ? <View style={prizeContainerStyle}>
                            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={iconStyle} />
                            <CustomText numberOfLines={numberOfLines ? numberOfLines : 2} style={prizeTextStyle}>
                                {`${convertNumberToCommasKLC(fixedToDecimal(rcc, 2, true))} Real Cash Commission`}
                            </CustomText>
                        </View> : null
                }
                {
                    rcb
                        ? <View style={prizeContainerStyle}>
                            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={iconStyle} />
                            <CustomText numberOfLines={numberOfLines ? numberOfLines : 2} style={prizeTextStyle}>
                                {`${convertNumberToCommasKLC(fixedToDecimal(rcb, 2, true))} Real Cash Bonus`}
                            </CustomText>
                        </View> : null
                }
                {
                    tournament
                        ? <View style={prizeContainerStyle}>
                            <CustomImage resizeMode={'contain'} source={images['image_prize_ticket_icon']} style={iconStyle} />
                            <CustomText numberOfLines={numberOfLines ? numberOfLines : 3} style={prizeTextStyle}>
                                {`TICKET: ${tournament}`}
                            </CustomText>
                        </View> : null
                }
                {
                    commission
                        ? <View style={prizeContainerStyle}>
                            <CustomImage resizeMode={'contain'} source={images['milestone_money']} style={iconStyle} />
                            <CustomText numberOfLines={numberOfLines ? numberOfLines : 2} style={prizeTextStyle}>
                                {`${convertNumberToCommasKLC(fixedToDecimal(commission, 2, true))} Commission`}
                            </CustomText>
                        </View> : null
                }
            </View>
        )
    }

    return (
        <>
            {
                prizeList.map((prize, index) => getPrizeView(prize, index))
            }
        </>
    )

}