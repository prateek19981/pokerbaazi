import { NativeModules } from "react-native";

export const UpdateAppIcon = {
    setDefaultIcon: async() => {
        const resp = {data: '', error: ''}
        try{
            resp.data = await NativeModules.AppUtil.setDefaultIcon()
        }
        catch(error){
            resp.error = error
        }
        return resp;
    },

    setNewIcon: async() => {        
        const resp = {data: '', error: ''}
        try{
            resp.data = await NativeModules.AppUtil.setNewIcon()
        }
        catch(error){
            resp.error = error
        }
        return resp;
    }

}