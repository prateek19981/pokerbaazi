import React from 'react'
import {View, Text, TouchableOpacity} from 'react-native'

import { GAME_ID } from '@constants'
import { CustomImage } from '@components'
import { images } from '@utils'
import { config } from '@config'
import {styles} from './filters.styles'

enum GAME_FORMATS {
    HOLD_EM = 'Texas',
    PLO_4 = 'PLO 4',
    PLO_5 = 'PLO 5',
    PLO_6 = 'PLO 6'
}

type GameTypeFilterProps = {
    selectedFormat: {[key: string]: boolean}
    setSelectedFormat: (format: {[key: string]: boolean}) => void
}

export const GameTypeFilter = (props: GameTypeFilterProps) => {

    const {selectedFormat, setSelectedFormat} = props

    const handleSelectFormat = (item: string) => {
        const tempSelectedFormat = {...selectedFormat}
        if(!tempSelectedFormat[item]){
            tempSelectedFormat[item] = true
        }else{
            delete tempSelectedFormat[item]
        }
        setSelectedFormat(tempSelectedFormat)
    }    

    return(
        <View style={styles.GameFormatContainer}>
            {
                Object.keys(GAME_FORMATS).map(item => 
                    <View key={`game-type-${item}`} style={styles.GameFormatContentContainer}>
                        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => handleSelectFormat(GAME_ID[item])} style={styles.GameFormatButton}>
                            {
                                selectedFormat[GAME_ID[item]] ? 
                                <CustomImage source={images['image_checkbox_icon']} style={styles.CheckImage} /> : null
                            }
                        </TouchableOpacity>
                        <Text style={styles.GameFormatText}>
                            {GAME_FORMATS[item]}
                        </Text>
                    </View>
                )
            }
        </View>
    )
}