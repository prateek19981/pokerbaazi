export type UpdateTypes = 'app-store' | 'server-apk' | 'code-push'

export interface UpdateInfo {
    force: boolean,
    type: UpdateTypes,
    version?: string,
    promo?: string[]
}
