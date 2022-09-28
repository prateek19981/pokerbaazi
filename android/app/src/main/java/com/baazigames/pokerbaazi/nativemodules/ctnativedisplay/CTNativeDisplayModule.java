package com.baazigames.pokerbaazi.nativemodules.ctnativedisplay;

import androidx.annotation.NonNull;
import com.clevertap.android.sdk.CleverTapAPI;
import com.clevertap.android.sdk.displayunits.DisplayUnitListener;
import com.clevertap.android.sdk.displayunits.model.CleverTapDisplayUnit;
import java.util.ArrayList;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeMap;
import java.util.Objects;

public class CTNativeDisplayModule extends ReactContextBaseJavaModule implements DisplayUnitListener {
  private ArrayList<CleverTapDisplayUnit> displayUnits;
  private final ReactApplicationContext context;

  public CTNativeDisplayModule(ReactApplicationContext reactContext){
    super(reactContext);
    this.displayUnits = null;
    this.context = reactContext;
    Objects.requireNonNull(CleverTapAPI.getDefaultInstance(reactContext)).setDisplayUnitListener(this);
  }
  @NonNull
  // Override for Clevertap display units
  @Override
  public void onDisplayUnitsLoaded(ArrayList<CleverTapDisplayUnit> units) {
  }

  public WritableMap getDisplayUnits(){
    WritableMap map = new WritableNativeMap();
    displayUnits = Objects.requireNonNull(CleverTapAPI.getDefaultInstance(this.context)).getAllDisplayUnits();
    if (displayUnits != null){
      for(int i = 0; i < displayUnits.size(); i++){
        map.putString("payload", displayUnits.get(i).getJsonObject().toString());
      }
      return map;
    }
    return null;
  }

  @ReactMethod
  public void getCTDisplayUnits(Promise promise){
    try{
      WritableMap map= getDisplayUnits();
      if(map != null )
        promise.resolve(map);
      else
        promise.reject("No display units found.");
    }
    catch (Exception e){
      promise.reject("Error occurred while fetching display units", e);
    }
  }

  @Override
  public String getName() {
    return "CTNativeDisplay";
  }
}
