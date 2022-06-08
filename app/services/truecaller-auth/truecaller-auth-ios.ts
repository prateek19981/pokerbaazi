import { config } from '@config';
import { useState } from 'react';
import { NativeEventEmitter, NativeModules } from 'react-native'


export const DEFAULT_ERROR = 'Not supported'

const TruecallerAuth = NativeModules.TruecallerAuthModule
const EventEmitter = new NativeEventEmitter(NativeModules.TruecallerAuthModule)


enum TRUECALLER_ERROR_CODES {
    SDK_NOT_SUPPORTED = 'SDK not Supported',
    TRUECALLER_NOT_INSTALLED = 'Truecaller is Not Installed',
    IOS_NOT_SUPPORTED = 'IOS not Supported'
}

enum TRUECALLER_SUCCESS_CODES {
    SDK_INITIALIZATION_SUCCESS = 'SDK initialization successful',
}

export const TRUECALLEREvent = {
    TrueProfileResponse: 'didReceiveTrueProfileResponse',
    TrueProfileResponseError: 'didReceiveTrueProfileResponseError',
    IsSDKSupportedError: 'didReceiveSDKSupportedResponseError',
    IsSDKSupportedResponse: 'didReceiveSDKSupportedResponse'
};

TruecallerAuth.on = (event, callback) => {
    if (!Object.values(TRUECALLEREvent).includes(event)) {
        throw new Error(`Invalid TRUECALLEREvent event`);
    };
    return EventEmitter.addListener(event, callback);
};

export const useTruecallerAuthIOS = () => {
    const [authData, setAuthData] = useState<string | Record<any,any> | any>('')
    const [authError, setAuthError] = useState<string | any>('')
    const [isUsable, setIsUsable] = useState<string | Record<any,any> | any>(false)
    const [isUsableError, setIsUsableError] = useState<string | any>('')
    const CONSTANTS = config.TRUECALLER_IOS_CONFIG

    TruecallerAuth.on(TRUECALLEREvent.TrueProfileResponse, (profile) => {
        setAuthData(profile)
        setAuthError('')
    });

    TruecallerAuth.on(TRUECALLEREvent.TrueProfileResponseError, (error) => {
        setAuthData('')
        const err = error[Object.keys(error)[0]] || 'errorNotLogged'
        setAuthError(err)
    });

    TruecallerAuth.on(TRUECALLEREvent.IsSDKSupportedResponse, (profile) => {
        setIsUsable(true)
    })

    TruecallerAuth.on(TRUECALLEREvent.IsSDKSupportedError, (error) => {
        setIsUsable(false)
        const err = error[Object.keys(error)[0]]
        setIsUsableError(err)
    })


    const authenticate = () => {
        if(isUsable) {
            TruecallerAuth.requestTrueProfile();
        }
    }

    const isSDKUsable: () => void = () => {
        if( NativeModules.TruecallerAuthModule){
            const appKey = CONSTANTS.APP_KEY
            const appLinks = CONSTANTS.APP_LINKS
            TruecallerAuth.initializeClientIOS(appKey, appLinks)
        } else{
           setIsUsable(false)
           setIsUsableError(DEFAULT_ERROR)
        }
    }

    return [isSDKUsable, authenticate, isUsable, isUsableError, authData, authError]
}
