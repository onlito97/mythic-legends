package ge.mythiclegends.idlerpg;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.concurrent.atomic.AtomicBoolean;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

/**
 * Hosts the game (assets/index.html) in a WebView.
 * Files are served from https://appassets.androidplatform.net/ so the page has a stable,
 * secure origin and its localStorage (the save game) persists between launches.
 */
public class MainActivity extends Activity {

    private static final String HOST = "appassets.androidplatform.net";
    private static final String START_URL = "https://" + HOST + "/index.html";
    private static final int BG = 0xFF020617;

    private WebView web;
    private FrameLayout root;

    // ---- Rewarded ads ----
    private final Handler main = new Handler(Looper.getMainLooper());
    private final AtomicBoolean adsStarted = new AtomicBoolean(false);
    private ConsentInformation consent;
    private volatile RewardedAd rewarded;
    private boolean adLoading = false;
    private int adRetryDelayMs = 15000;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Before the WebView and the ads start: remove the temporary files they left last time,
        // so nothing piles up on the phone. The save game (WebView "Local Storage") is never touched.
        cleanStorage(true);
        setupEdgeToEdge();

        root = new FrameLayout(this);
        root.setBackgroundColor(BG);
        web = new WebView(this);
        web.setBackgroundColor(BG);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(web, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        setContentView(root);

        // Keep the game clear of the status bar, navigation bar and camera cutout.
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            int l, t, r, b;
            if (Build.VERSION.SDK_INT >= 30) {
                android.graphics.Insets i = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                l = i.left; t = i.top; r = i.right; b = i.bottom;
            } else {
                l = insets.getSystemWindowInsetLeft();
                t = insets.getSystemWindowInsetTop();
                r = insets.getSystemWindowInsetRight();
                b = insets.getSystemWindowInsetBottom();
            }
            v.setPadding(l, t, r, b);
            // We already padded for the system bars; consume the insets so the WebView does not
            // report them again through env(safe-area-inset-*) (that doubled the top/bottom gaps).
            return Build.VERSION.SDK_INT >= 30 ? WindowInsets.CONSUMED : insets.consumeSystemWindowInsets();
        });

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportZoom(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (!HOST.equals(url.getHost())) return null;
                String path = url.getPath();
                if (path == null || path.equals("/") || path.isEmpty()) path = "/index.html";
                try {
                    InputStream in = getAssets().open(path.substring(1));
                    return new WebResourceResponse(mimeOf(path), "utf-8", in);
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                            Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (HOST.equals(url.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, url));
                } catch (Exception ignored) {
                }
                return true;
            }
        });

        // The game files come from the APK, so the WebView's disk cache only ever held copies.
        // Clear it on every launch so nothing piles up on the phone (the save game in localStorage is not touched).
        web.clearCache(true);
        web.addJavascriptInterface(new AdBridge(), "AndroidAds");
        web.addJavascriptInterface(new AppBridge(), "AndroidApp");
        setupConsentAndAds();

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                    OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::handleBack);
        }

        if (savedInstanceState != null) {
            web.restoreState(savedInstanceState);
        } else {
            web.loadUrl(START_URL);
        }
    }

    // ================= Ads =================

    /** Ask for consent where the law requires it (EEA, UK, some US states), then start AdMob. */
    private void setupConsentAndAds() {
        consent = UserMessagingPlatform.getConsentInformation(this);
        ConsentRequestParameters params = new ConsentRequestParameters.Builder().build();
        consent.requestConsentInfoUpdate(this, params,
                () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, formError -> {
                    if (consent.canRequestAds()) startAds();
                }),
                requestError -> {
                    if (consent.canRequestAds()) startAds();
                });
        // Consent from an earlier launch is enough to start right away.
        if (consent.canRequestAds()) startAds();
    }

    private void startAds() {
        if (adsStarted.getAndSet(true)) return;
        new Thread(() -> MobileAds.initialize(this, status -> main.post(this::loadRewarded))).start();
    }

    private volatile boolean adOnScreen = false;

    private void loadRewarded() {
        if (rewarded != null || adLoading || !adsStarted.get() || isFinishing()) return;
        adLoading = true;
        RewardedAd.load(this, getString(R.string.admob_rewarded_id), new AdRequest.Builder().build(),
                new RewardedAdLoadCallback() {
                    @Override
                    public void onAdLoaded(RewardedAd ad) {
                        rewarded = ad;
                        adLoading = false;
                        adRetryDelayMs = 15000;
                        js("window.onAdReady && onAdReady()");
                    }

                    @Override
                    public void onAdFailedToLoad(LoadAdError error) {
                        rewarded = null;
                        adLoading = false;
                        main.postDelayed(MainActivity.this::loadRewarded, adRetryDelayMs);
                        adRetryDelayMs = Math.min(adRetryDelayMs * 2, 5 * 60 * 1000);
                    }
                });
    }

    /** type is the game's ad id ("gold", "atk", "spin", "reb", "off", "raid"). The game gets onAdDone(type, earned, error) when the ad closes. */
    private void showRewarded(String type) {
        RewardedAd ad = rewarded;
        if (ad == null) {
            js("onAdDone('" + type + "', false, 'notready')");
            loadRewarded();
            return;
        }
        rewarded = null;
        adOnScreen = true;
        final boolean[] earned = {false};
        ad.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                adOnScreen = false;
                js("onAdDone('" + type + "', " + earned[0] + ", '')");
                loadRewarded();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(AdError error) {
                adOnScreen = false;
                js("onAdDone('" + type + "', false, 'failed')");
                loadRewarded();
            }
        });
        ad.show(this, rewardItem -> earned[0] = true);
    }

    private void js(String code) {
        main.post(() -> {
            if (web != null) web.evaluateJavascript(code, null);
        });
    }

    // ---------- Phone storage ----------
    // What can grow on the phone, none of it needed between launches:
    //  - cache/ : WebView HTTP cache and the ad SDK's downloaded videos and images
    //  - app_webview/BrowserMetrics*, Crashpad : WebView statistics and crash files
    //  - app_webview/Default/{Service Worker, GPUCache, Code Cache, blob_storage, Cache}
    // Kept: app_webview/Default/Local Storage (the save game), Session Storage, preferences.
    private static final String[] WEB_TEMP = {
            "BrowserMetrics", "BrowserMetrics-spare.pma", "Crashpad", "Default/Service Worker",
            "Default/GPUCache", "Default/Code Cache", "Default/blob_storage", "Default/Cache", "GPUCache"
    };

    private File webDir() {
        return new File(getApplicationInfo().dataDir, "app_webview");
    }

    /** full = also the WebView folders, which is only safe before the WebView starts (at launch). */
    private void cleanStorage(boolean full) {
        try {
            emptyDir(getCacheDir());
            File ext = getExternalCacheDir();
            if (ext != null) emptyDir(ext);
            File wv = webDir();
            File[] top = wv.listFiles();
            if (top != null) {
                for (File f : top) if (f.getName().startsWith("BrowserMetrics")) deleteAll(f);
            }
            if (full) for (String p : WEB_TEMP) deleteAll(new File(wv, p));
        } catch (Exception ignored) {
        }
    }

    private static void emptyDir(File d) {
        File[] k = d == null ? null : d.listFiles();
        if (k != null) for (File f : k) deleteAll(f);
    }

    private static void deleteAll(File f) {
        if (f == null || !f.exists()) return;
        File[] k = f.listFiles();
        if (k != null) for (File c : k) deleteAll(c);
        //noinspection ResultOfMethodCallIgnored
        f.delete();
    }

    private static long sizeOf(File f) {
        if (f == null || !f.exists()) return 0;
        File[] k = f.listFiles();
        if (k == null) return f.length();
        long n = 0;
        for (File c : k) n += sizeOf(c);
        return n;
    }

    /** Methods the game can call as window.AndroidApp.* (settings window: storage line and clean button) */
    private class AppBridge {
        /** Sizes in bytes, as JSON: total app data, temporary files, the save game. */
        @JavascriptInterface
        public String storage() {
            File data = new File(getApplicationInfo().dataDir);
            File ls = new File(webDir(), "Default/Local Storage");
            long total = sizeOf(data) + sizeOf(getExternalCacheDir());
            long save = sizeOf(ls);
            long temp = sizeOf(getCacheDir()) + sizeOf(getExternalCacheDir());
            for (String p : WEB_TEMP) temp += sizeOf(new File(webDir(), p));
            return "{\"total\":" + total + ",\"temp\":" + temp + ",\"save\":" + save + "}";
        }

        /** Clears what is safe while the game runs; the rest is cleared at the next launch. */
        @JavascriptInterface
        public void clean() {
            if (adOnScreen) return;
            cleanStorage(false);
            main.post(() -> {
                rewarded = null;
                loadRewarded();
                if (web != null) web.clearCache(true);
                js("typeof onStorageCleaned==='function'&&onStorageCleaned()");
            });
        }
    }


    private class AdBridge {
        @JavascriptInterface
        public void show(String type) {
            // Any short lowercase id the game uses ("gold", "atk", "spin", "reb", "off", "raid", ...).
            // It goes back into JavaScript as text, so only plain letters are allowed.
            // Anything else still gets an answer, so the game never stays stuck waiting for an ad.
            if (type == null || !type.matches("[a-z]{1,12}")) {
                js("onAdDone('', false, 'failed')");
                return;
            }
            main.post(() -> showRewarded(type));
        }

        @JavascriptInterface
        public boolean isReady() {
            return rewarded != null;
        }

        @JavascriptInterface
        public boolean privacyRequired() {
            return consent != null && consent.getPrivacyOptionsRequirementStatus()
                    == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
        }

        @JavascriptInterface
        public void openPrivacy() {
            main.post(() -> UserMessagingPlatform.showPrivacyOptionsForm(MainActivity.this, formError -> {
                if (consent != null && consent.canRequestAds()) startAds();
            }));
        }
    }

    // ================= Window =================

    private void setupEdgeToEdge() {
        Window w = getWindow();
        w.setStatusBarColor(Color.TRANSPARENT);
        w.setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 30) {
            w.setDecorFitsSystemWindows(false);
        } else {
            w.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    /** Ask the game first (close a window / go back to the battle tab); exit only if it declines. */
    private void handleBack() {
        if (web == null) {
            finish();
            return;
        }
        web.evaluateJavascript("(window.appBack && window.appBack()) ? 'y' : 'n'", result -> {
            if (result == null || !result.contains("y")) finish();
        });
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        // Used on Android 12L and older; Android 13+ uses the OnBackInvokedCallback above.
        handleBack();
    }

    private static String mimeOf(String path) {
        String p = path.toLowerCase();
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".js")) return "application/javascript";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        if (p.endsWith(".ogg")) return "audio/ogg";
        return "application/octet-stream";
    }

    @Override
    protected void onPause() {
        if (web != null) {
            web.evaluateJavascript("window.save && save()", null);
            web.onPause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web != null) web.onResume();
        loadRewarded(); // in case onStop dropped the ad while cleaning
    }

    /** Leaving the game (home button, another app, screen off): tidy up again, but never while an ad is on screen
     *  (an ad opens on top of the game and counts as leaving it). WebView statistics files are always removed;
     *  the temporary files only once they pass 20 MB, and then the preloaded ad is dropped because its video
     *  may have been in them (it reloads when the game comes back). The save game is never touched. */
    @Override
    protected void onStop() {
        super.onStop();
        if (adOnScreen) return;
        try {
            File[] top = webDir().listFiles();
            if (top != null) for (File f : top) if (f.getName().startsWith("BrowserMetrics")) deleteAll(f);
            long temp = sizeOf(getCacheDir()) + sizeOf(getExternalCacheDir());
            if (temp > 20L * 1024 * 1024) {
                cleanStorage(false);
                if (web != null) web.clearCache(true);
                rewarded = null;
            }
        } catch (Exception ignored) {
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (web != null) web.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        main.removeCallbacksAndMessages(null);
        if (web != null) {
            root.removeView(web);
            web.destroy();
            web = null;
        }
        super.onDestroy();
    }
}
