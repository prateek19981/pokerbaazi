import React from 'react'
import {View, Text, TouchableOpacity} from 'react-native'

import { CustomImage } from '@components'
import { images } from '@utils'
import { config } from '@config'
import {styles} from './filters.styles'

enum GAME_FORMAT {
    CASH_GAMES = 'Cash',
    FLASH = 'Flash',
}

enum GAME_FORMAT_ID {
    CASH_GAMES = 6,
    FLASH = 13
}

type GameFormatFilterProps = {
    selectedFormat: {[key: string]: boolean}
    setSelectedFormat: (format: {[key: string]: boolean}) => void
}

export const GameFormatFilter = (props: GameFormatFilterProps) => {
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
                Object.keys(GAME_FORMAT).map(item => 
                    <View key={`game-format-${item}`} style={styles.GameFormatContentContainer}>
                        <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={() => handleSelectFormat(GAME_FORMAT_ID[item])} style={styles.GameFormatButton}>
                            {
                                selectedFormat[GAME_FORMAT_ID[item]] ? 
                                <CustomImage source={images['image_checkbox_icon']} style={styles.CheckImage} /> : null
                            }
                        </TouchableOpacity>
                        <Text style={styles.GameFormatText}>
                            {GAME_FORMAT[item]}
                        </Text>
                    </View>
                )
            }
        </View>
    )
}