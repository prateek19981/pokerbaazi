import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'
import { CodedError } from '@unimodules/core';

const debag = (...args) => __DEV__ && console.log('[Sound]', ...args)

export type AssetSource = string | number | Asset;
 
const assets: Asset[] = []
const loadPromises: { [name: string]: Promise<void> } = {}


const getAssetForSource = (source: AssetSource): Asset => {
    if (source instanceof Asset) {
        return source;
    }
    if (typeof source === 'string') {
        return Asset.fromURI(source);
    } else if (typeof source === 'number') {
        return Asset.fromModule(source);
    }
    // @ts-ignore Error: Type 'string' is not assignable to type 'Asset'
    // We can't have a string here, we would have thrown an error if !isWeb
    // or returned Asset.fromModule if isWeb.
    return source;
}


const loadInNamespaceAsync = async (
    name: string,
    source?: AssetSource | null
): Promise<void>  => {
    if (!source) {
        throw new CodedError(
          `ERR_SOURCE`,
          `Cannot load null or undefined font source: { "${name}": ${source} }`
        );
      }
    if (assets[name]) {
        return;
    }
    if (loadPromises[name]) {
        return loadPromises[name];
    }
    const asset = getAssetForSource(source)
    loadPromises[name] = (async () => {
        try {
           await asset.downloadAsync()
           if (!asset.downloaded) {
            throw new CodedError(`ERR_DOWNLOAD`, `Failed to download asset for sound "${name}"`);
          }
          assets[name] = asset
        } finally {
            delete loadPromises[name]
        }
    })();

    await loadPromises[name]
}

const unloadInNamespace = async (name: string) => {
    try {
        if (assets[name]) {
            delete assets[name]
        } else {
            debag('Not Found', name)
        }
    } catch (error) {
        debag(error)
    }
}

export const unloadAudio = async () => {
    const names = Object.keys(assets)
    names.map(name => unloadInNamespace(name))
    return
}

export const loadAudio = async (
    soundMap: { [sound: string]: AssetSource },
) => {
    const names = Object.keys(soundMap)
    await Promise.all(names.map(name => loadInNamespaceAsync(name, soundMap[name])))
    return
}

export const playAudio = async (name: string) => {
    try {
        if (assets[name]) {
            const sound: Audio.Sound = new Audio.Sound()
            const onPlaybackStatusUpdat = async (status) => {
                try {
                    if(status.didJustFinish) {
                        await sound.unloadAsync()
                    }
                } catch (error) {
                    debag(error)
                }
                
            }
            sound.setOnPlaybackStatusUpdate(onPlaybackStatusUpdat)
            await sound.loadAsync(assets[name], { shouldPlay: true })
        } else {
            debag('Not Found', name)
        }
    } catch (error) {
        debag(error)
    }
}


 