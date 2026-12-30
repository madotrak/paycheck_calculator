package com.samadrobinson.paycheck;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Matrix;
import android.graphics.SurfaceTexture;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Bundle;
import android.util.DisplayMetrics;
import android.view.Surface;
import android.view.TextureView;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.MobileAds;

import java.io.IOException;

public class MainActivity extends AppCompatActivity {
    private static final String BANNER_AD_UNIT = "ca-app-pub-8986347839279623/3172314939";
    private WebView web;
    private AdView adView;
    private MediaPlayer splashPlayer;
    private boolean splashDismissed;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        View root = findViewById(R.id.root);
        ViewCompat.setOnApplyWindowInsetsListener(root, (view, insets) -> {
            Insets bars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return insets;
        });

        web = findViewById(R.id.web);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setSupportZoom(false);
        web.addJavascriptInterface(new ShareBridge(), "PaycheckShare");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                if (scheme == null || "file".equals(scheme)) {
                    return false;
                }
                if ("http".equals(scheme) || "https".equals(scheme) || "mailto".equals(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (ActivityNotFoundException ignored) {
                        return true;
                    }
                    return true;
                }
                return true;
            }

            @Override
            public void onPageStarted(WebView view, String url, android.graphics.Bitmap favicon) {
                view.evaluateJavascript("document.documentElement.classList.add('in-app')", null);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                view.evaluateJavascript("document.documentElement.classList.add('in-app')", null);
            }
        });
        web.loadUrl("file:///android_asset/www/index.html");

        FrameLayout adContainer = findViewById(R.id.ad_container);
        adView = new AdView(this);
        DisplayMetrics metrics = getResources().getDisplayMetrics();
        int adWidth = (int) (metrics.widthPixels / metrics.density);
        adView.setAdUnitId(BANNER_AD_UNIT);
        adView.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, adWidth));
        adContainer.addView(adView);
        MobileAds.initialize(this);
        adView.loadAd(new AdRequest.Builder().build());

        FrameLayout splash = findViewById(R.id.splash);
        splash.setOnClickListener(view -> dismissSplash());
        playSplash();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (!splashDismissed) {
                    dismissSplash();
                    return;
                }
                if (web.canGoBack()) {
                    web.goBack();
                    return;
                }
                setEnabled(false);
                getOnBackPressedDispatcher().onBackPressed();
            }
        });
    }

    private void playSplash() {
        TextureView texture = findViewById(R.id.splash_video);
        texture.setSurfaceTextureListener(new TextureView.SurfaceTextureListener() {
            @Override
            public void onSurfaceTextureAvailable(SurfaceTexture surface, int width, int height) {
                startSplash(new Surface(surface), texture);
            }

            @Override
            public void onSurfaceTextureSizeChanged(SurfaceTexture surface, int width, int height) {
                if (splashPlayer != null) {
                    scaleCenterCrop(texture, splashPlayer.getVideoWidth(), splashPlayer.getVideoHeight());
                }
            }

            @Override
            public boolean onSurfaceTextureDestroyed(SurfaceTexture surface) {
                return true;
            }

            @Override
            public void onSurfaceTextureUpdated(SurfaceTexture surface) {
            }
        });
        texture.postDelayed(this::dismissSplash, 6000);
    }

    private void startSplash(Surface surface, TextureView texture) {
        if (splashDismissed) {
            return;
        }
        MediaPlayer player = new MediaPlayer();
        splashPlayer = player;
        try {
            var descriptor = getResources().openRawResourceFd(R.raw.mado_splash);
            player.setDataSource(descriptor.getFileDescriptor(), descriptor.getStartOffset(), descriptor.getLength());
            descriptor.close();
            player.setSurface(surface);
            player.setOnPreparedListener(ready -> {
                if (splashDismissed) {
                    return;
                }
                scaleCenterCrop(texture, ready.getVideoWidth(), ready.getVideoHeight());
                ready.start();
            });
            player.setOnCompletionListener(done -> dismissSplash());
            player.setOnErrorListener((failed, what, extra) -> {
                dismissSplash();
                return true;
            });
            player.prepareAsync();
        } catch (IOException ignored) {
            dismissSplash();
        }
    }

    private void scaleCenterCrop(TextureView view, int videoWidth, int videoHeight) {
        float viewWidth = view.getWidth();
        float viewHeight = view.getHeight();
        if (videoWidth == 0 || videoHeight == 0 || viewWidth == 0 || viewHeight == 0) {
            return;
        }
        float scaleX = 1f;
        float scaleY = 1f;
        float viewRatio = viewWidth / viewHeight;
        float videoRatio = (float) videoWidth / (float) videoHeight;
        if (videoRatio > viewRatio) {
            scaleX = videoRatio / viewRatio;
        } else {
            scaleY = viewRatio / videoRatio;
        }
        Matrix matrix = new Matrix();
        matrix.setScale(scaleX, scaleY, viewWidth / 2f, viewHeight / 2f);
        view.setTransform(matrix);
    }

    private void dismissSplash() {
        if (splashDismissed) {
            return;
        }
        splashDismissed = true;
        FrameLayout splash = findViewById(R.id.splash);
        if (splash == null) {
            releaseSplash();
            return;
        }
        splash.animate().alpha(0f).setDuration(280).withEndAction(() -> {
            splash.setVisibility(View.GONE);
            releaseSplash();
        }).start();
    }

    private void releaseSplash() {
        if (splashPlayer != null) {
            splashPlayer.release();
            splashPlayer = null;
        }
    }

    private final class ShareBridge {
        @JavascriptInterface
        public void share(String title, String url) {
            runOnUiThread(() -> {
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType("text/plain");
                send.putExtra(Intent.EXTRA_SUBJECT, title);
                send.putExtra(Intent.EXTRA_TEXT, title + "\n" + url);
                startActivity(Intent.createChooser(send, "Share article"));
            });
        }
    }

    @Override
    protected void onPause() {
        if (adView != null) {
            adView.pause();
        }
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (adView != null) {
            adView.resume();
        }
    }

    @Override
    protected void onDestroy() {
        releaseSplash();
        if (adView != null) {
            adView.destroy();
        }
        if (web != null) {
            web.destroy();
        }
        super.onDestroy();
    }
}
