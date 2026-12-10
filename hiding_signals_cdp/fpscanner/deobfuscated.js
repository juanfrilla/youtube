function mW() {
  return navigator.webdriver;
}
function SW() {
  return navigator.userAgent;
}
function rW() {
  return navigator.platform;
}
const O = "ERROR";
const C = "INIT";
const h = "NA";
const K = "SKIPPED";
const l = "high";
const WW = "low";
const eW = "medium";
function w(o) {
  let k = 0;
  for (let t = 0, n = o.length; t < n; t++) {
    let r = o.charCodeAt(t);
    k = (k << 5) - k + r;
    k |= 0;
  }
  return k.toString(16).padStart(8, "0");
}
function T(o, W) {
  for (const c in o) {
    o[c] = W;
  }
}
function iW() {
  return navigator.buildID === "20181001000000";
}
function aW() {
  try {
    let W = false;
    const c = Error.prepareStackTrace;
    Error.prepareStackTrace = function () {
      W = true;
      return c;
    };
    const d = new Error("");
    console.log(d);
    return W;
  } catch {
    return O;
  }
}
function uW() {
  const d = {
    vendor: C,
    renderer: C,
  };
  const k = d;
  if (iW()) {
    T(k, h);
    return k;
  }
  try {
    var t = document.createElement("canvas");
    var n = t.getContext("webgl") || t.getContext("experimental-webgl");
    if (n.getSupportedExtensions().indexOf("WEBGL_debug_renderer_info") >= 0) {
      k.vendor = n.getParameter(
        n.getExtension("WEBGL_debug_renderer_info").UNMASKED_VENDOR_WEBGL,
      );
      k.renderer = n.getParameter(
        n.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL,
      );
    } else {
      T(k, h);
    }
  } catch {
    T(k, O);
  }
  return k;
}
function sW() {
  return "__pwInitScripts" in window || "__playwright__binding__" in window;
}
function RW() {
  return navigator.hardwareConcurrency || h;
}
function hW() {
  const c = [];
  ["E", "LN10", "LN2", "LOG10E", "LOG2E", "PI", "SQRT1_2", "SQRT2"].forEach(
    function (d) {
      try {
        c.push(Math[d]);
      } catch {
        c.push(-1);
      }
    },
  );
  [
    "tan",
    "sin",
    "exp",
    "atan",
    "acosh",
    "asinh",
    "atanh",
    "expm1",
    "log1p",
    "sinh",
  ].forEach(function (d) {
    try {
      c.push(Math[d](0.123456789));
    } catch {
      c.push(-1);
    }
  });
  if ("sumPrecise" in Math) {
    c.push(
      Math.sumPrecise([100000000000000000000, 0.1, -100000000000000000000]),
    );
  } else {
    c.push(-1);
  }
  return w(c.map(String).join(","));
}
function fW() {
  return navigator.deviceMemory || h;
}
function qW() {
  return eval.toString().length;
}
function GW() {
  const d = {
    timezone: C,
    localeLanguage: C,
  };
  const k = d;
  try {
    if (
      typeof Intl !== "undefined" &&
      typeof Intl.DateTimeFormat !== "undefined"
    ) {
      const t = Intl.DateTimeFormat().resolvedOptions();
      k.timezone = t.timeZone;
      k.localeLanguage = t.locale;
    } else {
      k.timezone = h;
      k.localeLanguage = h;
    }
  } catch {
    k.timezone = O;
    k.localeLanguage = O;
  }
  return k;
}
function PW() {
  return {
    width: window.screen.width,
    height: window.screen.height,
    pixelDepth: window.screen.pixelDepth,
    colorDepth: window.screen.colorDepth,
    availableWidth: window.screen.availWidth,
    availableHeight: window.screen.availHeight,
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    hasMultipleDisplays:
      typeof screen.isExtended !== "undefined" ? screen.isExtended : h,
  };
}
function QW() {
  const W = {
    languages: navigator.languages,
    language: navigator.language,
  };
  return W;
}
async function OW() {
  const c = {
    vendor: C,
    architecture: C,
    device: C,
    description: C,
  };
  const d = c;
  if ("gpu" in navigator) {
    try {
      const k = await navigator.gpu.requestAdapter();
      if (k) {
        d.vendor = k.info.vendor;
        d.architecture = k.info.architecture;
        d.device = k.info.device;
        d.description = k.info.description;
      }
    } catch {
      T(d, O);
    }
  } else {
    T(d, h);
  }
  return d;
}
function vW() {
  const d = [
    "__driver_evaluate",
    "__webdriver_evaluate",
    "__selenium_evaluate",
    "__fxdriver_evaluate",
    "__driver_unwrapped",
    "__webdriver_unwrapped",
    "__selenium_unwrapped",
    "__fxdriver_unwrapped",
    "_Selenium_IDE_Recorder",
    "_selenium",
    "calledSelenium",
    "$cdc_asdjflasutopfhvcZLmcfl_",
    "$chrome_asyncScriptInfo",
    "__$webdriverAsyncExecutor",
    "webdriver",
    "__webdriverFunc",
    "domAutomation",
    "domAutomationController",
    "__lastWatirAlert",
    "__lastWatirConfirm",
    "__lastWatirPrompt",
    "__webdriver_script_fn",
    "_WEBDRIVER_ELEM_CACHE",
  ];
  let k = false;
  for (let t = 0; t < d.length; t++) {
    if (d[t] in window) {
      k = true;
      break;
    }
  }
  k =
    k ||
    !!document.__webdriver_script_fn ||
    !!window.domAutomation ||
    !!window.domAutomationController;
  return k;
}
function xW() {
  try {
    const d = "webdriver";
    const k = window.navigator;
    if (!k[d] && !k.hasOwnProperty(d)) {
      k[d] = 1;
      const t = k[d] === 1;
      delete k[d];
      return t;
    }
    return true;
  } catch {
    return false;
  }
}
async function JW() {
  const c = {
    architecture: C,
    bitness: C,
    brands: C,
    mobile: C,
    model: C,
    platform: C,
    platformVersion: C,
    uaFullVersion: C,
  };
  const d = window.navigator;
  const k = c;
  if ("userAgentData" in d) {
    try {
      const t = await d.userAgentData.getHighEntropyValues([
        "architecture",
        "bitness",
        "brands",
        "mobile",
        "model",
        "platform",
        "platformVersion",
        "uaFullVersion",
      ]);
      k.architecture = t.architecture;
      k.bitness = t.bitness;
      k.brands = t.brands;
      k.mobile = t.mobile;
      k.model = t.model;
      k.platform = t.platform;
      k.platformVersion = t.platformVersion;
      k.uaFullVersion = t.uaFullVersion;
    } catch {
      T(k, O);
    }
  } else {
    T(k, h);
  }
  return k;
}
function TW() {
  if (!navigator.plugins) {
    return false;
  }
  const d =
    typeof navigator.plugins.toString == "function"
      ? navigator.plugins.toString()
      : navigator.plugins.constructor &&
          typeof navigator.plugins.constructor.toString == "function"
        ? navigator.plugins.constructor.toString()
        : typeof navigator.plugins;
  return (
    d === "[object PluginArray]" ||
    d === "[object MSPluginsCollection]" ||
    d === "[object HTMLPluginsCollection]"
  );
}
function VW() {
  if (!navigator.plugins) {
    return h;
  }
  const W = [];
  for (let c = 0; c < navigator.plugins.length; c++) {
    W.push(navigator.plugins[c].name);
  }
  return w(W.join(","));
}
function lW() {
  if (navigator.plugins) {
    return navigator.plugins.length;
  } else {
    return h;
  }
}
function pW() {
  if (!navigator.plugins) {
    return h;
  }
  try {
    return navigator.plugins[0] === navigator.plugins[0][0].enabledPlugin;
  } catch {
    return O;
  }
}
function IW() {
  if (!navigator.plugins) {
    return h;
  }
  try {
    return navigator.plugins.item(4294967296) !== navigator.plugins[0];
    _0x485e58(_0x2cfd88, _0x1a69f6);
  } catch {
    return O;
  }
}
function wW() {
  const W = {
    isValidPluginArray: C,
    pluginCount: C,
    pluginNamesHash: C,
    pluginConsistency1: C,
    pluginOverflow: C,
  };
  const c = W;
  try {
    c.isValidPluginArray = TW();
    c.pluginCount = lW();
    c.pluginNamesHash = VW();
    c.pluginConsistency1 = pW();
    c.pluginOverflow = IW();
  } catch {
    T(c, O);
  }
  return c;
}
async function NW() {
  return new Promise(async function (c) {
    {
      var n = {
        audiooutput: 0,
        audioinput: 0,
        videoinput: 0,
      };
      if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
        const S = await navigator.mediaDevices.enumerateDevices();
        if (typeof S !== "undefined") {
          for (var r = 0; r < S.length; r++) {
            var a = S[r].kind;
            n[a] = n[a] + 1;
          }
          const e = {
            speakers: n.audiooutput,
            microphones: n.audioinput,
            webcams: n.videoinput,
          };
          return c(e);
        }
        T(n, h);
        return c(n);
      }
      T(n, h);
      return c(n);
    }
  });
}
function jW() {
  const d = {
    webdriver: C,
    userAgent: C,
    platform: C,
    memory: C,
    cpuCount: C,
    language: C,
  };
  const k = d;
  const t = document.createElement("iframe");
  let n = false;
  try {
    t.style.display = "none";
    t.src = "about:blank";
    document.body.appendChild(t);
    n = true;
    const r = t.contentWindow?.navigator;
    k.webdriver = r.webdriver ?? false;
    k.userAgent = r.userAgent ?? h;
    k.platform = r.platform ?? h;
    k.memory = r.deviceMemory ?? h;
    k.cpuCount = r.hardwareConcurrency ?? h;
    k.language = r.language ?? h;
  } catch {
    T(k, O);
  } finally {
    if (n) {
      try {
        document.body.removeChild(t);
      } catch {}
    }
  }
  return k;
}
async function zW() {
  return new Promise((W) => {
    const k = {
      vendor: C,
      renderer: C,
      userAgent: C,
      language: C,
      platform: C,
      memory: C,
      cpuCount: C,
    };
    const t = k;
    let n = null;
    let r = null;
    let a = null;
    const u = () => {
      if (a) {
        clearTimeout(a);
      }
      if (n) {
        n.terminate();
      }
      if (r) {
        URL.revokeObjectURL(r);
      }
    };
    try {
      const e =
        "var fingerprintWorker = {\n                userAgent: 'NA',\n                language: 'NA',\n                cpuCount: 'NA',\n                platform: 'NA',\n                memory: 'NA',\n                vendor: 'NA',\n                renderer: 'NA'\n            };\n            try {\n                fingerprintWorker.userAgent = navigator.userAgent;\n                fingerprintWorker.language = navigator.language;\n                fingerprintWorker.cpuCount = navigator.hardwareConcurrency;\n                fingerprintWorker.platform = navigator.platform;\n                if (typeof navigator.deviceMemory !== 'undefined') {\n                    fingerprintWorker.memory = navigator.deviceMemory;\n                }\n\n                try {\n                    if (typeof OffscreenCanvas === 'undefined') {\n                        fingerprintWorker.vendor = 'NA';\n                        fingerprintWorker.renderer = 'NA';\n                    } else {\n                        var canvas = new OffscreenCanvas(1, 1);\n                        var gl = canvas.getContext('webgl');\n                        var isFirefox = navigator.userAgent.indexOf('Firefox') !== -1;\n                        if (gl && !isFirefox) {\n                            var glExt = gl.getExtension('WEBGL_debug_renderer_info');\n                            if (glExt) {\n                                fingerprintWorker.vendor = gl.getParameter(glExt.UNMASKED_VENDOR_WEBGL);\n                                fingerprintWorker.renderer = gl.getParameter(glExt.UNMASKED_RENDERER_WEBGL);\n                            } else {\n                                fingerprintWorker.vendor = 'NA';\n                                fingerprintWorker.renderer = 'NA';\n                            }\n                        } else {\n                            fingerprintWorker.vendor = 'NA';\n                            fingerprintWorker.renderer = 'NA';\n                        }\n                    }\n                } catch (_) {\n                    fingerprintWorker.vendor = 'ERROR';\n                    fingerprintWorker.renderer = 'ERROR';\n                }\n                self.postMessage(fingerprintWorker);\n            } catch (e) {\n                self.postMessage(fingerprintWorker);\n            }";
      const R = new Blob([e], {
        type: "application/javascript",
      });
      r = URL.createObjectURL(R);
      n = new Worker(r);
      a = window.setTimeout(() => {
        u();
        T(t, O);
        W(t);
      }, 2000);
      n.onmessage = function (s) {
        try {
          const f = (v) => (typeof v === "undefined" ? h : v);
          t.vendor = f(s.data.vendor);
          t.renderer = f(s.data.renderer);
          t.userAgent = f(s.data.userAgent);
          t.language = f(s.data.language);
          t.platform = f(s.data.platform);
          t.memory = f(s.data.memory);
          t.cpuCount = f(s.data.cpuCount);
        } catch {
          T(t, O);
        } finally {
          u();
          W(t);
        }
      };
      n.onerror = function () {
        u();
        T(t, O);
        W(t);
      };
    } catch {
      u();
      T(t, O);
      W(t);
    }
  });
}
function HW() {
  const W = {
    toSourceError: C,
    hasToSource: false,
  };
  const c = W;
  try {
    null.usdfsh;
  } catch (d) {
    c.toSourceError = d.toString();
  }
  try {
    throw "xyz";
  } catch (d) {
    try {
      d.toSource();
      c.hasToSource = true;
    } catch {
      c.hasToSource = false;
    }
  }
  return c;
}
const oW = [
  'audio/mp4; codecs="mp4a.40.2"',
  "audio/mpeg;",
  'audio/webm; codecs="vorbis"',
  'audio/ogg; codecs="vorbis"',
  'audio/wav; codecs="1"',
  'audio/ogg; codecs="speex"',
  'audio/ogg; codecs="flac"',
  'audio/3gpp; codecs="samr"',
];
const cW = [
  'video/mp4; codecs="avc1.42E01E, mp4a.40.2"',
  'video/mp4; codecs="avc1.42E01E"',
  'video/mp4; codecs="avc1.58A01E"',
  'video/mp4; codecs="avc1.4D401E"',
  'video/mp4; codecs="avc1.64001E"',
  'video/mp4; codecs="mp4v.20.8"',
  'video/mp4; codecs="mp4v.20.240"',
  'video/webm; codecs="vp8"',
  'video/ogg; codecs="theora"',
  'video/ogg; codecs="dirac"',
  'video/3gpp; codecs="mp4v.20.8"',
  'video/x-matroska; codecs="theora"',
];
function dW(o, W) {
  const d = {};
  try {
    const k = document.createElement(W);
    for (const t of o) {
      try {
        d[t] = k.canPlayType(t) || null;
      } catch {
        d[t] = null;
      }
    }
  } catch {
    for (const k of o) {
      d[k] = null;
    }
  }
  return d;
}
function kW(o) {
  const k = {};
  const t = window.MediaSource;
  if (!t || typeof t.isTypeSupported != "function") {
    for (const n of o) {
      k[n] = null;
    }
    return k;
  }
  for (const n of o) {
    try {
      k[n] = t.isTypeSupported(n);
    } catch {
      k[n] = null;
    }
  }
  return k;
}
function tW(o) {
  try {
    const c = window.RTCRtpReceiver;
    if (c && typeof c.getCapabilities == "function") {
      const d = c.getCapabilities(o);
      return w(JSON.stringify(d));
    }
    return h;
  } catch {
    return O;
  }
}
function yW() {
  const c = {
    audioCanPlayTypeHash: h,
    videoCanPlayTypeHash: h,
    audioMediaSourceHash: h,
    videoMediaSourceHash: h,
    rtcAudioCapabilitiesHash: h,
    rtcVideoCapabilitiesHash: h,
    hasMediaSource: false,
  };
  const d = c;
  try {
    d.hasMediaSource = !!window.MediaSource;
    const k = dW(oW, "audio");
    const t = dW(cW, "video");
    d.audioCanPlayTypeHash = w(JSON.stringify(k));
    d.videoCanPlayTypeHash = w(JSON.stringify(t));
    const n = kW(oW);
    const r = kW(cW);
    d.audioMediaSourceHash = w(JSON.stringify(n));
    d.videoMediaSourceHash = w(JSON.stringify(r));
    d.rtcAudioCapabilitiesHash = tW("audio");
    d.rtcVideoCapabilitiesHash = tW("video");
  } catch {
    T(d, O);
  }
  return d;
}
async function KW() {
  return new Promise((W) => {
    try {
      const t = new Image();
      const n = document.createElement("canvas").getContext("2d");
      t.onload = () => {
        n.drawImage(t, 0, 0);
        W(n.getImageData(0, 0, 1, 1).data.filter((a) => a === 0).length != 4);
      };
      t.onerror = () => {
        W(O);
      };
      t.src =
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVQYV2NgAAIAAAUAAarVyFEAAAAASUVORK5CYII=";
    } catch {
      W(O);
    }
  });
}
function bW() {
  var d = document.createElement("canvas");
  d.width = 400;
  d.height = 200;
  d.style.display = "inline";
  var k = d.getContext("2d");
  try {
    k.rect(0, 0, 10, 10);
    k.rect(2, 2, 6, 6);
    k.textBaseline = "alphabetic";
    k.fillStyle = "#f60";
    k.fillRect(125, 1, 62, 20);
    k.fillStyle = "#069";
    k.font = "11pt no-real-font-123";
    k.fillText("Cwm fjordbank glyphs vext quiz, 😃", 2, 15);
    k.fillStyle = "rgba(102, 204, 0, 0.2)";
    k.font = "18pt Arial";
    k.fillText("Cwm fjordbank glyphs vext quiz, 😃", 4, 45);
    k.globalCompositeOperation = "multiply";
    k.fillStyle = "rgb(255,0,255)";
    k.beginPath();
    k.arc(50, 50, 50, 0, Math.PI * 2, true);
    k.closePath();
    k.fill();
    k.fillStyle = "rgb(0,255,255)";
    k.beginPath();
    k.arc(100, 50, 50, 0, Math.PI * 2, true);
    k.closePath();
    k.fill();
    k.fillStyle = "rgb(255,255,0)";
    k.beginPath();
    k.arc(75, 100, 50, 0, Math.PI * 2, true);
    k.closePath();
    k.fill();
    k.fillStyle = "rgb(255,0,255)";
    k.arc(75, 75, 75, 0, Math.PI * 2, true);
    k.arc(75, 75, 25, 0, Math.PI * 2, true);
    k.fill("evenodd");
    return w(d.toDataURL());
  } catch {
    return O;
  }
}
async function BW() {
  const W = {
    hasModifiedCanvas: C,
    canvasFingerprint: C,
  };
  const c = W;
  c.hasModifiedCanvas = await KW();
  c.canvasFingerprint = bW();
  return c;
}
function FW() {
  const d = [
    "deviceMemory",
    "hardwareConcurrency",
    "language",
    "languages",
    "platform",
  ];
  const k = [];
  for (const t of d) {
    const n = Object.getOwnPropertyDescriptor(
      Object.getPrototypeOf(navigator),
      t,
    );
    if (n && n.value) {
      k.push("1");
    } else {
      k.push("0");
    }
  }
  return k.join("");
}
function LW() {
  return Math.random().toString(36).substring(2, 15);
}
function MW() {
  return new Date().getTime();
}
function gW() {
  return window.location.href;
}
function nW(o, W) {
  const t = o.signals;
  if (W === "iframe") {
    return (
      t.contexts.iframe.webdriver !== t.automation.webdriver ||
      t.contexts.iframe.userAgent !== t.browser.userAgent ||
      t.contexts.iframe.platform !== t.device.platform ||
      t.contexts.iframe.memory !== t.device.memory ||
      t.contexts.iframe.cpuCount !== t.device.cpuCount
    );
  } else {
    return (
      t.contexts.webWorker.webdriver !== t.automation.webdriver ||
      t.contexts.webWorker.userAgent !== t.browser.userAgent ||
      t.contexts.webWorker.platform !== t.device.platform ||
      t.contexts.webWorker.memory !== t.device.memory ||
      t.contexts.webWorker.cpuCount !== t.device.cpuCount
    );
  }
}
function ZW() {
  const d = {
    bitmask: C,
    extensions: [],
  };
  const k = d;
  const t = document.body.hasAttribute("data-gr-ext-installed");
  const n = typeof window.ethereum !== "undefined";
  const r = document.getElementById("coupon-birds-drop-div") !== null;
  const a = document.querySelector("deepl-input-controller") !== null;
  const u = document.getElementById("monica-content-root") !== null;
  const S = document.querySelector("chatgpt-sidebar") !== null;
  const e = typeof window.__REQUESTLY__ !== "undefined";
  const R =
    Array.from(document.querySelectorAll("*")).filter((s) =>
      s.tagName.toLowerCase().startsWith("veepn-"),
    ).length > 0;
  k.bitmask = [
    t ? "1" : "0",
    n ? "1" : "0",
    r ? "1" : "0",
    a ? "1" : "0",
    u ? "1" : "0",
    S ? "1" : "0",
    e ? "1" : "0",
    R ? "1" : "0",
  ].join("");
  if (t) {
    k.extensions.push("grammarly");
  }
  if (n) {
    k.extensions.push("metamask");
  }
  if (r) {
    k.extensions.push("coupon-birds");
  }
  if (a) {
    k.extensions.push("deepl");
  }
  if (u) {
    k.extensions.push("monica-ai");
  }
  if (S) {
    k.extensions.push("sider-ai");
  }
  if (e) {
    k.extensions.push("requestly");
  }
  if (R) {
    k.extensions.push("veepn");
  }
  return k;
}
function q(o) {
  try {
    return o();
  } catch {
    return false;
  }
}
function DW() {
  const c = {
    bitmask: C,
    chrome: q(() => "chrome" in window),
    brave: q(() => "brave" in navigator),
    applePaySupport: q(() => "ApplePaySetup" in window),
    opera: q(
      () =>
        typeof window.opr !== "undefined" ||
        typeof window.onoperadetachedviewchange == "object",
    ),
    serial: q(() => window.navigator.serial !== undefined),
    attachShadow: q(() => !!Element.prototype.attachShadow),
    caches: q(() => !!window.caches),
    webAssembly: q(
      () => !!window.WebAssembly && !!window.WebAssembly.instantiate,
    ),
    buffer: q(() => "Buffer" in window),
    showModalDialog: q(() => "showModalDialog" in window),
    safari: q(() => "safari" in window),
    webkitPrefixedFunction: q(() => "webkitCancelAnimationFrame" in window),
    mozPrefixedFunction: q(() => "mozGetUserMedia" in navigator),
    usb: q(() => typeof window.USB == "function"),
    browserCapture: q(
      () => typeof window.BrowserCaptureMediaStreamTrack == "function",
    ),
    paymentRequestUpdateEvent: q(
      () => typeof window.PaymentRequestUpdateEvent == "function",
    ),
    pressureObserver: q(() => typeof window.PressureObserver == "function"),
    audioSession: q(() => "audioSession" in navigator),
    selectAudioOutput: q(
      () =>
        typeof navigator !== "undefined" &&
        typeof navigator.mediaDevices !== "undefined" &&
        typeof navigator.mediaDevices.selectAudioOutput == "function",
    ),
    barcodeDetector: q(() => "BarcodeDetector" in window),
    battery: q(() => "getBattery" in navigator),
    devicePosture: q(() => "DevicePosture" in window),
    documentPictureInPicture: q(() => "documentPictureInPicture" in window),
    eyeDropper: q(() => "EyeDropper" in window),
    editContext: q(() => "EditContext" in window),
    fencedFrame: q(() => "FencedFrameConfig" in window),
    sanitizer: q(() => "Sanitizer" in window),
    otpCredential: q(() => "OTPCredential" in window),
    sumPrecise: q(() => "sumPrecise" in Math),
  };
  const d = Object.keys(c)
    .filter((k) => k !== "bitmask")
    .map((k) => (c[k] ? "1" : "0"))
    .join("");
  c.bitmask = d;
  return c;
}
function EW() {
  const d = {
    prefersColorScheme: C,
    prefersReducedMotion: C,
    prefersReducedTransparency: C,
    colorGamut: C,
    pointer: C,
    anyPointer: C,
    hover: C,
    anyHover: C,
    colorDepth: C,
  };
  const k = d;
  try {
    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      k.prefersColorScheme = "dark";
    } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      k.prefersColorScheme = "light";
    } else {
      k.prefersColorScheme = null;
    }
    k.prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    k.prefersReducedTransparency = window.matchMedia(
      "(prefers-reduced-transparency: reduce)",
    ).matches;
    if (window.matchMedia("(color-gamut: rec2020)").matches) {
      k.colorGamut = "rec2020";
    } else if (window.matchMedia("(color-gamut: p3)").matches) {
      k.colorGamut = "p3";
    } else if (window.matchMedia("(color-gamut: srgb)").matches) {
      k.colorGamut = "srgb";
    } else {
      k.colorGamut = null;
    }
    if (window.matchMedia("(pointer: fine)").matches) {
      k.pointer = "fine";
    } else if (window.matchMedia("(pointer: coarse)").matches) {
      k.pointer = "coarse";
    } else if (window.matchMedia("(pointer: none)").matches) {
      k.pointer = "none";
    } else {
      k.pointer = null;
    }
    if (window.matchMedia("(any-pointer: fine)").matches) {
      k.anyPointer = "fine";
    } else if (window.matchMedia("(any-pointer: coarse)").matches) {
      k.anyPointer = "coarse";
    } else if (window.matchMedia("(any-pointer: none)").matches) {
      k.anyPointer = "none";
    } else {
      k.anyPointer = null;
    }
    k.hover = window.matchMedia("(hover: hover)").matches;
    k.anyHover = window.matchMedia("(any-hover: hover)").matches;
    let t = 0;
    for (let n = 0; n <= 16; n++) {
      if (window.matchMedia("(color: " + n + ")").matches) {
        t = n;
      }
    }
    k.colorDepth = t;
  } catch {
    T(k, O);
  }
  return k;
}
async function UW() {
  const c = {
    layout: C,
    layoutSize: C,
  };
  const d = c;
  if (
    "keyboard" in navigator &&
    typeof navigator.keyboard.getLayoutMap !== "undefined"
  ) {
    try {
      const k = await navigator.keyboard.getLayoutMap();
      d.layout = Array.from(k.entries())
        .map(([t, n]) => t + "," + n)
        .join(" ");
      d.layoutSize = k.size;
    } catch {
      T(d, O);
    }
  } else {
    T(d, h);
  }
  return d;
}
function AW() {
  return typeof window.opr !== "undefined";
}
async function XW() {
  const c = {
    summarizerAvailability: C,
    summarizerLanguageAvailability: C,
  };
  const d = c;
  if ("Summarizer" in window && !AW()) {
    try {
      const k = {
        expectedInputLanguages: [navigator.language],
      };
      d.summarizerAvailability = await window.Summarizer.availability();
      d.summarizerLanguageAvailability =
        await window.Summarizer.availability(k);
    } catch {
      T(d, O);
    }
  } else {
    T(d, h);
  }
  return d;
}
function YW(o) {
  const k = o.signals.device.screenResolution;
  return (
    (k.width === 800 && k.height === 600) ||
    (k.availableWidth === 800 && k.availableHeight === 600) ||
    (k.innerWidth === 800 && k.innerHeight === 600)
  );
}
function $W(o) {
  return o.signals.automation.webdriver === true;
}
function _W(o) {
  return !!o.signals.automation.selenium;
}
function Wo(o) {
  const c = {
    SUiUE: function (d, k) {
      return d === k;
    },
  };
  return c.SUiUE(o.signals.automation.cdp, true);
}
function oo(o) {
  return o.signals.automation.playwright === true;
}
function co(o) {
  return (
    typeof o.signals.device.memory == "number" &&
    (o.signals.device.memory > 32 || o.signals.device.memory < 0.25)
  );
}
function ko(o) {
  return (
    typeof o.signals.device.cpuCount == "number" &&
    o.signals.device.cpuCount > 70
  );
}
function to(o) {
  return (
    o.includes("Android") ||
    o.includes("iPhone") ||
    o.includes("iPod") ||
    o.includes("iPad")
  );
}
function no(o) {
  const c = o.signals.browser.userAgent;
  return (
    typeof c == "string" &&
    !!c.includes("Chrome") &&
    !to(c) &&
    o.signals.browser.features.chrome === false
  );
}
function Co(o) {
  return o.signals.contexts.iframe.webdriver === true;
}
function mo(o) {
  return o.signals.contexts.webWorker.webdriver === true;
}
function E(o) {
  return (
    typeof o != "string" ||
    o.length === 0 ||
    o === h ||
    o === O ||
    o === K ||
    o === C
  );
}
function So(o) {
  const c = o.signals.contexts.webWorker;
  const d = o.signals.graphics.webGL;
  return (
    !E(d.vendor) &&
    !E(d.renderer) &&
    !E(c.vendor) &&
    !E(c.renderer) &&
    (c.vendor !== d.vendor || c.renderer !== d.renderer)
  );
}
function ro(o, W) {
  if (o.includes("iPad") === W.includes("iPad")) {
    return false;
  }
  const k = (t) => t === "MacIntel" || t === "MacPPC";
  return k(o) || k(W);
}
function eo(o) {
  if (
    o.signals.contexts.webWorker.platform === h ||
    o.signals.contexts.webWorker.platform === O ||
    o.signals.contexts.webWorker.platform === K
  ) {
    return false;
  }
  const k = o.signals.device.platform;
  const t = o.signals.contexts.webWorker.platform;
  return k !== t && !ro(k, t);
}
function io(o) {
  return (
    o.signals.contexts.iframe.platform !== h &&
    o.signals.contexts.iframe.platform !== O &&
    o.signals.device.platform !== o.signals.contexts.iframe.platform
  );
}
function ao(o) {
  const c = {
    lfhZL: function (d, k) {
      return d === k;
    },
  };
  return c.lfhZL(o.signals.automation.webdriverWritable, true);
}
function uo(o) {
  return o.signals.graphics.webGL.renderer.includes("SwiftShader");
}
function so(o) {
  return o.signals.locale.internationalization.timezone === "UTC";
}
function Ro(o) {
  const c = o.signals.locale.languages.languages;
  const d = o.signals.locale.languages.language;
  return !!d && !!c && !!Array.isArray(c) && !!(c.length > 0) && c[0] !== d;
}
function ho(o) {
  return (
    (!!o.signals.browser.features.chrome && o.signals.browser.etsl !== 33) ||
    (!!o.signals.browser.features.safari && o.signals.browser.etsl !== 37) ||
    (!!o.signals.browser.userAgent.includes("Firefox") &&
      o.signals.browser.etsl !== 37)
  );
}
function fo(o) {
  return [
    o.signals.browser.userAgent,
    o.signals.contexts.iframe.userAgent,
    o.signals.contexts.webWorker.userAgent,
  ].some((c) => /bot|headless/i.test(c.toLowerCase()));
}
function qo(o) {
  const k = o.signals.graphics.webgpu;
  const t = o.signals.graphics.webGL;
  const n = o.signals.browser.userAgent;
  return (
    ((!!t.vendor.includes("Apple") || !!t.renderer.includes("Apple")) &&
      !n.includes("Mac")) ||
    (!!k.vendor.includes("apple") && !n.includes("Mac")) ||
    (!!k.vendor.includes("apple") && !t.renderer.includes("Apple"))
  );
}
function Go(o) {
  const k = o.signals.device.platform;
  const t = o.signals.browser.userAgent;
  const n = o.signals.browser.highEntropyValues.platform;
  return (
    (!!t.includes("Mac") && (!!k.includes("Win") || !!k.includes("Linux"))) ||
    (!!t.includes("Windows") &&
      (!!k.includes("Mac") || !!k.includes("Linux"))) ||
    (!!t.includes("Linux") && (!!k.includes("Mac") || !!k.includes("Win"))) ||
    (n !== O &&
      n !== h &&
      ((!!n.includes("Mac") &&
        (!!k.includes("Win") || !!k.includes("Linux"))) ||
        (!!n.includes("Windows") &&
          (!!k.includes("Mac") || !!k.includes("Linux"))) ||
        (!!n.includes("Linux") &&
          (!!k.includes("Mac") || !!k.includes("Win")))))
  );
}
async function Po(o, W) {
  const k = new TextEncoder().encode(W);
  const t = new TextEncoder().encode(o);
  const n = new Uint8Array(t.length);
  for (let a = 0; a < t.length; a++) {
    n[a] = t[a] ^ k[a % k.length];
  }
  const r = String.fromCharCode(...n);
  return btoa(r);
}
const CW = {
  encrypt: true,
};
class Qo {
  constructor() {
    const k = {
      webdriver: C,
      webdriverWritable: C,
      selenium: C,
      cdp: C,
      playwright: C,
      navigatorPropertyDescriptors: C,
    };
    const t = {
      cpuCount: C,
      memory: C,
      platform: C,
      screenResolution: {},
      multimediaDevices: {},
      mediaQueries: {},
      keyboard: {},
    };
    t.screenResolution.width = C;
    t.screenResolution.height = C;
    t.screenResolution.pixelDepth = C;
    t.screenResolution.colorDepth = C;
    t.screenResolution.availableWidth = C;
    t.screenResolution.availableHeight = C;
    t.screenResolution.innerWidth = C;
    t.screenResolution.innerHeight = C;
    t.screenResolution.hasMultipleDisplays = C;
    t.multimediaDevices.speakers = C;
    t.multimediaDevices.microphones = C;
    t.multimediaDevices.webcams = C;
    t.mediaQueries.prefersColorScheme = C;
    t.mediaQueries.prefersReducedMotion = C;
    t.mediaQueries.prefersReducedTransparency = C;
    t.mediaQueries.colorGamut = C;
    t.mediaQueries.pointer = C;
    t.mediaQueries.anyPointer = C;
    t.mediaQueries.hover = C;
    t.mediaQueries.anyHover = C;
    t.mediaQueries.colorDepth = C;
    t.keyboard.layout = C;
    t.keyboard.layoutSize = C;
    const n = {
      userAgent: C,
      features: {},
      plugins: {},
      extensions: {},
      highEntropyValues: {},
      etsl: C,
      maths: C,
      toSourceError: {},
      ai: {},
    };
    n.features.bitmask = C;
    n.features.chrome = C;
    n.features.brave = C;
    n.features.applePaySupport = C;
    n.features.opera = C;
    n.features.serial = C;
    n.features.attachShadow = C;
    n.features.caches = C;
    n.features.webAssembly = C;
    n.features.buffer = C;
    n.features.showModalDialog = C;
    n.features.safari = C;
    n.features.webkitPrefixedFunction = C;
    n.features.mozPrefixedFunction = C;
    n.features.usb = C;
    n.features.browserCapture = C;
    n.features.paymentRequestUpdateEvent = C;
    n.features.pressureObserver = C;
    n.features.audioSession = C;
    n.features.selectAudioOutput = C;
    n.features.barcodeDetector = C;
    n.features.battery = C;
    n.features.devicePosture = C;
    n.features.documentPictureInPicture = C;
    n.features.eyeDropper = C;
    n.features.editContext = C;
    n.features.fencedFrame = C;
    n.features.sanitizer = C;
    n.features.otpCredential = C;
    n.plugins.isValidPluginArray = C;
    n.plugins.pluginCount = C;
    n.plugins.pluginNamesHash = C;
    n.plugins.pluginConsistency1 = C;
    n.plugins.pluginOverflow = C;
    n.extensions.bitmask = C;
    n.extensions.extensions = C;
    n.highEntropyValues.architecture = C;
    n.highEntropyValues.bitness = C;
    n.highEntropyValues.brands = C;
    n.highEntropyValues.mobile = C;
    n.highEntropyValues.model = C;
    n.highEntropyValues.platform = C;
    n.highEntropyValues.platformVersion = C;
    n.highEntropyValues.uaFullVersion = C;
    n.toSourceError.toSourceError = C;
    n.toSourceError.hasToSource = C;
    n.ai.summarizerAvailability = C;
    n.ai.summarizerLanguageAvailability = C;
    const r = {
      vendor: C,
      renderer: C,
    };
    const a = {
      vendor: C,
      architecture: C,
      device: C,
      description: C,
    };
    const u = {
      hasModifiedCanvas: C,
      canvasFingerprint: C,
    };
    const S = {
      webGL: r,
      webgpu: a,
      canvas: u,
    };
    const e = {
      audioCanPlayTypeHash: C,
      videoCanPlayTypeHash: C,
      audioMediaSourceHash: C,
      videoMediaSourceHash: C,
      rtcAudioCapabilitiesHash: C,
      rtcVideoCapabilitiesHash: C,
      hasMediaSource: C,
    };
    const R = {
      timezone: C,
      localeLanguage: C,
    };
    const s = {
      languages: C,
      language: C,
    };
    const i = {
      internationalization: R,
      languages: s,
    };
    const f = {
      webdriver: C,
      userAgent: C,
      platform: C,
      memory: C,
      cpuCount: C,
      language: C,
    };
    const v = {
      webdriver: C,
      userAgent: C,
      platform: C,
      memory: C,
      cpuCount: C,
      language: C,
      vendor: C,
      renderer: C,
    };
    const x = {
      iframe: f,
      webWorker: v,
    };
    const G = {
      automation: k,
      device: t,
      browser: n,
      graphics: S,
      codecs: e,
      locale: i,
      contexts: x,
    };
    const Q = {
      detected: false,
    };
    Q.severity = "medium";
    const J = {
      headlessChromeScreenResolution: {
        detected: false,
        severity: "high",
      },
      hasWebdriver: {
        detected: false,
        severity: "high",
      },
      hasWebdriverWritable: {
        detected: false,
        severity: "high",
      },
      hasSeleniumProperty: {
        detected: false,
        severity: "high",
      },
      hasCDP: {
        detected: false,
        severity: "high",
      },
      hasPlaywright: {
        detected: false,
        severity: "high",
      },
      hasImpossibleDeviceMemory: {
        detected: false,
        severity: "high",
      },
      hasHighCPUCount: {
        detected: false,
        severity: "high",
      },
      hasMissingChromeObject: {
        detected: false,
        severity: "high",
      },
      hasWebdriverIframe: {
        detected: false,
        severity: "high",
      },
      hasWebdriverWorker: {
        detected: false,
        severity: "high",
      },
      hasMismatchWebGLInWorker: {
        detected: false,
        severity: "high",
      },
      hasMismatchPlatformIframe: {
        detected: false,
        severity: "high",
      },
      hasMismatchPlatformWorker: {
        detected: false,
        severity: "high",
      },
      hasSwiftshaderRenderer: {
        detected: false,
        severity: "low",
      },
      hasUTCTimezone: Q,
      hasMismatchLanguages: {
        detected: false,
        severity: "low",
      },
      hasInconsistentEtsl: {
        detected: false,
        severity: "high",
      },
      hasBotUserAgent: {
        detected: false,
        severity: "high",
      },
      hasGPUMismatch: {
        detected: false,
        severity: "high",
      },
      hasPlatformMismatch: {
        detected: false,
        severity: "high",
      },
    };
    const B = {
      signals: G,
      fsid: C,
      nonce: C,
      time: C,
      url: C,
      fastBotDetection: false,
      fastBotDetectionDetails: J,
    };
    this.fingerprint = B;
  }
  async collectSignal(W) {
    try {
      return "hzioh" === "hzioh" && (await W());
    } catch {
      return O;
    }
  }
  generateFingerprintScannerId() {
    try {
      const d = this.fingerprint.signals;
      const k = this.fingerprint.fastBotDetectionDetails;
      const t = "FS1";
      const n = [
        k.headlessChromeScreenResolution.detected,
        k.hasWebdriver.detected,
        k.hasWebdriverWritable.detected,
        k.hasSeleniumProperty.detected,
        k.hasCDP.detected,
        k.hasPlaywright.detected,
        k.hasImpossibleDeviceMemory.detected,
        k.hasHighCPUCount.detected,
        k.hasMissingChromeObject.detected,
        k.hasWebdriverIframe.detected,
        k.hasWebdriverWorker.detected,
        k.hasMismatchWebGLInWorker.detected,
        k.hasMismatchPlatformIframe.detected,
        k.hasMismatchPlatformWorker.detected,
        k.hasSwiftshaderRenderer.detected,
        k.hasUTCTimezone.detected,
        k.hasMismatchLanguages.detected,
        k.hasInconsistentEtsl.detected,
        k.hasBotUserAgent.detected,
        k.hasGPUMismatch.detected,
        k.hasPlatformMismatch.detected,
      ]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const r = [
        d.automation.webdriver === true,
        d.automation.webdriverWritable === true,
        d.automation.selenium === true,
        d.automation.cdp === true,
        d.automation.playwright === true,
      ]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const a =
        r +
        "h" +
        w(String(d.automation.navigatorPropertyDescriptors)).slice(0, 4);
      const u =
        typeof d.device.screenResolution.width == "number"
          ? d.device.screenResolution.width
          : 0;
      const S =
        typeof d.device.screenResolution.height == "number"
          ? d.device.screenResolution.height
          : 0;
      const e =
        typeof d.device.cpuCount == "number"
          ? String(d.device.cpuCount).padStart(2, "0")
          : "00";
      const R =
        typeof d.device.memory == "number"
          ? String(Math.round(d.device.memory)).padStart(2, "0")
          : "00";
      const s = [
        d.device.screenResolution.hasMultipleDisplays === true,
        d.device.mediaQueries.prefersReducedMotion === true,
        d.device.mediaQueries.prefersReducedTransparency === true,
        d.device.mediaQueries.hover === true,
        d.device.mediaQueries.anyHover === true,
      ]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const i = [
        d.device.platform,
        d.device.screenResolution.pixelDepth,
        d.device.screenResolution.colorDepth,
        d.device.multimediaDevices.speakers,
        d.device.multimediaDevices.microphones,
        d.device.multimediaDevices.webcams,
        d.device.mediaQueries.prefersColorScheme,
        d.device.mediaQueries.colorGamut,
        d.device.mediaQueries.pointer,
        d.device.mediaQueries.anyPointer,
        d.device.mediaQueries.colorDepth,
        d.device.keyboard.layout,
        d.device.keyboard.layoutSize,
      ]
        .map((Q) => String(Q))
        .join("|");
      const f =
        u + "x" + S + "c" + e + "m" + R + "b" + s + "h" + w(i).slice(0, 6);
      const v =
        typeof d.browser.features.bitmask == "string"
          ? d.browser.features.bitmask
          : "0".repeat(29);
      const x =
        typeof d.browser.extensions.bitmask == "string"
          ? d.browser.extensions.bitmask
          : "0".repeat(8);
      const G = [
        d.browser.plugins.isValidPluginArray === true,
        d.browser.plugins.pluginConsistency1 === true,
        d.browser.plugins.pluginOverflow === true,
        d.browser.toSourceError.hasToSource === true,
      ]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const V = [
        d.browser.userAgent,
        d.browser.etsl,
        d.browser.maths,
        d.browser.plugins.pluginCount,
        d.browser.plugins.pluginNamesHash,
        d.browser.toSourceError.toSourceError,
        d.browser.highEntropyValues.architecture,
        d.browser.highEntropyValues.bitness,
        d.browser.highEntropyValues.platform,
        d.browser.highEntropyValues.platformVersion,
        d.browser.highEntropyValues.uaFullVersion,
        d.browser.highEntropyValues.mobile,
        d.browser.ai.summarizerAvailability,
        d.browser.ai.summarizerLanguageAvailability,
      ]
        .map((Q) => String(Q))
        .join("|");
      const p = "f" + v + "e" + x + "p" + G + "h" + w(V).slice(0, 6);
      const N = [d.graphics.canvas.hasModifiedCanvas === true]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const j = [
        d.graphics.webGL.vendor,
        d.graphics.webGL.renderer,
        d.graphics.webgpu.vendor,
        d.graphics.webgpu.architecture,
        d.graphics.webgpu.device,
        d.graphics.webgpu.description,
        d.graphics.canvas.canvasFingerprint,
      ]
        .map((Q) => String(Q))
        .join("|");
      const z = N + "h" + w(j).slice(0, 6);
      const H = [d.codecs.hasMediaSource === true]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const P = [
        d.codecs.audioCanPlayTypeHash,
        d.codecs.videoCanPlayTypeHash,
        d.codecs.audioMediaSourceHash,
        d.codecs.videoMediaSourceHash,
        d.codecs.rtcAudioCapabilitiesHash,
        d.codecs.rtcVideoCapabilitiesHash,
      ]
        .map((Q) => String(Q))
        .join("|");
      const F = H + "h" + w(P).slice(0, 6);
      const b =
        typeof d.locale.languages.language == "string"
          ? d.locale.languages.language.slice(0, 2).toLowerCase()
          : "xx";
      const y = Array.isArray(d.locale.languages.languages)
        ? d.locale.languages.languages.length
        : 0;
      const L = (
        typeof d.locale.internationalization.timezone == "string"
          ? d.locale.internationalization.timezone
          : "unknown"
      ).replace(/[\/\s]/g, "-");
      const M = [
        d.locale.internationalization.timezone,
        d.locale.internationalization.localeLanguage,
        Array.isArray(d.locale.languages.languages)
          ? d.locale.languages.languages.join(",")
          : d.locale.languages.languages,
        d.locale.languages.language,
      ]
        .map((Q) => String(Q))
        .join("|");
      const g = "" + b + y + "t" + L + "_h" + w(M).slice(0, 4);
      const Z = [
        nW(this.fingerprint, "iframe"),
        nW(this.fingerprint, "worker"),
        d.contexts.iframe.webdriver === true,
        d.contexts.webWorker.webdriver === true,
      ]
        .map((Q) => (Q ? "1" : "0"))
        .join("");
      const D = w(
        [
          d.contexts.iframe.userAgent,
          d.contexts.iframe.platform,
          d.contexts.iframe.memory,
          d.contexts.iframe.cpuCount,
          d.contexts.iframe.language,
          d.contexts.webWorker.userAgent,
          d.contexts.webWorker.platform,
          d.contexts.webWorker.memory,
          d.contexts.webWorker.cpuCount,
          d.contexts.webWorker.language,
          d.contexts.webWorker.vendor,
          d.contexts.webWorker.renderer,
        ]
          .map((Q) => String(Q))
          .join("|"),
      ).slice(0, 6);
      return [t, n, a, f, p, z, F, g, Z + "h" + D].join("_");
    } catch (d) {
      console.error("Error generating fingerprint scanner id", d);
      return O;
    }
  }
  async encryptFingerprint(W) {
    const k = "fpscanner-demo-playground";
    if (
      k.length > 20 &&
      k.indexOf("DEFAULT") > 0 &&
      k.indexOf("FPSCANNER") > 0
    ) {
      console.warn(
        '[fpscanner] WARNING: Using default encryption key! Run "npx fpscanner build --key=your-secret-key" to inject your own key. See: https://github.com/antoinevastel/fpscanner#advanced-custom-builds',
      );
    }
    return await Po(JSON.stringify(W), k);
  }
  getDetectionRules() {
    const k = {
      name: "headlessChromeScreenResolution",
      severity: l,
      test: YW,
    };
    const t = {
      name: "hasWebdriver",
      severity: l,
      test: $W,
    };
    const n = {
      name: "hasWebdriverWritable",
      severity: l,
      test: ao,
    };
    const r = {
      name: "hasSeleniumProperty",
      severity: l,
      test: _W,
    };
    const a = {
      name: "hasCDP",
      severity: l,
      test: Wo,
    };
    const u = {
      name: "hasPlaywright",
      severity: l,
      test: oo,
    };
    const S = {
      name: "hasImpossibleDeviceMemory",
      severity: l,
      test: co,
    };
    const e = {
      name: "hasHighCPUCount",
      severity: l,
      test: ko,
    };
    const R = {
      name: "hasMissingChromeObject",
      severity: l,
      test: no,
    };
    const s = {
      name: "hasWebdriverIframe",
      severity: l,
      test: Co,
    };
    const i = {
      name: "hasWebdriverWorker",
      severity: l,
      test: mo,
    };
    const f = {
      name: "hasMismatchWebGLInWorker",
      severity: l,
      test: So,
    };
    const v = {
      name: "hasMismatchPlatformIframe",
      severity: l,
      test: io,
    };
    const x = {
      name: "hasMismatchPlatformWorker",
      severity: l,
      test: eo,
    };
    const G = {
      name: "hasSwiftshaderRenderer",
      severity: WW,
      test: uo,
    };
    const V = {
      name: "hasUTCTimezone",
      severity: eW,
      test: so,
    };
    const p = {
      name: "hasMismatchLanguages",
      severity: WW,
      test: Ro,
    };
    const N = {
      name: "hasInconsistentEtsl",
      severity: l,
      test: ho,
    };
    const j = {
      name: "hasBotUserAgent",
      severity: l,
      test: fo,
    };
    const z = {
      name: "hasGPUMismatch",
      severity: l,
      test: qo,
    };
    const H = {
      name: "hasPlatformMismatch",
      severity: l,
      test: Go,
    };
    return [k, t, n, r, a, u, S, e, R, s, i, f, v, x, G, V, p, N, j, z, H];
  }
  runDetectionRules() {
    const u = {
      detected: false,
    };
    u.severity = "high";
    const P = {
      headlessChromeScreenResolution: {
        detected: false,
        severity: "high",
      },
      hasWebdriver: {
        detected: false,
        severity: "high",
      },
      hasWebdriverWritable: {
        detected: false,
        severity: "high",
      },
      hasSeleniumProperty: {
        detected: false,
        severity: "high",
      },
      hasCDP: {
        detected: false,
        severity: "high",
      },
      hasPlaywright: u,
      hasImpossibleDeviceMemory: {
        detected: false,
        severity: "high",
      },
      hasHighCPUCount: {
        detected: false,
        severity: "high",
      },
      hasMissingChromeObject: {
        detected: false,
        severity: "high",
      },
      hasWebdriverIframe: {
        detected: false,
        severity: "high",
      },
      hasWebdriverWorker: {
        detected: false,
        severity: "high",
      },
      hasMismatchWebGLInWorker: {
        detected: false,
        severity: "high",
      },
      hasMismatchPlatformIframe: {
        detected: false,
        severity: "high",
      },
      hasMismatchPlatformWorker: {
        detected: false,
        severity: "high",
      },
      hasSwiftshaderRenderer: {
        detected: false,
        severity: "low",
      },
      hasUTCTimezone: {
        detected: false,
        severity: "medium",
      },
      hasMismatchLanguages: {
        detected: false,
        severity: "low",
      },
      hasInconsistentEtsl: {
        detected: false,
        severity: "high",
      },
      hasBotUserAgent: {
        detected: false,
        severity: "high",
      },
      hasGPUMismatch: {
        detected: false,
        severity: "high",
      },
      hasPlatformMismatch: {
        detected: false,
        severity: "high",
      },
    };
    const F = this.getDetectionRules();
    const b = P;
    for (const y of F) {
      try {
        const L = y.test(this.fingerprint);
        b[y.name] = {
          detected: L,
          severity: y.severity,
        };
      } catch {
        b[y.name] = {
          detected: false,
          severity: y.severity,
        };
      }
    }
    return b;
  }
  async collectFingerprint(W = CW) {
    const d = {
      webdriver: K,
      userAgent: K,
      platform: K,
      memory: K,
      cpuCount: K,
      language: K,
      vendor: K,
      renderer: K,
    };
    const { encrypt: k = true, skipWorker: t = false } = W;
    const n = this.fingerprint.signals;
    const r = {
      webdriver: this.collectSignal(mW),
      webdriverWritable: this.collectSignal(xW),
      selenium: this.collectSignal(vW),
      cdp: this.collectSignal(aW),
      playwright: this.collectSignal(sW),
      navigatorPropertyDescriptors: this.collectSignal(FW),
      cpuCount: this.collectSignal(RW),
      memory: this.collectSignal(fW),
      platform: this.collectSignal(rW),
      screenResolution: this.collectSignal(PW),
      multimediaDevices: this.collectSignal(NW),
      mediaQueries: this.collectSignal(EW),
      keyboard: this.collectSignal(UW),
      userAgent: this.collectSignal(SW),
      browserFeatures: this.collectSignal(DW),
      plugins: this.collectSignal(wW),
      browserExtensions: this.collectSignal(ZW),
      highEntropyValues: this.collectSignal(JW),
      etsl: this.collectSignal(qW),
      maths: this.collectSignal(hW),
      toSourceError: this.collectSignal(HW),
      ai: this.collectSignal(XW),
      webGL: this.collectSignal(uW),
      webgpu: this.collectSignal(OW),
      canvas: this.collectSignal(BW),
      mediaCodecs: this.collectSignal(yW),
      internationalization: this.collectSignal(GW),
      languages: this.collectSignal(QW),
      iframe: this.collectSignal(jW),
      webWorker: t ? Promise.resolve(d) : this.collectSignal(zW),
      nonce: this.collectSignal(LW),
      time: this.collectSignal(MW),
      url: this.collectSignal(gW),
    };
    const a = Object.keys(r);
    const u = await Promise.all(Object.values(r));
    const S = Object.fromEntries(a.map((e, R) => [e, u[R]]));
    n.automation.webdriver = S.webdriver;
    n.automation.webdriverWritable = S.webdriverWritable;
    n.automation.selenium = S.selenium;
    n.automation.cdp = S.cdp;
    n.automation.playwright = S.playwright;
    n.automation.navigatorPropertyDescriptors = S.navigatorPropertyDescriptors;
    n.device.cpuCount = S.cpuCount;
    n.device.memory = S.memory;
    n.device.platform = S.platform;
    n.device.screenResolution = S.screenResolution;
    n.device.multimediaDevices = S.multimediaDevices;
    n.device.mediaQueries = S.mediaQueries;
    n.device.keyboard = S.keyboard;
    n.browser.userAgent = S.userAgent;
    n.browser.features = S.browserFeatures;
    n.browser.plugins = S.plugins;
    n.browser.extensions = S.browserExtensions;
    n.browser.highEntropyValues = S.highEntropyValues;
    n.browser.etsl = S.etsl;
    n.browser.maths = S.maths;
    n.browser.toSourceError = S.toSourceError;
    n.browser.ai = S.ai;
    n.graphics.webGL = S.webGL;
    n.graphics.webgpu = S.webgpu;
    n.graphics.canvas = S.canvas;
    n.codecs = S.mediaCodecs;
    n.locale.internationalization = S.internationalization;
    n.locale.languages = S.languages;
    n.contexts.iframe = S.iframe;
    n.contexts.webWorker = S.webWorker;
    this.fingerprint.nonce = S.nonce;
    this.fingerprint.time = S.time;
    this.fingerprint.url = S.url;
    this.fingerprint.fastBotDetectionDetails = this.runDetectionRules();
    this.fingerprint.fastBotDetection = Object.values(
      this.fingerprint.fastBotDetectionDetails,
    ).some((e) => e.detected);
    this.fingerprint.fsid = this.generateFingerprintScannerId();
    if (k) {
      return await this.encryptFingerprint(JSON.stringify(this.fingerprint));
    } else {
      return this.fingerprint;
    }
  }
}
export { Qo as default };
