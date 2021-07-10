import { Device } from '../../utils/device'
import { Sentry } from '../sentry'
import { Api } from '../account-api/network/api'

export const checkAppMaintenance = async () => {
  const appMaintenance = {
    enabled: false,
    messageDescription: "",
    messageTitle: "",
    networkError: false
  }

  try {
    const response = await Api.getAppMaintenanceStatus()
    let maintenanceCheck

    if (Device.isIOS) maintenanceCheck = response.msg?.maintenanceCheck?.ios
    else if (Device.isAndroid) maintenanceCheck = response.msg?.maintenanceCheck?.android
    else maintenanceCheck = response.msg?.maintenanceCheck?.default

    if (maintenanceCheck?.enabled === true) {
      appMaintenance.enabled = true
      appMaintenance.messageDescription = maintenanceCheck.messageDescription || "We are currently under maintenance. Please check back later."
      appMaintenance.messageTitle = maintenanceCheck.messageTitle || "Maintenance"
    }
  } catch (err) {
    appMaintenance.networkError = err.name === 'APIError'
    Sentry.log(`Maintenance Error: ${JSON.stringify({ err })}`)
    console.error("Maintenance Error:", err)
  }

  return appMaintenance

}
