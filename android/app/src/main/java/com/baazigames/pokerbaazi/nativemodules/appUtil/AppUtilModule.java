package com.baazigames.pokerbaazi.nativemodules.appUtil;

import static com.facebook.common.internal.Objects.firstNonNull;

import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.content.ComponentName;
import android.widget.Toast;

import androidx.annotation.NonNull;

import com.baazigames.pokerbaazi.MainActivity;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.File;
import java.lang.reflect.Field;
import java.util.Date;
import java.util.List;

public class AppUtilModule extends ReactContextBaseJavaModule {

    private final Context appContext;

    AppUtilModule(ReactApplicationContext context) {
        super(context);
        appContext = context;
    }

    @ReactMethod
    public void setDefaultIcon(Promise promise) {
        String defaultPackageName = "NOT_FOUND";
        try {
            WritableMap map = Arguments.createMap();
            defaultPackageName = appContext.getPackageName() + ".MainActivity";
            String newPackageName = defaultPackageName + "Alias";
            // enable old icon
            PackageManager manager = appContext.getPackageManager();
            manager.setComponentEnabledSetting(new ComponentName(appContext, "com.baazigames.pokerbaazi.MainActivity"),
                    PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);

            // disable new icon
            manager.setComponentEnabledSetting(
                    new ComponentName(appContext, "com.baazigames.pokerbaazi.MainActivityAlias"),
                    PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
            map.putString("successMsg", "Icon changed to default successfully");
            promise.resolve(map);
        } catch (Exception e) {
            e.printStackTrace();
            promise.reject("EXCEPTION", e);
        }
    }

    @ReactMethod
    public void setNewicon(Promise promise) {
        String defaultPackageName = "NOT_FOUND";
        try {
            WritableMap map = Arguments.createMap();
            defaultPackageName = appContext.getPackageName() + ".MainActivity";
            String newPackageName = defaultPackageName + "Alias";
            // disable old icon
            PackageManager manager = appContext.getPackageManager();
            manager.setComponentEnabledSetting(new ComponentName(appContext, "com.baazigames.pokerbaazi.MainActivity"),
                    PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);

            // enable new icon
            manager.setComponentEnabledSetting(
                    new ComponentName(appContext, "com.baazigames.pokerbaazi.MainActivityAlias"),
                    PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
            map.putString("successMsg", "Icon changed successfully");
            promise.resolve(map);
        } catch (Exception e) {
            e.printStackTrace();
            promise.reject("EXCEPTION", e);
        }
    }

    @NonNull
    @Override
    public String getName() {
        return "AppUtil";
    }

}
