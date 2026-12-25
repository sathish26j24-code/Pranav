package com.helpria.community;

import android.content.Intent;
import android.os.Build;
import android.widget.Toast;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Custom Capacitor Native Plugin for Helpria written in Java.
 * Exposes native Android Toast, Share Sheet Intent, and Device Info to the web layer.
 */
@CapacitorPlugin(name = "HelpriaNative")
public class HelpriaNativePlugin extends Plugin {

    @PluginMethod
    public void showNativeToast(PluginCall call) {
        String message = call.getString("message", "");
        if (message == null || message.isEmpty()) {
            call.resolve();
            return;
        }
        getActivity().runOnUiThread(() ->
            Toast.makeText(getContext(), message, Toast.LENGTH_SHORT).show()
        );
        call.resolve();
    }

    @PluginMethod
    public void shareHelpRequest(PluginCall call) {
        String title = call.getString("title", "Helpria Help Request");
        String text = call.getString("text", "");

        Intent shareIntent = new Intent(Intent.ACTION_SEND);
        shareIntent.setType("text/plain");
        shareIntent.putExtra(Intent.EXTRA_SUBJECT, title);
        shareIntent.putExtra(Intent.EXTRA_TEXT, title + "\n\n" + text);

        Intent chooser = Intent.createChooser(shareIntent, "Share Help Request via");
        chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        getContext().startActivity(chooser);

        JSObject result = new JSObject();
        result.put("shared", true);
        call.resolve(result);
    }

    @PluginMethod
    public void getDeviceInfo(PluginCall call) {
        JSObject info = new JSObject();
        info.put("platform", "Android (Capacitor)");
        info.put("model", Build.MANUFACTURER + " " + Build.MODEL);
        info.put("sdkVersion", String.valueOf(Build.VERSION.SDK_INT));
        info.put("appVersion", "1.0.0");
        call.resolve(info);
    }
}
