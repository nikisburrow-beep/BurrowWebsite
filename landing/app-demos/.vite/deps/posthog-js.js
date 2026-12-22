import "./chunk-PR4QN5HX.js";

// ../../../../../tmp/app/node_modules/posthog-js/dist/module.mjs
var t = "u" > typeof window ? window : void 0;
var i = "u" > typeof globalThis ? globalThis : t;
var e = null == i ? void 0 : i.navigator;
var s = null == i ? void 0 : i.document;
var n = null == i ? void 0 : i.location;
var r = null == i ? void 0 : i.fetch;
var o = (null == i ? void 0 : i.XMLHttpRequest) && "withCredentials" in new i.XMLHttpRequest() ? i.XMLHttpRequest : void 0;
var l = null == i ? void 0 : i.AbortController;
var a = null == i ? void 0 : i.CompressionStream;
var h = null == e ? void 0 : e.userAgent;
var u = "undefined" != typeof globalThis ? globalThis : t;
u && "undefined" == typeof self && (u.self = u), u && "undefined" == typeof File && (u.File = function() {
});
var d = null != t ? t : {};
var c = "0.16.14";
var v = { DEBUG: false, LIB_VERSION: c, LIB_NAME: "browser-common", JS_SDK_VERSION: c };
var f = (function(t3) {
  return t3.AnonymousId = "anonymous_id", t3.DistinctId = "distinct_id", t3.Props = "props", t3.EnablePersonProcessing = "enable_person_processing", t3.PersonMode = "person_mode", t3.FeatureFlagDetails = "feature_flag_details", t3.FeatureFlags = "feature_flags", t3.FeatureFlagPayloads = "feature_flag_payloads", t3.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", t3.BootstrapFeatureFlags = "bootstrap_feature_flags", t3.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", t3.OverrideFeatureFlags = "override_feature_flags", t3.Queue = "queue", t3.AiQueue = "ai_queue", t3.AiCaptureQueue = "ai_capture_queue", t3.LogsQueue = "logs_queue", t3.OptedOut = "opted_out", t3.SessionId = "session_id", t3.SessionStartTimestamp = "session_start_timestamp", t3.SessionLastTimestamp = "session_timestamp", t3.PersonProperties = "person_properties", t3.GroupProperties = "group_properties", t3.InstalledAppBuild = "installed_app_build", t3.InstalledAppVersion = "installed_app_version", t3.SessionReplay = "session_replay", t3.PushRegistered = "push_registered", t3.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", t3.SessionReplayTriggerGroupsActivation = "session_replay_trigger_groups_activation", t3.SurveyLastSeenDate = "survey_last_seen_date", t3.SurveysInProgress = "surveys_in_progress", t3.SurveysSeen = "surveys_seen", t3.Surveys = "surveys", t3.RemoteConfig = "remote_config", t3.FlagsEndpointWasHit = "flags_endpoint_was_hit", t3.DeviceId = "device_id", t3;
})({});
var p = (function(t3) {
  return t3.GZipJS = "gzip-js", t3.Base64 = "base64", t3;
})({});
var _ = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"];
var g = ["token"];
function m(t3, i4) {
  return -1 !== t3.indexOf(i4);
}
var y = function(t3) {
  return t3.trim();
};
var b = function(t3) {
  return t3.replace(/^\$/, "");
};
function w(t3) {
  var i4;
  const e2 = [];
  return null !== (i4 = JSON.stringify(t3, function(t4, i5) {
    if ("bigint" == typeof i5) return i5.toString();
    if ("function" != typeof i5 && "symbol" != typeof i5) {
      if (i5 instanceof Error) return { name: i5.name, message: i5.message, stack: i5.stack };
      if (i5 && "object" == typeof i5) {
        for (; e2.length > 0 && e2[e2.length - 1] !== this; ) e2.pop();
        if (e2.includes(i5)) return "[Circular]";
        e2.push(i5);
      }
      return i5;
    }
  })) && void 0 !== i4 ? i4 : "null";
}
var S = Object.prototype;
var E = S.hasOwnProperty;
var k = S.toString;
var x = Array.isArray || function(t3) {
  return "[object Array]" === k.call(t3);
};
var T = (t3) => "function" == typeof t3;
var P = (t3) => t3 === Object(t3) && !x(t3);
var C = (t3) => {
  if (P(t3)) {
    for (const i4 in t3) if (E.call(t3, i4)) return false;
    return true;
  }
  return false;
};
var O = (t3) => void 0 === t3;
var R = (t3) => "[object String]" == k.call(t3);
var I = (t3) => R(t3) && 0 === t3.trim().length;
var F = (t3) => null === t3;
var A = (t3) => O(t3) || F(t3);
var M = (t3) => "[object Number]" == k.call(t3) && t3 == t3;
var j = (t3) => M(t3) && t3 > 0;
var D = (t3) => "[object Boolean]" === k.call(t3);
var N = (t3) => m(_, t3);
var L = (t3) => m(g, t3);
function B(t3) {
  return null === t3 || "object" != typeof t3;
}
function U(t3, i4) {
  return {}.toString.call(t3) === `[object ${i4}]`;
}
function z(t3) {
  switch ({}.toString.call(t3)) {
    case "[object Error]":
    case "[object Exception]":
    case "[object DOMException]":
    case "[object DOMError]":
    case "[object WebAssembly.Exception]":
      return true;
    default:
      return q(t3, Error);
  }
}
function H(t3) {
  return "u" > typeof Event && q(t3, Event);
}
function q(t3, i4) {
  try {
    return t3 instanceof i4;
  } catch (t4) {
    return false;
  }
}
var W = [true, "true", 1, "1", "yes"];
var V = (t3) => m(W, t3);
var G = [false, "false", 0, "0", "no"];
function K(t3, i4, e2, s2, n2, r2, o2) {
  try {
    var l2 = t3[r2](o2), a2 = l2.value;
  } catch (t4) {
    return void e2(t4);
  }
  l2.done ? i4(a2) : Promise.resolve(a2).then(s2, n2);
}
function J(t3) {
  return function() {
    var i4 = this, e2 = arguments;
    return new Promise(function(s2, n2) {
      var r2 = t3.apply(i4, e2);
      function o2(t4) {
        K(r2, s2, n2, o2, l2, "next", t4);
      }
      function l2(t4) {
        K(r2, s2, n2, o2, l2, "throw", t4);
      }
      o2(void 0);
    });
  };
}
var Y = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "lightpanda", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"];
var Q = /* @__PURE__ */ new Map();
var X = function(t3, i4 = []) {
  if (!t3) return false;
  const e2 = (function(t4, i5) {
    let e3 = "";
    for (let t5 = 0; i5.length > t5; t5++) {
      const s3 = i5[t5];
      e3 += s3.length + ":" + s3;
    }
    return t4.length + ":" + t4 + "|" + i5.length + ":" + e3;
  })(t3, i4), s2 = Q.get(e2);
  if (void 0 !== s2) return s2;
  const n2 = t3.toLowerCase(), r2 = Y.concat(i4).some((t4) => -1 !== n2.indexOf(t4.toLowerCase()));
  return 256 > Q.size || Q.clear(), Q.set(e2, r2), r2;
};
function Z(t3, i4, e2, s2, n2) {
  return i4 > e2 && (s2.warn("min cannot be greater than max."), i4 = e2), M(t3) ? t3 > e2 ? (s2.warn(" cannot be  greater than max: " + e2 + ". Using max value instead."), e2) : i4 > t3 ? (s2.warn(" cannot be less than min: " + i4 + ". Using min value instead."), i4) : t3 : (s2.warn(" must be a number. using max or fallback. max: " + e2 + ", fallback: " + n2), Z(null != n2 ? n2 : e2, i4, e2, s2));
}
var tt = class {
  constructor(t3) {
    var i4;
    this.C = /* @__PURE__ */ new Map(), this.I = -1 / 0, this.A = t3.A, this.R = Z(t3.bucketSize, 0, 100, t3.$), this.O = Z(t3.refillRate, 0, this.R, t3.$), this.F = Z(t3.refillInterval, 0, 864e5, t3.$), this.N = null !== (i4 = t3.maxBuckets) && void 0 !== i4 ? i4 : 1 / 0;
  }
  j(t3, i4) {
    const e2 = Math.floor((i4 - t3.lastAccess) / this.F);
    e2 > 0 && (t3.tokens = Math.min(t3.tokens + e2 * this.O, this.R), t3.lastAccess = t3.lastAccess + e2 * this.F);
  }
  B(t3) {
    if (t3 - this.I >= this.F) {
      this.I = t3;
      for (const [i4, e2] of this.C) this.j(e2, t3), e2.tokens === this.R && this.C.delete(i4);
    }
  }
  U(t3, i4) {
    let e2 = this.C.get(t3);
    var s2;
    return e2 || (this.N > this.C.size || this.B(i4), this.N > this.C.size ? (e2 = { tokens: this.R, lastAccess: i4 }, this.C.set(t3, e2)) : (null !== (s2 = this.H) && void 0 !== s2 || (this.H = { tokens: this.R, lastAccess: i4 }), e2 = this.H)), this.j(e2, i4), e2;
  }
  consumeRateLimit(t3) {
    var i4;
    const e2 = this.U(String(t3), Date.now());
    return 0 === e2.tokens || (e2.tokens--, 0 === e2.tokens && (null === (i4 = this.A) || void 0 === i4 || i4.call(this, t3)), 0 === e2.tokens);
  }
  stop() {
    this.C.clear(), this.H = void 0, this.I = -1 / 0;
  }
};
var it = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$");
var et = /[0-9][0-9\s-]*[0-9]/g;
var st = /([\s-]+)/;
var nt = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$");
function rt(t3) {
  let i4 = 0, e2 = false;
  for (let s2 = t3.length - 1; s2 >= 0; s2--) {
    let n2 = t3.charCodeAt(s2) - 48;
    e2 && (n2 *= 2, n2 > 9 && (n2 -= 9)), i4 += n2, e2 = !e2;
  }
  return i4 % 10 == 0;
}
function ot(t3, i4, e2) {
  if (e2 - i4 > 36) return false;
  const s2 = Math.max(0, i4 - 36), n2 = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, r2 = t3.slice(s2, e2 + 36);
  let o2;
  for (; o2 = n2.exec(r2); ) {
    const t4 = s2 + o2.index;
    if (i4 >= t4 && t4 + 36 >= e2) return true;
    n2.lastIndex = o2.index + 1;
  }
  return false;
}
function lt(t3) {
  return t3.replace(et, (i4, e2) => {
    const s2 = e2 + i4.length, n2 = i4.split(st);
    let r2 = -1, o2 = "";
    for (let i5 = 0; n2.length > i5; i5++) {
      if (i5 % 2 == 0) {
        let o3 = "";
        const l2 = Math.min(n2.length, i5 + 10);
        for (let a2 = i5; l2 > a2 && 16 > o3.length; a2 += 2) o3 += n2[a2], it.test(o3) && rt(o3) && !ot(t3, e2, s2) && (r2 = Math.max(r2, a2));
      }
      i5 > r2 && (o2 += n2[i5]);
    }
    return o2;
  });
}
var at = (t3) => it.test(t3.replace(/[- ]/g, "")) || lt(t3) !== t3;
var ht = "Mobile";
var ut = "Android";
var dt = "Tablet";
var ct = "Android Tablet";
var vt = "iPad";
var ft = "Apple Watch";
var pt = "Safari";
var _t = "BlackBerry";
var gt = "Samsung Internet";
var mt = "Chrome";
var yt = "Chrome iOS";
var bt = "Internet Explorer";
var wt = "Internet Explorer Mobile";
var $t = "Opera";
var St = "Microsoft Edge";
var Et = "Firefox";
var kt = "Firefox iOS";
var xt = "Nintendo";
var Tt = "PlayStation";
var Pt = "Xbox";
var Ct = "Android Mobile";
var Ot = "Mobile Safari";
var Rt = "Windows";
var It = "Windows Phone";
var Ft = "Nokia";
var At = "Ouya";
var Mt = "Generic tablet";
var jt = "Konqueror";
var Dt = "Oculus Browser";
var Nt = "Vivaldi";
var Lt = "Yandex";
var Bt = "Whale";
var Ut = "QQ Browser";
var zt = "DuckDuckGo";
var Ht = "Pale Moon";
var qt = "Waterfox";
var Wt = "Brave";
var Vt = "Claude";
var Gt = "Codex";
var Kt = "ChatGPT";
var Jt = "Google Search App";
var Yt = new RegExp("Version/(\\d+(\\.\\d+)?)");
var Qt = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)");
var Xt = new RegExp(Pt, "i");
var Zt = new RegExp("PlayStation \\w+", "i");
var ti = new RegExp("Nintendo \\w+", "i");
var ii = new RegExp("BlackBerry|PlayBook|BB10", "i");
var ei = { "NT3.51": "NT 3.11", "NT4.0": "NT 4.0", "5.0": "2000", 5.1: "XP", 5.2: "XP", "6.0": "Vista", 6.1: "7", 6.2: "8", 6.3: "8.1", 6.4: "10", "10.0": "10" };
var si = function(t3, i4, e2, s2) {
  i4 = i4 || "";
  const n2 = (function(t4) {
    return (null == t4 ? void 0 : t4.brave) ? Wt : null;
  })(e2);
  return n2 || ((null == s2 ? void 0 : s2.detectGoogleSearchApp) && m(t3, "GSA/") ? Jt : m(t3, " OPR/") && m(t3, "Mini") ? "Opera Mini" : m(t3, " OPR/") ? $t : ii.test(t3) ? _t : m(t3, "IEMobile") || m(t3, "WPDesktop") ? wt : m(t3, "OculusBrowser") ? Dt : m(t3, "SamsungBrowser") ? gt : m(t3, "Edge") || m(t3, "Edg/") ? St : m(t3, "Vivaldi/") ? Nt : m(t3, "YaBrowser/") ? Lt : m(t3, "Whale/") ? Bt : m(t3, "QQBrowser/") && !/MicroMessenger/i.test(t3) ? Ut : m(t3, "DuckDuckGo/") || m(t3, "Ddg/") ? zt : m(t3, "Claude/") ? Vt : m(t3, "Codex/") ? Gt : m(t3, "ChatGPT/") ? Kt : m(t3, "FBIOS") ? "Facebook Mobile" : m(t3, "UCWEB") || m(t3, "UCBrowser") ? "UC Browser" : m(t3, "CriOS") ? yt : m(t3, "CrMo") || m(t3, mt) ? mt : m(t3, ut) && m(t3, pt) ? Ct : m(t3, "FxiOS") ? kt : m(t3.toLowerCase(), jt.toLowerCase()) ? jt : m(t3, "Brave/") ? Wt : ((t4, i5) => i5 && m(i5, "Apple") || (function(t5) {
    return m(t5, pt) && !m(t5, mt) && !m(t5, ut);
  })(t4))(t3, i4) ? m(t3, ht) ? Ot : pt : m(t3, "PaleMoon/") ? Ht : m(t3, "Waterfox/") ? qt : m(t3, Et) ? Et : m(t3, "MSIE") || m(t3, "Trident/") ? bt : m(t3, "Gecko") ? Et : "");
};
var ni = { [wt]: [new RegExp("rv:(\\d+(\\.\\d+)?)")], [St]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")], [mt]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")], [yt]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")], "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")], [pt]: [Yt], [Ot]: [Yt], [$t]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")], [Et]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")], [kt]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")], [jt]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")], [_t]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Yt], [Ct]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")], [gt]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")], [Dt]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")], [Nt]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")], [Lt]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")], [Bt]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")], [Ut]: [new RegExp("M?QQBrowser\\/(\\d+(\\.\\d+)?)")], [Wt]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")], [Vt]: [Qt], [Gt]: [Qt], [Kt]: [Qt], [zt]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")], [Ht]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")], [qt]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")], [Jt]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")], [bt]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")], Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")] };
var ri = function(t3, i4, e2, s2) {
  const n2 = si(t3, i4, e2, s2), r2 = ni[n2];
  if (O(r2)) return null;
  for (let i5 = 0; r2.length > i5; i5++) {
    const e3 = t3.match(r2[i5]);
    if (e3) return parseFloat(e3[e3.length - 2]);
  }
  return null;
};
var oi = [[new RegExp("Xbox; Xbox (.*?)[);]", "i"), (t3) => [Pt, t3 && t3[1] || ""]], [new RegExp(xt, "i"), [xt, ""]], [new RegExp(Tt, "i"), [Tt, ""]], [ii, [_t, ""]], [new RegExp(Rt, "i"), (t3, i4) => {
  if (/Phone/.test(i4) || /WPDesktop/.test(i4)) return [It, ""];
  if (new RegExp(ht).test(i4) && !/IEMobile\b/.test(i4)) return ["Windows Mobile", ""];
  const e2 = /Windows NT ([0-9.]+)/i.exec(i4);
  if (e2 && e2[1]) {
    let t4 = ei[e2[1]] || "";
    return /arm/i.test(i4) && (t4 = "RT"), [Rt, t4];
  }
  return [Rt, ""];
}], [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, (t3) => t3 && t3[3] ? ["iOS", [t3[3], t3[4], t3[5] || "0"].join(".")] : ["iOS", ""]], [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, (t3) => {
  let i4 = "";
  return t3 && t3.length >= 3 && (i4 = O(t3[2]) ? t3[3] : t3[2]), ["watchOS", i4];
}], [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), (t3) => t3 && t3[2] ? [ut, [t3[2], t3[3], t3[4] || "0"].join(".")] : [ut, ""]], [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, (t3) => {
  const i4 = ["Mac OS X", ""];
  return t3 && t3[1] && (i4[1] = [t3[1], t3[2], t3[3] || "0"].join(".")), i4;
}], [/Mac/i, ["Mac OS X", ""]], [/CrOS/, ["Chrome OS", ""]], [/Linux|debian/i, ["Linux", ""]]];
var li = function(t3) {
  for (let i4 = 0; oi.length > i4; i4++) {
    const [e2, s2] = oi[i4], n2 = e2.exec(t3), r2 = n2 && (T(s2) ? s2(n2, t3) : s2);
    if (r2) return r2;
  }
  return ["", ""];
};
var ai = function(t3) {
  return ti.test(t3) ? xt : Zt.test(t3) ? Tt : Xt.test(t3) ? Pt : new RegExp(At, "i").test(t3) ? At : new RegExp("(Windows Phone|WPDesktop)", "i").test(t3) ? It : /iPad/.test(t3) ? vt : /iPod/.test(t3) ? "iPod Touch" : /iPhone/.test(t3) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(t3) ? ft : ii.test(t3) ? _t : /(kobo)\s(ereader|touch)/i.test(t3) ? "Kobo" : new RegExp(Ft, "i").test(t3) ? Ft : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(t3) || /(kf[a-z]+)( bui|\)).+silk\//i.test(t3) ? "Kindle Fire" : /(Android|ZTE)/i.test(t3) ? new RegExp(ht).test(t3) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(t3) || /pixel[\daxl ]{1,6}/i.test(t3) && !/pixel c/i.test(t3) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(t3) || /lmy47v/i.test(t3) && !/QTAQZ3/i.test(t3) ? ut : ct : new RegExp("(pda|Mobile)", "i").test(t3) ? "Generic mobile" : new RegExp(dt, "i").test(t3) && !new RegExp("Tablet pc", "i").test(t3) ? Mt : "";
};
var hi = function(t3, i4) {
  var e2;
  const s2 = ai(t3);
  return s2 === vt || s2 === ct || "Kobo" === s2 || "Kindle Fire" === s2 || s2 === Mt ? dt : s2 === xt || s2 === Pt || s2 === Tt || s2 === At ? "Console" : s2 === ft ? "Wearable" : s2 ? ht : "Android" === (null == i4 ? void 0 : i4.userAgentDataPlatform) && (null !== (e2 = null == i4 ? void 0 : i4.maxTouchPoints) && void 0 !== e2 ? e2 : 0) > 0 ? 600 > Math.min(null !== (n2 = null == i4 ? void 0 : i4.screenWidth) && void 0 !== n2 ? n2 : 0, null !== (r2 = null == i4 ? void 0 : i4.screenHeight) && void 0 !== r2 ? r2 : 0) / (null !== (o2 = null == i4 ? void 0 : i4.devicePixelRatio) && void 0 !== o2 ? o2 : 1) ? ht : dt : "Desktop";
  var n2, r2, o2;
};
var ui = /\bFBAV\/(\d+(?:\.\d+)*)/i;
var di = [[/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"], [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"], [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", ui], [/\bFBAN\/EMA\b/i, "Facebook Lite", ui], [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", ui], [/\bLinkedInApp(?:\]?\/(\d+(?:\.\d+)*))?\b/i, "LinkedIn"], [/\bTwitter(?:Android| for (?:iPhone|iPad|Android))(?:\/(\d+(?:\.\d+)*))?\b/i, "Twitter"], [/\b(?:musical_ly|trill)(?:[_/](\d+\.\d+(?:\.\d+)*))?(?=\b|_)/i, "TikTok", /\bapp_version\/(\d+(?:\.\d+)*)/i], [/\b(?:MicroMessenger|WeChat)\/(\d+(?:\.\d+)*)?/i, "WeChat"], [/\bLine\/(\d+(?:\.\d+)*)?/i, "Line"], [/\bGSA\/(\d+(?:\.\d+)*)?/i, "Google"], [/\[Pinterest\/(?:iOS|Android)\b|\bPinterest(?: for (?:Android(?: Tablet)?|iOS))?\/(\d+(?:\.\d+)*)/i, "Pinterest"], [/\b(?:WA4A|WAiOS)\/(\d+(?:\.\d+)*)?/i, "WhatsApp"], [/\bSnapchat[ /](\d+(?:\.\d+)*)?/i, "Snapchat"], [/\bBing(?:Web|Sapphire)\/(\d+(?:\.\d+)*)?/i, "Bing"], [/\bNAVER\(inapp; search;/i, "Naver", /\bNAVER\(inapp; search;[^;)]*; (\d+(?:\.\d+)*)/i], [/\bKAKAOTALK[ /](\d+\.\d+(?:\.\d+)*)?/i, "KakaoTalk"]];
var ci = "[Truncated]";
var vi = "[Unserializable]";
function fi(t3) {
  let i4 = "";
  for (let e2 = 0; t3.length > e2; e2++) {
    const s2 = t3.charCodeAt(e2);
    if (55296 > s2 || s2 > 56319) i4 += 56320 > s2 || s2 > 57343 ? t3[e2] : "�";
    else {
      const s3 = t3.charCodeAt(e2 + 1);
      56320 > s3 || s3 > 57343 ? i4 += "�" : (i4 += t3[e2] + t3[e2 + 1], e2++);
    }
  }
  return i4;
}
function pi(t3, i4) {
  if (!i4) return t3;
  let e2 = [];
  try {
    e2 = Object.keys(i4);
  } catch (t4) {
    e2 = [];
  }
  for (const s2 of e2) {
    let e3;
    try {
      e3 = i4[s2];
    } catch (t4) {
      e3 = vi;
    }
    Object.defineProperty(t3, s2, { value: e3, enumerable: true, writable: true, configurable: true });
  }
  return t3;
}
var _i = 3e5;
var gi = class {
  record(t3) {
    if ("too-large" === t3.kind) return;
    if ("retry-later" !== t3.kind) return void this.reset();
    if (!t3.retryAfterMs) return;
    const i4 = this.isOpen(), e2 = Date.now(), s2 = Math.min(t3.retryAfterMs, _i);
    if (!i4) return this.W = e2, void (this.V = e2 + s2);
    this.V = Math.max(this.V, Math.min(e2 + s2, this.W + _i));
  }
  remainingMs() {
    const t3 = Date.now();
    if (this.W - 5e3 > t3) return this.reset(), 0;
    const i4 = Math.min(_i, Math.max(0, this.V - t3));
    return 0 === i4 && this.reset(), i4;
  }
  isOpen() {
    return this.remainingMs() > 0;
  }
  reset() {
    this.V = 0, this.W = 0;
  }
  constructor() {
    this.V = 0, this.W = 0;
  }
};
var mi = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function yi(t3, i4) {
  return "string" == typeof (e2 = t3) && mi.test(e2) ? t3 : i4();
  var e2;
}
function bi(t3, i4) {
  const e2 = new Error(i4);
  try {
    Object.defineProperty(e2, "name", { value: t3, writable: true, enumerable: true, configurable: true });
  } catch (t4) {
  }
  return e2;
}
function wi(t3) {
  return t3 ? t3.split("#")[0] : t3;
}
function $i(t3) {
  try {
    return t3();
  } catch (t4) {
    return;
  }
}
function Si(t3, i4) {
  const e2 = setTimeout(t3, i4);
  return null != e2 && e2.unref && (null == e2 || e2.unref()), e2;
}
function Ei(t3, i4, e2) {
  return ki.apply(this, arguments);
}
function ki() {
  return (ki = J(function* (t3, i4, e2) {
    let s2;
    try {
      return yield Promise.race([t3, new Promise((t4, n2) => {
        s2 = Si(() => {
          try {
            null == e2 || e2(), t4();
          } catch (t5) {
            n2(t5);
          }
        }, i4);
      })]);
    } finally {
      clearTimeout(s2);
    }
  })).apply(this, arguments);
}
function xi(t3) {
  return xi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t4) {
    return typeof t4;
  } : function(t4) {
    return t4 && "function" == typeof Symbol && t4.constructor === Symbol && t4 !== Symbol.prototype ? "symbol" : typeof t4;
  }, xi(t3);
}
function Ti(t3, i4, e2) {
  return (i4 = (function(t4) {
    var i5 = (function(t5) {
      if ("object" != xi(t5) || !t5) return t5;
      var i6 = t5[Symbol.toPrimitive];
      if (void 0 !== i6) {
        var e3 = i6.call(t5, "string");
        if ("object" != xi(e3)) return e3;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return String(t5);
    })(t4);
    return "symbol" == xi(i5) ? i5 : i5 + "";
  })(i4)) in t3 ? Object.defineProperty(t3, i4, { value: e2, enumerable: true, configurable: true, writable: true }) : t3[i4] = e2, t3;
}
function Pi(t3, i4) {
  var e2 = Object.keys(t3);
  if (Object.getOwnPropertySymbols) {
    var s2 = Object.getOwnPropertySymbols(t3);
    i4 && (s2 = s2.filter(function(i5) {
      return Object.getOwnPropertyDescriptor(t3, i5).enumerable;
    })), e2.push.apply(e2, s2);
  }
  return e2;
}
function Ci(t3) {
  for (var i4 = 1; arguments.length > i4; i4++) {
    var e2 = null != arguments[i4] ? arguments[i4] : {};
    i4 % 2 ? Pi(Object(e2), true).forEach(function(i5) {
      Ti(t3, i5, e2[i5]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t3, Object.getOwnPropertyDescriptors(e2)) : Pi(Object(e2)).forEach(function(i5) {
      Object.defineProperty(t3, i5, Object.getOwnPropertyDescriptor(e2, i5));
    });
  }
  return t3;
}
var Oi;
var Ri;
var Ii;
var Fi;
function Ai(t3) {
  var i4;
  const e2 = globalThis._posthogChunkIds, s2 = globalThis._debugIds;
  if (!e2 && !s2) return;
  const n2 = e2 ? Object.keys(e2) : [], r2 = s2 ? Object.keys(s2) : [];
  if (Fi && Mi(e2, n2, Ri) && Mi(s2, r2, Ii)) return Fi;
  Ri = e2 ? Ci({}, e2) : void 0, Ii = s2 ? Ci({}, s2) : void 0, Fi = {}, null !== (i4 = Oi) && void 0 !== i4 || (Oi = {});
  const o2 = (i5, e3) => {
    for (const n3 of i5) {
      const i6 = e3[n3];
      if (!i6) continue;
      const r3 = null == Oi ? void 0 : Oi[n3];
      if (r3) {
        Fi[r3] = i6;
        continue;
      }
      const o3 = t3(n3);
      for (let t4 = o3.length - 1; t4 >= 0; t4--) {
        var s3;
        const e4 = null === (s3 = o3[t4]) || void 0 === s3 ? void 0 : s3.filename;
        if (e4) {
          Fi[e4] = i6, Oi[n3] = e4;
          break;
        }
      }
    }
  };
  return s2 && o2(r2, s2), e2 && o2(n2, e2), Fi;
}
function Mi(t3, i4, e2) {
  return t3 && e2 ? i4.length === Object.keys(e2).length && i4.every((i5) => t3[i5] === e2[i5]) : t3 === e2;
}
var ji = class {
  constructor(t3, i4, e2 = []) {
    this.coercers = t3, this.stackParser = i4, this.modifiers = e2;
  }
  buildFromUnknown(t3, i4 = {}) {
    const e2 = i4 && i4.mechanism || { handled: true, type: "generic" }, s2 = this.buildCoercingContext(e2, i4, 0).apply(t3), n2 = this.buildParsingContext(i4), r2 = this.parseStacktrace(s2, n2);
    return { $exception_list: this.convertToExceptionList(r2, e2), $exception_level: "error" };
  }
  modifyFrames(t3) {
    var i4 = this;
    return J(function* () {
      for (const e2 of t3) e2.stacktrace && e2.stacktrace.frames && x(e2.stacktrace.frames) && (e2.stacktrace.frames = yield i4.applyModifiers(e2.stacktrace.frames));
      return t3;
    })();
  }
  coerceFallback(t3) {
    var i4;
    return { type: "Error", value: "Unknown error", stack: null === (i4 = t3.syntheticException) || void 0 === i4 ? void 0 : i4.stack, synthetic: true };
  }
  parseStacktrace(t3, i4) {
    var e2;
    let s2, n2;
    if (null != t3.cause && (s2 = this.parseStacktrace(t3.cause, i4)), "" != t3.stack && null != t3.stack) try {
      n2 = this.applyChunkIds(this.stackParser((function(t4) {
        var i5;
        const e3 = null !== (i5 = t4.stack) && void 0 !== i5 ? i5 : "", s3 = `${t4.type}: ${t4.value}`;
        return !t4.synthetic && t4.value.includes("\n") && e3.startsWith(s3) ? e3.slice(s3.length) : e3;
      })(t3), t3.synthetic ? i4.skipFirstLines : 0), i4.chunkIdMap);
    } catch (t4) {
    }
    return Ci(Ci({}, t3), {}, { cause: s2, stack: n2, errors: null === (e2 = t3.errors) || void 0 === e2 ? void 0 : e2.map((t4) => this.parseStacktrace(t4, i4)) });
  }
  applyChunkIds(t3, i4) {
    return t3.map((t4) => (t4.filename && i4 && (t4.chunk_id = i4[t4.filename]), t4));
  }
  applyCoercers(t3, i4) {
    for (const e2 of this.coercers) if (e2.match(t3)) return e2.coerce(t3, i4);
    return this.coerceFallback(i4);
  }
  applyModifiers(t3) {
    var i4 = this;
    return J(function* () {
      let e2 = t3;
      for (const t4 of i4.modifiers) e2 = yield t4(e2);
      return e2;
    })();
  }
  convertToExceptionList(t3, i4) {
    const e2 = [], s2 = (t4, n2, r2) => {
      var o2;
      const l2 = e2.length, a2 = void 0 === n2 ? Ci(Ci({ type: "string" == typeof i4.type && i4.type.length > 0 ? i4.type : "generic" }, "boolean" == typeof i4.handled ? { handled: i4.handled } : void 0 === i4.handled ? { handled: true } : {}), {}, { synthetic: "boolean" == typeof i4.synthetic ? i4.synthetic : t4.synthetic, exception_id: l2 }) : { type: "chained", source: r2, synthetic: t4.synthetic, exception_id: l2, parent_id: n2 }, h2 = { type: t4.type, value: t4.value, mechanism: a2 };
      t4.stack && (h2.stacktrace = { type: "raw", frames: t4.stack }), e2.push(h2), t4.cause && s2(t4.cause, l2, "cause");
      for (const i5 of null !== (o2 = t4.errors) && void 0 !== o2 ? o2 : []) s2(i5, l2, "member");
    };
    return s2(t3), e2;
  }
  buildParsingContext(t3) {
    var i4;
    return { chunkIdMap: Ai(this.stackParser), skipFirstLines: null !== (i4 = t3.skipFirstLines) && void 0 !== i4 ? i4 : 1 };
  }
  getAggregateErrors(t3) {
    try {
      if (z(t3)) {
        let e2 = Object.getPrototypeOf(t3);
        for (let s2 = 0; e2 && 100 > s2; s2++) {
          var i4;
          const s3 = null === (i4 = Object.getOwnPropertyDescriptor(e2, "constructor")) || void 0 === i4 ? void 0 : i4.value;
          if ("function" == typeof s3 && "AggregateError" === s3.name) {
            const i5 = t3.errors;
            return x(i5) ? i5 : void 0;
          }
          e2 = Object.getPrototypeOf(e2);
        }
      }
    } catch (t4) {
    }
  }
  buildCoercingContext(t3, i4, e2 = 0) {
    let s2 = 0, n2 = 0, r2 = false;
    const o2 = /* @__PURE__ */ new Set(), l2 = [], a2 = {}, h2 = (t4, i5, e3 = 0) => {
      const h3 = u2(i5, e3), d3 = h3.apply;
      if (h3.apply = (i6) => {
        l2.push(t4);
        try {
          return d3(i6);
        } finally {
          l2.pop();
        }
      }, e3 > 4 || e3 > 0 && -1 !== l2.indexOf(t4)) return this.coerceFallback(h3);
      const c2 = "object" == typeof t4 && null !== t4 || "function" == typeof t4;
      if (0 === e3 && s2 >= 50 || c2 && o2.has(t4)) return;
      c2 && o2.add(t4), 0 === e3 && s2++;
      const v2 = this.getAggregateErrors(t4);
      let f2, p2;
      r2 || (r2 = !!v2);
      try {
        if (f2 = this.applyCoercers(t4, h3), !f2) throw a2;
      } catch (t5) {
        if (t5 === a2) return void (0 === e3 && s2--);
        if (!r2) throw t5;
        f2 = this.coerceFallback(h3);
      }
      if (!v2 || s2 >= 50) return f2;
      try {
        p2 = v2.length;
      } catch (t5) {
        return f2;
      }
      if (!Number.isInteger(p2) || 0 > p2 || p2 > 4294967295) return f2;
      const _2 = [];
      for (let t5 = 0; 50 > s2 && 1e3 > n2 && p2 > t5; t5++) {
        let e4;
        n2++;
        try {
          e4 = h3.next(v2[t5]);
        } catch (t6) {
          s2++, e4 = this.coerceFallback(u2(i5 + 1));
        }
        e4 && _2.push(e4);
      }
      return Ci(Ci({}, f2), {}, { errors: _2 });
    }, u2 = (e3, s3 = 0) => Ci(Ci({}, i4), {}, { syntheticException: 0 == e3 ? i4.syntheticException : void 0, mechanism: 0 == e3 ? t3 : {}, apply(t4) {
      const i5 = h2(t4, e3, s3 + 1);
      if (!i5) throw a2;
      return i5;
    }, next: (t4) => h2(t4, e3 + 1) }), d2 = u2(e2);
    return Ci(Ci({}, d2), {}, { apply: (t4) => {
      var i5;
      return null !== (i5 = h2(t4, e2)) && void 0 !== i5 ? i5 : this.coerceFallback(d2);
    } });
  }
};
var Di = /^([a-z][a-z0-9.+-]+):/i;
var Ni = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
function Li(t3) {
  if (!t3 || "<anonymous>" === t3) return false;
  const i4 = Di.exec(t3);
  return !i4 || Ni.includes(i4[1].toLowerCase());
}
function Bi(t3, i4, e2, s2, n2) {
  const r2 = { platform: t3, filename: i4, function: "<anonymous>" === e2 ? "?" : e2, in_app: Li(i4) };
  return O(s2) || (r2.lineno = s2), O(n2) || (r2.colno = n2), r2;
}
var Ui = (t3, i4) => {
  const e2 = -1 !== t3.indexOf("safari-extension"), s2 = -1 !== t3.indexOf("safari-web-extension");
  return e2 || s2 ? [-1 !== t3.indexOf("@") ? t3.split("@")[0] : "?", e2 ? `safari-extension:${i4}` : `safari-web-extension:${i4}`] : [t3, i4];
};
var zi = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i;
var Hi = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i;
var qi = /\((\S*)(?::(\d+))(?::(\d+))\)/;
var Wi = (t3, i4) => {
  const e2 = zi.exec(t3);
  if (e2) {
    const [, t4, s3, n2] = e2;
    return Bi(i4, t4, "?", +s3, +n2);
  }
  const s2 = Hi.exec(t3);
  if (s2) {
    if (s2[2] && 0 === s2[2].indexOf("eval")) {
      const t5 = qi.exec(s2[2]);
      t5 && (s2[2] = t5[1], s2[3] = t5[2], s2[4] = t5[3]);
    }
    const [t4, e3] = Ui(s2[1] || "?", s2[2]);
    return Bi(i4, e3, t4, s2[3] ? +s2[3] : void 0, s2[4] ? +s2[4] : void 0);
  }
};
var Vi = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i;
var Gi = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i;
var Ki = (t3, i4) => {
  const e2 = Vi.exec(t3);
  if (e2) {
    if (e2[3] && e2[3].indexOf(" > eval") > -1) {
      const t5 = Gi.exec(e2[3]);
      t5 && (e2[1] = e2[1] || "eval", e2[3] = t5[1], e2[4] = t5[2], e2[5] = "");
    }
    let t4 = e2[3], s2 = e2[1] || "?";
    return [s2, t4] = Ui(s2, t4), Bi(i4, t4, s2, e2[4] ? +e2[4] : void 0, e2[5] ? +e2[5] : void 0);
  }
};
var Ji = /\(error: (.*)\)/;
function Yi(t3, i4) {
  return t3.filename === i4.filename && t3.function === i4.function && t3.module === i4.module && t3.lineno === i4.lineno && t3.colno === i4.colno;
}
function Qi(t3) {
  for (let i4 = 1; 10 >= i4; i4++) {
    const e2 = t3.length - 2 * i4;
    if (0 > e2) break;
    let s2 = true;
    for (let n2 = 0; i4 > n2; n2++) if (!Yi(t3[e2 + n2], t3[e2 + i4 + n2])) {
      s2 = false;
      break;
    }
    if (s2) {
      for (let s3 = 0; i4 > s3; s3++) t3[e2 + s3] = t3[e2 + i4 + s3];
      return t3.length = e2 + i4, { start: e2, length: i4 };
    }
  }
}
function Xi(t3, i4) {
  const e2 = i4.start + i4.length, s2 = te(t3, i4);
  s2 && t3.splice(e2 + s2 === t3.length ? e2 : i4.start, s2);
}
function Zi(t3, i4) {
  let e2 = i4.start;
  for (; e2 > 0 && Yi(t3[e2 - 1], t3[e2 - 1 + i4.length]); ) e2--;
  return i4.start - e2;
}
function te(t3, i4) {
  const e2 = i4.start + i4.length;
  let s2 = e2;
  for (; t3.length > s2 && Yi(t3[s2], t3[s2 - i4.length]); ) s2++;
  return s2 - e2;
}
function ie(t3, i4) {
  const e2 = i4[0];
  let s2 = t3.length - (e2 ? Zi(t3, e2) : 0);
  for (const e3 of i4) s2 -= te(t3, e3);
  return s2;
}
function ee(t3, i4, e2) {
  for (let s2 = 0; t3.length > s2; s2++) {
    const n2 = t3[(i4 + s2) % t3.length], r2 = t3[(e2 + s2) % t3.length];
    if (n2 !== r2) return r2 > n2;
  }
  return false;
}
var se = class {
  match(t3) {
    return this.isDOMException(t3) || this.isDOMError(t3);
  }
  coerce(t3, i4) {
    const e2 = R(t3.stack);
    return { type: this.getType(t3), value: this.getValue(t3), stack: e2 ? t3.stack : void 0, cause: t3.cause ? i4.next(t3.cause) : void 0, synthetic: false };
  }
  getType(t3) {
    return this.isDOMError(t3) ? "DOMError" : "DOMException";
  }
  getValue(t3) {
    const i4 = t3.name || (this.isDOMError(t3) ? "DOMError" : "DOMException");
    return t3.message ? `${i4}: ${t3.message}` : i4;
  }
  isDOMException(t3) {
    return U(t3, "DOMException");
  }
  isDOMError(t3) {
    return U(t3, "DOMError");
  }
};
var ne = class {
  match(t3) {
    return z(t3);
  }
  coerce(t3, i4) {
    var e2;
    const s2 = this.getStack(t3), n2 = void 0 === s2 ? null === (e2 = i4.syntheticException) || void 0 === e2 ? void 0 : e2.stack : void 0, r2 = !!n2;
    return { type: this.getType(t3), value: this.getMessage(t3, i4), stack: null != s2 ? s2 : n2, cause: t3.cause ? i4.next(t3.cause) : void 0, synthetic: r2 };
  }
  getType(t3) {
    return t3.name || t3.constructor.name;
  }
  getMessage(t3, i4) {
    const e2 = t3.message;
    return String(e2.error && "string" == typeof e2.error.message ? e2.error.message : e2);
  }
  getStack(t3) {
    try {
      const i4 = t3.stacktrace;
      if ("string" == typeof i4 && i4.length > 0) return i4;
      const e2 = t3.stack;
      return "string" == typeof e2 && e2.length > 0 ? e2 : void 0;
    } catch (t4) {
      return;
    }
  }
};
var re = class {
  match(t3) {
    return !!U(t3, "ErrorEvent") && (null != t3.error || this.cs(t3));
  }
  coerce(t3, i4) {
    var e2;
    if (null != t3.error) return i4.apply(t3.error);
    const s2 = i4.apply(t3.message);
    return Ci(Ci({}, s2), {}, { stack: null !== (e2 = this.ds(t3)) && void 0 !== e2 ? e2 : s2.stack, synthetic: true });
  }
  cs(t3) {
    return R(t3.message) && t3.message.length > 0;
  }
  ds(t3) {
    var i4, e2;
    const s2 = t3, n2 = null !== (i4 = s2.lineno) && void 0 !== i4 ? i4 : 0, r2 = null !== (e2 = s2.colno) && void 0 !== e2 ? e2 : 0;
    if (R(s2.filename) && 0 !== s2.filename.length && 0 !== n2) return `Error
    at ${s2.filename}:${n2}:${r2}`;
  }
};
var oe = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
var le = class {
  match(t3) {
    return "string" == typeof t3;
  }
  coerce(t3, i4) {
    var e2;
    const [s2, n2] = this.getInfos(t3);
    return { type: null != s2 ? s2 : "Error", value: null != n2 ? n2 : t3, stack: null === (e2 = i4.syntheticException) || void 0 === e2 ? void 0 : e2.stack, synthetic: true };
  }
  getInfos(t3) {
    let i4 = "Error", e2 = t3;
    const s2 = t3.match(oe);
    return s2 && (i4 = s2[1], e2 = s2[2]), [i4, e2];
  }
};
var ae = ["fatal", "error", "warning", "log", "info", "debug"];
function he(t3, i4 = 40) {
  const e2 = Object.keys(t3);
  if (e2.sort(), !e2.length) return "[object has no keys]";
  let s2 = "";
  for (const t4 of e2) {
    const e3 = s2 ? `${s2}, ${t4}` : t4;
    if (e3.length > i4) break;
    s2 = e3;
  }
  return s2;
}
var ue = class {
  match(t3) {
    return "object" == typeof t3 && null !== t3;
  }
  coerce(t3, i4) {
    var e2, s2;
    const n2 = this.getErrorPropertyFromObject(t3);
    return n2 ? i4.apply(n2) : { type: this.getType(t3), value: this.getValue(t3), stack: null !== (e2 = this.getStack(t3)) && void 0 !== e2 ? e2 : null === (s2 = i4.syntheticException) || void 0 === s2 ? void 0 : s2.stack, level: this.isSeverityLevel(t3.level) ? t3.level : "error", synthetic: true };
  }
  getType(t3) {
    if (H(t3)) return t3.constructor.name;
    const i4 = "name" in t3 ? t3.name : void 0;
    return R(i4) && !I(i4) ? i4 : "Error";
  }
  getValue(t3) {
    if ("name" in t3 && "string" == typeof t3.name) {
      let i5 = `'${t3.name}' captured as exception`;
      return "message" in t3 && "string" == typeof t3.message && (i5 += ` with message: '${t3.message}'`), i5;
    }
    if ("message" in t3 && "string" == typeof t3.message) return t3.message;
    const i4 = this.getObjectClassName(t3);
    return `${i4 && "Object" !== i4 ? `'${i4}'` : "Object"} captured as exception with keys: ${he(t3)}`;
  }
  isSeverityLevel(t3) {
    return R(t3) && !I(t3) && ae.indexOf(t3) >= 0;
  }
  getStack(t3) {
    try {
      return R(t3.stacktrace) && t3.stacktrace.length > 0 ? t3.stacktrace : R(t3.stack) && t3.stack.length > 0 ? t3.stack : void 0;
    } catch (t4) {
      return;
    }
  }
  getErrorPropertyFromObject(t3) {
    for (const i4 in t3) if ({}.hasOwnProperty.call(t3, i4)) {
      const e2 = t3[i4];
      if (z(e2)) return e2;
    }
  }
  getObjectClassName(t3) {
    try {
      const i4 = Object.getPrototypeOf(t3);
      return i4 ? i4.constructor.name : void 0;
    } catch (t4) {
      return;
    }
  }
};
var de = class {
  match(t3) {
    return H(t3);
  }
  coerce(t3, i4) {
    var e2;
    const s2 = t3.constructor.name;
    return { type: s2, value: `${s2} captured as exception with keys: ${he(t3)}`, stack: null === (e2 = i4.syntheticException) || void 0 === e2 ? void 0 : e2.stack, synthetic: true };
  }
};
var ce = class {
  match(t3) {
    return B(t3);
  }
  coerce(t3, i4) {
    var e2;
    return { type: "Error", value: `Primitive value captured as exception: ${String(t3)}`, stack: null === (e2 = i4.syntheticException) || void 0 === e2 ? void 0 : e2.stack, synthetic: true };
  }
};
var ve = class {
  match(t3) {
    return U(t3, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(t3);
  }
  isCustomEventWrappingRejection(t3) {
    if (!H(t3)) return false;
    try {
      const i4 = t3.detail;
      return null != i4 && "object" == typeof i4 && "reason" in i4;
    } catch (t4) {
      return false;
    }
  }
  coerce(t3, i4) {
    var e2;
    const s2 = this.getUnhandledRejectionReason(t3);
    return B(s2) ? { type: "UnhandledRejection", value: `Non-Error promise rejection captured with value: ${String(s2)}`, stack: null === (e2 = i4.syntheticException) || void 0 === e2 ? void 0 : e2.stack, synthetic: true } : i4.apply(s2);
  }
  getUnhandledRejectionReason(t3) {
    try {
      if ("reason" in t3) return t3.reason;
      if ("detail" in t3 && null != t3.detail && "object" == typeof t3.detail && "reason" in t3.detail) return t3.detail.reason;
    } catch (t4) {
    }
    return t3;
  }
};
var fe = "$message";
var pe = "$timestamp";
var _e = /* @__PURE__ */ new Set([fe, pe]);
var ge = { enabled: true, max_bytes: 32768 };
function me(t3) {
  var i4;
  return t3 ? { enabled: null !== (i4 = t3.enabled) && void 0 !== i4 ? i4 : ge.enabled, max_bytes: be(t3.max_bytes, ge.max_bytes) } : Ci({}, ge);
}
var ye = class {
  constructor(t3) {
    this.tl = [], this.el = 0, this.Y = me(t3);
  }
  setConfig(t3) {
    this.Y = me(t3), this.il();
  }
  add(t3) {
    const i4 = (function(t4) {
      let i5;
      try {
        i5 = w(t4);
      } catch (t5) {
        return;
      }
      try {
        const t5 = JSON.parse(i5);
        if (!P(t5)) return;
        const e3 = t5, s2 = e3[fe], n2 = e3[pe];
        if (!R(s2) || 0 === s2.trim().length) return;
        if (!R(n2) && !M(n2)) return;
        return { step: e3, json: i5 };
      } catch (t5) {
        return;
      }
    })(t3);
    if (!i4) return;
    const e2 = (function(t4) {
      if ("u" > typeof TextEncoder) return new TextEncoder().encode(t4).length;
      const i5 = encodeURIComponent(t4);
      let e3 = 0;
      for (let t5 = 0; i5.length > t5; t5++) "%" === i5[t5] ? (e3 += 1, t5 += 2) : e3 += 1;
      return e3;
    })(i4.json);
    e2 > this.Y.max_bytes || (this.tl.push({ step: i4.step, bytes: e2 }), this.el += e2, this.il());
  }
  getAttachable() {
    return this.tl.map((t3) => t3.step);
  }
  clear() {
    this.tl = [], this.el = 0;
  }
  clearThrough(t3) {
    const i4 = this.tl.findIndex((i5) => i5.step === t3);
    if (-1 !== i4) {
      for (let t4 = 0; i4 >= t4; t4++) this.el -= this.tl[t4].bytes;
      this.tl.splice(0, i4 + 1);
    }
  }
  size() {
    return this.tl.length;
  }
  il() {
    for (; this.el > this.Y.max_bytes && this.tl.length > 0; ) {
      const t3 = this.tl.shift();
      t3 && (this.el -= t3.bytes);
    }
  }
};
function be(t3, i4) {
  if (!M(t3) || 1 / 0 === t3 || -1 / 0 === t3) return i4;
  const e2 = Math.floor(t3);
  return 0 > e2 ? i4 : e2;
}
var we = (t3) => {
  if ("string" != typeof t3) return t3;
  try {
    return JSON.parse(t3);
  } catch (i4) {
    return t3;
  }
};
function $e(t3) {
  return "string" == typeof t3 || t3;
}
function Se(t3) {
  return "string" == typeof t3 ? t3 : void 0;
}
var Ee = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server", "$release_id"];
var ke = "NativeGzipValidationError";
var xe = (t3) => t3.length >= 2 && 31 === t3[0] && 139 === t3[1];
var Te = (t3, i4) => t3 === p.GZipJS || i4 === p.GZipJS || "gzip" === i4;
var Pe = (t3) => !(!t3 || "object" != typeof t3) && "NotReadableError" === ("name" in t3 ? String(t3.name) : "");
var Ce;
var Oe = (t3) => {
  throw bi(ke, `Native gzip produced invalid output: ${t3}`);
};
var Re = 0;
var Ie = false;
var Fe = (Ae = J(function* (t3, i4) {
  18 > t3.size && Oe("too-short");
  const e2 = new Uint8Array(yield t3.slice(0, 10).arrayBuffer());
  xe(e2) && 8 === e2[2] || Oe("invalid-header");
  const s2 = new DataView(yield t3.slice(t3.size - 8).arrayBuffer()), n2 = i4.length >>> 0;
  s2.getUint32(4, true) !== n2 && Oe("invalid-size"), (Ie || 3 > Re) && (s2.getUint32(0, true) !== ((t4) => {
    const i5 = (() => {
      if (Ce) return Ce;
      Ce = [];
      for (let t5 = 0; 256 > t5; t5++) {
        let i6 = t5;
        for (let t6 = 0; 8 > t6; t6++) i6 = 1 & i6 ? 3988292384 ^ i6 >>> 1 : i6 >>> 1;
        Ce[t5] = i6 >>> 0;
      }
      return Ce;
    })();
    let e3 = 4294967295;
    for (let s3 = 0; t4.length > s3; s3++) e3 = i5[255 & (e3 ^ t4[s3])] ^ e3 >>> 8;
    return (4294967295 ^ e3) >>> 0;
  })(i4) && (Ie = true, Oe("invalid-crc")), Re++);
}), function(t3, i4) {
  return Ae.apply(this, arguments);
});
var Ae;
function Me() {
  return Me = J(function* (t3, i4 = true, e2) {
    try {
      const i5 = new TextEncoder().encode(t3), e3 = new globalThis.CompressionStream("gzip"), r2 = e3.writable.getWriter(), o2 = (n2 = J(function* () {
        for (let t4 = 0; i5.length > t4; t4 += 65536) yield r2.write(i5.subarray(t4, t4 + 65536));
        yield r2.close();
      }), function() {
        return n2.apply(this, arguments);
      })().catch((s2 = J(function* (t4) {
        try {
          yield r2.abort(t4);
        } catch (t5) {
        }
        throw t4;
      }), function(t4) {
        return s2.apply(this, arguments);
      })), l2 = new Response(e3.readable).blob(), [a2] = yield Promise.all([l2, o2]);
      return yield Fe(a2, i5), a2;
    } catch (t4) {
      if (null == e2 ? void 0 : e2.rethrow) throw t4;
      return i4 && console.error("Failed to gzip compress data", t4), null;
    }
    var s2, n2;
  }), Me.apply(this, arguments);
}
var je = {}.propertyIsEnumerable;
function De(t3, i4) {
  try {
    return Be(t3, i4, { ancestors: /* @__PURE__ */ new WeakSet(), remainingNodes: 1e4 }, 0);
  } catch (t4) {
    return [];
  }
}
function Ne(t3, i4, e2, s2) {
  if (0 >= e2.remainingNodes) return { stringValue: ci };
  if (e2.remainingNodes--, D(t3)) return { boolValue: t3 };
  if ("bigint" == typeof t3) return (function(t4, i5) {
    const e3 = t4.toString(), s3 = BigInt("9223372036854775808");
    return t4 >= s3 || -s3 > t4 ? (null == i5 || i5.debug(`Attribute ${e3} is outside the int64 range; encoding it as a string`), { stringValue: e3 }) : { intValue: e3 };
  })(t3, i4);
  if ("number" == typeof t3) {
    if (!Number.isFinite(t3)) return { stringValue: String(t3) };
    if (Number.isInteger(t3)) {
      if (Number.isSafeInteger(t3)) return { intValue: String(t3) };
      if (typeof BigInt > "u") return { stringValue: String(t3) };
      const e3 = BigInt(t3).toString();
      return t3 >= 9223372036854776e3 || -9223372036854776e3 > t3 ? (null == i4 || i4.debug(`Attribute ${e3} is outside the int64 range; encoding it as a string`), { stringValue: e3 }) : { intValue: e3 };
    }
    return { doubleValue: t3 };
  }
  if ("string" == typeof t3) return { stringValue: fi(t3) };
  if ("function" == typeof t3) return { stringValue: "[Function]" };
  if ("symbol" == typeof t3) return { stringValue: String(t3) };
  if ("object" == typeof t3 && null !== t3) {
    if (e2.ancestors.has(t3)) return { stringValue: "[Circular]" };
    if (s2 >= 20) return { stringValue: ci };
    if (t3 instanceof Date) {
      const i5 = t3.getTime(), e3 = Number.isFinite(i5) ? t3.toISOString() : String(t3);
      return { stringValue: "string" == typeof e3 ? fi(e3) : String(e3) };
    }
    e2.ancestors.add(t3);
    try {
      try {
        const n2 = t3.toJSON;
        if ("function" == typeof n2) return Ne(n2.call(t3), i4, e2, s2 + 1);
      } catch (t4) {
      }
      return x(t3) ? { arrayValue: { values: Le(t3, i4, e2, s2 + 1) } } : { kvlistValue: { values: Be(t3, i4, e2, s2 + 1) } };
    } finally {
      e2.ancestors.delete(t3);
    }
  }
  return { stringValue: fi(String(t3)) };
}
function Le(t3, i4, e2, s2) {
  const n2 = [], r2 = Math.min(t3.length, 1e3);
  let o2 = 0;
  for (; r2 > o2 && e2.remainingNodes > 0; o2++) try {
    const r3 = o2 in t3 ? t3[o2] : void 0;
    if (A(r3)) continue;
    n2.push(Ne(r3, i4, e2, s2));
  } catch (t4) {
    n2.push({ stringValue: vi });
  }
  return t3.length > o2 && n2.push({ stringValue: ci }), n2;
}
function Be(t3, i4, e2, s2) {
  const n2 = [];
  for (const r2 in t3) if (je.call(t3, r2)) {
    if (!r2) {
      null == i4 || i4.debug("Dropping an attribute with an empty key");
      continue;
    }
    if (n2.length >= 1e3 || 0 >= e2.remainingNodes) {
      null == i4 || i4.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
      break;
    }
    try {
      const o2 = t3[r2];
      if (F(o2) || O(o2)) continue;
      n2.push({ key: fi(r2), value: Ne(o2, i4, e2, s2) });
    } catch (t4) {
      n2.push({ key: fi(r2), value: { stringValue: vi } });
    }
  }
  return n2;
}
var Ue = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
function ze(t3, i4) {
  const e2 = pi({}, t3), s2 = {};
  for (const t4 of Ue) ({}).hasOwnProperty.call(e2, t4) && (s2[t4] = e2[t4], delete e2[t4]);
  return [...De(e2, i4), ...De(s2, i4)];
}
var He = { darwin: "macOS", win32: "Windows", cygwin: "Windows", linux: "Linux", android: "Android", freebsd: "FreeBSD", openbsd: "OpenBSD", netbsd: "NetBSD", sunos: "SunOS", aix: "AIX", haiku: "Haiku", "Mac OS X": "macOS" };
var qe = { text: "INFO", number: 9 };
var We = { trace: { text: "TRACE", number: 1 }, debug: { text: "DEBUG", number: 5 }, info: qe, warn: { text: "WARN", number: 13 }, error: { text: "ERROR", number: 17 }, fatal: { text: "FATAL", number: 21 } };
function Ve(t3) {
  try {
    return fi(String(t3));
  } catch (t4) {
    return vi;
  }
}
function Ge(t3, i4, e2, s2) {
  const n2 = t3.level || "info", { text: r2, number: o2 } = We[n2] || qe, l2 = (function(t4 = Date.now()) {
    return String(t4) + "000000";
  })(M(s2) ? s2 : void 0), a2 = {};
  i4.distinctId && (a2.posthogDistinctId = i4.distinctId), i4.sessionId && (a2.sessionId = i4.sessionId), i4.windowId && (a2["window.id"] = i4.windowId), A(i4.sessionStartTimestamp) || (a2.sessionStartTimestamp = String(i4.sessionStartTimestamp)), A(i4.lastActivityTimestamp) || (a2.lastActivityTimestamp = String(i4.lastActivityTimestamp)), i4.currentUrl && (a2["url.full"] = i4.currentUrl), i4.screenName && (a2["screen.name"] = i4.screenName), i4.appState && (a2["app.state"] = i4.appState), i4.activeFeatureFlags && i4.activeFeatureFlags.length > 0 && (a2.feature_flags = i4.activeFeatureFlags);
  const h2 = Ci({}, a2), u2 = t3.attributes;
  if (u2) {
    let t4 = [];
    try {
      t4 = Object.keys(u2);
    } catch (i5) {
      t4 = [];
    }
    for (const i5 of t4) {
      let t5;
      try {
        t5 = u2[i5];
      } catch (i6) {
        t5 = vi;
      }
      Object.defineProperty(h2, i5, { value: t5, enumerable: true, writable: true, configurable: true });
    }
  }
  const d2 = { timeUnixNano: l2, observedTimeUnixNano: l2, severityNumber: o2, severityText: r2, body: { stringValue: Ve(t3.body) }, attributes: De(h2, e2) };
  return t3.trace_id && (d2.traceId = t3.trace_id), t3.span_id && (d2.spanId = t3.span_id), O(t3.trace_flags) || (d2.flags = t3.trace_flags), d2;
}
function Ke(t3, i4, e2) {
  return (function(t4, i5, e3) {
    return Ci(Ci(Ci(Ci({}, pi({}, t4.resourceAttributes)), {}, { "service.name": t4.serviceName || "unknown_service" }, t4.environment && { "deployment.environment": t4.environment }), t4.serviceVersion && { "service.version": t4.serviceVersion }), {}, { "telemetry.sdk.name": i5, "telemetry.sdk.version": e3 });
  })(t3, i4, e2);
}
function Je(t3, i4, e2, s2) {
  return { resourceLogs: [{ resource: { attributes: ze(i4) }, scopeLogs: [{ scope: { name: e2, version: s2 }, logRecords: t3 }] }] };
}
var Ye = class {
  constructor(t3) {
    this.G = t3, this.Z = 0;
  }
  get pending() {
    return !!this.J;
  }
  arm(t3) {
    this.clear(), this.Z = Date.now() + t3, this.J = Si(() => {
      this.J = void 0, this.G();
    }, t3);
  }
  armNoEarlierThan(t3) {
    this.J && Date.now() + t3 <= this.Z || this.arm(t3);
  }
  clear() {
    this.J && (clearTimeout(this.J), this.J = void 0);
  }
};
var Qe = class {
  constructor(t3, i4, e2, s2, n2, r2 = () => Promise.resolve(), o2, l2 = () => false) {
    var a2;
    this._instance = t3, this.Y = i4, this.$ = e2, this.nl = s2, this.sl = n2, this.rl = r2, this.ll = o2, this.al = l2, this.X = new Ye(() => this.ul()), this.tt = null, this.cl = 0, this.hl = 0, this.dl = null, this.ct = new gi(), this.dt = 0, this.ht = 1, this.vl = 0, this.fl = 0, this.pl = false, this.gl = i4.maxBufferSize, this.ml = Math.max(null !== (a2 = i4.maxQueueSize) && void 0 !== a2 ? a2 : i4.maxBufferSize, i4.maxBufferSize), this.yl = i4.flushIntervalMs, this.bl = i4.maxBatchRecordsPerPost, this._l = i4.rateCapWindowMs, this.wl = i4.maxLogsPerInterval;
  }
  clearQueue() {
    this.hl++, this._instance.setPersistedProperty(f.LogsQueue, []);
  }
  get bt() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this._instance.getPersistedProperty(f.LogsQueue)) || void 0 === i4 ? void 0 : i4.length) && void 0 !== t3 ? t3 : 0;
  }
  get throttled() {
    return this.ct.isOpen();
  }
  reset() {
    this.X.clear(), this.vl = 0, this.fl = 0, this.pl = false, this.dt = 0, this.ht = 1, this.ct.reset(), this.bl = this.Y.maxBatchRecordsPerPost;
  }
  onReconnect() {
    this.dt = 0, this.ht = 1, this.ct.isOpen() ? this.kl() && this.At() : this.ul();
  }
  captureLog(t3, i4) {
    var e2;
    if (this._instance.isDisabled) return;
    if (this._instance.optedOut) return;
    if (!(null == t3 ? void 0 : t3.body)) return;
    const s2 = this.xt(t3);
    if (null === s2) return;
    if (!s2.body) return void this.$.info("Log was rejected in beforeSend function");
    if (!this.Sl()) return;
    const n2 = { record: Ge(s2, null !== (e2 = null == i4 ? void 0 : i4.context) && void 0 !== e2 ? e2 : this.nl(), this.$, null == i4 ? void 0 : i4.occurredAtMs) };
    this.sl(() => this.xl(n2));
  }
  xt(t3) {
    const i4 = this.Y.beforeSend;
    if (!i4) return t3;
    const e2 = x(i4) ? i4 : [i4];
    let s2 = t3;
    for (const t4 of e2) try {
      const i5 = t4(s2);
      if (!i5) return this.$.info("Log was rejected in beforeSend function"), null;
      s2 = i5;
    } catch (t5) {
      return this.$.error("Error in beforeSend function for log:", t5), null;
    }
    return s2;
  }
  Sl() {
    if (void 0 === this.wl) return true;
    const t3 = Date.now(), i4 = t3 - this.vl;
    return this._l > i4 && i4 >= 0 || (this.vl = t3, this.fl = 0, this.pl = false), this.wl > this.fl ? (this.fl++, true) : (this.pl || (this.$.warn(`captureLog dropping logs: exceeded ${this.wl} logs per ${this._l}ms`), this.pl = true), false);
  }
  flush() {
    var t3 = this;
    return J(function* () {
      if (!t3._instance.isDisabled) return t3.tt || (t3.tt = t3.$l().finally(() => {
        t3.tt = null;
      })), t3.tt;
    })();
  }
  $l() {
    var t3 = this;
    return J(function* () {
      var i4;
      if (t3.X.clear(), t3.Cl()) return;
      let e2 = null !== (i4 = t3._instance.getPersistedProperty(f.LogsQueue)) && void 0 !== i4 ? i4 : [];
      if (0 === e2.length) return;
      const s2 = e2.length;
      let n2 = 0;
      for (; e2.length > 0 && s2 > n2; ) {
        var r2, o2;
        if (t3.Cl()) return;
        const i5 = t3.hl;
        t3.cl = 0;
        const s3 = Math.min(e2.length, t3.bl), l2 = e2.slice(0, s3), a2 = Je(l2.map((t4) => t4.record), t3.Tl(), null !== (r2 = t3.ll) && void 0 !== r2 ? r2 : t3._instance.getLibraryId(), t3._instance.getLibraryVersion()), h2 = yield t3._instance.Ml(a2);
        if (t3.hl !== i5) return;
        if ("too-large" === h2.kind && l2.length > 1) t3.bl = Math.max(1, Math.floor(l2.length / 2)), t3.$.warn(`Logs batch of size ${l2.length} was too large for the ingestion endpoint, reducing batch size to ${t3.bl}`);
        else {
          if (t3.ct.record(h2), t3.X.pending && t3.X.arm(Math.max(t3.yl, t3.ct.remainingMs())), "retry-later" === h2.kind) throw h2.error;
          if ("too-large" === h2.kind ? t3.$.warn("Dropping a single log record with batch size 1 — the record is larger than the server cap and cannot be split further.") : "ok" === h2.kind && t3.Y.maxBatchRecordsPerPost > t3.bl && (t3.bl = Math.min(t3.Y.maxBatchRecordsPerPost, t3.bl + 1)), yield t3.Il(l2.length), e2 = null !== (o2 = t3._instance.getPersistedProperty(f.LogsQueue)) && void 0 !== o2 ? o2 : [], n2 += l2.length, "fatal" === h2.kind) throw h2.error;
        }
      }
    })();
  }
  Cl() {
    return !!this.al() && (this.kl() && this.clearQueue(), true);
  }
  Il(t3) {
    var i4 = this;
    return J(function* () {
      var e2;
      const s2 = Math.max(0, t3 - i4.cl), n2 = null !== (e2 = i4._instance.getPersistedProperty(f.LogsQueue)) && void 0 !== e2 ? e2 : [];
      i4._instance.setPersistedProperty(f.LogsQueue, n2.slice(s2)), yield i4.rl();
    })();
  }
  Tl() {
    return Ke(this.Y, this._instance.getLibraryId(), this._instance.getLibraryVersion());
  }
  xl(t3) {
    var i4;
    if (this._instance.optedOut) return;
    const e2 = null !== (i4 = this._instance.getPersistedProperty(f.LogsQueue)) && void 0 !== i4 ? i4 : [];
    this.ml > e2.length || (e2.shift(), this.cl++, this.$.info("Logs queue is full, dropping oldest record.")), e2.push(t3), this._instance.setPersistedProperty(f.LogsQueue, e2), this.gl > e2.length || this.ct.isOpen() ? this.At() : this.ul();
  }
  At() {
    this.X.pending || this.X.arm(Math.max(this.yl, this.ct.remainingMs()));
  }
  $t() {
    return Math.max((function(t3, i4, e2) {
      const s2 = Math.min(Math.max(0, i4 - 1), 6), n2 = t3 * Math.pow(2, s2);
      return Math.round(Math.min(n2, Math.max(3e4, t3)) * e2);
    })(this.yl, this.dt, this.ht), this.ct.remainingMs());
  }
  kl() {
    const t3 = this._instance.getPersistedProperty(f.LogsQueue);
    return !!t3 && t3.length > 0;
  }
  shutdown(t3) {
    var i4 = this;
    return J(function* () {
      i4.X.clear();
      const e2 = i4.flush().catch(() => {
      });
      void 0 !== t3 ? yield Ei(e2, t3) : yield e2;
    })();
  }
  flushWithTimeout(t3) {
    var i4 = this;
    return J(function* () {
      const e2 = i4.flush();
      yield Ei(e2, t3, () => {
        e2.catch(() => {
        });
      });
    })();
  }
  flushInBackground() {
    if (this.dl) return this.dl;
    const t3 = this.flush().then(() => {
      this.dt = 0, this.ht = 1;
    }, (t4) => {
      this.dt++, this.ht = 0.75 + 0.5 * Math.random(), this.$.error("PostHog logs flush failed:", t4);
    }).finally(() => {
      this.dl === t3 && (this.dl = null), !this._instance.isDisabled && this.kl() && this.X.armNoEarlierThan(this.$t());
    });
    return this.dl = t3, t3;
  }
  ul() {
    this.flushInBackground();
  }
};
var Xe = (t3, { debugEnabled: i4 } = {}) => {
  const e2 = /* @__PURE__ */ new Set(), s2 = { Lt(e3, ...s3) {
    let n2;
    try {
      n2 = typeof window > "u" ? void 0 : window;
    } catch (t4) {
      return;
    }
    n2 && (v.DEBUG || n2.POSTHOG_DEBUG || i4) && !O(n2.console) && n2.console && ("__rrweb_original__" in n2.console[e3] ? n2.console[e3].__rrweb_original__ : n2.console[e3])(t3, ...s3);
  }, debug(...t4) {
    s2.Lt("debug", ...t4);
  }, info(...t4) {
    s2.Lt("log", ...t4);
  }, warn(...t4) {
    s2.Lt("warn", ...t4);
  }, error(...t4) {
    s2.Lt("error", ...t4);
  }, critical(...i5) {
    console.error(t3, ...i5);
  }, uninitializedWarning(t4) {
    e2.has(t4) || (e2.add(t4), s2.critical(`You must initialize PostHog before calling ${t4}`));
  }, createLogger: (i5, e3) => Xe(`${t3} ${i5}`, e3) };
  return s2;
};
var Ze = Xe("[PostHog.js]");
var ts = (t3, i4) => Ze.createLogger(t3, i4);
var is = { "conversations.js": "sha384-uZxNkIx1moz2DzjkQC0Z/JopBnCgWcgSE7nqA8XVLIsIJSDPxYpOWcfrGBwTnQoW", "crisp-chat-integration.js": "sha384-5ffpz6LE82Ec+4yY2nj4ZdUiwieY8hooMJ5DbCXXguDHa5aFQ52KXCqAC3drmnC5", "dead-clicks-autocapture.js": "sha384-WVt9uRkjUcii6W71vnNv9CZNotmXpTb8T+f2eKy3J+hcaqbfWEUyUQeUfLCj3KRS", "exception-autocapture.js": "sha384-vn1NzJe2Jv0c13Oj2jH/AyIDK3C0GoFJaVCXqCD/SBwwGftE9t8Lz7zHncSLZcBA", "intercom-integration.js": "sha384-rfiIEwOZK4mxiVE59aWIZDruUpSoOabeGTR7bNhNI461oTxvM+8kr95Tc30rGKay", "lazy-recorder.js": "sha384-3OvLVop8Tia1Rj5N8VYLKnH7R8AKUvayi/YHumCe+XIyV/vqsSue1PJ/kf8zfDms", "logs.js": "sha384-avmQKqDR69nDAgaYo4mieXfXQncCAn+qky2Mmrg7eybEMFkggtrldIH65c6UT0j7", "metrics.js": "sha384-gbto79pZ3QF7rCavmzObt2yCnYiZujGnJxO45KHy68+3Lbe3b8Qh4s1OnfrKtwMy", "network-metrics.js": "sha384-CdFwbQ/oDO1vq+jpWrASgw2oTmP1+QG/69QM0EV+cutZGitrr9zBcBFqnOv8io+O", "recorder.js": "sha384-YEqK3IX3zgbRTWAzLHHq60qcv/6Zr8DYDld1T8Db6J3MiB0IY+7Qc0Q8+SzAf8gZ", "surveys.js": "sha384-QFbDFLivFDVgWV0HCLOv7wid5DMrDi8R9+OHdIpMsqc6V0c1237pphH52yy1pxJs", "tracing-headers.js": "sha384-15MpeAsefevxRbRTRXHK7UF9QZbgZ5/Ljgyavym40pTr5Yx4USfyxPhu/FFR8Dy4", "web-vitals-soft-navs.js": "sha384-recN8i2tLQWaeNtCAnErAmFlgg4+33FAHvs8l84aE+SHr6oqLAPwhFVZdP4SfKT6", "web-vitals-with-attribution-soft-navs.js": "sha384-f9L4YQQre9lKeUzyvy2Kt4dHLIXECipeMmbr7SPQAOqLi+ZCHbh1I1g/OwsK/zrp", "web-vitals-with-attribution.js": "sha384-QVSLDmgzPE1K6g6gBB8QKx/YDQbI2ot0gAcajFIAkGf34SWA3oe6m+WzcmbzpVjD", "web-vitals.js": "sha384-wNvgQ2MIesvfVwpUOblaIO/5weiMjR0Ld1eSNtW14MURV24BwfW8Svo6TsBJ3Bk9", "web-experiments.js": "sha384-f754Abh1sYSzU1pojiUCPB7hjM4rWqwl9gDbdRoldOkBUCG0ycF60r9V+H9dqI3q", "webmcp.js": "sha384-bfKjSdrA1abPHistMmBht5W26DBbwhBEGkbEJGQDY74w/Zba6uyOb+oYZNX1eop4" };
var es = /^sha384-[A-Za-z0-9+/]{64}$/;
var ss;
var ns = (t3) => {
  var i4;
  return (null == t3 ? void 0 : t3.config.require_subresource_integrity) ? t3.__loadExternalDependency : null === (i4 = d.__PosthogExtensions__) || void 0 === i4 ? void 0 : i4.loadExternalDependency;
};
var rs = "$early_access_features";
var os = "$active_feature_flags";
var ls = "$feature_flag_details";
var as = "$feature_flag_errors";
var hs = "$feature_flag_evaluated_at";
var us = "$feature_flag_request_id";
var ds = "$minimal_flag_called_events";
var cs = "$enabled_feature_flags";
var vs = "$stored_group_properties";
var fs = "$stored_person_properties";
var ps = "$flag_call_reported";
var _s = "$flag_call_reported_session_id";
var gs = "$feature_flag_payloads";
var ms = "$override_feature_flags";
var ys = "$override_feature_flag_payloads";
var bs = "visibilitychange";
var ws = "$web_vitals_enabled_server_side";
var $s = "$web_vitals_allowed_metrics";
var Ss = "$exception_capture_enabled_server_side";
var Es = (t3) => {
  try {
    return JSON.parse(t3());
  } catch (t4) {
    return null;
  }
};
var ks = (t3, i4, e2, s2) => {
  const n2 = s2.ph_load_toolbar || s2.ph_load_editor;
  "function" == typeof n2 ? n2(t3, i4) : e2.warn("No toolbar load function found");
};
var xs = (i4, e2, n2, r2, o2) => {
  var l2;
  const a2 = t;
  if (!a2 || (null == s ? void 0 : s.getElementById("__POSTHOG_TOOLBAR__"))) return false;
  a2.localStorage.setItem("_postHogToolbarParams", JSON.stringify(Ci(Ci({}, i4), {}, { source: void 0 })));
  const h2 = null !== (l2 = a2.ph_toolbar_state) && void 0 !== l2 ? l2 : 0;
  if (2 === h2) ks(i4, e2, n2, a2);
  else if (0 === h2) {
    a2.ph_toolbar_state = 1, r2((t4) => {
      if (t4) return n2.error("Failed to load the toolbar", t4), void (a2.ph_toolbar_state = 0);
      a2.ph_toolbar_state = 2, ks(i4, e2, n2, a2);
    });
    let t3 = null == s ? void 0 : s.body;
    o2(() => {
      (1 !== a2.ph_toolbar_state || t3 && t3 !== (null == s ? void 0 : s.body)) && (t3 = null == s ? void 0 : s.body, a2.ph_toolbar_state = 0, xs(i4, e2, n2, r2, () => {
      }));
    });
  }
  return true;
};
var Ts = ts("[ExternalScriptsLoader]");
var Ps = (t3) => {
  const i4 = null == s ? void 0 : s.querySelectorAll("script");
  if (i4) {
    for (let e2 = 0; i4.length > e2; e2++) if (i4[e2].src === t3 || i4[e2].getAttribute("src") === t3) return i4[e2];
  }
};
var Cs = (t3, i4, e2) => {
  e2 ? Ts.critical(i4) : Ts.warn(i4), t3(i4);
};
var Os = (t3, i4, e2, n2) => {
  if (t3.config.disable_external_dependency_loading) return Ts.warn(`${i4} was requested but loading of external scripts is disabled.`), e2("Loading of external scripts is disabled");
  const r2 = () => {
    if (null == s || s.removeEventListener("DOMContentLoaded", r2), t3.config.disable_external_dependency_loading) return e2("Loading of external scripts is disabled");
    if (!s) return e2("document not found");
    let l2 = s.createElement("script");
    if (l2.type = "text/javascript", l2.crossOrigin = "anonymous", n2 && (l2.integrity = n2), l2.src = i4, l2.onload = (t4) => {
      l2.__posthog_loading_callback_fired = true, e2(void 0, t4);
    }, l2.onerror = (t4) => {
      l2.__posthog_loading_error = t4, e2(t4);
    }, t3.config.prepare_external_dependency_script && (l2 = t3.config.prepare_external_dependency_script(l2)), !l2) return e2("prepare_external_dependency_script returned null");
    if (n2 && (!l2.src || l2.integrity !== n2 || "anonymous" !== l2.crossOrigin)) return Cs(e2, `prepare_external_dependency_script must keep src, integrity and crossOrigin 'anonymous' for ${i4}`, true);
    if (t3.config.disable_external_dependency_loading) return e2("Loading of external scripts is disabled");
    const a2 = Ps(l2.src);
    if (a2) {
      if (a2.integrity !== l2.integrity || a2.crossOrigin !== l2.crossOrigin || a2.nonce !== l2.nonce) return e2("Existing script conflicts with prepared script policy");
      if (a2.__posthog_loading_callback_fired) return e2();
      const t4 = a2.__posthog_loading_error;
      return t4 ? e2(t4) : (a2.addEventListener("load", (t5) => {
        a2.__posthog_loading_callback_fired = true, e2(void 0, t5);
      }), void a2.addEventListener("error", (t5) => {
        a2.__posthog_loading_error = t5, e2(t5);
      }));
    }
    if (!s.body) return o2();
    if ("head" === t3.config.external_scripts_inject_target) s.head.appendChild(l2);
    else {
      const t4 = s.querySelectorAll("body > script");
      var h2;
      t4.length > 0 ? null === (h2 = t4[0].parentNode) || void 0 === h2 || h2.insertBefore(l2, t4[0]) : s.body.appendChild(l2);
    }
  }, o2 = () => {
    null == s || s.addEventListener("DOMContentLoaded", r2);
  };
  !s || s.body || Ps(i4) ? r2() : o2();
};
var Rs = {};
var Is = (t3, i4) => {
  let e2 = `/static/${i4}.js?v=${t3.version}`;
  return "toolbar" === i4 && (e2 = `${e2}&t=${((t4 = Date.now()) => {
    const i5 = 3e5;
    return Math.floor(t4 / i5) * i5;
  })()}`), t3.requestRouter.endpointFor("assets", e2);
};
d.__PosthogExtensions__ = d.__PosthogExtensions__ || {};
var Fs = (t3, i4, e2) => {
  if (t3.config.require_subresource_integrity) {
    if ("remote-config" === i4 || "toolbar" === i4) return Cs(e2, `${i4} can't be integrity-verified, so it is not loaded with require_subresource_integrity`);
    if (!s || !("integrity" in s.createElement("script"))) return Cs(e2, "This browser does not support Subresource Integrity", true);
    const n3 = `${i4}.js`, r2 = is[n3];
    return R(r2) && es.test(r2) ? void Os(t3, t3.requestRouter.endpointFor("assets", `/static/${t3.version}/${n3}`), e2, r2) : Cs(e2, `No integrity hash for ${n3}`, true);
  }
  if ("remote-config" === i4) {
    const i5 = t3.requestRouter.endpointFor("assets", `/array/${t3.config.token}/config.js`);
    return void Os(t3, i5, e2);
  }
  const n2 = t3.config.strict_script_versioning;
  if (n2) {
    const s2 = t3.requestRouter.endpointFor("assets", `/static/${t3.version}/${i4}.js`), r2 = Rs[s2];
    if ("fallback" === n2 && r2) {
      if (Ps(r2)) return void Os(t3, r2, e2);
      delete Rs[s2];
    }
    return void Os(t3, s2, "fallback" === n2 ? (n3, r3) => {
      if (n3) if ("string" == typeof n3) e2(n3);
      else {
        var o2;
        const n4 = Is(t3, i4);
        Rs[s2] = n4;
        const r4 = Ps(s2);
        null == r4 || null === (o2 = r4.parentNode) || void 0 === o2 || o2.removeChild(r4), Os(t3, n4, e2);
      }
      else e2(void 0, r3);
    } : e2);
  }
  Os(t3, Is(t3, i4), e2);
};
ss = Fs, d.__PosthogExtensions__.loadExternalDependency = Fs, d.__PosthogExtensions__.loadSiteApp = (t3, i4, e2) => {
  if (t3.config.require_subresource_integrity) return Cs(e2, `Site apps can't be integrity-verified, so ${i4} is not loaded with require_subresource_integrity`);
  const s2 = t3.requestRouter.endpointFor("api", i4);
  Os(t3, s2, e2);
}, v.DEBUG = false, v.LIB_VERSION = "1.467.1", v.LIB_NAME = "web";
var As = v;
function Ms(t3, i4) {
  let e2 = `$survey_${i4}/${t3.id}`;
  return t3.current_iteration && t3.current_iteration > 0 && (e2 = `$survey_${i4}/${t3.id}/${t3.current_iteration}`), e2;
}
function js(t3) {
  var i4;
  return !!(null === (i4 = t3.conditions) || void 0 === i4 || null === (i4 = i4.events) || void 0 === i4 || null === (i4 = i4.values) || void 0 === i4 ? void 0 : i4.length);
}
var Ds = (t3, i4) => {
  const e2 = t3[i4];
  if ("*" === e2) return { length: 1, min: 0, max: 1 / 0 };
  if ("+" === e2) return { length: 1, min: 1, max: 1 / 0 };
  if ("?" === e2) return { length: 1, min: 0, max: 1 };
  if ("{" !== e2) return null;
  const s2 = /^\{(\d+)(,(\d*))?\}/.exec(t3.slice(i4));
  if (!s2) return null;
  const n2 = Number(s2[1]), r2 = s2[2] ? "" === s2[3] ? 1 / 0 : Number(s2[3]) : n2;
  return { length: s2[0].length, min: n2, max: r2 };
};
var Ns = (t3) => ({ atoms: [], variable: false, complex: false, flags: t3 });
var Ls = /^\(\?([ims]*)(?:-([ims]*))?:/;
var Bs = (t3, i4, e2) => ["i", "s"].filter((s2) => 0 > e2.indexOf(s2) && (t3 + i4).indexOf(s2) >= 0).join("");
var Us = { n: "\n", r: "\r", t: "	", f: "\f", v: "\v" };
var zs = (t3, i4) => i4 ? [t3, t3.toUpperCase()] : [t3];
var Hs = (t3) => {
  if (t3.complex) return false;
  const i4 = t3.flags.indexOf("i") >= 0, e2 = ((t4, i5) => {
    const e3 = { delimiterPositions: /* @__PURE__ */ Object.create(null), optionalLiterals: /* @__PURE__ */ Object.create(null), literalsBySpelling: /* @__PURE__ */ Object.create(null), nonLiteralSources: [], variableTermsBefore: [], variableTerms: 0 }, s3 = /* @__PURE__ */ Object.create(null);
    return t4.atoms.forEach((t5, n3) => {
      var r3;
      e3.variableTermsBefore.push(e3.variableTerms), t5.max > t5.min && e3.variableTerms++;
      const o2 = t5.literal;
      void 0 !== o2 ? (((t6) => void 0 !== t6.literal && t6.min === t6.max && t6.min > 0)(t5) ? ((r3 = e3.delimiterPositions)[o2] || (r3[o2] = [])).push(n3) : e3.optionalLiterals[o2] = true, zs(o2, i5).forEach((t6) => {
        const i6 = e3.literalsBySpelling[t6];
        e3.literalsBySpelling[t6] = void 0 === i6 || i6 === o2 ? o2 : null;
      })) : t5.zeroWidth || s3[t5.source] || (s3[t5.source] = true, e3.nonLiteralSources.push(t5.source));
    }), e3;
  })(t3, i4), s2 = Object.keys(e2.delimiterPositions);
  if (0 === s2.length || e2.nonLiteralSources.length * s2.length > 1e4) return false;
  const n2 = (r2 = t3.flags, e2.nonLiteralSources.map((t4) => {
    try {
      return new RegExp(`^(?:${t4})$`, r2);
    } catch (t5) {
      return /[^]/;
    }
  }));
  var r2;
  return s2.some((t4) => ((t5, i5, e3, s3) => !i5.optionalLiterals[t5] && zs(t5, e3).every((e4) => i5.literalsBySpelling[e4] === t5) && !s3.some((i6) => i6.test(t5)))(t4, e2, i4, n2) && ((t5, i5) => {
    const e3 = i5.variableTermsBefore;
    for (let s3 = 0; t5.length > s3; s3++) if ((t5.length > s3 + 1 ? e3[t5[s3 + 1]] : i5.variableTerms + e3[t5[0]]) - e3[t5[s3]] > 1) return false;
    return true;
  })(e2.delimiterPositions[t4], e2));
};
var qs = "invalid";
var Ws = "unsafe";
var Vs = /* @__PURE__ */ new Map();
var Gs = /* @__PURE__ */ new Set();
var Ks = (t3) => {
  if ("string" != typeof t3) return qs;
  const i4 = Vs.get(t3);
  if (void 0 !== i4) return i4;
  let e2;
  try {
    e2 = new RegExp(t3);
  } catch (t4) {
    e2 = qs;
  }
  return e2 !== qs && ((t4) => {
    const i5 = [Ns("")];
    let e3, s2, n2 = false;
    for (let a2 = 0; t4.length > a2; a2++) {
      const h2 = t4[a2], u2 = e3, d2 = s2, c2 = n2 && "?" === h2;
      e3 = void 0, s2 = void 0, n2 = false;
      const v2 = i5[i5.length - 1];
      if (c2) continue;
      const f2 = u2 || d2 ? Ds(t4, a2) : null;
      if (f2) {
        if (u2 && f2.max > 1 && u2.variable && !Hs(u2)) return true;
        d2 && (d2.min *= f2.min, d2.max *= f2.max), v2.variable || (v2.variable = f2.max > f2.min), a2 += f2.length - 1, n2 = true;
        continue;
      }
      let p2;
      if ("\\" === h2) {
        var r2, o2;
        const i6 = null !== (r2 = t4[a2 + 1]) && void 0 !== r2 ? r2 : "";
        a2++, /[uxckpP0-9]/.test(i6) ? (v2.complex = true, p2 = { source: "[^]", min: 1, max: 1 }) : p2 = "b" === i6 || "B" === i6 ? { source: "", zeroWidth: true, min: 1, max: 1 } : /[dDwWsS]/.test(i6) ? { source: `\\${i6}`, min: 1, max: 1 } : { source: `\\${i6}`, literal: null !== (o2 = Us[i6]) && void 0 !== o2 ? o2 : i6, min: 1, max: 1 };
      } else if ("[" === h2) {
        const i6 = a2;
        for (a2++; t4.length > a2 && "]" !== t4[a2]; a2++) "\\" === t4[a2] && a2++;
        p2 = { source: t4.slice(i6, a2 + 1), min: 1, max: 1 };
      } else if ("(" === h2) {
        const e4 = Ns(v2.flags);
        if ("?" === t4[a2 + 1]) {
          const i6 = t4.slice(a2), s3 = /^\(\?(?::|=|!|<=|<!|<[^>]*>)/.exec(i6), n3 = s3 ? null : Ls.exec(i6);
          if (s3) a2 += s3[0].length - 1, e4.complex = /^\(\?<?[=!]/.test(s3[0]);
          else if (n3) {
            var l2;
            a2 += n3[0].length - 1, e4.complex = true, e4.flags = Bs(v2.flags, n3[1], null !== (l2 = n3[2]) && void 0 !== l2 ? l2 : "");
          } else a2++, e4.complex = true;
        }
        i5.push(e4);
      } else if (")" === h2) {
        if (i5.length > 1) {
          const t5 = i5.pop(), s3 = i5[i5.length - 1];
          s3.variable || (s3.variable = t5.variable), s3.complex = true, e3 = t5;
        }
      } else "|" === h2 ? v2.complex = true : p2 = "^" === h2 || "$" === h2 ? { source: "", zeroWidth: true, min: 1, max: 1 } : "." === h2 ? { source: ".", min: 1, max: 1 } : { source: h2, literal: h2, min: 1, max: 1 };
      p2 && (v2.atoms.push(p2), s2 = p2);
    }
    return false;
  })(t3) && (e2 = Ws, !Gs.has(t3) && 100 > Gs.size && (Gs.add(t3), ((t4) => {
    try {
      let i5 = "u" > typeof console ? console.warn : void 0;
      for (; "function" == typeof i5 && "__rrweb_original__" in i5; ) i5 = i5.__rrweb_original__;
      "function" == typeof i5 && i5.call(console, "[PostHog]", `Ignoring regex "${t4}": a repeated group containing repetition can stall matching, so filters using it never match.`);
    } catch (t5) {
    }
  })(t3))), 100 > Vs.size || Vs.clear(), Vs.set(t3, e2), e2;
};
var Js = (t3) => Ks(t3) === Ws;
var Ys = (t3, i4) => {
  const e2 = Ks(i4);
  if (e2 === qs || e2 === Ws) return false;
  try {
    return e2.test(t3);
  } catch (t4) {
    return false;
  }
};
var Qs = (t3) => t3.toLowerCase();
var Xs = { exact: (t3, i4) => i4.some((i5) => t3.some((t4) => i5 === t4)), is_not: (t3, i4) => i4.every((i5) => t3.every((t4) => i5 !== t4)), regex: (t3, i4) => i4.some((i5) => t3.some((t4) => Ys(i5, t4))), not_regex: (t3, i4) => !t3.some(Js) && i4.every((i5) => t3.every((t4) => !Ys(i5, t4))), icontains: (t3, i4) => i4.map(Qs).some((i5) => t3.map(Qs).some((t4) => i5.includes(t4))), not_icontains: (t3, i4) => i4.map(Qs).every((i5) => t3.map(Qs).every((t4) => !i5.includes(t4))), gt: (t3, i4) => i4.some((i5) => {
  const e2 = parseFloat(i5);
  return !isNaN(e2) && t3.some((t4) => e2 > parseFloat(t4));
}), lt: (t3, i4) => i4.some((i5) => {
  const e2 = parseFloat(i5);
  return !isNaN(e2) && t3.some((t4) => e2 < parseFloat(t4));
}) };
function Zs(t3, i4) {
  return !t3 || Object.entries(t3).every(([t4, e2]) => {
    const s2 = null == i4 ? void 0 : i4[t4];
    if (null == s2) return false;
    const n2 = Xs[e2.operator];
    return !!n2 && n2(e2.values.map(String), [String(s2)]);
  });
}
var tn = "$error_tracking_suppression_rules";
var en = "$error_tracking_capture_extension_exceptions";
var sn = "webkit-masked-url:";
var nn = [{ value: "isolatedAPI.contexts.topHostname", exact: false }, { value: "No response from target", exact: true }];
var rn = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", sn];
var on = ["__firefox__", "__gCrWeb"];
function ln() {
  return new ji([new se(), new ve(), new re(), new ne(), new de(), new ue(), new le(), new ce()], /* @__PURE__ */ (function(t3, ...i4) {
    return (e2, s2 = 0) => {
      const n2 = [], r2 = e2.split("\n"), o2 = Math.min(r2.length, s2 + 1e3), l2 = [];
      for (let e3 = s2; o2 > e3; e3++) {
        const s3 = r2[e3];
        if (s3.length > 1024) continue;
        const o3 = Ji.test(s3) ? s3.replace(Ji, "$1") : s3;
        if (!o3.match(/\S*Error: /)) {
          for (const e4 of i4) {
            const i5 = e4(o3, t3);
            if (i5) {
              n2.push(i5);
              const t4 = Qi(n2);
              if (t4) {
                for (let i6 = l2.length - 1; i6 >= 0; i6--) {
                  const e5 = l2[i6];
                  if (t4.start >= e5.start + e5.length) break;
                  l2.pop();
                }
                l2.push(t4);
              }
              break;
            }
          }
          if (ie(n2, l2) >= 50) break;
        }
      }
      const a2 = [...l2].sort((t4, i5) => i5.start - t4.start), h2 = a2[a2.length - 1];
      if (h2) {
        const t4 = Zi(n2, h2);
        n2.splice(h2.start - t4, t4);
        for (const i5 of a2) i5.start -= t4;
      }
      for (const t4 of a2) Xi(n2, t4);
      return l2.some((t4) => 0 === t4.start && n2.length === t4.length) && (function(t4) {
        const i5 = t4.map((t5) => `${t5.function}|${t5.filename}|${t5.lineno}|${t5.colno}|${t5.module}`);
        let e3 = 0;
        for (let t5 = 1; i5.length > t5; t5++) ee(i5, t5, e3) && (e3 = t5);
        t4.push(...t4.splice(0, e3));
      })(n2), (function(t4) {
        if (!t4.length) return [];
        const i5 = Array.from(t4);
        return i5.reverse(), i5.slice(0, 50).map((t5) => {
          return Ci(Ci({}, t5), {}, { filename: t5.filename || (e3 = i5, e3[e3.length - 1] || {}).filename, function: t5.function || "?" });
          var e3;
        });
      })(n2);
    };
  })("web:javascript", Wi, Ki));
}
var an = (t3) => z(t3) && ("RangeError" === t3.name && 0 === t3.message.indexOf("Maximum call stack size exceeded") || "InternalError" === t3.name && "too much recursion" === t3.message);
function hn(t3, i4, e2, s2) {
  try {
    if (!R(i4) || 0 === i4.trim().length) return void s2.warn("Ignoring exception step because message must be a non-empty string");
    const { sanitizedProperties: n2, droppedKeys: r2 } = (function(t4) {
      if (!t4) return { sanitizedProperties: {}, droppedKeys: [] };
      const i5 = [];
      return { sanitizedProperties: Object.keys(t4).reduce((e3, s3) => _e.has(s3) ? (i5.push(s3), e3) : (e3[s3] = t4[s3], e3), {}), droppedKeys: i5 };
    })(P(e2) ? Ci({}, e2) : {});
    r2.length > 0 && s2.warn("Ignoring reserved exception step fields", { droppedKeys: r2 }), t3.add(Ci({ [fe]: i4, [pe]: (/* @__PURE__ */ new Date()).toISOString() }, n2));
  } catch (t4) {
    s2.error("Failed to add exception step. Ignoring breadcrumb.", t4);
  }
}
function un(t3, i4, e2, s2) {
  let n2 = t3;
  if (i4 && A(t3.$exception_steps)) try {
    const e3 = i4.getAttachable();
    e3.length > 0 && (n2 = Ci(Ci({}, t3), {}, { $exception_steps: e3 }));
  } catch (t4) {
    e2.error("Failed to read buffered exception steps. Capturing exception without steps.", t4);
  }
  if (!(null == s2 ? void 0 : s2.hasExplicitRelease)) {
    if (null == s2 ? void 0 : s2.configuredRelease) return Ci(Ci({}, n2), s2.configuredRelease);
    const t4 = (function() {
      if ("u" > typeof process) {
        var t5;
        const i6 = null === (t5 = process.env.POSTHOG_RELEASE_ID) || void 0 === t5 ? void 0 : t5.trim();
        if (i6) return i6;
      }
      const i5 = globalThis._posthogReleaseId;
      return "string" == typeof i5 && i5.length > 0 ? i5 : void 0;
    })();
    if (t4) return Ci(Ci({}, n2), {}, { $release_id: t4 });
  }
  return n2;
}
var dn = "$session_recording_remote_config";
var cn = "$replay_sample_rate";
var vn = "$session_is_sampled";
var fn = "$sdk_debug_replay_event_trigger_status";
var pn = "$sdk_debug_replay_linked_flag_trigger_status";
var _n = "$sdk_debug_replay_matched_recording_trigger_groups";
var gn = "$sdk_debug_replay_pending_trigger_conditions";
var mn = "$sdk_debug_replay_remote_trigger_matching_config";
var yn = "$sdk_debug_replay_trigger_groups_count";
var bn = "$sdk_debug_replay_url_trigger_status";
function wn(t3) {
  return "ph_replay_pending_buffer_" + JSON.stringify([t3.persistence_name || t3.token, t3.token]);
}
var $n = "disabled";
var Sn = "lazy_loading";
var En = "$surveys";
var kn = "$surveys_loaded_at";
var xn = "PostHog loadExternalDependency extension not found.";
var Tn = "$surveys_activated";
var Pn = "$surveys_activated_session";
var Cn = "$surveys_activated_timestamps";
var On = "distinct_id";
var Rn = "$device_id";
var In = "$device_model";
var Fn = "__alias";
var An = "$fbc_persistence";
var Mn = "$fbp_persistence";
var jn = "__timers";
var Dn = "$heatmaps_enabled_server_side";
var Nn = "$heatmaps_url_allowlist";
var Ln = "$dead_clicks_enabled_server_side";
var Bn = "$product_tours_enabled_server_side";
var Un = "$logs_capture_enabled_server_side";
var zn = "$sesid";
var Hn = "$sess_rec_flush_size";
var qn = "$groups";
var Wn = "ph_product_tours";
var Vn = "$product_tours_activated";
var Gn = "$product_tours_activated_session";
var Kn = "$user_state";
var Jn = "$client_session_props";
var Yn = "$capture_rate_limit";
var Qn = "$initial_campaign_params";
var Xn = "$initial_referrer_info";
var Zn = "$initial_person_info";
var tr = "$epp";
var ir = "$posthog_cookieless";
var er = "$cookieless_mode";
var sr = "$sdk_debug_extensions_init_method";
var nr = "$sdk_debug_extensions_init_time_ms";
var rr = "$sdk_debug_recording_script_not_loaded";
var or = "$sdk_debug_replay_stale_config";
var lr = "anonymous";
var ar = "identified";
var hr = "identified_only";
var ur = "beforeunload";
var dr = "$pageview";
var cr = "$pageleave";
var vr = "$identify";
var fr = "$groupidentify";
function pr(t3, i4) {
  x(t3) && t3.forEach(i4);
}
function _r(t3, i4) {
  if (!A(t3)) if (x(t3)) t3.forEach(i4);
  else if (((t4) => t4 instanceof FormData)(t3)) t3.forEach((t4, e2) => i4(t4, e2));
  else for (const e2 in t3) E.call(t3, e2) && i4(t3[e2], e2);
}
var gr = function(t3, ...i4) {
  for (const e2 of i4) for (const i5 in e2) void 0 !== e2[i5] && (t3[i5] = e2[i5]);
  return t3;
};
function mr(t3) {
  const i4 = Object.keys(t3);
  let e2 = i4.length;
  const s2 = new Array(e2);
  for (; e2--; ) s2[e2] = [i4[e2], t3[i4[e2]]];
  return s2;
}
var yr = function(t3) {
  return function(...i4) {
    try {
      return t3.apply(this, i4);
    } catch (t4) {
      Ze.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Ze.critical(t4);
    }
  };
};
var br = function(t3) {
  const i4 = {};
  return _r(t3, function(t4, e2) {
    (R(t4) && t4.length > 0 || M(t4)) && (i4[e2] = t4);
  }), i4;
};
function wr(t3) {
  const i4 = Ci({}, t3);
  for (const e2 of ["name", "message", "stack", "cause", "errors"]) try {
    e2 in t3 && (i4[e2] = t3[e2]);
  } catch (t4) {
  }
  return i4;
}
var $r = ["herokuapp.com", "vercel.app", "netlify.app"];
function Sr(t3) {
  const i4 = null == t3 ? void 0 : t3.hostname;
  if (!R(i4)) return false;
  const e2 = i4.split(".").slice(-2).join(".");
  for (const t4 of $r) if (e2 === t4) return false;
  return true;
}
function Er(t3, i4, e2, s2) {
  const { capture: n2 = false, passive: r2 = true } = null != s2 ? s2 : {};
  null == t3 || t3.addEventListener(i4, e2, { capture: n2, passive: r2 });
}
function kr(t3) {
  return "ph_toolbar_internal" === t3.name;
}
var xr = (t3) => {
  if (s) {
    try {
      const i4 = t3 + "=", e2 = s.cookie.split(";").filter((t4) => t4.length);
      for (let t4 = 0; e2.length > t4; t4++) {
        let s2 = e2[t4];
        for (; " " == s2.charAt(0); ) s2 = s2.substring(1, s2.length);
        if (0 === s2.indexOf(i4)) return decodeURIComponent(s2.substring(i4.length, s2.length));
      }
    } catch (t4) {
    }
    return null;
  }
};
var Tr = class t2 {
  constructor(t3) {
    if (this.bytes = t3, 16 !== t3.length) throw new TypeError("not 128-bit length");
  }
  static fromFieldsV7(i4, e2, s2, n2) {
    if (!Number.isInteger(i4) || !Number.isInteger(e2) || !Number.isInteger(s2) || !Number.isInteger(n2) || 0 > i4 || 0 > e2 || 0 > s2 || 0 > n2 || i4 > 281474976710655 || e2 > 4095 || s2 > 1073741823 || n2 > 4294967295) throw new RangeError("invalid field value");
    const r2 = new Uint8Array(16);
    return r2[0] = i4 / Math.pow(2, 40), r2[1] = i4 / Math.pow(2, 32), r2[2] = i4 / Math.pow(2, 24), r2[3] = i4 / Math.pow(2, 16), r2[4] = i4 / 256, r2[5] = i4, r2[6] = 112 | e2 >>> 8, r2[7] = e2, r2[8] = 128 | s2 >>> 24, r2[9] = s2 >>> 16, r2[10] = s2 >>> 8, r2[11] = s2, r2[12] = n2 >>> 24, r2[13] = n2 >>> 16, r2[14] = n2 >>> 8, r2[15] = n2, new t2(r2);
  }
  toString() {
    let t3 = "";
    for (let i4 = 0; this.bytes.length > i4; i4++) t3 = t3 + (this.bytes[i4] >>> 4).toString(16) + (15 & this.bytes[i4]).toString(16), 3 !== i4 && 5 !== i4 && 7 !== i4 && 9 !== i4 || (t3 += "-");
    if (36 !== t3.length) throw new Error("Invalid UUIDv7 was generated");
    return t3;
  }
  clone() {
    return new t2(this.bytes.slice(0));
  }
  equals(t3) {
    return 0 === this.compareTo(t3);
  }
  compareTo(t3) {
    for (let i4 = 0; 16 > i4; i4++) {
      const e2 = this.bytes[i4] - t3.bytes[i4];
      if (0 !== e2) return Math.sign(e2);
    }
    return 0;
  }
};
var Pr = class {
  generate() {
    const t3 = this.generateOrAbort();
    if (!O(t3)) return t3;
    {
      this.we = 0;
      const t4 = this.generateOrAbort();
      if (O(t4)) throw new Error("Could not generate UUID after timestamp reset");
      return t4;
    }
  }
  generateOrAbort() {
    const t3 = (() => {
      const t4 = Date.now();
      return M(t4) && isFinite(t4) ? Math.min(Math.max(Math.floor(t4), 0), 281474976710655) : 0;
    })();
    if (t3 > this.we) this.we = t3, this.ke();
    else {
      if (this.we >= t3 + 1e4) return;
      this._e++, this._e > 4398046511103 && (this.we++, this.ke());
    }
    return Tr.fromFieldsV7(this.we, Math.trunc(this._e / Math.pow(2, 30)), this._e & Math.pow(2, 30) - 1, this.Se.nextUint32());
  }
  ke() {
    this._e = 1024 * this.Se.nextUint32() + (1023 & this.Se.nextUint32());
  }
  constructor() {
    this.we = 0, this._e = 0, this.Se = new Rr();
  }
};
var Cr = (t3) => {
  if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
  for (let i4 = 0; t3.length > i4; i4++) t3[i4] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
  return t3;
};
var Or;
var Rr = class {
  nextUint32() {
    var t3;
    return this.xe.length > this.Me || ((null !== (t3 = Or) && void 0 !== t3 ? t3 : Or = "u" > typeof window && !O(window.crypto) && crypto.getRandomValues ? (t4) => {
      try {
        return crypto.getRandomValues(t4);
      } catch (i4) {
        return Cr(t4);
      }
    } : Cr)(this.xe), this.Me = 0), this.xe[this.Me++];
  }
  constructor() {
    this.xe = new Uint32Array(8), this.Me = 1 / 0;
  }
};
var Ir;
var Fr = () => Ar().toString();
var Ar = () => (Ir || (Ir = new Pr())).generate();
var Mr = "";
var jr = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
var Dr = null;
var Nr = { Ce() {
  if (!F(Dr)) return Dr;
  if (Dr = false, s) try {
    const t3 = `__ph_cookie_support_${Fr()}`;
    Nr.Te(t3, "xyz"), Dr = '"xyz"' === xr(t3), Nr.Ae(t3);
  } catch (t3) {
    Dr = false;
  }
  return Dr;
}, Re(t3) {
  Ze.error("cookieStore error: " + t3);
}, Ie: xr, $e(t3) {
  let i4;
  try {
    i4 = JSON.parse(Nr.Ie(t3)) || {};
  } catch (t4) {
  }
  return i4;
}, Te(t3, i4, e2, n2, r2) {
  if (!s) return false;
  try {
    let o2 = "", l2 = "";
    const a2 = (function(t4, i5) {
      if (i5) {
        let i6 = (function(t5, i7 = s) {
          if (Mr) return Mr;
          if (!i7) return "";
          if (["localhost", "127.0.0.1"].includes(t5)) return "";
          const e3 = t5.split(".");
          let n3 = Math.min(e3.length, 8);
          const r3 = "dmn_chk_" + Fr();
          for (; !Mr && n3--; ) {
            const t6 = e3.slice(n3).join("."), s2 = r3 + "=1;domain=." + t6 + ";path=/";
            i7.cookie = s2 + ";max-age=3", i7.cookie.includes(r3) && (i7.cookie = s2 + ";max-age=0", Mr = t6);
          }
          return Mr;
        })(t4);
        if (!i6) {
          const e3 = ((t5) => {
            const i7 = t5.match(jr);
            return i7 ? i7[0] : "";
          })(t4);
          e3 !== i6 && Ze.info("Warning: cookie subdomain discovery mismatch", e3, i6), i6 = e3;
        }
        return i6 ? "; domain=." + i6 : "";
      }
      return "";
    })(s.location.hostname, n2);
    if (e2) {
      const t4 = /* @__PURE__ */ new Date();
      t4.setTime(t4.getTime() + 864e5 * e2), o2 = "; expires=" + t4.toUTCString();
    }
    r2 && (l2 = "; secure");
    const h2 = t3 + "=" + encodeURIComponent(JSON.stringify(i4)) + o2 + "; SameSite=Lax; path=/" + a2 + l2;
    return h2.length > 3686.4 && Ze.warn("cookieStore warning: large cookie, len=" + h2.length), s.cookie = h2, true;
  } catch (t4) {
    return false;
  }
}, Ae(t3, i4) {
  if ((null == s ? void 0 : s.cookie) && (!i4 || !F(xr(t3)))) try {
    Nr.Te(t3, "", -1, i4);
  } catch (t4) {
    return;
  }
} };
var Lr = null;
var Br = { Ce() {
  if (!F(Lr)) return Lr;
  let i4 = true;
  if (O(t)) i4 = false;
  else try {
    const t3 = "__mplssupport__";
    Br.Te(t3, "xyz"), '"xyz"' !== Br.Ie(t3) && (i4 = false), Br.Ae(t3);
  } catch (t3) {
    i4 = false;
  }
  return i4 || Ze.error("localStorage unsupported; falling back to cookie store"), Lr = i4, i4;
}, Re(t3) {
  Ze.error("localStorage error: " + t3);
}, Ie(i4) {
  try {
    return null == t ? void 0 : t.localStorage.getItem(i4);
  } catch (t3) {
    Br.Re(t3);
  }
  return null;
}, $e(t3) {
  try {
    return JSON.parse(Br.Ie(t3)) || {};
  } catch (t4) {
  }
  return null;
}, Te(i4, e2) {
  try {
    return null == t || t.localStorage.setItem(i4, JSON.stringify(e2)), true;
  } catch (t3) {
    Br.Re(t3);
  }
  return false;
}, Ae(i4) {
  try {
    null == t || t.localStorage.removeItem(i4);
  } catch (t3) {
    Br.Re(t3);
  }
} };
var Ur = [fs, os, cs, ls, gs, us, hs, as, ps];
var zr = [Rn, On, zn, vn, tr, Zn, An, Kn];
var Hr = (t3) => t3 + "_cpm";
var qr = ["__proto__", "constructor", "prototype"];
var Wr = (t3) => {
  if (!P(t3)) return {};
  const i4 = {};
  return Object.keys(t3).forEach((e2) => {
    -1 === qr.indexOf(e2) && (i4[e2] = t3[e2]);
  }), i4;
};
var Vr = (t3, i4 = []) => {
  const e2 = {};
  return [...zr, ...i4].forEach((i5) => {
    const s2 = t3[i5];
    O(s2) || F(s2) || "" === s2 || (e2[i5] = s2);
  }), e2;
};
var Gr = (t3) => {
  let i4 = 5381, e2 = 2166136261;
  for (let s2 = 0; t3.length > s2; s2++) {
    const n2 = t3.charCodeAt(s2);
    i4 = 33 * i4 ^ n2, e2 = Math.imul(e2 ^ n2, 16777619);
  }
  return t3.length.toString(36) + "." + (i4 >>> 0).toString(36) + "." + (e2 >>> 0).toString(36);
};
var Kr = (t3, i4) => ({ p: i4, f: Gr(JSON.stringify(t3)) });
var Jr = (t3, i4) => {
  if (!i4) return { properties: [], isValid: false };
  try {
    const e2 = Nr.$e(Hr(t3)), s2 = (null == e2 ? void 0 : e2.f) === Gr(i4) && x(e2.p);
    return { properties: s2 ? e2.p : [], isValid: s2 };
  } catch (t4) {
    return { properties: [], isValid: false };
  }
};
var Yr = (t3, i4) => i4 + "|" + (Nr.Ie(Hr(t3)) || "");
var Qr = {};
var Xr = { Ce: () => true, Re(t3) {
  Ze.error("memoryStorage error: " + t3);
}, Ie: (t3) => t3 in Qr ? Qr[t3] : null, $e: (t3) => t3 in Qr ? Qr[t3] : null, Te: (t3, i4) => (Qr[t3] = i4, true), Ae(t3) {
  delete Qr[t3];
} };
var Zr = null;
function to(i4, e2, s2) {
  try {
    const n2 = JSON.stringify(e2);
    return !(!t || !O(s2) && n2.length > s2 || (t.sessionStorage.setItem(i4, n2), 0));
  } catch (t3) {
    return io.Re(t3), false;
  }
}
var io = { Ce() {
  if (!F(Zr)) return Zr;
  if (Zr = true, O(t)) Zr = false;
  else try {
    const t3 = "__support__";
    io.Te(t3, "xyz"), '"xyz"' !== io.Ie(t3) && (Zr = false), io.Ae(t3);
  } catch (t3) {
    Zr = false;
  }
  return Zr;
}, Re(t3) {
  Ze.error("sessionStorage error: ", t3);
}, Ie(i4) {
  try {
    return null == t ? void 0 : t.sessionStorage.getItem(i4);
  } catch (t3) {
    io.Re(t3);
  }
  return null;
}, $e(t3) {
  try {
    return JSON.parse(io.Ie(t3)) || null;
  } catch (t4) {
  }
  return null;
}, Te: (t3, i4) => to(t3, i4), Ae(i4) {
  try {
    null == t || t.sessionStorage.removeItem(i4);
  } catch (t3) {
    io.Re(t3);
  }
} };
var eo = "_out_at";
var so = (t3, i4) => "always" === t3.cookieless_mode || "on_reject" === t3.cookieless_mode && i4.isRejected();
var no = class {
  constructor(t3) {
    this._instance = t3;
  }
  get Y() {
    return this._instance.config;
  }
  get consent() {
    return this.Yu() ? 0 : this.Xu;
  }
  isOptedOut() {
    if ("always" === this.Y.cookieless_mode) return true;
    const t3 = this.consent;
    return 0 === t3 || -1 === t3 && (this.Y.opt_out_capturing_by_default || "on_reject" === this.Y.cookieless_mode);
  }
  isOptedIn() {
    return !this.isOptedOut();
  }
  isExplicitlyOptedOut() {
    return 0 === this.consent;
  }
  isRejected() {
    const t3 = this.consent;
    return 0 === t3 || -1 === t3 && this.Y.opt_out_capturing_by_default;
  }
  optInOut(t3) {
    const i4 = this.tc(this.ec, t3 ? 1 : 0);
    !t3 && i4 && this.tc(this.ec + eo, Date.now());
  }
  optedOutAt() {
    const t3 = Number(this.nc.Ie(this.ec + eo));
    return t3 > 0 ? t3 : void 0;
  }
  reset() {
    this.nc.Ae(this.ec, this.Y.cross_subdomain_cookie);
  }
  tc(t3, i4) {
    return this.nc.Te(t3, i4, this.Y.cookie_expiration, this.Y.cross_subdomain_cookie, this.Y.secure_cookie);
  }
  get ec() {
    const { token: t3, opt_out_capturing_cookie_prefix: i4, consent_persistence_name: e2 } = this._instance.config;
    return e2 || (i4 ? i4 + t3 : "__ph_opt_in_out_" + t3);
  }
  get Xu() {
    const t3 = this.nc.Ie(this.ec);
    return V(t3) ? 1 : m(G, t3) ? 0 : -1;
  }
  get nc() {
    const t3 = this.Y.opt_out_capturing_persistence_type, i4 = "localStorage" === t3 ? Br : Nr, e2 = i4.Ce() ? i4 : Xr;
    if (!this.sc || this.sc !== e2) {
      this.sc = e2;
      const i5 = "localStorage" === t3 ? Nr : Br;
      i5.Ie(this.ec) && (this.sc.Ie(this.ec) || this.optInOut(V(i5.Ie(this.ec))), i5.Ae(this.ec, this.Y.cross_subdomain_cookie));
    }
    return this.sc;
  }
  Yu() {
    return !!this.Y.respect_dnt && [null == e ? void 0 : e.doNotTrack, null == e ? void 0 : e.msDoNotTrack, d.doNotTrack, null == e ? void 0 : e.globalPrivacyControl].some((t3) => V(t3));
  }
};
function ro(t3, i4) {
  var e2;
  const s2 = null == t3 || null === (e2 = t3.config) || void 0 === e2 ? void 0 : e2.get_current_url;
  if (!T(s2)) return i4;
  try {
    const t4 = s2(i4);
    return R(t4) && t4 ? t4 : i4;
  } catch (t4) {
    return Ze.error("Error in get_current_url, falling back to window.location.href", t4), i4;
  }
}
function oo(t3) {
  var i4;
  return t3 instanceof Element && ("__POSTHOG_TOOLBAR__" === t3.id || !!(null === (i4 = t3.closest) || void 0 === i4 ? void 0 : i4.call(t3, ".toolbar-global-fade-container")));
}
function lo(t3) {
  return !!t3 && 1 === t3.nodeType;
}
function ao(t3, i4) {
  return !!t3 && !!t3.tagName && t3.tagName.toLowerCase() === i4.toLowerCase();
}
function ho(t3) {
  return !!t3 && 3 === t3.nodeType;
}
function uo(t3) {
  return !!t3 && 11 === t3.nodeType && lo(t3.host);
}
function co(t3) {
  return t3 ? y(t3).split(/\s+/) : [];
}
function vo(t3, i4) {
  const e2 = (function(t4) {
    var i5;
    const e3 = typeof window > "u" ? void 0 : window, s2 = null == e3 || null === (i5 = e3.location) || void 0 === i5 ? void 0 : i5.href;
    return O(s2) ? void 0 : ro(t4, s2);
  })(i4);
  return !!(e2 && t3 && t3.some((t4) => e2.match(t4)));
}
function fo(t3) {
  let i4 = "";
  switch (typeof t3.className) {
    case "string":
      i4 = t3.className;
      break;
    case "object":
      i4 = (t3.className && "baseVal" in t3.className ? t3.className.baseVal : null) || t3.getAttribute("class") || "";
      break;
    default:
      i4 = "";
  }
  return co(i4);
}
function po(t3) {
  if (t3.length > 1e5) return "";
  const i4 = lt(y(t3).split(/(\s+)/).filter((t4) => vl(t4)).join(""));
  return cl(i4) ? "" : i4.replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255);
}
function _o(t3) {
  return go(t3, il());
}
function go(t3, i4) {
  return y(rl(t3, mo(t3, Ho), i4));
}
function mo(t3, i4) {
  const e2 = [];
  zo(t3) && !i4(t3) && t3.childNodes && t3.childNodes.length && _r(t3.childNodes, function(t4) {
    const s3 = t4.assignedSlot;
    !ho(t4) || !t4.textContent || s3 && i4(s3) || e2.push(po(t4.textContent));
  });
  const s2 = e2.join(" ");
  if (s2.length > 1e5) return "";
  const n2 = lt(s2);
  return cl(n2) ? "" : n2 === s2 ? e2.join("") : n2;
}
function yo(t3) {
  var i4;
  return O(t3.target) ? t3.srcElement || null : (null === (i4 = t3.target) || void 0 === i4 ? void 0 : i4.shadowRoot) ? t3.composedPath()[0] || null : t3.target || null;
}
var bo = ["a", "button", "form", "input", "select", "textarea", "label"];
function wo(t3, i4) {
  const e2 = t3.matches || t3.matchesSelector || t3.msMatchesSelector || t3.mozMatchesSelector || t3.webkitMatchesSelector || t3.oMatchesSelector;
  try {
    return !!e2 && e2.call(t3, i4);
  } catch (t4) {
    return false;
  }
}
function $o(t3, i4) {
  if (O(i4)) return true;
  for (const e2 of t3) if (i4.some((t4) => wo(e2, t4))) return true;
  return false;
}
function So(t3) {
  const i4 = t3.parentNode;
  return !(!i4 || !lo(i4)) && i4;
}
var Eo = [".ph-no-autocapture", "[data-ph-no-autocapture]"];
var ko = ["next", "previous", "prev", ">", "<", "→", "←", "›", "‹", "»", "«", "▶", "◀", "❯", "❮"];
var xo = (() => [...ko, "+", "-", "−", "–"])();
var To = (() => xo.length + 10)();
var Po = ["button", "a", "input", "select", "textarea", "label"];
var Co = ["button", "link", "tab", "menuitem", "option"];
var Oo = (t3, i4) => /[a-z0-9]/i.test(i4) ? m(xo, i4) ? new RegExp(`\\b${i4}\\b`).test(t3) : t3.includes(i4) : t3 === i4;
var Ro = (t3) => m(Po, t3.tagName.toLowerCase()) || m(Co, (t3.getAttribute("role") || "").toLowerCase());
function Io(t3) {
  return qo(t3) || true === jo(t3);
}
function Fo(t3) {
  let i4 = "", e2 = "";
  const s2 = (t4) => {
    lo(t4) && zo(t4) && !Io(t4) && (i4 += ` ${mo(t4, Io)}`, e2 = e2 || t4.getAttribute("aria-label") || "", _r(t4.childNodes, s2));
  };
  s2(t3), i4 = i4.replace(/\s+/g, " "), i4 = y(rl(t3, i4, il())) || y(i4.replace(/[0-9][0-9\s-]*/g, " ").replace(/\s+/g, " "));
  const n2 = (vl(i4) ? i4 : "").toLowerCase(), r2 = t3.getAttribute("aria-label") || (n2 ? "" : e2);
  return { safeText: n2, ariaLabel: y(r2).toLowerCase() };
}
var Ao = [".ph-no-rageclick", ".ph-no-capture"];
var Mo = ["", "text", "search", "email", "password", "url", "tel", "number"];
function jo(t3) {
  var i4;
  const e2 = null === (i4 = t3.getAttribute) || void 0 === i4 || null === (i4 = i4.call(t3, "contenteditable")) || void 0 === i4 ? void 0 : i4.toLowerCase();
  return "true" === e2 || "" === e2 || "plaintext-only" === e2 || "false" !== e2 && void 0;
}
function Do(t3, i4 = false) {
  if (t3.isContentEditable) return true;
  const e2 = /* @__PURE__ */ new Set();
  let s2 = t3;
  for (; s2; ) {
    if (e2.size >= 1e3 || e2.has(s2)) return true;
    e2.add(s2);
    const t4 = jo(s2);
    if (t4 || false === t4 && i4) return t4;
    const n2 = s2.assignedSlot || s2.parentNode;
    s2 = uo(n2) ? n2.host : n2 && lo(n2) ? n2 : null;
  }
  return false;
}
function No(t3, i4) {
  if (!(typeof window > "u" ? void 0 : window) || Lo(t3)) return false;
  let e2, s2, n2;
  var r2, o2;
  if (D(i4) ? (e2 = !!i4 && Ao, s2 = void 0, n2 = false) : (e2 = null !== (r2 = null == i4 ? void 0 : i4.css_selector_ignorelist) && void 0 !== r2 ? r2 : Ao, s2 = null == i4 ? void 0 : i4.content_ignorelist, n2 = null !== (o2 = null == i4 ? void 0 : i4.ignore_text_selection) && void 0 !== o2 && o2), false === e2) return false;
  if (n2 && (function(t4) {
    if (!t4 || !lo(t4)) return false;
    if (ao(t4, "textarea")) return true;
    if (ao(t4, "input")) return m(Mo, (t4.getAttribute("type") || "").toLowerCase());
    const i5 = t4.isContentEditable;
    return D(i5) ? i5 : Do(t4, true);
  })(t3)) return false;
  const { targetElementList: l2, isComplete: a2 } = Bo(t3, false);
  return !(!a2 || s2 && (function(t4, { safeText: i5, ariaLabel: e3 }) {
    let s3;
    if (true === t4) s3 = ko;
    else {
      if (!x(t4)) return false;
      if (t4.length > To) return Ze.error(`[PostHog] content_ignorelist array cannot exceed ${To} items. Use css_selector_ignorelist for more complex matching.`), false;
      s3 = t4.map((t5) => t5.toLowerCase());
    }
    return s3.some((t5) => Oo(i5, t5) || Oo(e3, t5));
  })(s2, (function(t4, i5) {
    for (const t5 of i5) if (Ro(t5)) return Fo(t5);
    for (const t5 of i5) {
      try {
        var e3;
        if ("pointer" !== (null === (e3 = window) || void 0 === e3 ? void 0 : e3.getComputedStyle(t5).getPropertyValue("cursor"))) break;
      } catch (t6) {
        break;
      }
      const i6 = Fo(t5);
      if (i6.safeText || i6.ariaLabel) return i6;
    }
    return Fo(t4);
  })(t3, l2)) || $o(l2, e2));
}
var Lo = (t3) => !t3 || ao(t3, "html") || !lo(t3);
var Bo = (t3, i4) => {
  const e2 = typeof window > "u" ? void 0 : window;
  if (!e2 || Lo(t3)) return { parentIsUsefulElement: false, targetElementList: [], isComplete: false };
  let s2 = false;
  const n2 = [t3];
  let r2 = t3;
  const o2 = /* @__PURE__ */ new Set([t3]);
  for (; !ao(r2, "body"); ) {
    const t4 = r2.assignedSlot || r2.parentNode, l2 = uo(t4) ? t4.host : t4 && lo(t4) ? t4 : null;
    if (!l2) break;
    if (o2.has(l2) || o2.size >= 1e3) return { parentIsUsefulElement: s2, targetElementList: n2, isComplete: false };
    if (o2.add(l2), uo(t4)) n2.push(l2), r2 = l2;
    else {
      if (i4 || bo.indexOf(l2.tagName.toLowerCase()) > -1) s2 = true;
      else try {
        const t5 = e2.getComputedStyle(l2);
        t5 && "pointer" === t5.getPropertyValue("cursor") && (s2 = true);
      } catch (t5) {
      }
      n2.push(l2), r2 = l2;
    }
  }
  return { parentIsUsefulElement: s2, targetElementList: n2, isComplete: true };
};
function Uo(t3) {
  const i4 = /* @__PURE__ */ new Set();
  let e2 = 0, s2 = t3;
  for (; s2; ) {
    if (e2++ >= 1e3 || i4.has(s2)) return true;
    i4.add(s2);
    const t4 = fo(s2);
    if (m(t4, "ph-sensitive") || m(t4, "ph-no-capture")) return true;
    const n2 = s2.assignedSlot || s2.parentNode;
    s2 = uo(n2) ? n2.host : n2 && lo(n2) ? n2 : null;
  }
  return false;
}
function zo(t3) {
  if (Uo(t3)) return false;
  if (m(fo(t3), "ph-include")) return true;
  const i4 = t3.type || "";
  if (R(i4)) switch (i4.toLowerCase()) {
    case "hidden":
    case "password":
      return false;
  }
  const e2 = t3.name || t3.id || "";
  return !R(e2) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(e2.replace(/[^a-zA-Z0-9]/g, ""));
}
function Ho(t3) {
  return qo(t3) || Do(t3);
}
function qo(t3) {
  return ao(t3, "input") && !["button", "checkbox", "submit", "reset"].includes(t3.type) || ao(t3, "select") || ao(t3, "textarea");
}
var Wo = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g;
var Vo = [16, 15, 14, 13];
var Go = 1e5;
var Ko = 1e4;
var Jo = 4;
var Yo = 4096;
var Qo = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g");
var Xo = /[0-9A-Za-z_]/;
var Zo = 3;
var tl = 2;
var il = () => ({ nodes: Ko * Zo, length: Go * Zo, extraReadingsGranted: false });
function el(t3, i4, e2) {
  const s2 = [], n2 = [t3];
  let r2 = 0, o2 = 0;
  for (; n2.length; ) {
    if (++o2 > Ko || 0 > --i4.nodes || 0 > i4.length) return;
    const t4 = n2.pop();
    if (ho(t4)) {
      s2.push(t4.textContent || "");
      const e3 = s2[s2.length - 1].length;
      if (r2 += e3, i4.length -= e3, r2 > Go || 0 > i4.length) return;
    } else {
      const s3 = sl(t4, e2);
      if (n2.length + s3.length > Math.min(Ko - o2, i4.nodes)) return;
      for (let t5 = s3.length - 1; t5 >= 0; t5--) n2.push(s3[t5]);
    }
  }
  return s2;
}
function sl(t3, i4) {
  var e2;
  const s2 = t3.shadowRoot;
  if (s2 && (i4.hasShadowHost = true, "light" !== i4.mode)) return s2.childNodes;
  if ("light" === i4.mode) return t3.childNodes || [];
  const n2 = ao(t3, "slot") ? null === (e2 = t3.assignedNodes) || void 0 === e2 ? void 0 : e2.call(t3) : void 0;
  return n2 && n2.length && (i4.hasAssignedSlot = true, "assigned" === i4.mode) ? n2 : t3.childNodes || [];
}
function nl(t3) {
  for (let i4 = 0; t3.length > i4; i4++) {
    let e2 = "";
    for (let s2 = i4; t3.length > s2 && 16 >= e2.length + t3[s2].length; s2++) if (e2 += t3[s2], it.test(e2) && rt(e2)) return true;
  }
  return false;
}
function rl(t3, i4, e2) {
  const s2 = lt(i4).replace(/[ ]+/g, " ");
  if (!/[0-9]/.test(s2)) return s2;
  const n2 = { mode: "assigned", hasAssignedSlot: false, hasShadowHost: false };
  return ol(el(t3, e2, n2)) ? "" : ((n2.hasAssignedSlot || n2.hasShadowHost) && (function(t4) {
    t4.extraReadingsGranted || (t4.extraReadingsGranted = true, t4.nodes += Ko * Zo * tl, t4.length += Go * Zo * tl);
  })(e2), n2.hasAssignedSlot && (n2.mode = "fallback", ol(el(t3, e2, n2))) || n2.hasShadowHost && (n2.mode = "light", ol(el(t3, e2, n2))) ? "" : s2);
}
var ol = (t3) => !t3 || dl(t3.join(" ")) || dl(t3.join("")) || (function(t4) {
  const i4 = [];
  for (let e2 = 0; t4.length >= e2; e2++) {
    const s2 = t4[e2];
    if (!O(s2) && /^\s*[0-9]+\s*$/.test(s2)) i4.push(s2.trim());
    else if (O(s2) || /\S/.test(s2)) {
      if (nl(i4)) return true;
      i4.length = 0;
    }
  }
  return false;
})(t3);
function ll(t3) {
  return /[%+]/.test(t3) ? ul(t3.replace(/\+/g, " ")) : t3;
}
var al = "(?:%[89ab][0-9a-f])";
var hl = new RegExp(["%[0-7][0-9a-f]", `%c[2-9a-f]${al}`, `%d[0-9a-f]${al}`, `%e0%[ab][0-9a-f]${al}`, `%e[1-9a-cef]${al}{2}`, `%ed%[89][0-9a-f]${al}`, `%f0%[9ab][0-9a-f]${al}{2}`, `%f[1-3]${al}{3}`, `%f4%8[0-9a-f]${al}{2}`].join("|"), "gi");
function ul(t3) {
  return t3.replace(hl, decodeURIComponent);
}
function dl(t3) {
  return ((t4) => lt(t4) !== t4)(t3) || cl(t3);
}
function cl(t3) {
  let i4 = t3;
  for (let e2 = 0; ; e2++) {
    const s2 = ll(i4);
    if (s2 === i4) return false;
    if (e2 > 0 && ul(i4) !== i4 && (e2 >= Jo || t3.length > Yo)) return true;
    if (at(s2)) return true;
    i4 = s2;
  }
}
function vl(t3, i4 = true) {
  if (A(t3)) return false;
  if (R(t3)) {
    if (i4 && t3.length > 1e5) return false;
    let e2;
    if (t3 = y(t3), e2 = i4 ? at(t3) || cl(t3) : (function(t4) {
      let i5;
      for (Wo.lastIndex = 0; i5 = Wo.exec(t4); ) {
        const t5 = i5[2];
        if (!t5) continue;
        const e3 = t5.replace(/[- ]/g, "");
        for (let t6 = 0; e3.length > t6; t6++) for (const i6 of Vo) {
          const s2 = t6 + i6;
          if (e3.length >= s2) {
            const i7 = e3.slice(t6, s2);
            if (it.test(i7) && rt(i7)) return true;
          }
        }
      }
      return false;
    })(t3), e2) return false;
    if (i4 ? nt.test(t3) : (function(t4) {
      let i5;
      for (Qo.lastIndex = 0; i5 = Qo.exec(t4); ) {
        const t5 = i5[1], e3 = i5[3];
        if (!(t5 && e3 && Xo.test(t5) && Xo.test(e3))) return true;
      }
      return false;
    })(t3)) return false;
  }
  return true;
}
function fl(t3) {
  const i4 = il();
  let e2 = go(t3, i4);
  return e2 = rl(t3, `${e2} ${pl(t3, i4)}`, i4).trim(), vl(e2) ? e2 : "";
}
function pl(t3, i4) {
  let e2 = "";
  return t3 && t3.childNodes && t3.childNodes.length && _r(t3.childNodes, function(t4) {
    var s2;
    if (t4 && "span" === (null === (s2 = t4.tagName) || void 0 === s2 ? void 0 : s2.toLowerCase())) try {
      const s3 = go(t4, i4);
      e2 = `${e2} ${s3}`.trim(), t4.childNodes && t4.childNodes.length && (e2 = `${e2} ${pl(t4, i4)}`.trim());
    } catch (t5) {
      Ze.error("[AutoCapture]", t5);
    }
  }), e2;
}
function _l(t3) {
  return t3.replace(/"|\\"/g, '\\"');
}
function gl(t3) {
  const i4 = t3.attr__class;
  if (i4) return x(i4) ? i4 : co(i4);
}
var ml = ts("[Dead Clicks]");
var yl = () => true;
var bl = (t3) => {
  var i4;
  const e2 = !!(null === (i4 = t3.instance.persistence) || void 0 === i4 ? void 0 : i4.get_property(Ln)), s2 = t3.instance.config.capture_dead_clicks;
  return D(s2) ? s2 : !!P(s2) || e2;
};
var wl = class {
  get lazyLoadedDeadClicksAutocapture() {
    return this.rc;
  }
  constructor(t3, i4, e2) {
    this.instance = t3, this.isEnabled = i4, this.onCapture = e2, this.startIfEnabledOrStop();
  }
  onRemoteConfig(t3) {
    if (!t3.ok) return;
    const i4 = t3.config;
    "captureDeadClicks" in i4 && (this.instance.persistence && this.instance.persistence.register({ [Ln]: i4.captureDeadClicks }), this.startIfEnabledOrStop());
  }
  startIfEnabledOrStop() {
    this.isEnabled(this) ? this.oc(() => {
      this.lc();
    }) : this.stop();
  }
  oc(t3) {
    var i4, e2;
    (null === (i4 = d.__PosthogExtensions__) || void 0 === i4 ? void 0 : i4.initDeadClicksAutocapture) ? t3() : null === (e2 = ns(this.instance)) || void 0 === e2 || e2(this.instance, "dead-clicks-autocapture", (i5) => {
      i5 ? ml.error("failed to load script", i5) : t3();
    });
  }
  lc() {
    var t3;
    if (s) {
      if (!this.rc && (null === (t3 = d.__PosthogExtensions__) || void 0 === t3 ? void 0 : t3.initDeadClicksAutocapture)) {
        const t4 = P(this.instance.config.capture_dead_clicks) ? Ci({}, this.instance.config.capture_dead_clicks) : {};
        t4.__onCapture = this.onCapture, this.onCapture && (t4.capture_dead_swipes = false), this.rc = d.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, t4), this.rc.start(s), ml.info("starting...");
      }
    } else ml.error("`document` not found. Cannot start.");
  }
  stop() {
    this.rc && (this.rc.stop(), this.rc = void 0, ml.info("stopping..."));
  }
  discardPending() {
    var t3, i4;
    null === (t3 = this.rc) || void 0 === t3 || null === (i4 = t3.discardPending) || void 0 === i4 || i4.call(t3);
  }
};
var $l = ts("[SegmentIntegration]");
function Sl(t3, i4, e2 = true) {
  const s2 = t3.config.segment;
  if (!s2) return i4();
  const { analytics: n2, filterProperties: r2 } = ((t4) => T(t4.register))(o2 = s2) ? { analytics: o2 } : o2;
  var o2;
  !(function(t4, i5, e3, s3) {
    const n3 = (i6) => {
      const n4 = () => i6.anonymousId() || Fr();
      t4.config.get_device_id = n4, s3 && i6.id() && (t4.register({ distinct_id: i6.id(), $device_id: n4() }), t4.persistence.set_property(Kn, ar)), e3(s3 ? void 0 : i6.anonymousId() || void 0);
    }, r3 = i5.user();
    "then" in r3 && T(r3.then) ? r3.then(n3) : n3(r3);
  })(t3, n2, (e3) => {
    n2.register(((t4, i5, { filterProperties: e4 } = {}) => {
      "undefined" != typeof Promise && Promise.resolve || $l.warn("This browser does not have Promise support, and can not use the segment integration");
      const s3 = (s4, n3) => {
        if (!n3) return s4;
        const r3 = !!i5 && s4.event.anonymousId === i5 && !s4.event.userId;
        r3 || s4.event.userId || s4.event.anonymousId === t4.get_distinct_id() || ($l.info("No userId set, resetting PostHog"), t4.reset()), r3 || (i5 = void 0), s4.event.userId && s4.event.userId !== t4.get_distinct_id() && ($l.info("UserId set, identifying with PostHog"), t4.identify(s4.event.userId));
        let o3 = t4.calculateEventProperties(n3, s4.event.properties);
        if (!A(e4)) {
          const t5 = s4.event.properties || {}, i6 = {};
          for (const e5 of Object.keys(o3)) E.call(t5, e5) || (i6[e5] = o3[e5]);
          const n4 = ((t6, i7) => {
            const e5 = x(t6) ? t6 : [t6];
            let s5 = Ci({}, i7);
            for (const t7 of e5) try {
              if (s5 = t7(s5), A(s5)) return null;
            } catch (t8) {
              return $l.error("Error in Segment filterProperties:", t8), null;
            }
            return s5;
          })(e4, i6);
          if (A(n4)) return s4;
          o3 = n4;
        }
        return s4.event.properties = Object.assign({}, o3, s4.event.properties), s4;
      };
      return { name: "PostHog JS", type: "enrichment", version: "1.0.0", isLoaded() {
        return true;
      }, load() {
        return Promise.resolve();
      }, track(t5) {
        return s3(t5, t5.event.event);
      }, page(t5) {
        return s3(t5, dr);
      }, identify(t5) {
        return s3(t5, vr);
      }, screen(t5) {
        return s3(t5, "$screen");
      } };
    })(t3, e3, { filterProperties: r2 })).then(() => {
      i4();
    }, (t4) => {
      $l.error("Failed to register the Segment integration", t4), i4();
    });
  }, e2);
}
var El = "posthog-js";
function kl(t3, { organization: i4, projectId: e2, prefix: s2, severityAllowList: n2 = ["error"], sendExceptionsToPostHog: r2 = true } = {}) {
  return (o2) => {
    var l2, a2, h2, u2, d2;
    if ("*" !== n2 && !n2.includes(o2.level) || !t3.__loaded) return o2;
    o2.tags || (o2.tags = {});
    const c2 = t3.requestRouter.endpointFor("ui", `/project/${t3.config.token}/person/${t3.get_distinct_id()}`);
    o2.tags["PostHog Person URL"] = c2, (function(t4) {
      const i5 = t4.get_property(Hn);
      return P(i5) && i5.sessionId === t4.get_session_id() && M(i5.size) && i5.size > 0;
    })(t3) && (o2.tags["PostHog Recording URL"] = t3.get_session_replay_url({ withTimestamp: true }));
    const v2 = (null === (l2 = o2.exception) || void 0 === l2 ? void 0 : l2.values) || [], f2 = v2.map((t4) => Ci(Ci({}, t4), {}, { stacktrace: t4.stacktrace ? Ci(Ci({}, t4.stacktrace), {}, { type: "raw", frames: (t4.stacktrace.frames || []).map((t5) => Ci(Ci({}, t5), {}, { platform: "web:javascript" })) }) : void 0 })), p2 = { $exception_message: (null === (a2 = v2[0]) || void 0 === a2 ? void 0 : a2.value) || o2.message, $exception_type: null === (h2 = v2[0]) || void 0 === h2 ? void 0 : h2.type, $exception_level: o2.level, $exception_list: f2, $sentry_event_id: o2.event_id, $sentry_exception: o2.exception, $sentry_exception_message: (null === (u2 = v2[0]) || void 0 === u2 ? void 0 : u2.value) || o2.message, $sentry_exception_type: null === (d2 = v2[0]) || void 0 === d2 ? void 0 : d2.type, $sentry_tags: o2.tags };
    var _2;
    return i4 && e2 && (p2.$sentry_url = (s2 || "https://sentry.io/organizations/") + i4 + "/issues/?project=" + e2 + "&query=" + o2.event_id), r2 && (null === (_2 = t3.exceptions) || void 0 === _2 || _2.sendExceptionEvent(p2)), o2;
  };
}
var xl = class {
  constructor(t3, i4, e2, s2, n2, r2) {
    this.name = El, this.setupOnce = function(o2) {
      o2(kl(t3, { organization: i4, projectId: e2, prefix: s2, severityAllowList: n2, sendExceptionsToPostHog: null == r2 || r2 }));
    };
  }
};
var Tl = class {
  constructor(t3) {
    this.ac = (t4, i4, e2) => {
      e2 && (e2.noSessionId || e2.activityTimeout || e2.sessionPastMaximumLength || e2.crossTabAdoption) && (Ze.info("[PageViewManager] Session rotated, clearing pageview state", { sessionId: t4, changeReason: e2 }), this.uc = void 0, this._instance.scrollManager.resetContext());
    }, this._instance = t3, this.cc();
  }
  cc() {
    var t3;
    this.hc = null === (t3 = this._instance.sessionManager) || void 0 === t3 ? void 0 : t3.onSessionId(this.ac);
  }
  destroy() {
    var t3;
    null === (t3 = this.hc) || void 0 === t3 || t3.call(this), this.hc = void 0;
  }
  doPageView(i4, e2) {
    var s2;
    const n2 = this.dc(i4, e2);
    return this.uc = { pathname: null !== (s2 = null == t ? void 0 : t.location.pathname) && void 0 !== s2 ? s2 : "", pageViewId: e2, timestamp: i4 }, this._instance.scrollManager.resetContext(), n2;
  }
  doPageLeave(t3) {
    var i4;
    return this.dc(t3, null === (i4 = this.uc) || void 0 === i4 ? void 0 : i4.pageViewId);
  }
  doEvent() {
    var t3;
    return { $pageview_id: null === (t3 = this.uc) || void 0 === t3 ? void 0 : t3.pageViewId };
  }
  dc(t3, i4) {
    const e2 = this.uc;
    if (!e2) return { $pageview_id: i4 };
    let s2 = { $pageview_id: i4, $prev_pageview_id: e2.pageViewId };
    const n2 = this._instance.scrollManager.getContext();
    if (n2 && !this._instance.config.disable_scroll_properties) {
      let { maxScrollHeight: t4, lastScrollY: i5, maxScrollY: e3, maxContentHeight: r2, lastContentY: o2, maxContentY: l2 } = n2;
      if (!(O(t4) || O(i5) || O(e3) || O(r2) || O(o2) || O(l2))) {
        t4 = Math.ceil(t4), i5 = Math.ceil(i5), e3 = Math.ceil(e3), r2 = Math.ceil(r2), o2 = Math.ceil(o2), l2 = Math.ceil(l2);
        const n3 = t4 > 1 ? Z(i5 / t4, 0, 1, Ze) : 1, a2 = t4 > 1 ? Z(e3 / t4, 0, 1, Ze) : 1, h2 = r2 > 1 ? Z(o2 / r2, 0, 1, Ze) : 1, u2 = r2 > 1 ? Z(l2 / r2, 0, 1, Ze) : 1;
        s2 = gr(s2, { $prev_pageview_last_scroll: i5, $prev_pageview_last_scroll_percentage: n3, $prev_pageview_max_scroll: e3, $prev_pageview_max_scroll_percentage: a2, $prev_pageview_last_content: o2, $prev_pageview_last_content_percentage: h2, $prev_pageview_max_content: l2, $prev_pageview_max_content_percentage: u2 });
      }
    }
    return e2.pathname && (s2.$prev_pageview_pathname = e2.pathname), e2.timestamp && (s2.$prev_pageview_duration = (t3.getTime() - e2.timestamp.getTime()) / 1e3), s2;
  }
};
var Pl = ["flags", "surveys"];
var Cl = { exposure: "hidden" };
var Ol = ((t3, i4) => {
  const e2 = {};
  return Object.keys(i4).forEach((t4) => {
    e2[t4] = i4[t4];
  }), t3.forEach(([t4, i5]) => {
    i5.forEach((i6) => {
      e2[i6] = t4;
    });
  }), e2;
})([[Cl, ["$people_distinct_id", Fn, "__cmpns", jn, An, Mn, Dn, Nn, Un, tn, Bn, dn, "$session_recording_enabled_server_side", zn, Hn, rs, ms, ys, fs, vs, Pn, Cn, Wn, Vn, Gn, ps, _s, as, Kn, Jn, Yn, Qn, Xn, Zn, tr, rr, or, fn, pn, _n, gn, mn, yn, bn]], [{ exposure: "hidden", storageGroup: "flags" }, [cs, os, ls, gs, ds]], [{ exposure: "hidden", storageGroup: "flags", volatile: true }, [us, hs]]], { [cn]: { exposure: "event", shouldSkipFromEventProperties: F }, [En]: { exposure: "hidden", storageGroup: "surveys" }, [kn]: { exposure: "hidden", storageGroup: "surveys", volatile: true } });
var Rl = ["$posthog_sr_group_event_trigger_", "$posthog_sr_group_url_trigger_", "$posthog_sr_group_sampling_"];
var Il = (t3) => ((t4, i4) => Ol[i4] || (Rl.some((t5) => 0 === i4.indexOf(t5)) ? Cl : void 0))(0, t3);
function Fl() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (t3) {
    return;
  }
}
var Al = (t3) => {
  const i4 = typeof document > "u" ? void 0 : document, e2 = null == i4 ? void 0 : i4.createElement("a");
  return O(e2) ? null : (e2.href = t3, e2);
};
var Ml = "<masked>";
var jl = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "bfcid", "irclid", "_kx"];
var Dl = ["ScCid", "SsCid"];
var Nl = (() => [...jl, ...Dl, "sscid"])();
var Ll = function(t3, i4, e2) {
  if (!(t3 && i4 && i4.length && t3.includes("?"))) return t3;
  const s2 = t3.split(/#(.*)/), n2 = s2[1], r2 = (s2[0] || "").split(/\?(.*)/), o2 = r2[1];
  if (null == o2) return t3;
  const l2 = new Set(i4), a2 = (t4) => !!l2.has(t4) || (t4.includes("%") || t4.includes("+")) && l2.has(((t5) => {
    const i5 = t5.replace(/\+/g, " ");
    try {
      return decodeURIComponent(i5);
    } catch (t6) {
      return i5.replace(/(?:%[0-9a-fA-F]{2})+/g, (t7) => {
        try {
          return decodeURIComponent(t7);
        } catch (i6) {
          return t7.replace(/%[0-7][0-9a-fA-F]/g, (t8) => decodeURIComponent(t8));
        }
      });
    }
  })(t4)), h2 = r2[0], u2 = o2.split("&"), d2 = [];
  for (let t4 = 0; u2.length > t4; t4++) {
    const i5 = u2[t4].split("?");
    let s3 = 0;
    for (; i5.length > s3 && !a2(i5[s3].split("=")[0]); ) s3++;
    d2.push(i5.length > s3 ? i5.slice(0, s3).concat(i5[s3].split("=")[0] + "=" + e2).join("?") : u2[t4]);
  }
  let c2 = h2 + "?" + d2.join("&");
  return null != n2 && (c2 += "#" + n2), c2;
};
var Bl = () => {
  try {
    return "u" > typeof window && false !== window.navigator.onLine;
  } catch (t3) {
    return false;
  }
};
var Ul = (t3, i4) => t3 >= i4 && Bl();
var zl = (t3, i4, e2, s2) => {
  if (0 === t3) {
    if (Bl()) {
      const t4 = i4 + 1;
      return t4 === e2 && s2(), t4;
    }
    return i4;
  }
  return 0;
};
var Hl = (t3, i4) => {
  try {
    let e2;
    return JSON.stringify(t3, (t4, i5) => {
      var s2;
      return z(i5) ? (null !== (s2 = e2) && void 0 !== s2 || (e2 = /* @__PURE__ */ new WeakMap()), e2.has(i5) || e2.set(i5, wr(i5)), e2.get(i5)) : "bigint" == typeof i5 ? i5.toString() : i5;
    }, i4);
  } catch (i5) {
    return w(t3);
  }
};
var ql = function(t3, i4) {
  const e2 = ((t3.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
  let s2;
  for (let t4 = 0; e2.length > t4; t4++) {
    const n2 = e2[t4].split(/=(.*)/);
    if (n2[0] === i4) {
      s2 = n2;
      break;
    }
  }
  if (!x(s2) || 2 > s2.length) return "";
  {
    let t4 = s2[1].replace(/\+/g, " ");
    try {
      t4 = decodeURIComponent(t4);
    } catch (i5) {
      Ze.error("Skipping decoding for malformed query param: " + t4);
    }
    return t4;
  }
};
var Wl = function(t3, i4) {
  const e2 = t3.match(new RegExp(i4 + "=([^&]*)"));
  return e2 ? e2[1] : null;
};
var Vl = { sccid: Dl };
var Gl = (() => ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...jl])();
var Kl = ["li_fat_id"];
function Jl(t3, i4, e2) {
  if (!s) return {};
  const n2 = i4 ? [...Nl, ...e2 || []] : [], r2 = Yl(Ll(s.URL, n2, Ml), t3), o2 = (function() {
    const t4 = {};
    return _r(Kl, function(i5) {
      const e3 = xr(i5);
      t4[i5] = e3 || null;
    }), t4;
  })();
  return gr(o2, r2);
}
function Yl(t3, i4) {
  const e2 = Gl.concat(i4 || []), s2 = {};
  return _r(e2, function(i5) {
    let e3 = ql(t3, i5);
    !e3 && E.call(Vl, i5) && pr(Vl[i5], function(i6) {
      e3 = e3 || ql(t3, i6);
    }), s2[i5] = e3 || null;
  }), s2;
}
var Ql = [["google", /^https?:\/\/([^/?#]*\.)?google\.([a-z]{2,3}|co\.[a-z]{2}|com\.[a-z]{2})([/?#:]|$)/i], ["bing", /^https?:\/\/([^/?#]*\.)?bing\.com([/?#:]|$)/i], ["yahoo", /^https?:\/\/([^/?#]*\.)?yahoo\.com([/?#:]|$)/i], ["duckduckgo", /^https?:\/\/([^/?#]*\.)?duckduckgo\.com([/?#:]|$)/i]];
function Xl(t3) {
  const i4 = (function(t4) {
    if (!t4) return null;
    for (const [i5, e3] of Ql) if (e3.test(t4)) return i5;
    return null;
  })(t3), e2 = "yahoo" != i4 ? "q" : "p", s2 = {};
  if (!F(i4)) {
    s2.$search_engine = i4;
    const n2 = ql(t3, e2);
    n2.length && (s2.ph_keyword = n2);
  }
  return s2;
}
function Zl() {
  return navigator.language || navigator.userLanguage;
}
function ta() {
  const t3 = Zl();
  return "string" == typeof t3 ? t3.split("-")[0] : void 0;
}
var ia = "$direct";
function ea() {
  return (null == s ? void 0 : s.referrer) || ia;
}
function sa(t3, i4, e2 = false) {
  const s2 = t3 ? [...Nl, ...i4 || []] : [], r2 = e2 ? wi(null == n ? void 0 : n.href) : null == n ? void 0 : n.href, o2 = null == r2 ? void 0 : r2.substring(0, 1e3);
  return { r: ea().substring(0, 1e3), u: o2 ? Ll(o2, s2, Ml) : void 0 };
}
function na(t3, i4 = false, e2, s2) {
  var n2;
  const { r: r2, u: o2 } = t3, l2 = i4 ? wi(o2) : o2, a2 = l2 && e2 ? Ll(l2, [...Nl, ...s2 || []], Ml) : l2, h2 = { $referrer: r2, $referring_domain: null == r2 ? void 0 : r2 == ia ? ia : null === (n2 = Al(r2)) || void 0 === n2 ? void 0 : n2.host };
  if (a2) {
    h2.$current_url = a2;
    const t4 = Al(a2);
    h2.$host = null == t4 ? void 0 : t4.host, h2.$pathname = null == t4 ? void 0 : t4.pathname, gr(h2, Yl(a2));
  }
  if (r2) {
    const t4 = Xl(r2);
    gr(h2, t4);
  }
  return h2;
}
function ra() {
  try {
    return (/* @__PURE__ */ new Date()).getTimezoneOffset();
  } catch (t3) {
    return;
  }
}
var oa = { flags: hs, surveys: kn };
var la = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"];
var aa = (t3) => `${t3}_cookie_identity_change_pending`;
var ha = (t3) => {
  let i4 = "", e2 = 0;
  for (const s2 of t3) {
    const t4 = encodeURIComponent(JSON.stringify(s2).slice(1, -1)).length;
    if (e2 + t4 > 1e3) break;
    i4 += s2, e2 += t4;
  }
  return i4;
};
var ua = "main";
var da = [cs, os, ls, gs, us, hs, ds, fs];
var ca = (t3) => -1 !== da.indexOf(t3);
var va = [An, Mn];
var fa = (t3) => -1 !== va.indexOf(t3);
var pa = (t3, i4) => {
  try {
    return JSON.stringify(t3) === JSON.stringify(i4);
  } catch (e2) {
    return t3 === i4;
  }
};
var _a = (t3) => {
  if (!t3) return {};
  const i4 = JSON.parse(t3);
  return P(i4) ? i4 : {};
};
var ga = (t3) => {
  const i4 = t3[ls];
  return P(i4) ? Ci(Ci({}, t3), {}, { [ls]: Object.fromEntries(Object.entries(i4).map(([t4, i5]) => {
    var e2;
    if (!P(i5) || !("value" in i5) || 1 !== (null === (e2 = i5.metadata) || void 0 === e2 ? void 0 : e2.config_version)) return [t4, i5];
    const s2 = Ci(Ci({}, i5), {}, { metadata: Ci({}, i5.metadata) });
    delete s2.value;
    for (const t5 of ["config_version", "rule_type", "rule_id", "variant_key", "forced_variant"]) delete s2.metadata[t5];
    return [t4, s2];
  })) }) : t3;
};
var ma = (t3, i4) => {
  _r(t3, (e2, s2) => {
    const n2 = Il(s2);
    n2 && "event" !== n2.exposure || {}.hasOwnProperty.call(i4, s2) || delete t3[s2];
  });
};
var ya = class {
  constructor(i4, e2, s2 = true, n2 = !i4.cookieless_mode) {
    if (this.vc = {}, this.fc = false, this.gc = false, this.mc = false, this.yc = false, this.bc = false, this._c = /* @__PURE__ */ new Map(), this.wc = false, this.kc = false, this.Sc = false, this.xc = /* @__PURE__ */ new Set(), this.$c = /* @__PURE__ */ new Set(), this.Y = i4, this.Cc = s2, this.props = {}, this.Tc = void 0, this.Mc = ((t3) => {
      let i5 = "";
      return t3.token && (i5 = t3.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), t3.persistence_name ? "ph_" + t3.persistence_name : "ph_" + i5 + "_posthog";
    })(i4), this.ao = i4.disable_persistence || !!e2, this.nc = this.Ic(i4), this.mc = this.Ec(i4), this.load(n2), this.Ac(), i4.debug && Ze.info("Persistence loaded", i4.persistence, Ci({}, this.props)), this.update_config(i4, i4, e2), this.save(), t) {
      const i5 = () => this.flush();
      Er(t, "beforeunload", i5, { capture: false }), Er(t, "pagehide", i5, { capture: false }), this.ki = (i6) => {
        if (this.fc && (!i6.storageArea || i6.storageArea === (null == t ? void 0 : t.localStorage)) && i6.key) if (i6.key !== this.Mc) {
          if (this.mc) {
            const t3 = Pl.find((t4) => i6.key === this.Rc(t4));
            t3 && this.Oc(i6.key, t3);
          }
        } else this.Oc(i6.key, ua);
      }, Er(t, "storage", this.ki);
    }
  }
  reconcileFeatureFlagsBeforeMerge() {
    return !(this.ao || this.bc || this.wc) && this.Pc();
  }
  markCrossTabFeatureFlagChanges(t3) {
    Object.entries(t3).forEach(([t4, i4]) => {
      const e2 = this._c.get(t4);
      if (!ca(t4) || true === e2) return;
      if (true === i4) return void this.Fc(t4, true);
      const s2 = new Set(e2 || []);
      i4.forEach((t5) => s2.add(t5)), s2.size && this.Fc(t4, s2);
    });
  }
  onCrossTabFeatureFlagChange(t3) {
    return this.$c.add(t3), () => this.$c.delete(t3);
  }
  destroy() {
    this.ki && t && (t.removeEventListener("storage", this.ki), this.ki = void 0), this.$c.clear();
  }
  Oc(t3, i4, e2 = true) {
    if (this.ao) return false;
    let s2, n2;
    try {
      if (n2 = Br.Ie(t3), F(n2)) {
        const t4 = this.Dc(i4);
        return t4.storageValue = null, i4 !== ua ? t4.persisted = false : this.Lc({}), false;
      }
      s2 = _a(n2);
    } catch (t4) {
      return false;
    }
    i4 === ua && this.Lc(s2);
    const r2 = i4 === ua ? s2 : Br.$e(this.Mc);
    if (r2 && this.Nc(r2)) return false;
    const o2 = this.jc(s2, i4, e2);
    return i4 === ua && this.mc && !pa(this.qc().main, s2) || this.Bc(s2, i4, true, n2), o2;
  }
  Nc(t3) {
    const i4 = this.props[On], e2 = t3[On];
    return !O(i4) && !O(e2) && i4 !== e2;
  }
  Bc(t3, i4, e2, s2) {
    const n2 = this.Dc(i4);
    n2.storageValue = s2, i4 !== ua && (n2.persisted = e2);
    try {
      n2.fingerprint = this.zc(t3, i4);
    } catch (t4) {
      n2.fingerprint = void 0;
    }
  }
  jc(t3, i4, e2) {
    let s2 = false;
    return da.forEach((e3) => {
      var n2;
      const r2 = null === (n2 = Il(e3)) || void 0 === n2 ? void 0 : n2.storageGroup;
      if (i4 === ua && this.mc && r2 || i4 !== ua && r2 !== i4) return;
      const o2 = e3 in t3, l2 = this.Hc(e3, o2 ? t3[e3] : void 0), a2 = this._c.has(e3) ? e3 in this.props : o2;
      a2 === e3 in this.props && pa(l2, this.props[e3]) || (a2 ? this.Uc(e3, l2, false) : this.Wc(e3, false), s2 = true);
    }), s2 && e2 && this.$c.forEach((t4) => t4()), s2;
  }
  Lc(t3) {
    const i4 = this.gc && this.Y.cookieWinsOnConflict ? [...zr, ...this.Y.cookie_persisted_properties || []] : [];
    va.forEach((e2) => {
      this.xc.has(e2) || -1 !== i4.indexOf(e2) || (e2 in t3 ? pa(t3[e2], this.props[e2]) || this.Uc(e2, t3[e2], false) : e2 in this.props && this.Wc(e2, false));
    });
  }
  Vc() {
    return this.gc && this.fc && !this.Y.cookieWinsOnConflict;
  }
  Gc() {
    if (!this.Vc()) return;
    let t3, i4;
    try {
      t3 = Nr.Ie(this.Mc) || void 0;
    } catch (t4) {
      return;
    }
    if (t3 && t3 !== this.Qc) {
      this.Qc = t3;
      try {
        i4 = Wr(JSON.parse(t3));
      } catch (t4) {
        return;
      }
      va.forEach((t4) => {
        !(t4 in i4) || t4 in this.props || this.xc.has(t4) || this.Uc(t4, i4[t4], false);
      });
    }
  }
  Jc(t3) {
    if (this.Vc()) try {
      const i4 = Vr(t3, this.Y.cookie_persisted_properties || []);
      if (C(i4)) return;
      const e2 = JSON.stringify(i4);
      if (e2 === this.Qc) return;
      const s2 = Nr.Ie(this.Mc) || void 0;
      s2 === e2 && (this.Qc = s2);
    } catch (t4) {
    }
  }
  Pc() {
    if (!this.fc) return false;
    try {
      this.Sc = false;
      const t3 = Br.Ie(this.Mc), i4 = this.Dc(ua);
      let e2, s2 = false, n2 = false;
      if (t3 !== i4.storageValue) if (F(t3)) R(i4.storageValue) && this.Lc({}), i4.storageValue = null;
      else {
        if (e2 = _a(t3), this.Lc(e2), this.Sc = !this.kc && this.Nc(e2), this.Sc) return false;
        n2 = this.jc(e2, ua, false), !this.mc || pa(this.qc().main, e2) ? this.Bc(e2, ua, true, t3) : i4.storageValue = t3, s2 = true;
      }
      return this.mc && Pl.forEach((t4) => {
        const i5 = Br.Ie(this.Rc(t4)), r2 = this.Dc(t4), o2 = e2 || {}, l2 = s2 && da.some((i6) => {
          var e3;
          return (null === (e3 = Il(i6)) || void 0 === e3 ? void 0 : e3.storageGroup) === t4 && i6 in o2;
        });
        if (i5 === r2.storageValue && !l2) return;
        if (F(i5)) return r2.storageValue = null, r2.persisted = false, void (l2 && (n2 = this.jc(o2, t4, false) || n2));
        const a2 = _a(i5);
        n2 = this.jc(a2, t4, false) || n2, this.Bc(a2, t4, true, i5);
      }), n2;
    } catch (t3) {
      return false;
    }
  }
  Fc(t3, i4) {
    this._c.set(t3, i4);
    const e2 = Il(t3);
    (null == e2 ? void 0 : e2.volatile) || (this.Dc((this.mc ? null == e2 ? void 0 : e2.storageGroup : void 0) || ua).fingerprint = void 0, this.Zc(t3));
  }
  Kc() {
    da.forEach((t3) => this._c.set(t3, true));
  }
  Ac() {
    if (this.fc) try {
      const t3 = Br.Ie(this.Mc), i4 = _a(t3);
      this.Dc(ua).storageValue = t3, da.forEach((t4) => {
        var e2;
        const s2 = this.mc ? null === (e2 = Il(t4)) || void 0 === e2 ? void 0 : e2.storageGroup : void 0, n2 = s2 ? Br.Ie(this.Rc(s2)) : null;
        if (s2) {
          const t5 = this.Dc(s2);
          t5.storageValue = n2, t5.persisted = !F(n2);
        }
        const r2 = s2 && !F(n2) ? _a(n2) : i4;
        t4 in this.props ? this.Yc(t4, r2[t4], this.props[t4]) : t4 in r2 && this.Fc(t4, true);
      });
    } catch (t3) {
    }
  }
  Hc(t3, i4) {
    const e2 = this._c.get(t3);
    if (!e2) return i4;
    if (true === e2) return this.props[t3];
    if ("$active_feature_flags" === t3) {
      const s3 = new Set(x(i4) ? i4 : []), n3 = new Set(x(this.props[t3]) ? this.props[t3] : []);
      return e2.forEach((t4) => n3.has(t4) ? s3.add(t4) : s3.delete(t4)), Array.from(s3);
    }
    const s2 = P(i4) ? Ci({}, i4) : {}, n2 = P(this.props[t3]) ? this.props[t3] : {};
    return e2.forEach((t4) => {
      t4 in n2 ? s2[t4] = n2[t4] : delete s2[t4];
    }), s2;
  }
  Yc(t3, i4, e2) {
    if (!ca(t3)) return;
    const s2 = this._c.get(t3);
    if (true === s2) return;
    let n2 = i4;
    if (this.fc) try {
      var r2;
      const i5 = this.mc ? null === (r2 = Il(t3)) || void 0 === r2 ? void 0 : r2.storageGroup : void 0, e3 = i5 ? this.Rc(i5) : this.Mc;
      n2 = _a(Br.Ie(e3))[t3];
    } catch (t4) {
    }
    const o2 = new Set(s2 || []);
    if ("$active_feature_flags" === t3) {
      if (!O(i4) && !x(i4) || !O(n2) && !x(n2) || !x(e2)) return void this.Fc(t3, true);
      const s3 = new Set(i4 || []), r3 = new Set(n2 || []), l2 = new Set(e2);
      (/* @__PURE__ */ new Set([...s3, ...l2])).forEach((t4) => {
        s3.has(t4) !== l2.has(t4) && o2.add(t4);
      }), o2.forEach((t4) => {
        r3.has(t4) === l2.has(t4) && o2.delete(t4);
      });
    } else {
      if (!P(e2)) return void (pa(n2, e2) ? this._c.delete(t3) : this.Fc(t3, true));
      {
        if (!O(i4) && !P(i4) || O(i4) && C(e2) && O(n2)) return void this.Fc(t3, true);
        const s3 = P(i4) ? i4 : {}, r3 = P(n2) ? n2 : {};
        (/* @__PURE__ */ new Set([...Object.keys(s3), ...Object.keys(e2)])).forEach((t4) => {
          t4 in s3 == t4 in e2 && pa(s3[t4], e2[t4]) || o2.add(t4);
        }), o2.forEach((t4) => {
          t4 in r3 == t4 in e2 && pa(r3[t4], e2[t4]) && o2.delete(t4);
        });
      }
    }
    o2.size ? this.Fc(t3, o2) : this._c.delete(t3);
  }
  Xc() {
    var t3;
    const i4 = null === (t3 = this.Y) || void 0 === t3 ? void 0 : t3.persistence_save_debounce_ms;
    return M(i4) && i4 > 0 ? i4 : 0;
  }
  eh(t3) {
    if (this.Y.cookieWinsOnConflict && "localstorage+cookie" === this.Y.persistence.toLowerCase()) if (t3) try {
      const i4 = Vr(t3, this.Y.cookie_persisted_properties || []), e2 = Kr(i4, this.Y.cookie_persisted_properties || []), s2 = JSON.stringify(i4) + "|" + JSON.stringify(e2), n2 = Nr.Ie(this.Mc) || void 0;
      n2 && Yr(this.Mc, n2) === s2 && (this.ih = s2, this.nh = n2);
    } catch (t4) {
    }
    else try {
      const t4 = Nr.Ie(this.Mc) || void 0;
      this.ih = t4 ? Yr(this.Mc, t4) : void 0, this.nh = t4;
    } catch (t4) {
    }
  }
  syncCookieProperties() {
    return this.sh(this.Y);
  }
  sh(t3, i4 = false) {
    if (this.ao && !i4 || this.bc || !t3.cookieWinsOnConflict || "localstorage+cookie" !== t3.persistence.toLowerCase()) return false;
    let e2;
    try {
      e2 = Nr.Ie(this.Mc) || void 0;
    } catch (t4) {
    }
    if (!e2 || e2 === this.nh) return false;
    const s2 = Yr(this.Mc, e2);
    let n2;
    try {
      n2 = Wr(JSON.parse(e2));
    } catch (t4) {
      return false;
    }
    if ((Nr.Ie(this.Mc) || void 0) !== e2) return false;
    this.ih = s2, this.nh = e2;
    const r2 = Jr(this.Mc, e2), o2 = [...zr, ...r2.properties], l2 = {};
    if (Object.keys(n2).forEach((t4) => {
      const i5 = n2[t4];
      (O(i5) || F(i5) || "" === i5 || "$user_state" === t4 && "anonymous" !== i5 && "identified" !== i5) && (l2[t4] = true, delete n2[t4]);
    }), C(n2)) return false;
    const a2 = "distinct_id" in n2 || "anonymous" === n2.$user_state || "identified" === n2.$user_state, h2 = this.props, u2 = h2[On], d2 = h2[Kn], c2 = gr({}, h2);
    [...zr, ...t3.cookie_persisted_properties || []].forEach((t4) => {
      if (-1 !== o2.indexOf(t4) && !(t4 in n2) && !l2[t4] && (a2 || "distinct_id" !== t4 && "$user_state" !== t4)) {
        const i5 = c2[t4];
        (r2.isValid || -1 === zr.indexOf(t4) || false !== i5 && 0 !== i5) && delete c2[t4];
      }
    }), this.props = gr(c2, n2), da.forEach((t4) => {
      const i5 = t4 in this.props;
      t4 in h2 === i5 && pa(h2[t4], this.props[t4]) || (i5 ? this.Yc(t4, h2[t4], this.props[t4]) : this.Fc(t4, true));
    }), !a2 || "$user_state" in n2 || "$user_state" in this.props || this.Uc(Kn, lr);
    const v2 = this.props[On], f2 = this.props[Kn];
    return !a2 || v2 === u2 && f2 === d2 || (this.kc = true, this.yc = true, io.Te(aa(this.Mc), true), this.Wc(fs), this.Wc(os), this.Wc(cs), this.Wc(ls), this.Wc(gs), this.Wc(us), this.Wc(hs), this.Wc(as), this.Wc(ps), "anonymous" !== f2 || "identified" !== d2 && "anonymous" !== n2.$user_state && (O(u2) || v2 === u2) || (ma(this.props, n2), this.Wc(vs)), "identified" === f2 ? this.props.$user_id = v2 : delete this.props.$user_id, this.Wc(Fn)), true;
  }
  consumeCookieIdentityChange() {
    const t3 = aa(this.Mc), i4 = this.yc || !!io.Ie(t3);
    return this.yc = false, i4 && io.Ae(t3), i4;
  }
  rh(t3 = false) {
    return !(this.bc || this.ao && !t3 || !this.Y.cookieWinsOnConflict || "localstorage+cookie" !== this.Y.persistence.toLowerCase() || (this.bc = true, 0));
  }
  oh() {
    this.bc && (O(this.ah) || (clearTimeout(this.ah), this.ah = void 0), delete this.vc[ua], this.uh(true));
  }
  hh(t3 = true) {
    if (this.bc) try {
      t3 ? this.oh() : O(this.ah) || (clearTimeout(this.ah), this.ah = void 0);
    } finally {
      this.bc = false;
    }
  }
  isDisabled() {
    return !!this.ao;
  }
  Ic(i4) {
    -1 === la.indexOf(i4.persistence.toLowerCase()) && (Ze.critical("Unknown persistence type " + i4.persistence + "; falling back to localStorage+cookie"), i4.persistence = "localStorage+cookie");
    const e2 = ((i5 = [], e3 = false, s3 = () => false) => {
      const n3 = [...zr, ...i5];
      return Ci(Ci({}, Br), {}, { $e(t3) {
        try {
          let r3, o3 = {};
          try {
            r3 = Nr.Ie(t3) || void 0, o3 = r3 ? Wr(JSON.parse(r3)) : {};
          } catch (t4) {
          }
          const l2 = JSON.parse(Br.Ie(t3) || "{}");
          let a2;
          if (e3) {
            const e4 = Jr(t3, r3), s4 = [...zr, ...e4.properties], h2 = {};
            Object.keys(o3).forEach((t4) => {
              const i7 = o3[t4];
              F(i7) || "" === i7 || "$user_state" === t4 && "anonymous" !== i7 && "identified" !== i7 || (h2[t4] = i7);
            });
            const u2 = "distinct_id" in h2 || "anonymous" === h2.$user_state || "identified" === h2.$user_state;
            if (Object.keys(h2).length > 0) {
              var i6;
              const t4 = l2[On], r4 = null !== (i6 = l2.$user_state) && void 0 !== i6 ? i6 : lr;
              n3.forEach((t5) => {
                if (-1 !== s4.indexOf(t5) && !(t5 in o3) && (u2 || "distinct_id" !== t5 && "$user_state" !== t5)) {
                  const i7 = l2[t5];
                  (e4.isValid || -1 === zr.indexOf(t5) || false !== i7 && 0 !== i7) && delete l2[t5];
                }
              }), !u2 || "$user_state" in o3 || "$user_state" in l2 || (l2[Kn] = lr), !u2 || ("distinct_id" in h2 ? h2[On] : l2[On]) === t4 && ("$user_state" in h2 ? h2[Kn] : l2[Kn]) === r4 || (Ur.forEach((t5) => delete l2[t5]), "identified" === h2.$user_state && "distinct_id" in h2 ? l2.$user_id = h2[On] : delete l2.$user_id, "identified" !== h2.$user_state && (delete l2[qn], delete l2[vs]), delete l2.__alias);
            }
            a2 = gr(l2, h2);
          } else a2 = gr(o3, l2);
          return s3() || Br.Te(t3, a2), a2;
        } catch (t4) {
        }
        return null;
      }, Te(t3, s4, n4, r3, o3, l2) {
        const a2 = Br.Te(t3, s4, void 0, void 0, l2);
        try {
          const h2 = Vr(s4, i5);
          if (Object.keys(h2).length) {
            if (e3) {
              const e4 = Hr(t3), u2 = Kr(h2, i5);
              if (Nr.Te(e4, u2, n4, r3, o3, l2), Nr.Ie(e4) !== JSON.stringify(u2)) {
                Nr.Ae(e4, r3);
                const i6 = Vr(s4);
                return Nr.Te(t3, i6, n4, r3, o3, l2), a2;
              }
            }
            Nr.Te(t3, h2, n4, r3, o3, l2);
          }
        } catch (t4) {
          Br.Re(t4);
        }
        return a2;
      }, Ae(i6, e4) {
        try {
          null == t || t.localStorage.removeItem(i6), Nr.Ae(i6, e4), Nr.Ae(Hr(i6), e4);
        } catch (t3) {
          Br.Re(t3);
        }
      } });
    })(i4.cookie_persisted_properties || [], i4.cookieWinsOnConflict, () => !!this.ao);
    let s2, n2 = false, r2 = false;
    const o2 = i4.persistence.toLowerCase();
    return "localstorage" === o2 && Br.Ce() ? (s2 = Br, r2 = true) : "localstorage+cookie" === o2 && e2.Ce() ? (s2 = e2, r2 = true, n2 = true) : "sessionstorage" === o2 && io.Ce() ? s2 = io : "memory" === o2 ? s2 = Xr : "cookie" === o2 && Nr.Ce() ? (s2 = Nr, n2 = true) : e2.Ce() ? (s2 = e2, r2 = true, n2 = true) : Nr.Ce() ? (s2 = Nr, n2 = true) : s2 = Xr, this.fc = r2, this.gc = n2, s2;
  }
  Rc(t3) {
    return `${this.Mc}__${t3}`;
  }
  Ec(t3) {
    return this.fc && !!t3.split_storage;
  }
  dh() {
    return this.nc === Nr;
  }
  properties() {
    const t3 = {};
    return _r(this.props, (i4, e2) => {
      const s2 = Il(e2);
      if (!s2 || "event" === s2.exposure) {
        var n2;
        if (null == s2 || null === (n2 = s2.shouldSkipFromEventProperties) || void 0 === n2 ? void 0 : n2.call(s2, i4)) return;
        t3[e2] = i4;
      }
    }), t3;
  }
  load(t3 = false) {
    if (this.ao && !t3) return;
    const i4 = this.Y.cookieWinsOnConflict && "localstorage+cookie" === this.Y.persistence.toLowerCase(), e2 = i4 ? Br.$e(this.Mc) : null;
    let s2 = {};
    if (i4) try {
      s2 = Wr(Nr.$e(this.Mc)), _r(s2, (t4, i5) => {
        (O(t4) || F(t4) || "" === t4) && delete s2[i5];
      });
    } catch (t4) {
    }
    const n2 = this.nc.$e(this.Mc);
    if (n2 && (this.props = gr({}, n2)), this.mc && this.fh(), i4 && n2) {
      var r2, o2;
      const t4 = null == e2 ? void 0 : e2[On], i5 = null !== (r2 = null == e2 ? void 0 : e2.$user_state) && void 0 !== r2 ? r2 : lr, l2 = n2[On], a2 = null !== (o2 = n2.$user_state) && void 0 !== o2 ? o2 : lr, h2 = io.$e(this.Mc), u2 = !O(t4) || !O(null == e2 ? void 0 : e2.$user_state) || !!h2 && !C(h2);
      if (l2 !== t4 || a2 !== i5) {
        u2 && (this.yc = true, this.ao || io.Te(aa(this.Mc), true));
        const e3 = gr({}, this.props);
        Ur.forEach((t5) => delete e3[t5]), u2 && "anonymous" === a2 && ("identified" === i5 || "anonymous" === s2.$user_state || !O(t4) && l2 !== t4) && (ma(e3, s2), delete e3[vs]), this.props = e3;
        const n3 = /* @__PURE__ */ new Set();
        Ur.forEach((t5) => {
          var i6;
          const e4 = null === (i6 = Il(t5)) || void 0 === i6 ? void 0 : i6.storageGroup;
          e4 && n3.add(e4);
        }), n3.forEach((t5) => {
          if (this.ao) return;
          const i6 = {};
          _r(this.props, (e5, s3) => {
            var n4;
            (null === (n4 = Il(s3)) || void 0 === n4 ? void 0 : n4.storageGroup) === t5 && (i6[s3] = e5);
          });
          const e4 = ga(i6);
          C(i6) ? (Br.Ae(this.Rc(t5)), this.vc[t5] = {}) : Br.Te(this.Rc(t5), e4) && (this.vc[t5] = { persisted: true, fingerprint: this.zc(e4, t5) });
        });
      }
    }
    io.Ie(aa(this.Mc)) && (this.yc = true);
  }
  fh() {
    for (const t3 of Pl) {
      const i4 = Br.$e(this.Rc(t3));
      if (i4 && !C(i4)) {
        const e2 = this.Dc(t3);
        e2.persisted = true, this.ph(t3) || (e2.fingerprint = this.zc(i4, t3)), this.gh(t3, i4) || gr(this.props, i4);
      }
    }
  }
  ph(t3) {
    return Object.keys(this.props).some((i4) => {
      var e2;
      return (null === (e2 = Il(i4)) || void 0 === e2 ? void 0 : e2.storageGroup) === t3;
    });
  }
  gh(t3, i4) {
    const e2 = oa[t3];
    if (!e2) return false;
    const s2 = i4[e2], n2 = this.props[e2];
    return M(s2) && M(n2) && n2 > s2;
  }
  refreshKey(t3) {
    this.mh([t3]);
  }
  mh(t3) {
    if (this.ao) return;
    let i4, e2 = false;
    const s2 = () => (e2 || (i4 = this.nc.$e(this.Mc), e2 = true), i4);
    t3.forEach((t4) => {
      var i5;
      if (this.xc.has(t4)) return;
      const e3 = this.mc ? null === (i5 = Il(t4)) || void 0 === i5 ? void 0 : i5.storageGroup : void 0, n2 = e3 ? Br.$e(this.Rc(e3)) : s2();
      if (n2 && t4 in n2) this.Uc(t4, n2[t4], false);
      else {
        if (e3) {
          const i6 = s2();
          if (i6 && t4 in i6) return void this.Uc(t4, i6[t4], false);
        }
        this.Wc(t4, false);
      }
    });
  }
  refreshMetaIdentifiers() {
    this.ao || (this.yh() ? this.bh() : this.mh(va));
  }
  bh() {
    const t3 = this._h();
    (O(t3) || t3 !== this.wh) && (this.mh(va), this.kh(t3));
  }
  kh(t3 = this._h()) {
    this.wh = 0 === this.xc.size ? t3 : void 0;
  }
  refreshMetaIdentifiersBeforeCapture() {
    this.ao || this.bc || (this.yh() || this.Gc(), this.bh());
  }
  yh() {
    return this.nc === Nr || this.nc === io || this.nc === Xr;
  }
  _h() {
    const t3 = this.nc.Ie(this.Mc);
    return R(t3) ? t3 : void 0;
  }
  save() {
    if (this.ao) return;
    const t3 = this.Xc();
    t3 > 0 ? O(this.ah) && (this.ah = setTimeout(() => {
      this.ah = void 0, this.uh();
    }, t3)) : this.uh();
  }
  flush() {
    O(this.ah) || (clearTimeout(this.ah), this.ah = void 0, this.uh());
  }
  uh(t3 = false) {
    if (this.ao || this.bc && !t3) return;
    t3 || (this.syncCookieProperties(), this.yh() && this.refreshMetaIdentifiers());
    const i4 = !t3 && !this.wc;
    i4 || (this.Sc = false);
    const e2 = !!i4 && this.Pc();
    if (this.Sc) return void (this.Y.debug && Ze.warn("skipping persistence write because storage belongs to a different distinct ID"));
    if (t3 || this.Gc(), this.mc) return this.Sh(), void (e2 && this.$c.forEach((t4) => t4()));
    const s2 = this.xh(this.nc, this.Mc, this.props, ua);
    "written" === s2 && (this.eh(this.props), this.Jc(this.props)), "failed" !== s2 && (this._c.clear(), this.kc = false, this.xc.clear()), "written" === s2 && this.kh(), e2 && this.$c.forEach((t4) => t4());
  }
  Sh() {
    const { main: t3, groups: i4 } = this.qc(), e2 = this.xh(this.nc, this.Mc, t3, ua);
    "written" === e2 && (this.eh(t3), this.Jc(t3)), "failed" !== e2 && (this.kc = false, this.xc.clear(), da.forEach((t4) => {
      var i5;
      (null === (i5 = Il(t4)) || void 0 === i5 ? void 0 : i5.storageGroup) || this._c.delete(t4);
    })), "written" === e2 && this.kh();
    for (const t4 of Pl) {
      var s2;
      const e3 = i4[t4];
      if (C(e3) && !(null === (s2 = this.vc[t4]) || void 0 === s2 ? void 0 : s2.persisted)) {
        da.forEach((i5) => {
          var e4;
          (null === (e4 = Il(i5)) || void 0 === e4 ? void 0 : e4.storageGroup) === t4 && this._c.delete(i5);
        });
        continue;
      }
      const n2 = this.xh(Br, this.Rc(t4), e3, t4);
      "failed" !== n2 && da.forEach((i5) => {
        const e4 = Il(i5);
        (null == e4 ? void 0 : e4.storageGroup) !== t4 || "written" !== n2 && e4.volatile || this._c.delete(i5);
      });
    }
  }
  qc() {
    const t3 = {}, i4 = { flags: {}, surveys: {} };
    return _r(this.props, (e2, s2) => {
      var n2;
      const r2 = null === (n2 = Il(s2)) || void 0 === n2 ? void 0 : n2.storageGroup;
      r2 ? i4[r2][s2] = e2 : t3[s2] = e2;
    }), { main: t3, groups: i4 };
  }
  zc(t3, i4) {
    if (i4 === ua) return JSON.stringify(t3) + "|" + this.$h + "|" + this.Ch + "|" + this.Th;
    const e2 = {};
    return _r(t3, (t4, i5) => {
      var s2;
      e2[i5] = (null === (s2 = Il(i5)) || void 0 === s2 ? void 0 : s2.volatile) ? "__volatile__" : t4;
    }), JSON.stringify(e2);
  }
  xh(t3, i4, e2, s2) {
    const n2 = this.Dc(s2);
    if (s2 !== ua && !n2.dirty && !O(n2.fingerprint)) return "skipped";
    let r2, o2 = e2;
    try {
      if (o2 = ga(e2), r2 = this.zc(o2, s2), r2 === n2.fingerprint) return n2.dirty = false, "skipped";
    } catch (t4) {
      r2 = void 0;
    }
    return t3.Te(i4, o2, this.$h, this.Ch, this.Th, this.Y.debug) ? (n2.dirty = false, s2 !== ua && (n2.persisted = true), O(r2) || (n2.fingerprint = r2), this.fc && (n2.storageValue = Br.Ie(i4)), "written") : (this.Y.debug && Ze.warn(`failed to persist storage entry "${i4}"; will retry on next save`), "failed");
  }
  remove({ keepGroupEntries: t3 = false } = {}) {
    if (this.Kc(), O(this.ah) || (clearTimeout(this.ah), this.ah = void 0), this.nc.Ae(this.Mc, false), this.nc.Ae(this.Mc, true), !t3 && this.Cc) for (const t4 of Pl) Br.Ae(this.Rc(t4));
    t3 ? delete this.vc[ua] : this.vc = {}, this.ih = void 0, this.nh = void 0, this.Qc = void 0;
  }
  clear() {
    this.remove(), this.props = {}, this.Tc = void 0;
  }
  register_once(t3, i4, e2) {
    if (P(t3)) {
      this.syncCookieProperties(), O(i4) && (i4 = "None"), this.$h = O(e2) ? this.Mh : e2;
      let s2 = false;
      if (_r(t3, (t4, e3) => {
        this.props.hasOwnProperty(e3) && this.props[e3] !== i4 || (this.Uc(e3, t4), s2 = true);
      }), s2) return this.save(), true;
    }
    return false;
  }
  register(t3, i4) {
    if (P(t3)) {
      this.syncCookieProperties(), this.$h = O(i4) ? this.Mh : i4;
      let e2 = false;
      if (_r(t3, (i5, s2) => {
        t3.hasOwnProperty(s2) && (this.props[s2] !== i5 || P(i5) || x(i5)) && (this.Uc(s2, i5), e2 = true);
      }), e2) return this.save(), true;
    }
    return false;
  }
  unregister(t3) {
    this.syncCookieProperties();
    const i4 = "string" == typeof t3 ? [t3] : t3;
    let e2 = false;
    for (const t4 of i4) t4 in this.props && (this.Wc(t4), e2 = true);
    e2 && this.save();
  }
  update_campaign_params() {
    const t3 = null == s ? void 0 : s.URL;
    if (t3 === this.Tc) return;
    const i4 = Jl(this.Y.custom_campaign_params, this.Y.mask_personal_data_properties, this.Y.custom_personal_data_properties), e2 = !C(br(i4));
    return e2 && this.register(i4), this.Tc = t3, e2 ? i4 : void 0;
  }
  update_search_keyword() {
    this.register((function() {
      const t3 = null == s ? void 0 : s.referrer;
      return t3 ? Xl(t3) : {};
    })());
  }
  update_referrer_info() {
    var t3;
    this.register_once({ $referrer: ea(), $referring_domain: (null == s ? void 0 : s.referrer) && (null === (t3 = Al(s.referrer)) || void 0 === t3 ? void 0 : t3.host) || ia }, void 0);
  }
  set_initial_person_info() {
    if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
    const t3 = sa(this.Y.mask_personal_data_properties, this.Y.custom_personal_data_properties, this.Y.disable_capture_url_hashes);
    this.register_once({ [Zn]: this.gc ? { r: ha(t3.r), u: t3.u ? ha(t3.u) : void 0 } : t3 }, void 0);
  }
  get_initial_props() {
    const t3 = {};
    _r([Xn, Qn], (i5) => {
      const e2 = this.props[i5];
      e2 && _r(e2, function(i6, e3) {
        t3["$initial_" + b(e3)] = i6;
      });
    });
    const i4 = this.props[Zn];
    if (i4) {
      const e2 = (function(t4, i5 = false, e3, s2) {
        const n2 = na(t4, i5, e3, s2), r2 = {};
        return _r(n2, function(t5, i6) {
          r2[`$initial_${b(i6)}`] = t5;
        }), r2;
      })(i4, this.Y.disable_capture_url_hashes, this.Y.mask_personal_data_properties, this.Y.custom_personal_data_properties);
      gr(t3, e2);
    }
    return t3;
  }
  safe_merge(t3) {
    return _r(this.props, function(i4, e2) {
      e2 in t3 || (t3[e2] = i4);
    }), t3;
  }
  update_config(t3, i4, e2) {
    const s2 = t3.persistence !== i4.persistence, n2 = !((t4, i5) => {
      if (t4.length !== i5.length) return false;
      const e3 = [...t4].sort(), s3 = [...i5].sort();
      return e3.every((t5, i6) => t5 === s3[i6]);
    })(t3.cookie_persisted_properties || [], i4.cookie_persisted_properties || []), r2 = s2 || n2, o2 = t3.cookieWinsOnConflict !== i4.cookieWinsOnConflict, l2 = t3.disable_persistence || !!e2, a2 = !!this.ao && !l2;
    l2 || this.sh(i4, a2), this.Y = t3, !l2 && (s2 || n2 || o2) && (this.ih = void 0, this.nh = void 0, this.Qc = void 0, this.sh(Ci(Ci({}, t3), {}, { cookie_persisted_properties: i4.cookie_persisted_properties }), a2));
    const h2 = r2 || o2 ? this.Ic(t3) : this.nc;
    this.Ih();
    const u2 = this.Ec(t3), d2 = r2 || u2 !== this.mc, c2 = !l2 && (d2 || t3.cross_subdomain_cookie !== this.Ch || t3.secure_cookie !== this.Th) && this.rh(a2);
    this.wc = d2;
    try {
      if (this.Mh = this.$h = t3.cookie_expiration, this.set_disabled(l2), this.set_cross_subdomain(t3.cross_subdomain_cookie), this.set_secure(t3.secure_cookie), d2) {
        const t4 = this.props;
        this.clear(), this.nc = h2, this.mc = u2, this.props = t4, this.save();
      } else o2 && (this.nc = h2, l2 || (delete this.vc[ua], this.uh()));
    } finally {
      this.wc = false, c2 && this.hh();
    }
  }
  Ih() {
    const t3 = this.props[Zn];
    if (!this.gc || !P(t3) || "string" != typeof t3.r) return;
    const i4 = ha(t3.r), e2 = "string" == typeof t3.u ? ha(t3.u) : t3.u;
    i4 === t3.r && e2 === t3.u || this.Uc(Zn, Ci(Ci({}, t3), {}, { r: i4, u: e2 }));
  }
  set_disabled(t3) {
    this.ao = t3, this.ao ? this.remove() : this.save();
  }
  set_cross_subdomain(t3) {
    t3 !== this.Ch && (this.Ch = t3, this.remove({ keepGroupEntries: true }), this.save());
  }
  set_secure(t3) {
    t3 !== this.Th && (this.Th = t3, this.remove({ keepGroupEntries: true }), this.save());
  }
  set_event_timer(t3, i4) {
    const e2 = this.props.__timers || {};
    e2[t3] = i4, this.Uc(jn, e2), this.save();
  }
  remove_event_timer(t3) {
    const i4 = this.props.__timers || {}, e2 = i4[t3];
    return O(e2) || (delete i4[t3], this.Uc(jn, i4), this.save()), e2;
  }
  get_property(t3) {
    return this.props[t3];
  }
  set_property(t3, i4) {
    this.Uc(t3, i4), this.save();
  }
  Uc(t3, i4, e2 = true) {
    var s2;
    const n2 = this.props[t3];
    this.props[t3] = i4, e2 && ("distinct_id" !== t3 && "$user_state" !== t3 || n2 === i4 || (this.kc = true), fa(t3) && !pa(n2, i4) && this.xc.add(t3), this.Yc(t3, n2, i4), (null === (s2 = Il(t3)) || void 0 === s2 ? void 0 : s2.volatile) || this.Zc(t3));
  }
  Wc(t3, i4 = true) {
    delete this.props[t3], i4 && (ca(t3) && this.Fc(t3, true), fa(t3) && this.xc.add(t3), this.Zc(t3));
  }
  Zc(t3) {
    var i4;
    const e2 = null === (i4 = Il(t3)) || void 0 === i4 ? void 0 : i4.storageGroup;
    e2 && (this.Dc(e2).dirty = true);
  }
  Dc(t3) {
    return this.vc[t3] || (this.vc[t3] = {});
  }
};
var ba = { GZipJS: "gzip-js", Base64: "base64" };
var wa = { Activation: "events", Cancellation: "cancelEvents" };
var $a = { Button: "button", Tab: "tab", Selector: "selector" };
var Sa = { TopLeft: "top_left", TopRight: "top_right", TopCenter: "top_center", MiddleLeft: "middle_left", MiddleRight: "middle_right", MiddleCenter: "middle_center", Left: "left", Center: "center", Right: "right", NextToTrigger: "next_to_trigger" };
var Ea = { Top: "top", Left: "left", Right: "right", Bottom: "bottom" };
var ka = { Popover: "popover", API: "api", Widget: "widget", ExternalSurvey: "external_survey" };
var xa = { Open: "open", MultipleChoice: "multiple_choice", SingleChoice: "single_choice", Rating: "rating", Link: "link" };
var Ta = { NextQuestion: "next_question", End: "end", ResponseBased: "response_based", SpecificQuestion: "specific_question" };
var Pa = { Once: "once", Recurring: "recurring", Always: "always" };
var Ca = { SHOWN: "survey shown", DISMISSED: "survey dismissed", SENT: "survey sent", ABANDONED: "survey abandoned" };
var Oa = { SURVEY_ID: "$survey_id", SURVEY_NAME: "$survey_name", SURVEY_RESPONSE: "$survey_response", SURVEY_ITERATION: "$survey_iteration", SURVEY_ITERATION_START_DATE: "$survey_iteration_start_date", SURVEY_PARTIALLY_COMPLETED: "$survey_partially_completed", SURVEY_SUBMISSION_ID: "$survey_submission_id", SURVEY_QUESTIONS: "$survey_questions", SURVEY_COMPLETED: "$survey_completed", PRODUCT_TOUR_ID: "$product_tour_id", SURVEY_LAST_SEEN_DATE: "$survey_last_seen_date", SURVEY_LANGUAGE: "$survey_language" };
var Ra = { Popover: "popover", Inline: "inline" };
function Ia(t3) {
  let i4 = true;
  return { dispose() {
    if (i4) {
      i4 = false;
      const e2 = t3();
      e2 && T(e2.then) && e2.then(void 0, () => {
      });
    }
  } };
}
var Fa = ts("[RateLimiter]");
var Aa = class {
  constructor(t3) {
    this.serverLimits = {}, this.lastEventRateLimited = false, this.checkForLimiting = (t4) => {
      const i4 = t4.text;
      if (i4 && i4.length) try {
        (JSON.parse(i4).quota_limited || []).forEach((t5) => {
          Fa.info(`${t5 || "events"} is quota limited.`), this.serverLimits[t5] = (/* @__PURE__ */ new Date()).getTime() + 6e4;
        });
      } catch (t5) {
        return void Fa.warn(`could not rate limit - continuing. Error: "${null == t5 ? void 0 : t5.message}"`, { text: i4 });
      }
    }, this.instance = t3, this.lastEventRateLimited = this.clientRateLimitContext(true).isRateLimited;
  }
  get captureEventsPerSecond() {
    var t3;
    return (null === (t3 = this.instance.config.rate_limiting) || void 0 === t3 ? void 0 : t3.events_per_second) || 10;
  }
  get captureEventsBurstLimit() {
    var t3;
    return Math.max((null === (t3 = this.instance.config.rate_limiting) || void 0 === t3 ? void 0 : t3.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond);
  }
  get isClientRateLimited() {
    return 1 > this.Eh().tokens;
  }
  clientRateLimitContext(t3 = false) {
    var i4;
    const e2 = this.Eh(), s2 = 1 > e2.tokens;
    if (s2 || t3 || (e2.tokens = Math.max(0, e2.tokens - 1)), s2 && !t3) {
      const t4 = (M(e2.dropped) ? e2.dropped : 0) + 1;
      e2.dropped = t4, !this.lastEventRateLimited && this.Ah(t4) && (e2.dropped = 0);
    }
    return this.lastEventRateLimited = s2, null === (i4 = this.instance.persistence) || void 0 === i4 || i4.set_property("$capture_rate_limit", e2), { isRateLimited: s2, remainingTokens: e2.tokens };
  }
  Eh() {
    var t3;
    const { captureEventsBurstLimit: i4, captureEventsPerSecond: e2 } = this, s2 = (/* @__PURE__ */ new Date()).getTime(), n2 = null === (t3 = this.instance.persistence) || void 0 === t3 ? void 0 : t3.get_property(Yn), r2 = n2 ? Ci({}, n2) : { tokens: i4, last: s2 };
    return r2.tokens += Math.max(0, s2 - r2.last) / 1e3 * e2, r2.last = Math.max(r2.last, s2), r2.tokens > i4 && (r2.tokens = i4), r2;
  }
  Rh(t3) {
    const i4 = this.instance.config.property_denylist;
    return !x(i4) || !i4.includes(t3);
  }
  Oh() {
    var t3;
    if (this.Rh("$current_url") && this.Rh("$pathname") && (null == n ? void 0 : n.pathname)) return `${null !== (t3 = n.origin) && void 0 !== t3 ? t3 : ""}${n.pathname}`;
  }
  Ah(t3) {
    var i4, e2;
    const { captureEventsBurstLimit: s2, captureEventsPerSecond: n2 } = this, r2 = this.Oh(), o2 = this.Rh("$session_id") ? null === (i4 = (e2 = this.instance).get_session_id) || void 0 === i4 ? void 0 : i4.call(e2) : void 0, l2 = [`${t3} event(s) dropped since the last warning`, r2 ? `triggered on ${r2}` : void 0, o2 ? `session ${o2}` : void 0].filter(Boolean).join(", ");
    return !!this.instance.capture("$$client_ingestion_warning", { $$client_ingestion_warning_message: `posthog-js client rate limited: ${l2}. Config is set to ${n2} events per second and ${s2} events burst limit.` }, { skip_client_rate_limiting: true });
  }
  isServerRateLimited(t3) {
    const i4 = this.serverLimits[t3 || "events"] || false;
    return false !== i4 && (/* @__PURE__ */ new Date()).getTime() < i4;
  }
};
var Ma = ts("[RemoteConfig]");
var ja = class {
  constructor(t3) {
    this._instance = t3;
  }
  get remoteConfig() {
    var t3;
    return null === (t3 = d._POSTHOG_REMOTE_CONFIG) || void 0 === t3 || null === (t3 = t3[this._instance.config.token]) || void 0 === t3 ? void 0 : t3.config;
  }
  Ph(t3) {
    const i4 = ns(this._instance);
    i4 ? i4(this._instance, "remote-config", () => t3(this.remoteConfig)) : t3();
  }
  Fh(t3) {
    const i4 = this._instance.__pending_remote_config_callbacks;
    if (i4) return void i4.push(t3);
    const e2 = [t3];
    this._instance.__pending_remote_config_callbacks = e2;
    try {
      this._instance._send_request({ method: "GET", url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`), batchKey: "remote_config", fireCallbackOnDrop: true, callback: (t4) => {
        this._instance.__pending_remote_config_callbacks = void 0, e2.forEach((i5) => i5(t4));
      } });
    } catch (t4) {
      throw this._instance.__pending_remote_config_callbacks = void 0, t4;
    }
  }
  load() {
    try {
      if (this.remoteConfig) return Ma.info("Using preloaded remote config", this.remoteConfig), void this.Dh(this.remoteConfig);
      if (this._instance.Lh()) return void Ma.warn("Remote config is disabled. Falling back to local config.");
      if (!this._instance.config.opt_in_site_apps) return void this.Fh((t3) => {
        this.Dh(t3.json, t3);
      });
      this.Ph((t3) => {
        if (!t3) return Ma.info("No config found after loading remote JS config. Falling back to JSON."), void this.Fh((t4) => {
          this.Dh(t4.json, t4);
        });
        this.Dh(t3);
      });
    } catch (t3) {
      Ma.error("Error loading remote config", t3), this.Dh();
    }
  }
  Dh(t3, i4) {
    !t3 && i4 && (0 === i4.statusCode ? i4.error || Ma.warn("Failed to fetch remote config from PostHog.") : Ma.error("Failed to fetch remote config from PostHog."));
    try {
      this._instance.Dh(t3 ? { ok: true, config: t3 } : { ok: false });
    } catch (t4) {
      Ma.error("Error applying remote config", t4);
    }
    if (false !== (null == t3 ? void 0 : t3.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
      var e2;
      null === (e2 = this._instance.featureFlags) || void 0 === e2 || e2.ensureFlagsLoaded();
    } catch (t4) {
      Ma.error("Error loading feature flags", t4);
    }
  }
};
var Da = Uint8Array;
var Na = Uint16Array;
var La = Uint32Array;
var Ba = new Da([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]);
var Ua = new Da([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]);
var za = new Da([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var Ha = function(t3, i4) {
  for (var e2 = new Na(31), s2 = 0; 31 > s2; ++s2) e2[s2] = i4 += 1 << t3[s2 - 1];
  var n2 = new La(e2[30]);
  for (s2 = 1; 30 > s2; ++s2) for (var r2 = e2[s2]; e2[s2 + 1] > r2; ++r2) n2[r2] = r2 - e2[s2] << 5 | s2;
  return [e2, n2];
};
var qa = Ha(Ba, 2);
var Wa = qa[1];
qa[0][28] = 258, Wa[258] = 28;
for (Va = Ha(Ua, 0)[1], Ga = new Na(32768), Ka = 0; 32768 > Ka; ++Ka) {
  Ja = (43690 & Ka) >>> 1 | (21845 & Ka) << 1;
  Ga[Ka] = ((65280 & (Ja = (61680 & (Ja = (52428 & Ja) >>> 2 | (13107 & Ja) << 2)) >>> 4 | (3855 & Ja) << 4)) >>> 8 | (255 & Ja) << 8) >>> 1;
}
var Ja;
var Va;
var Ga;
var Ka;
var Ya = function(t3, i4, e2) {
  for (var s2 = t3.length, n2 = 0, r2 = new Na(i4); s2 > n2; ++n2) ++r2[t3[n2] - 1];
  var o2, l2 = new Na(i4);
  for (n2 = 0; i4 > n2; ++n2) l2[n2] = l2[n2 - 1] + r2[n2 - 1] << 1;
  if (e2) {
    o2 = new Na(1 << i4);
    var a2 = 15 - i4;
    for (n2 = 0; s2 > n2; ++n2) if (t3[n2]) for (var h2 = n2 << 4 | t3[n2], u2 = i4 - t3[n2], d2 = l2[t3[n2] - 1]++ << u2, c2 = d2 | (1 << u2) - 1; c2 >= d2; ++d2) o2[Ga[d2] >>> a2] = h2;
  } else for (o2 = new Na(s2), n2 = 0; s2 > n2; ++n2) o2[n2] = Ga[l2[t3[n2] - 1]++] >>> 15 - t3[n2];
  return o2;
};
var Qa = new Da(288);
for (Ka = 0; 144 > Ka; ++Ka) Qa[Ka] = 8;
for (Ka = 144; 256 > Ka; ++Ka) Qa[Ka] = 9;
for (Ka = 256; 280 > Ka; ++Ka) Qa[Ka] = 7;
for (Ka = 280; 288 > Ka; ++Ka) Qa[Ka] = 8;
var Xa = new Da(32);
for (Ka = 0; 32 > Ka; ++Ka) Xa[Ka] = 5;
var Za = Ya(Qa, 9, 0);
var th = Ya(Xa, 5, 0);
var ih = function(t3) {
  return (t3 / 8 | 0) + (7 & t3 && 1);
};
var eh = function(t3, i4, e2) {
  (null == i4 || 0 > i4) && (i4 = 0), (null == e2 || e2 > t3.length) && (e2 = t3.length);
  var s2 = new (t3 instanceof Na ? Na : t3 instanceof La ? La : Da)(e2 - i4);
  return s2.set(t3.subarray(i4, e2)), s2;
};
var sh = function(t3, i4, e2) {
  var s2 = i4 / 8 | 0;
  t3[s2] |= e2 <<= 7 & i4, t3[s2 + 1] |= e2 >>> 8;
};
var nh = function(t3, i4, e2) {
  var s2 = i4 / 8 | 0;
  t3[s2] |= e2 <<= 7 & i4, t3[s2 + 1] |= e2 >>> 8, t3[s2 + 2] |= e2 >>> 16;
};
var rh = function(t3, i4) {
  for (var e2 = [], s2 = 0; t3.length > s2; ++s2) t3[s2] && e2.push({ s: s2, f: t3[s2] });
  var n2 = e2.length, r2 = e2.slice();
  if (!n2) return [new Da(0), 0];
  if (1 == n2) {
    var o2 = new Da(e2[0].s + 1);
    return o2[e2[0].s] = 1, [o2, 1];
  }
  e2.sort(function(t4, i5) {
    return t4.f - i5.f;
  }), e2.push({ s: -1, f: 25001 });
  var l2 = e2[0], a2 = e2[1], h2 = 0, u2 = 1, d2 = 2;
  for (e2[0] = { s: -1, f: l2.f + a2.f, l: l2, r: a2 }; u2 != n2 - 1; ) l2 = e2[e2[d2].f > e2[h2].f ? h2++ : d2++], a2 = e2[h2 != u2 && e2[d2].f > e2[h2].f ? h2++ : d2++], e2[u2++] = { s: -1, f: l2.f + a2.f, l: l2, r: a2 };
  var c2 = r2[0].s;
  for (s2 = 1; n2 > s2; ++s2) r2[s2].s > c2 && (c2 = r2[s2].s);
  var v2 = new Na(c2 + 1), f2 = oh(e2[u2 - 1], v2, 0);
  if (f2 > i4) {
    s2 = 0;
    var p2 = 0, _2 = f2 - i4, g2 = 1 << _2;
    for (r2.sort(function(t4, i5) {
      return v2[i5.s] - v2[t4.s] || t4.f - i5.f;
    }); n2 > s2; ++s2) {
      var m2 = r2[s2].s;
      if (i4 >= v2[m2]) break;
      p2 += g2 - (1 << f2 - v2[m2]), v2[m2] = i4;
    }
    for (p2 >>>= _2; p2 > 0; ) {
      var y2 = r2[s2].s;
      i4 > v2[y2] ? p2 -= 1 << i4 - v2[y2]++ - 1 : ++s2;
    }
    for (; s2 >= 0 && p2; --s2) {
      var b2 = r2[s2].s;
      v2[b2] == i4 && (--v2[b2], ++p2);
    }
    f2 = i4;
  }
  return [new Da(v2), f2];
};
var oh = function(t3, i4, e2) {
  return -1 == t3.s ? Math.max(oh(t3.l, i4, e2 + 1), oh(t3.r, i4, e2 + 1)) : i4[t3.s] = e2;
};
var lh = function(t3) {
  for (var i4 = t3.length; i4 && !t3[--i4]; ) ;
  for (var e2 = new Na(++i4), s2 = 0, n2 = t3[0], r2 = 1, o2 = function(t4) {
    e2[s2++] = t4;
  }, l2 = 1; i4 >= l2; ++l2) if (t3[l2] == n2 && l2 != i4) ++r2;
  else {
    if (!n2 && r2 > 2) {
      for (; r2 > 138; r2 -= 138) o2(32754);
      r2 > 2 && (o2(r2 > 10 ? r2 - 11 << 5 | 28690 : r2 - 3 << 5 | 12305), r2 = 0);
    } else if (r2 > 3) {
      for (o2(n2), --r2; r2 > 6; r2 -= 6) o2(8304);
      r2 > 2 && (o2(r2 - 3 << 5 | 8208), r2 = 0);
    }
    for (; r2--; ) o2(n2);
    r2 = 1, n2 = t3[l2];
  }
  return [e2.subarray(0, s2), i4];
};
var ah = function(t3, i4) {
  for (var e2 = 0, s2 = 0; i4.length > s2; ++s2) e2 += t3[s2] * i4[s2];
  return e2;
};
var hh = function(t3, i4, e2) {
  var s2 = e2.length, n2 = ih(i4 + 2);
  t3[n2] = 255 & s2, t3[n2 + 1] = s2 >>> 8, t3[n2 + 2] = 255 ^ t3[n2], t3[n2 + 3] = 255 ^ t3[n2 + 1];
  for (var r2 = 0; s2 > r2; ++r2) t3[n2 + r2 + 4] = e2[r2];
  return 8 * (n2 + 4 + s2);
};
var uh = function(t3, i4, e2, s2, n2, r2, o2, l2, a2, h2, u2) {
  sh(i4, u2++, e2), ++n2[256];
  for (var d2 = rh(n2, 15), c2 = d2[0], v2 = d2[1], f2 = rh(r2, 15), p2 = f2[0], _2 = f2[1], g2 = lh(c2), m2 = g2[0], y2 = g2[1], b2 = lh(p2), w2 = b2[0], S2 = b2[1], E2 = new Na(19), k2 = 0; m2.length > k2; ++k2) E2[31 & m2[k2]]++;
  for (k2 = 0; w2.length > k2; ++k2) E2[31 & w2[k2]]++;
  for (var x2 = rh(E2, 7), T2 = x2[0], P2 = x2[1], C2 = 19; C2 > 4 && !T2[za[C2 - 1]]; --C2) ;
  var O2, R2, I2, F2, A2 = h2 + 5 << 3, M2 = ah(n2, Qa) + ah(r2, Xa) + o2, j2 = ah(n2, c2) + ah(r2, p2) + o2 + 14 + 3 * C2 + ah(E2, T2) + (2 * E2[16] + 3 * E2[17] + 7 * E2[18]);
  if (M2 >= A2 && j2 >= A2) return hh(i4, u2, t3.subarray(a2, a2 + h2));
  if (sh(i4, u2, 1 + (M2 > j2)), u2 += 2, M2 > j2) {
    O2 = Ya(c2, v2, 0), R2 = c2, I2 = Ya(p2, _2, 0), F2 = p2;
    var D2 = Ya(T2, P2, 0);
    for (sh(i4, u2, y2 - 257), sh(i4, u2 + 5, S2 - 1), sh(i4, u2 + 10, C2 - 4), u2 += 14, k2 = 0; C2 > k2; ++k2) sh(i4, u2 + 3 * k2, T2[za[k2]]);
    u2 += 3 * C2;
    for (var N2 = [m2, w2], L2 = 0; 2 > L2; ++L2) {
      var B2 = N2[L2];
      for (k2 = 0; B2.length > k2; ++k2) sh(i4, u2, D2[U2 = 31 & B2[k2]]), u2 += T2[U2], U2 > 15 && (sh(i4, u2, B2[k2] >>> 5 & 127), u2 += B2[k2] >>> 12);
    }
  } else O2 = Za, R2 = Qa, I2 = th, F2 = Xa;
  for (k2 = 0; l2 > k2; ++k2) if (s2[k2] > 255) {
    var U2;
    nh(i4, u2, O2[257 + (U2 = s2[k2] >>> 18 & 31)]), u2 += R2[U2 + 257], U2 > 7 && (sh(i4, u2, s2[k2] >>> 23 & 31), u2 += Ba[U2]);
    var z2 = 31 & s2[k2];
    nh(i4, u2, I2[z2]), u2 += F2[z2], z2 > 3 && (nh(i4, u2, s2[k2] >>> 5 & 8191), u2 += Ua[z2]);
  } else nh(i4, u2, O2[s2[k2]]), u2 += R2[s2[k2]];
  return nh(i4, u2, O2[256]), u2 + R2[256];
};
var dh = new La([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var ch = new Da(0);
var vh = (function() {
  for (var t3 = new La(256), i4 = 0; 256 > i4; ++i4) {
    for (var e2 = i4, s2 = 9; --s2; ) e2 = (1 & e2 && 3988292384) ^ e2 >>> 1;
    t3[i4] = e2;
  }
  return t3;
})();
var fh = function(t3, i4, e2) {
  for (; e2; ++i4) t3[i4] = e2, e2 >>>= 8;
};
function ph(t3, i4) {
  void 0 === i4 && (i4 = {});
  var e2 = /* @__PURE__ */ (function() {
    var t4 = 4294967295;
    return { p(i5) {
      for (var e3 = t4, s3 = 0; i5.length > s3; ++s3) e3 = vh[255 & e3 ^ i5[s3]] ^ e3 >>> 8;
      t4 = e3;
    }, d() {
      return 4294967295 ^ t4;
    } };
  })(), s2 = t3.length;
  e2.p(t3);
  var n2, r2, o2, l2, a2, h2, u2 = (l2 = 10 + ((n2 = i4).filename && n2.filename.length + 1 || 0), a2 = 8, (function(t4, i5, e3, s3, n3, r3) {
    var o3 = t4.length, l3 = new Da(s3 + o3 + 5 * (1 + Math.floor(o3 / 7e3)) + n3), a3 = l3.subarray(s3, l3.length - n3), h3 = 0;
    if (!i5 || 8 > o3) for (var u3 = 0; o3 >= u3; u3 += 65535) {
      var d3 = u3 + 65535;
      o3 > d3 ? h3 = hh(a3, h3, t4.subarray(u3, d3)) : (a3[u3] = r3, h3 = hh(a3, h3, t4.subarray(u3, o3)));
    }
    else {
      for (var c2 = dh[i5 - 1], v2 = c2 >>> 13, f2 = 8191 & c2, p2 = (1 << e3) - 1, _2 = new Na(32768), g2 = new Na(p2 + 1), m2 = Math.ceil(e3 / 3), y2 = 2 * m2, b2 = function(i6) {
        return (t4[i6] ^ t4[i6 + 1] << m2 ^ t4[i6 + 2] << y2) & p2;
      }, w2 = new La(25e3), S2 = new Na(288), E2 = new Na(32), k2 = 0, x2 = 0, T2 = (u3 = 0, 0), P2 = 0, C2 = 0; o3 > u3; ++u3) {
        var O2 = b2(u3), R2 = 32767 & u3, I2 = g2[O2];
        if (_2[R2] = I2, g2[O2] = R2, u3 >= P2) {
          var F2 = o3 - u3;
          if ((k2 > 7e3 || T2 > 24576) && F2 > 423) {
            h3 = uh(t4, a3, 0, w2, S2, E2, x2, T2, C2, u3 - C2, h3), T2 = k2 = x2 = 0, C2 = u3;
            for (var A2 = 0; 286 > A2; ++A2) S2[A2] = 0;
            for (A2 = 0; 30 > A2; ++A2) E2[A2] = 0;
          }
          var M2 = 2, j2 = 0, D2 = f2, N2 = R2 - I2 & 32767;
          if (F2 > 2 && O2 == b2(u3 - N2)) for (var L2 = Math.min(v2, F2) - 1, B2 = Math.min(32767, u3), U2 = Math.min(258, F2); B2 >= N2 && --D2 && R2 != I2; ) {
            if (t4[u3 + M2] == t4[u3 + M2 - N2]) {
              for (var z2 = 0; U2 > z2 && t4[u3 + z2] == t4[u3 + z2 - N2]; ++z2) ;
              if (z2 > M2) {
                if (M2 = z2, j2 = N2, z2 > L2) break;
                var H2 = Math.min(N2, z2 - 2), q2 = 0;
                for (A2 = 0; H2 > A2; ++A2) {
                  var W2 = u3 - N2 + A2 + 32768 & 32767, V2 = W2 - _2[W2] + 32768 & 32767;
                  V2 > q2 && (q2 = V2, I2 = W2);
                }
              }
            }
            N2 += (R2 = I2) - (I2 = _2[R2]) + 32768 & 32767;
          }
          if (j2) {
            w2[T2++] = 268435456 | Wa[M2] << 18 | Va[j2];
            var G2 = 31 & Wa[M2], K2 = 31 & Va[j2];
            x2 += Ba[G2] + Ua[K2], ++S2[257 + G2], ++E2[K2], P2 = u3 + M2, ++k2;
          } else w2[T2++] = t4[u3], ++S2[t4[u3]];
        }
      }
      h3 = uh(t4, a3, r3, w2, S2, E2, x2, T2, C2, u3 - C2, h3), r3 || (h3 = hh(a3, h3, ch));
    }
    return eh(l3, 0, s3 + ih(h3) + n3);
  })(r2 = t3, null == (o2 = i4).level ? 6 : o2.level, null == o2.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(r2.length)))) : 12 + o2.mem, l2, a2, !h2)), d2 = u2.length;
  return (function(t4, i5) {
    var e3 = i5.filename;
    if (t4[0] = 31, t4[1] = 139, t4[2] = 8, t4[8] = 2 > i5.level ? 4 : 9 == i5.level ? 2 : 0, t4[9] = 3, 0 != i5.mtime && fh(t4, 4, Math.floor(new Date(i5.mtime || Date.now()) / 1e3)), e3) {
      t4[3] = 8;
      for (var s3 = 0; e3.length >= s3; ++s3) t4[s3 + 10] = e3.charCodeAt(s3);
    }
  })(u2, i4), fh(u2, d2 - 8, e2.d()), fh(u2, d2 - 4, s2), u2;
}
var _h = !!o || !!r;
var gh = /* @__PURE__ */ new WeakMap();
var mh = (t3) => gh.has(t3);
var yh = "text/plain";
var bh = 0;
var wh = false;
var $h = (t3, i4) => {
  const [e2, s2] = t3.split("#"), [n2, r2] = e2.split("?");
  if (!r2) return t3;
  const o2 = r2.split("&").filter((t4) => t4.split("=")[0] !== i4).join("&");
  return `${n2}${o2 ? `?${o2}` : ""}${s2 ? `#${s2}` : ""}`;
};
var Sh = (t3, i4, e2 = true) => {
  const s2 = t3.indexOf("#"), n2 = -1 === s2 ? "" : t3.slice(s2), r2 = -1 === s2 ? t3 : t3.slice(0, s2), o2 = r2.indexOf("?"), l2 = -1 === o2 ? r2 : r2.slice(0, o2), a2 = -1 === o2 ? "" : r2.slice(o2 + 1), h2 = Ci({}, i4), u2 = a2.split("&").filter((t4) => "" !== t4).map((t4) => {
    const i5 = t4.indexOf("="), s3 = -1 === i5 ? t4 : t4.slice(0, i5), n3 = e2 ? h2[s3] : void 0;
    return delete h2[s3], A(n3) ? t4 : `${s3}=${n3}`;
  }), d2 = (function(t4, i5 = "&") {
    let e3, s3;
    const n3 = [];
    return _r(t4, function(t5, i6) {
      O(t5) || O(i6) || "undefined" === i6 || (e3 = encodeURIComponent(((t6) => t6 instanceof File)(t5) ? t5.name : t5.toString()), s3 = encodeURIComponent(i6), n3[n3.length] = s3 + "=" + e3);
    }), n3.join(i5);
  })(h2);
  return d2 && u2.push(d2), `${u2.length > 0 ? `${l2}?${u2.join("&")}` : l2}${n2}`;
};
var Eh = (t3) => {
  if (t3.Xo) return t3.Xo;
  const { data: i4, compression: e2 } = t3;
  if (!i4) return;
  if (e2 === p.GZipJS) {
    const t4 = ph((function(t5) {
      var i5 = t5.length;
      if ("undefined" != typeof TextEncoder) return new TextEncoder().encode(t5);
      for (var e3 = new Da(t5.length + (t5.length >>> 1)), s3 = 0, n2 = function(t6) {
        e3[s3++] = t6;
      }, r2 = 0; i5 > r2; ++r2) {
        if (s3 + 5 > e3.length) {
          var o2 = new Da(s3 + 8 + (i5 - r2 << 1));
          o2.set(e3), e3 = o2;
        }
        var l2 = t5.charCodeAt(r2);
        128 > l2 ? n2(l2) : 2048 > l2 ? (n2(192 | l2 >>> 6), n2(128 | 63 & l2)) : l2 > 55295 && 57344 > l2 ? (n2(240 | (l2 = 65536 + (1047552 & l2) | 1023 & t5.charCodeAt(++r2)) >>> 18), n2(128 | l2 >>> 12 & 63), n2(128 | l2 >>> 6 & 63), n2(128 | 63 & l2)) : (n2(224 | l2 >>> 12), n2(128 | l2 >>> 6 & 63), n2(128 | 63 & l2));
      }
      return eh(e3, 0, s3);
    })(Hl(i4)), { mtime: 0 });
    return { contentType: yh, body: t4.buffer.slice(t4.byteOffset, t4.byteOffset + t4.byteLength), estimatedSize: t4.byteLength };
  }
  if (e2 === p.Base64) {
    const e3 = (function(t4) {
      return t4 ? btoa(encodeURIComponent(t4).replace(/%([0-9A-F]{2})/g, (t5, i5) => String.fromCharCode(parseInt(i5, 16)))) : t4;
    })(Hl(i4)), s3 = "sendBeacon" === t3.transport, n2 = s3 ? e3 : ((t4) => "data=" + encodeURIComponent("string" == typeof t4 ? t4 : Hl(t4)))(e3);
    return { contentType: s3 ? yh : "application/x-www-form-urlencoded", body: n2, estimatedSize: new Blob([n2]).size };
  }
  const s2 = Hl(i4);
  return { contentType: "application/json", body: s2, estimatedSize: new Blob([s2]).size };
};
var kh = (t3) => {
  const i4 = () => "sendBeacon" === t3.transport ? { url: Sh(t3.url, { compression: p.Base64 }), encodedBody: Eh(Ci(Ci({}, t3), {}, { compression: p.Base64, Xo: void 0 })) } : { url: $h(t3.url, "compression"), encodedBody: Eh(Ci(Ci({}, t3), {}, { compression: void 0, Xo: void 0 })) };
  let e2;
  try {
    e2 = Eh(t3);
  } catch (e3) {
    if (Te(t3.compression, ql(t3.url, "compression"))) return Ze.error("Failed to gzip request body, sending uncompressed payload", e3), i4();
    throw e3;
  }
  return e2 && Te(t3.compression, ql(t3.url, "compression")) && !((s2 = e2.body) instanceof ArrayBuffer ? xe(new Uint8Array(s2)) : ArrayBuffer.isView(s2) && xe(new Uint8Array(s2.buffer, s2.byteOffset, s2.byteLength))) ? (wh = true, i4()) : { url: t3.url, encodedBody: e2 };
  var s2;
};
var xh = (t3) => {
  try {
    return kh(t3);
  } catch (e2) {
    var i4;
    return Ze.error(e2), void (null === (i4 = t3.callback) || void 0 === i4 || i4.call(t3, { statusCode: 0, error: e2 }));
  }
};
var Th = (function() {
  var t3 = J(function* (t4) {
    const i4 = yield (function(t5) {
      return Me.apply(this, arguments);
    })(Hl(t4.data), As.DEBUG, { rethrow: true });
    if (!i4) return t4;
    const e2 = yield i4.arrayBuffer();
    return Ci(Ci({}, t4), {}, { Xo: { contentType: yh, body: e2, estimatedSize: e2.byteLength } });
  });
  return function(i4) {
    return t3.apply(this, arguments);
  };
})();
var Ph = (t3) => bi("AbortError", "PostHog request timed out" + (t3 ? ` after ${t3}ms` : ""));
var Ch = /Failed to fetch|NetworkError|Load failed/i;
var Oh = (t3) => "TypeError" === (null == t3 ? void 0 : t3.name) && Ch.test((null == t3 ? void 0 : t3.message) || "");
var Rh = (t3) => {
  try {
    const i4 = (function(t4, i5 = Date.now(), e2 = 3e5) {
      if ("string" != typeof t4 || !t4) return;
      const s2 = t4.trim(), n2 = /^\d+\s*,/.test(s2) ? s2.slice(0, s2.indexOf(",")).trim() : s2;
      if (/^\d+$/.test(n2)) {
        const t5 = 1e3 * Math.min(Number(n2), e2 / 1e3);
        return t5 > 0 ? t5 : void 0;
      }
      if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(n2)) return;
      const r2 = /^\w{3} \w{3} /.test(n2) ? n2 + " GMT" : n2, o2 = Date.parse(r2) - i5;
      return Number.isFinite(o2) && o2 > 0 ? Math.min(o2, e2) : void 0;
    })(t3());
    return O(i4) ? void 0 : Math.min(i4, 3e4);
  } catch (t4) {
    return;
  }
};
var Ih = (t3) => {
  var i4;
  const e2 = xh(t3);
  if (!e2) return;
  const s2 = new o();
  gh.set(s2, true);
  const { url: n2, encodedBody: r2 } = e2;
  s2.open(t3.method || "GET", n2, true);
  const { contentType: l2, body: a2 } = null != r2 ? r2 : {};
  _r(t3.headers, function(t4, i5) {
    s2.setRequestHeader(i5, t4);
  }), l2 && s2.setRequestHeader("Content-Type", l2), t3.timeout && (s2.timeout = t3.timeout);
  let h2 = false;
  s2.ontimeout = () => {
    h2 = true;
  }, s2.onloadend = () => {
    var i5;
    if (h2) {
      var e3;
      const i6 = Ph(t3.timeout);
      return Ze.warn(i6), void (null === (e3 = t3.callback) || void 0 === e3 || e3.call(t3, { statusCode: 0, error: i6 }));
    }
    const n3 = { statusCode: s2.status, text: s2.responseText };
    if (200 === s2.status) try {
      n3.json = JSON.parse(s2.responseText);
    } catch (t4) {
    }
    null === (i5 = t3.callback) || void 0 === i5 || i5.call(t3, n3, Rh(() => s2.getResponseHeader("Retry-After")));
  }, null === (i4 = t3.onSend) || void 0 === i4 || i4.call(t3, n2), s2.send(a2);
};
var Fh = (t3) => {
  const i4 = xh(t3);
  if (!i4) return;
  const { url: e2, encodedBody: s2 } = i4, { contentType: n2, body: o2, estimatedSize: a2 } = null != s2 ? s2 : {}, h2 = new Headers();
  _r(t3.headers, function(t4, i5) {
    h2.append(i5, t4);
  }), n2 && h2.append("Content-Type", n2);
  let u2 = null, d2 = false;
  if (l) {
    const i5 = new l();
    u2 = { signal: i5.signal, timeout: setTimeout(() => {
      d2 = true;
      try {
        i5.abort(Ph(t3.timeout));
      } catch (t4) {
        v2(t4);
      }
    }, t3.timeout) };
  }
  let c2 = false;
  const v2 = (i5) => {
    var e3;
    c2 || (c2 = true, d2 && "AbortError" === (null == i5 ? void 0 : i5.name) || Oh(i5) ? Ze.warn(i5) : Ze.error(i5), null === (e3 = t3.callback) || void 0 === e3 || e3.call(t3, { statusCode: 0, error: i5 }));
  };
  let f2 = 0;
  const p2 = () => {
    bh -= f2, f2 = 0, u2 && clearTimeout(u2.timeout);
  };
  try {
    var _2;
    const i5 = Ci({ method: (null == t3 ? void 0 : t3.method) || "GET", headers: h2, referrerPolicy: "strict-origin", body: o2, signal: null == u2 ? void 0 : u2.signal }, t3.fetchOptions);
    null === (_2 = t3.onSend) || void 0 === _2 || _2.call(t3, e2);
    const s3 = null != a2 ? a2 : O(o2) ? 0 : void 0;
    i5.keepalive = "POST" === i5.method && !t3.Ku && false !== i5.keepalive && i5.body === o2 && !O(s3) && s3 >= 0 && 52428.8 > bh + s3, i5.keepalive && (f2 = s3, bh += f2), r(e2, i5).then((i6) => i6.text().then((e3) => {
      var s4;
      if (c2) return;
      const n3 = { statusCode: i6.status, text: e3 };
      if (200 === i6.status) try {
        n3.json = JSON.parse(e3);
      } catch (t4) {
        Ze.error(t4);
      }
      c2 = true, p2(), null === (s4 = t3.callback) || void 0 === s4 || s4.call(t3, n3, Rh(() => i6.headers.get("Retry-After")));
    })).catch((t4) => {
      p2(), v2(t4);
    }).finally(p2);
  } catch (t4) {
    p2(), v2(t4);
  }
};
var Ah = (t3) => {
  try {
    var i4;
    const { url: s2, encodedBody: n2 } = kh(t3), { contentType: o2, body: l2, estimatedSize: a2 } = null != n2 ? n2 : {};
    if (!l2) return;
    const h2 = l2 instanceof Blob ? l2 : new Blob([l2], { type: o2 });
    if (e.sendBeacon(s2, h2)) return;
    const u2 = x(t3.data) ? t3.data : null === (i4 = t3.data) || void 0 === i4 ? void 0 : i4.batch;
    if (x(u2) && u2.length > 1 && (null != a2 ? a2 : 0) > 16384) {
      const i5 = Math.ceil(u2.length / 2), e2 = (i6) => x(t3.data) ? i6 : Ci(Ci({}, t3.data), {}, { batch: i6 });
      return Ah(Ci(Ci({}, t3), {}, { data: e2(u2.slice(0, i5)) })), void Ah(Ci(Ci({}, t3), {}, { data: e2(u2.slice(i5)) }));
    }
    Ze.warn(`Beacon of ~${null != a2 ? a2 : 0} bytes was rejected by the browser, falling back to ${r ? "fetch" : "XHR"}`), r ? Fh(Ci(Ci({}, t3), {}, { Ku: true })) : Ih(t3);
  } catch (t4) {
    Ze.warn("Beacon send failed", t4);
  }
};
var Mh = (t3, i4, e2, s2) => {
  const n2 = "query" === s2 ? "POST" === i4 ? "sent_at" : "_" : void 0;
  return Sh(e2 === p.GZipJS ? $h(t3, "compression") : t3, Ci(Ci({}, n2 ? { [n2]: Date.now().toString() } : {}), e2 === p.GZipJS ? {} : { compression: e2 }));
};
var jh = (() => {
  const t3 = [];
  return r && t3.push({ transport: "fetch", method: Fh }), o && t3.push({ transport: "XHR", method: Ih }), (null == e ? void 0 : e.sendBeacon) && t3.push({ transport: "sendBeacon", method: Ah }), t3;
})();
var Dh = !_h && -1 === (null == h ? void 0 : h.indexOf("MSIE")) && -1 === (null == h ? void 0 : h.indexOf("Mozilla"));
function Nh(t3, i4, e2) {
  var s2, n2, r2, o2;
  e2 && (i4 = Ci(Ci({}, i4), {}, { callback: (t4) => e2(t4) })), t3.__loaded ? Dh ? t3.__request_queue.push(i4) : t3.rateLimiter.isServerRateLimited(i4.batchKey) ? i4.fireCallbackOnDrop && (null === (r2 = i4.callback) || void 0 === r2 || r2.call(i4, { statusCode: 429 })) : (i4.transport = i4.transport || t3.config.api_transport, i4.headers = Ci(Ci({}, t3.config.request_headers), i4.headers), i4.compression = "best-available" === i4.compression ? null !== (s2 = t3.compression) && void 0 !== s2 ? s2 : i4.compressionFallback : i4.compression, (O(t3.config.disable_beacon) ? t3.config.__preview_disable_beacon : t3.config.disable_beacon) && (i4.disableTransport = ["sendBeacon"]), i4.fetchOptions = i4.fetchOptions || t3.config.fetch_options, null === (n2 = i4.onDispatch) || void 0 === n2 || n2.call(i4), ((t4, i5) => {
    var e3, s3, n3;
    const r3 = Ci(Ci({}, t4), {}, { callback: null != i5 ? i5 : (i6) => {
      var e4;
      return null === (e4 = t4.callback) || void 0 === e4 ? void 0 : e4.call(t4, i6);
    } });
    r3.timeout = r3.timeout || 6e4;
    const o3 = null !== (e3 = r3.transport) && void 0 !== e3 ? e3 : "fetch";
    "sendBeacon" === o3 && O(r3.compression) && r3.data && (r3.compression = p.Base64), "POST" === r3.method && r3.data && ("capture-body" === r3.timestampMode ? r3.data = ((t5) => {
      var i6, e4;
      const s4 = (x(t5) ? t5 : [t5]).map((t6) => Ci(Ci({}, t6), t6.timestamp instanceof Date && !isNaN(t6.timestamp.getTime()) ? { timestamp: t6.timestamp.toISOString() } : {})), n4 = s4[0];
      return { api_key: null !== (i6 = null == n4 || null === (e4 = n4.properties) || void 0 === e4 ? void 0 : e4.token) && void 0 !== i6 ? i6 : null == n4 ? void 0 : n4.token, batch: s4, sent_at: (/* @__PURE__ */ new Date()).toISOString() };
    })(r3.data) : "body" === r3.timestampMode && (r3.data = ((t5, i6 = (/* @__PURE__ */ new Date()).toISOString()) => x(t5) ? t5.map((t6) => Ci(Ci({}, t6), {}, { sent_at: i6 })) : Ci(Ci({}, t5), {}, { sent_at: i6 }))(r3.data))), r3.url = Mh(r3.url, r3.method, r3.compression, r3.timestampMode);
    const l2 = jh.filter((t5) => !r3.disableTransport || !t5.transport || !r3.disableTransport.includes(t5.transport)), h2 = null !== (s3 = null === (n3 = (function(t5, i6) {
      for (let e4 = 0; t5.length > e4; e4++) if (i6(t5[e4])) return t5[e4];
    })(l2, (t5) => t5.transport === o3)) || void 0 === n3 ? void 0 : n3.method) && void 0 !== s3 ? s3 : l2[0].method;
    if (!h2) throw new Error("No available transport method");
    const u2 = (t5) => {
      try {
        h2(t5);
      } catch (t6) {
        var i6;
        Oh(t6) ? Ze.warn(t6) : Ze.error(t6), null === (i6 = r3.callback) || void 0 === i6 || i6.call(r3, { statusCode: 0, error: t6 });
      }
    };
    "sendBeacon" !== o3 && !r3.preferSyncCompression && r3.data && r3.compression === p.GZipJS && a && "undefined" != typeof Promise && !wh ? Th(r3).then((t5) => {
      u2(t5);
    }).catch((i6) => {
      if (Pe(i6)) return wh = true, void u2(Ci(Ci({}, r3), {}, { compression: void 0, url: Mh(t4.url, t4.method, void 0, t4.timestampMode) }));
      ((t5) => {
        if (!t5 || "object" != typeof t5) return false;
        const i7 = "name" in t5 ? String(t5.name) : "";
        return Pe(t5) || i7 === ke;
      })(i6) && (wh = true), u2(r3);
    }) : u2(r3);
  })(i4, (s3, n3) => {
    var r3, o3, l2;
    t3.rateLimiter.checkForLimiting(s3), 400 > s3.statusCode && 0 !== s3.statusCode || null === (r3 = (o3 = t3.config).on_request_error) || void 0 === r3 || r3.call(o3, s3), e2 ? e2(s3, n3) : null === (l2 = i4.callback) || void 0 === l2 || l2.call(i4, s3);
  })) : i4.fireCallbackOnDrop && (null === (o2 = i4.callback) || void 0 === o2 || o2.call(i4, { statusCode: 0 }));
}
var Lh = class {
  constructor(t3, i4) {
    this.Nh = true, this.jh = [], this.qh = Z((null == i4 ? void 0 : i4.flush_interval_ms) || 3e3, 250, 5e3, Ze.createLogger("flush interval"), 3e3), this.Bh = t3;
  }
  enqueue(t3) {
    this.jh.push(t3), this.zh || this.Hh();
  }
  unload() {
    this.Uh(), this.Wh().forEach((t3) => {
      this.Vh(Ci(Ci({}, t3), {}, { callback: void 0 }), "sendBeacon");
    });
  }
  flush() {
    this.Nh || (this.Uh(), this.Wh().forEach((t3) => {
      this.Vh("capture-body" === t3.timestampMode ? Ci(Ci({}, t3), {}, { preferSyncCompression: true }) : t3);
    }));
  }
  enable() {
    this.Nh = false, this.Hh();
  }
  Hh() {
    this.Nh || (this.zh = setTimeout(() => {
      this.Uh(), this.Gh();
    }, this.qh));
  }
  Gh() {
    if (this.jh.length > 0) {
      const t3 = this.Qh();
      for (const i4 in t3) this.Vh(t3[i4]);
    }
  }
  Wh() {
    const t3 = Object.values(this.Qh());
    return [...t3.filter((t4) => "capture-body" === t4.timestampMode), ...t3.filter((t4) => "capture-body" !== t4.timestampMode)];
  }
  Vh(t3, i4) {
    try {
      this.Bh(t3, i4);
    } catch (t4) {
      Ze.error(t4);
    }
  }
  Uh() {
    clearTimeout(this.zh), this.zh = void 0;
  }
  Qh() {
    const t3 = {}, i4 = {};
    _r(this.jh, (e2) => {
      var s2;
      const n2 = e2, r2 = ((n2 ? n2.batchKey : null) || n2.url) + (n2.batchGroup ? `:${n2.batchGroup}` : "");
      O(t3[r2]) && (t3[r2] = Ci(Ci({}, n2), {}, { data: [], callback: void 0, fireCallbackOnDrop: void 0 }), i4[r2] = []), null === (s2 = t3[r2].data) || void 0 === s2 || s2.push(n2.data), n2.callback && i4[r2].push(n2.callback);
    });
    for (const e2 in i4) {
      const s2 = i4[e2];
      s2.length && (t3[e2].callback = (t4) => {
        for (const i5 of s2) i5(t4);
      });
    }
    return this.jh = [], t3;
  }
};
var Bh = (t3, i4, e2) => {
  try {
    i4(...e2);
  } catch (i5) {
    Ze.critical(`Error in "${t3}" event listener`, i5);
  }
};
var Uh = class {
  on(t3, i4) {
    return this.El[t3] || (this.El[t3] = []), this.El[t3].push(i4), () => {
      this.El[t3] = this.El[t3].filter((t4) => t4 !== i4);
    };
  }
  emit(t3, i4) {
    for (const e2 of this.El[t3] || []) Bh(t3, e2, [i4]);
    for (const e2 of this.El["*"] || []) Bh(t3, e2, [t3, i4]);
  }
  constructor() {
    this.El = {};
  }
};
var zh = ts("[SessionId]");
var Hh = 864e5;
function qh(t3) {
  var i4;
  return "reload" === (null === (i4 = t3.activation) || void 0 === i4 ? void 0 : i4.navigationType);
}
var Wh = class {
  on(t3, i4) {
    return this.Jh.on(t3, i4);
  }
  constructor(t3, i4, e2) {
    var s2;
    if (this.Zh = null, this.Kh = null, this.Yh = [], this.Xh = void 0, this.ed = false, this.Jh = new Uh(), this.nd = (t4, i5) => !(!j(t4) || !j(i5)) && Math.abs(t4 - i5) > this.sessionTimeoutMs, !t3.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
    if ("always" === t3.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
    this.Y = t3.config, this.sd = t3.persistence, this.ri = void 0, this.Ge = void 0, this._sessionStartTimestamp = null, this.rd = void 0, this._sessionActivityTimestamp = null, this.od = i4 || Fr, this.ld = e2 || Fr;
    const n2 = this.Y.persistence_name || this.Y.token;
    if (this._sessionTimeoutMs = 1e3 * Z(this.Y.session_idle_timeout_seconds || 1800, 60, 36e3, zh.createLogger("session_idle_timeout_seconds"), 1800), t3.register({ $configured_session_timeout_ms: this._sessionTimeoutMs }), this.ad(), this.ud = "ph_" + n2 + "_window_id", this.hd = "ph_" + n2 + "_primary_window_exists", this.dd()) {
      const t4 = io.$e(this.ud), i5 = io.$e(this.hd);
      t4 && !i5 ? this.ri = t4 : io.Ae(this.ud), io.Te(this.hd, true);
    }
    (null === (s2 = this.Y.bootstrap) || void 0 === s2 ? void 0 : s2.sessionID) && this.setBootstrapSessionId(this.Y.bootstrap.sessionID), this.vd();
  }
  get sessionTimeoutMs() {
    return this._sessionTimeoutMs;
  }
  onSessionId(t3) {
    return O(this.Yh) && (this.Yh = []), this.Yh.push(t3), this.Ge && t3(this.Ge, this.ri), () => {
      this.Yh = this.Yh.filter((i4) => i4 !== t3);
    };
  }
  dd() {
    return "memory" !== this.Y.persistence && !this.sd.ao && io.Ce();
  }
  fd(t3) {
    t3 !== this.ri && (this.ri = t3, this.dd() && io.Te(this.ud, t3));
  }
  pd() {
    return this.ri ? this.ri : this.dd() ? io.$e(this.ud) : null;
  }
  gd(t3) {
    const i4 = this.Zh;
    return !F(i4) && !F(t3) && 5e3 > Math.abs(t3 - i4);
  }
  md(t3, i4, e2) {
    const s2 = i4 !== this._sessionActivityTimestamp, n2 = !(t3 !== this.Ge || e2 !== this._sessionStartTimestamp);
    this._sessionStartTimestamp = e2, this._sessionActivityTimestamp = i4, this.Ge = t3, n2 && !s2 || n2 && this.gd(i4) || (this.Zh = i4, this.sd.register({ [zn]: [i4, t3, e2] }));
  }
  yd() {
    var t3;
    const i4 = null === (t3 = this.Y) || void 0 === t3 ? void 0 : t3.persistence_save_debounce_ms;
    return j(i4) && i4 > 0;
  }
  bd() {
    this.yd() ? this.sd.refreshKey(zn) : (this.sd.flush(), this.sd.load());
  }
  _d() {
    var t3;
    if (F(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this.Zh) return;
    this.bd();
    const [, i4, e2] = this.wd();
    i4 === this.Ge && e2 === this._sessionStartTimestamp && (this.Zh = this._sessionActivityTimestamp, this.sd.register({ [zn]: [this._sessionActivityTimestamp, null !== (t3 = this.Ge) && void 0 !== t3 ? t3 : null, this._sessionStartTimestamp] }), this.sd.flush());
  }
  kd(t3 = this.wd()[0]) {
    const i4 = j(t3) ? t3 : 0, e2 = j(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
    return Math.max(i4, e2);
  }
  Sd(t3) {
    return this.bd(), this.nd(t3, this.kd());
  }
  wd() {
    const t3 = this.sd.props[zn];
    return x(t3) && 2 === t3.length && t3.push(t3[0]), t3 || [0, null, 0];
  }
  peekSessionAndWindowId() {
    var t3;
    const i4 = this.sd.props[zn], e2 = Date.now();
    if ("always" !== this.Y.cookieless_mode && !this.rd && this.ri && this.Ge && x(i4) && i4[1] === this.Ge && j(this._sessionStartTimestamp) && Math.abs(e2 - this._sessionStartTimestamp) <= Hh && !this.nd(e2, this.kd(null !== (t3 = i4[0]) && void 0 !== t3 ? t3 : 0))) return { sessionId: this.Ge, windowId: this.ri };
  }
  resetSessionId() {
    this.Zh = null, this.rd = void 0, clearTimeout(this.xd), this.xd = void 0, this.md(null, null, null);
  }
  setBootstrapSessionId(t3, i4 = false) {
    const e2 = ((t4, i5 = (/* @__PURE__ */ new Date()).getTime()) => {
      try {
        const e3 = ((t5) => {
          const i6 = t5.replace(/-/g, "");
          if (32 !== i6.length) throw new Error("Not a valid UUID");
          if ("7" !== i6[12]) throw new Error("Not a UUIDv7");
          return parseInt(i6.substring(0, 12), 16);
        })(t4);
        return e3 > i5 + 6e4 ? void zh.error("Bootstrap sessionID cannot be in the future") : e3;
      } catch (t5) {
        return void zh.error("Invalid sessionID in bootstrap", t5);
      }
    })(t3);
    return !O(e2) && (i4 ? this.rd = { sessionId: t3, sessionStartTimestamp: e2 } : this.md(t3, (/* @__PURE__ */ new Date()).getTime(), e2), true);
  }
  destroy() {
    this.ed = true, this._d(), clearTimeout(this.xd), this.xd = void 0, this.Xh && t && (t.removeEventListener(ur, this.Xh, { capture: false }), t.removeEventListener("pageswap", this.Xh), this.Xh = void 0), this.Yh = [];
  }
  vd() {
    this.Xh = (t3) => {
      ("pageswap" !== t3.type || qh(t3)) && (this._d(), this.dd() && io.Ae(this.hd));
    }, Er(t, "pageswap", this.Xh), Er(t, ur, this.Xh, { capture: false });
  }
  checkAndGetSessionAndWindowId(t3 = false, i4 = null, e2 = false) {
    if ("always" === this.Y.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
    const s2 = i4 || (/* @__PURE__ */ new Date()).getTime(), n2 = this.Ge;
    if (e2) this.Kh = s2;
    else if (F(this.Kh) || this.Kh > s2 || s2 - this.Kh >= 1e3) {
      var r2, o2;
      null === (r2 = (o2 = this.sd).syncCookieProperties) || void 0 === r2 || r2.call(o2), this.Kh = s2;
    }
    let [, l2, a2] = this.wd();
    const h2 = !O(n2) && l2 !== n2, u2 = this.kd();
    let d2 = this.pd();
    const c2 = this.rd, v2 = !!c2 && (c2.sessionStartTimestamp > s2 + 6e4 || s2 - c2.sessionStartTimestamp > Hh), f2 = c2 ? v2 : j(a2) && Math.abs(s2 - a2) > Hh;
    let p2 = false, _2 = h2, g2 = !l2 || !!c2;
    const m2 = l2;
    let y2 = !g2 && !t3 && this.nd(s2, u2);
    if (y2 && (y2 = this.Sd(s2), y2 || zh.info("cross-tab refresh kept the session alive", { sessionId: l2 }), [, l2, a2] = this.wd(), y2 || (g2 = !l2 || !!c2)), g2 || y2 || f2) {
      _2 = false;
      const t4 = c2 && !v2;
      l2 = t4 ? c2.sessionId : this.od(), d2 = this.ld(), zh.info("new session ID assigned", { sessionId: l2, windowId: d2, bootstrapped: !!t4, changeReason: { noSessionId: g2, activityTimeout: y2, sessionPastMaximumLength: f2 } }), a2 = t4 ? c2.sessionStartTimestamp : s2, this.rd = void 0, p2 = true;
    } else d2 || (d2 = this.ld(), p2 = true), _2 = _2 || l2 !== m2, _2 && (zh.info("adopted cross-tab session id", { sessionId: l2, windowId: d2 }), p2 = true);
    const b2 = j(u2) && t3 && !f2 ? u2 : s2, w2 = j(a2) ? a2 : (/* @__PURE__ */ new Date()).getTime();
    this.fd(d2), this.md(l2, b2, w2), t3 || this.ad();
    const S2 = { noSessionId: g2, activityTimeout: y2, sessionPastMaximumLength: f2, crossTabAdoption: _2 };
    return p2 && this.Yh.forEach((t4) => t4(l2, d2, S2)), { sessionId: l2, windowId: d2, sessionStartTimestamp: w2, changeReason: p2 ? S2 : void 0, lastActivityTimestamp: u2 };
  }
  ad() {
    this.ed || (clearTimeout(this.xd), this.xd = setTimeout(() => {
      if (!this.ed) if (this.Sd((/* @__PURE__ */ new Date()).getTime())) {
        const t3 = this.Ge;
        this.resetSessionId(), this.Jh.emit("forcedIdleReset", { idleSessionId: t3 });
      } else this.ad();
    }, 1.1 * this.sessionTimeoutMs));
  }
};
var Vh = 18e5;
function Gh(t3, i4) {
  const e2 = i4 - t3;
  return e2 >= 0 && Vh >= e2;
}
var Kh = class {
  get $d() {
    const { token: t3, persistence_name: i4 } = this._instance.config;
    return "ph_replay_retry_" + JSON.stringify([t3, i4 || t3]);
  }
  Cd(t3 = false) {
    var i4;
    const { config: e2, consent: s2, persistence: n2 } = this._instance;
    return "always" !== e2.cookieless_mode && !e2.disable_persistence && (t3 || "memory" !== e2.persistence && !e2.disable_session_recording) && false === (null == n2 ? void 0 : n2.ao) && !s2.isOptedOut() && !e2.before_send && !(null === (i4 = e2.session_recording) || void 0 === i4 ? void 0 : i4.selectMaskingFn);
  }
  clearReplayRetries() {
    this.Td++, this.jh = this.jh.filter(({ requestOptions: t3 }) => "recordings" !== t3.batchKey), this.clearStoredReplayHandoff();
  }
  Md() {
    clearTimeout(this.Id), this.Id = void 0, this.Ed = void 0;
  }
  clearStoredReplayHandoff() {
    this.Md(), io.Ae(this.$d);
  }
  Ad(t3) {
    var i4, e2;
    if (this.Rd = true, !this.Cd()) return void this.clearStoredReplayHandoff();
    const s2 = null !== (i4 = this.Ed) && void 0 !== i4 ? i4 : io.$e(this.$d);
    if (this.clearStoredReplayHandoff(), !(s2 && t3.batchGroup && s2.batchGroup === t3.batchGroup && s2.url === t3.url && M(s2.savedAt) && Gh(s2.savedAt, Date.now()) && M(s2.retryAt) && M(s2.retriesPerformedSoFar) && s2.retriesPerformedSoFar >= 1 && 10 >= s2.retriesPerformedSoFar && x(t3.data) && x(s2.data) && s2.data.length)) return;
    const n2 = null === (e2 = t3.data[0]) || void 0 === e2 ? void 0 : e2.properties;
    n2 && s2.data.every((t4) => {
      var i5, e3, s3, r2;
      return P(t4) && "$snapshot" === t4.event && R(t4.uuid) && (null === (i5 = t4.properties) || void 0 === i5 ? void 0 : i5.token) === n2.token && (null === (e3 = t4.properties) || void 0 === e3 ? void 0 : e3.distinct_id) === n2.distinct_id && (null === (s3 = t4.properties) || void 0 === s3 ? void 0 : s3.$session_id) === n2.$session_id && (null === (r2 = t4.properties) || void 0 === r2 ? void 0 : r2.$window_id) === n2.$window_id;
    }) && (this.jh.push({ retryAt: s2.retryAt, savedAt: s2.savedAt, requestOptions: Ci(Ci({}, t3), {}, { callback: void 0, data: s2.data, retriesPerformedSoFar: s2.retriesPerformedSoFar }) }), this.Od());
  }
  constructor(t3) {
    if (this._instance = t3, this.Pd = false, this.Fd = 3e3, this.jh = [], this.Rd = false, this.Td = 0, this.Dd = (t4) => {
      var i4;
      if (!qh(t4) || !this.jh.length || !this.Cd()) return;
      const e2 = null === (i4 = this._instance.sessionManager) || void 0 === i4 ? void 0 : i4.peekSessionAndWindowId();
      if (!e2) return;
      const s2 = this._instance.get_distinct_id(), n2 = Date.now();
      for (const { retryAt: t5, requestOptions: i5, savedAt: r2 } of this.jh) {
        if (!O(r2) && !Gh(r2, n2)) continue;
        const { batchKey: o2, batchGroup: l2, url: a2, data: h2, retriesPerformedSoFar: u2, callback: d2 } = i5;
        if ("recordings" === o2 && l2 && x(h2) && h2.length && !d2 && h2.every((t6) => {
          var i6, n3, r3;
          return "$snapshot" === t6.event && (null === (i6 = t6.properties) || void 0 === i6 ? void 0 : i6.distinct_id) === s2 && (null === (n3 = t6.properties) || void 0 === n3 ? void 0 : n3.$session_id) === e2.sessionId && (null === (r3 = t6.properties) || void 0 === r3 ? void 0 : r3.$window_id) === e2.windowId;
        }) && h2.some(({ properties: t6 }) => {
          const i6 = t6.$snapshot_data;
          return x(i6) && i6.some((t7) => 2 === (null == t7 ? void 0 : t7.type));
        })) return void to(this.$d, { batchGroup: l2, url: $h(a2, "retry_count"), data: h2, retriesPerformedSoFar: u2, retryAt: t5, savedAt: null != r2 ? r2 : n2 }, 262144);
      }
    }, this.jh = [], this.Ld = true, this.Cd(true)) {
      const t4 = io.$e(this.$d), i4 = Date.now(), e2 = this.Cd(), s2 = M(null == t4 ? void 0 : t4.savedAt) && Gh(t4.savedAt, i4);
      (!e2 || t4 && !s2) && this.clearStoredReplayHandoff(), !e2 && s2 && (this.Ed = t4, this.Id = setTimeout(() => this.Md(), t4.savedAt + Vh - i4));
    } else this.clearStoredReplayHandoff();
    this.resume();
  }
  resume() {
    if (!O(t) && "onLine" in t.navigator) {
      if (this.Ld = t.navigator.onLine, this.Nd) return;
      this.Nd = () => {
        this.Ld = true, this.Gh();
      }, this.jd = () => {
        this.Ld = false;
      }, Er(t, "pageswap", this.Dd), Er(t, "online", this.Nd), Er(t, "offline", this.jd);
    }
  }
  get length() {
    return this.jh.length;
  }
  retriableRequest(t3, i4, e2) {
    const s2 = t3.retriesPerformedSoFar, n2 = Ci({}, t3);
    delete n2.retriesPerformedSoFar, this.Rd || "recordings" !== n2.batchKey || i4 || this.Ad(n2), j(s2) && (n2.url = Sh(n2.url, { retry_count: s2 }));
    const r2 = this.Td;
    Nh(this._instance, i4 ? Ci(Ci({}, n2), {}, { transport: i4 }) : n2, (t4, i5) => {
      var o2;
      if ("recordings" !== n2.batchKey || r2 === this.Td) {
        if (200 !== t4.statusCode && (400 > t4.statusCode || t4.statusCode >= 500)) {
          if ((0 === t4.statusCode ? 3 : 10) > (null != s2 ? s2 : 0)) return void this.xl(Ci({ retriesPerformedSoFar: s2 }, n2), i5, e2);
          0 === t4.statusCode && Ze.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null != s2 ? s2 : 0} retries.`);
        }
        null === (o2 = n2.callback) || void 0 === o2 || o2.call(n2, t4);
      }
    });
  }
  xl(t3, i4, e2) {
    const s2 = t3.retriesPerformedSoFar || 0;
    t3.retriesPerformedSoFar = s2 + 1;
    const n2 = Math.max((function(t4) {
      const i5 = 3e3 * Math.pow(2, t4), e3 = i5 / 2, s3 = Math.min(Vh, i5), n3 = (Math.random() - 0.5) * (s3 - e3);
      return Math.ceil(s3 + n3);
    })(s2), null != i4 ? i4 : 0), r2 = Date.now() + n2;
    this.jh.push({ retryAt: r2, requestOptions: t3, savedAt: e2 });
    let o2 = `Enqueued failed request for retry in ${n2}`;
    navigator.onLine || (o2 += " (Browser is offline)"), Ze.warn(o2), this.Od();
  }
  Od() {
    this.Pd || (this.Pd = true, this.qd());
  }
  qd() {
    if (this.Bd && clearTimeout(this.Bd), 0 === this.jh.length) return this.Pd = false, void (this.Bd = void 0);
    this.Bd = setTimeout(() => {
      this.Ld && this.jh.length > 0 && this.Gh(), this.qd();
    }, this.Fd);
  }
  Gh() {
    const t3 = Date.now(), i4 = [], e2 = this.jh.filter((e3) => t3 > e3.retryAt || (i4.push(e3), false));
    if (this.jh = i4, e2.length > 0) for (const { requestOptions: t4, savedAt: i5 } of e2) this.retriableRequest(t4, void 0, i5);
  }
  unload() {
    this.Md(), this.Bd && (clearTimeout(this.Bd), this.Bd = void 0), this.Pd = false, O(t) || (t.removeEventListener("pageswap", this.Dd), this.Nd && (t.removeEventListener("online", this.Nd), this.Nd = void 0), this.jd && (t.removeEventListener("offline", this.jd), this.jd = void 0));
    for (const { requestOptions: t3 } of this.jh) try {
      this._instance._send_request(Ci(Ci({}, t3), {}, { callback: x(t3.data) ? void 0 : t3.callback, transport: "sendBeacon" }));
    } catch (t4) {
      Ze.error(t4);
    }
    this.jh = [];
  }
};
var Jh = class {
  constructor(t3) {
    this._instance = t3, this.zd = false, this.Hd = () => {
      if (this.zd) {
        var t4;
        const i4 = this.scrollElement();
        if (!i4) return;
        this.zd = false, i4.scrollHeight !== (null === (t4 = this.Ud) || void 0 === t4 ? void 0 : t4.maxContentHeight) && (this.Ud = void 0);
      }
      this.Wd();
    }, this.Vd = () => {
      const t4 = this.scrollElement();
      t4 && (t4 !== this.Gd && $i(() => this.Qd()), this.Ud && t4.scrollHeight !== this.Ud.maxContentHeight && this._instance.is_capturing() && this.Hd());
    }, this.Wd = () => {
      var t4, i4, e2, s2;
      this.Ud || (this.Ud = {});
      const n2 = this.scrollElement(), r2 = this.scrollY(), o2 = n2 ? Math.max(0, n2.scrollHeight - n2.clientHeight) : 0, l2 = r2 + ((null == n2 ? void 0 : n2.clientHeight) || 0), a2 = (null == n2 ? void 0 : n2.scrollHeight) || 0;
      this.Ud.lastScrollY = Math.ceil(r2), this.Ud.maxScrollY = Math.max(r2, null !== (t4 = this.Ud.maxScrollY) && void 0 !== t4 ? t4 : 0), this.Ud.maxScrollHeight = Math.max(o2, null !== (i4 = this.Ud.maxScrollHeight) && void 0 !== i4 ? i4 : 0), this.Ud.lastContentY = l2, this.Ud.maxContentY = Math.max(l2, null !== (e2 = this.Ud.maxContentY) && void 0 !== e2 ? e2 : 0), this.Ud.maxContentHeight = Math.max(a2, null !== (s2 = this.Ud.maxContentHeight) && void 0 !== s2 ? s2 : 0);
    };
  }
  get Jd() {
    return this._instance.config.scroll_root_selector;
  }
  getContext() {
    return this.Ud;
  }
  resetContext() {
    const t3 = this.Ud;
    return this.Ud = void 0, this.zd = true, setTimeout(this.Wd, 0), $i(() => this.Qd()), t3;
  }
  Qd() {
    var i4, e2;
    const s2 = null == t ? void 0 : t.ResizeObserver;
    if (this._instance.config.disable_scroll_properties || !s2) return;
    const n2 = this.scrollElement();
    if (!n2) return;
    this.Zd = null !== (i4 = this.Zd) && void 0 !== i4 ? i4 : new s2(this.Vd), this.Zd.disconnect(), this.Zd.observe(n2), this.Gd = n2;
    const r2 = null == t || null === (e2 = t.document) || void 0 === e2 ? void 0 : e2.body;
    !this.Jd && r2 && this.Zd.observe(r2);
  }
  startMeasuringScrollPosition() {
    Er(t, "scroll", this.Hd, { capture: true }), Er(t, "scrollend", this.Hd, { capture: true }), Er(t, "resize", this.Hd);
  }
  scrollElement() {
    if (this.Jd) {
      const e3 = x(this.Jd) ? this.Jd : [this.Jd];
      for (const s2 of e3) {
        var i4;
        const e4 = null == t || null === (i4 = t.document) || void 0 === i4 ? void 0 : i4.querySelector(s2);
        if (e4) return e4;
      }
      return;
    }
    var e2;
    return null == t || null === (e2 = t.document) || void 0 === e2 ? void 0 : e2.documentElement;
  }
  Kd(i4) {
    var e2, s2;
    const n2 = "y" === i4 ? "scrollTop" : "scrollLeft";
    if (this.Jd) {
      const t3 = this.scrollElement();
      return t3 && t3[n2] || 0;
    }
    return t ? "y" === i4 ? t.scrollY || t.pageYOffset || (null === (e2 = t.document) || void 0 === e2 || null === (e2 = e2.documentElement) || void 0 === e2 ? void 0 : e2.scrollTop) || 0 : t.scrollX || t.pageXOffset || (null === (s2 = t.document) || void 0 === s2 || null === (s2 = s2.documentElement) || void 0 === s2 ? void 0 : s2.scrollLeft) || 0 : 0;
  }
  scrollY() {
    return this.Kd("y");
  }
  scrollX() {
    return this.Kd("x");
  }
};
var Yh = (t3) => sa(null == t3 ? void 0 : t3.config.mask_personal_data_properties, null == t3 ? void 0 : t3.config.custom_personal_data_properties, null == t3 ? void 0 : t3.config.disable_capture_url_hashes);
var Qh = class {
  constructor(t3, i4, e2, s2) {
    this.ii = (t4) => {
      const i5 = this.Yd();
      if (i5 && i5.sessionId === t4) return;
      const e3 = { sessionId: t4, props: this.Xd(this._instance) };
      this.sd.register({ [Jn]: e3 });
    }, this._instance = t3, this.tv = i4, this.sd = e2, this.Xd = s2 || Yh, this.tv.onSessionId(this.ii);
  }
  Yd() {
    return this.sd.props[Jn];
  }
  getSetOnceProps() {
    var t3;
    const i4 = null === (t3 = this.Yd()) || void 0 === t3 ? void 0 : t3.props;
    return i4 ? "r" in i4 ? na(i4, this._instance.config.disable_capture_url_hashes, this._instance.config.mask_personal_data_properties, this._instance.config.custom_personal_data_properties) : { $referring_domain: i4.referringDomain, $pathname: i4.initialPathName, utm_source: i4.utm_source, utm_campaign: i4.utm_campaign, utm_medium: i4.utm_medium, utm_content: i4.utm_content, utm_term: i4.utm_term } : {};
  }
  getSessionProps() {
    const t3 = {};
    return _r(br(this.getSetOnceProps()), (i4, e2) => {
      "$current_url" === e2 && (e2 = "url"), t3[`$session_entry_${b(e2)}`] = i4;
    }), t3;
  }
};
var Xh = Object.freeze(["2026-08-30", "2026-08-29", "2026-06-25", "2026-05-30", "2026-01-30", "2025-11-30", "2025-05-24"]);
var Zh = function(t3, i4) {
  if (!t3) return false;
  const e2 = t3.userAgent;
  if (e2 && X(e2, i4)) return true;
  try {
    const e3 = null == t3 ? void 0 : t3.userAgentData;
    if ((null == e3 ? void 0 : e3.brands) && e3.brands.some((t4) => X(null == t4 ? void 0 : t4.brand, i4))) return true;
  } catch (t4) {
  }
  return !!t3.webdriver;
};
function tu() {
  return (tu = J(function* () {
    const t3 = null == e ? void 0 : e.userAgentData;
    if (null == t3 ? void 0 : t3.getHighEntropyValues) try {
      const i4 = yield t3.getHighEntropyValues(["model"]), e2 = null == i4 ? void 0 : i4.model;
      return R(e2) && e2.length > 0 ? e2 : void 0;
    } catch (t4) {
      return void Ze.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", t4);
    }
  })).apply(this, arguments);
}
function iu(t3, i4, e2) {
  return Hl({ distinct_id: t3, userPropertiesToSet: i4, userPropertiesToSetOnce: e2 });
}
var eu = "custom";
var su = "i.posthog.com";
var nu = /^\/static\//;
var ru = ["/s/", "/e/", "/i/", "/api/conversations/v1/widget/"];
var ou = class {
  constructor(t3) {
    this.ev = {}, this.instance = t3;
  }
  get apiHost() {
    const t3 = this.instance.config.api_host.trim().replace(/\/$/, "");
    return "https://app.posthog.com" === t3 ? "https://us.i.posthog.com" : t3;
  }
  get flagsApiHost() {
    const t3 = this.instance.config.flags_api_host;
    return t3 ? t3.trim().replace(/\/$/, "") : this.apiHost;
  }
  get uiHost() {
    var t3;
    let i4 = null === (t3 = this.instance.config.ui_host) || void 0 === t3 ? void 0 : t3.replace(/\/$/, "");
    return i4 || (i4 = this.apiHost.replace(`.${su}`, ".posthog.com")), "https://app.posthog.com" === i4 ? "https://us.posthog.com" : i4;
  }
  get region() {
    return this.ev[this.apiHost] || (this.ev[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : eu), this.ev[this.apiHost];
  }
  iv(t3) {
    if (!nu.test(t3)) return;
    const i4 = this.instance.config.asset_host;
    return "string" == typeof i4 && i4.trim().replace(/\/$/, "") || void 0;
  }
  nv(t3) {
    const i4 = Al(t3);
    return i4 ? i4.protocol + "//" + i4.host + i4.pathname : void 0;
  }
  sv(t3, i4, e2) {
    if ("ui" === t3) return e2;
    let s2 = e2;
    const n2 = this.instance.config.rewriteRequestPath;
    if (n2) {
      var r2;
      const t4 = (null === (r2 = Al(e2)) || void 0 === r2 ? void 0 : r2.href) || e2;
      s2 = n2(new URL(t4)).toString();
    }
    if (n2 && "api" === t3 && ru.some((t4) => 0 === i4.indexOf(t4))) {
      const t4 = this.nv(s2);
      if (t4) {
        const i5 = this.apiHost;
        let e3 = this.rv;
        (null == e3 ? void 0 : e3.apiHost) === i5 && e3.rewriteRequestPath === n2 || (e3 = { apiHost: i5, rewriteRequestPath: n2, urls: /* @__PURE__ */ new Set() }, this.rv = e3), e3.urls.add(t4);
      }
    }
    return s2;
  }
  isIngestionEndpoint(t3) {
    const i4 = this.rv, e2 = this.nv(t3);
    return (null == i4 ? void 0 : i4.apiHost) === this.apiHost && i4.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!e2 && i4.urls.has(e2);
  }
  endpointFor(t3, i4 = "") {
    if (i4 && (i4 = "/" === i4[0] ? i4 : `/${i4}`), "ui" === t3) return this.sv(t3, i4, this.uiHost + i4);
    if ("flags" === t3) return this.sv(t3, i4, this.flagsApiHost + i4);
    if ("assets" === t3) {
      const e3 = this.iv(i4);
      if (e3) return this.sv(t3, i4, `${e3}${i4}`);
    }
    if (this.region === eu) return this.sv(t3, i4, this.apiHost + i4);
    const e2 = su + i4;
    switch (t3) {
      case "assets":
        return this.sv(t3, i4, `https://${this.region}-assets.${e2}`);
      case "api":
        return this.sv(t3, i4, `https://${this.region}.${e2}`);
    }
  }
};
var lu = ts("[Surveys]");
var au = (t3) => {
  try {
    const i4 = ((t4) => ((t5, i5) => `seenSurvey_${(function(t6) {
      return t6.current_iteration && t6.current_iteration > 0 ? `${t6.id}_${t6.current_iteration}` : t6.id;
    })(i5)}`)(0, t4))(t3);
    if (localStorage.getItem(i4)) return;
    localStorage.setItem(i4, "true");
  } catch (t4) {
    lu.error("Failed to persist survey seen state", t4);
  }
};
var hu = [ka.Popover, ka.Widget, ka.API];
var uu = { ignoreConditions: false, ignoreDelay: false, displayType: Ra.Popover };
var du = ts("[PostHog ExternalIntegrations]");
var cu = { intercom: "intercom-integration", crispChat: "crisp-chat-integration" };
var vu = class {
  constructor(t3) {
    this._instance = t3;
  }
  oc(t3, i4) {
    var e2;
    null === (e2 = ns(this._instance)) || void 0 === e2 || e2(this._instance, t3, (t4) => {
      if (t4) return du.error("failed to load script", t4);
      i4();
    });
  }
  startIfEnabledOrStop() {
    var t3;
    for (const [n2, r2] of Object.entries(null !== (t3 = this._instance.config.integrations) && void 0 !== t3 ? t3 : {})) {
      var i4, e2, s2;
      r2 && !(null === (i4 = d.__PosthogExtensions__) || void 0 === i4 || null === (i4 = i4.integrations) || void 0 === i4 ? void 0 : i4[n2]) && this.oc(cu[n2], () => {
        var t4;
        null === (t4 = d.__PosthogExtensions__) || void 0 === t4 || null === (t4 = t4.integrations) || void 0 === t4 || null === (t4 = t4[n2]) || void 0 === t4 || t4.start(this._instance);
      }), !r2 && (null === (e2 = d.__PosthogExtensions__) || void 0 === e2 || null === (e2 = e2.integrations) || void 0 === e2 ? void 0 : e2[n2]) && (null === (s2 = d.__PosthogExtensions__) || void 0 === s2 || null === (s2 = s2.integrations) || void 0 === s2 || null === (s2 = s2[n2]) || void 0 === s2 || s2.stop());
    }
  }
};
var fu = class {
  constructor(t3) {
    this.disabled = false === t3;
    const i4 = P(t3) ? t3 : {};
    this.thresholdPx = i4.threshold_px || 30, this.timeoutMs = i4.timeout_ms || 1e3, this.clickCount = i4.click_count || 3, this.clicks = [], this.lastTarget = null, this.lastTimestamp = 0;
  }
  isRageClick(t3, i4, e2, s2) {
    if (this.disabled) return false;
    const n2 = (function(t4) {
      var i5;
      if (typeof Node > "u" || !(t4 instanceof Element)) return null;
      const e3 = null === (i5 = Object.getOwnPropertyDescriptor(Node.prototype, "parentNode")) || void 0 === i5 ? void 0 : i5.get;
      if (!e3) return null;
      let s3 = t4;
      for (; s3 && 1 === s3.nodeType; ) {
        if ("label" === s3.localName) return s3;
        s3 = e3.call(s3);
      }
      return null;
    })(this.lastTarget), r2 = !!n2 && !!s2 && n2.control === s2 && 50 > e2 - this.lastTimestamp;
    if (this.lastTarget = null != s2 ? s2 : null, this.lastTimestamp = e2, r2) return false;
    const o2 = this.clicks[this.clicks.length - 1];
    if (o2 && Math.abs(t3 - o2.x) + Math.abs(i4 - o2.y) < this.thresholdPx && this.timeoutMs > e2 - o2.timestamp) {
      if (this.clicks.push({ x: t3, y: i4, timestamp: e2 }), this.clicks.length === this.clickCount) return true;
    } else this.clicks = [{ x: t3, y: i4, timestamp: e2 }];
    return false;
  }
};
var pu = () => typeof window > "u" ? void 0 : window;
var _u = () => typeof document > "u" ? void 0 : document;
var gu = "$copy_autocapture";
var mu = ["password", "hidden", "file", "checkbox", "button", "submit", "reset", "image"];
var yu = ts("[AutoCapture]");
function bu(t3, i4) {
  return i4.length > t3 ? i4.slice(0, t3) + "..." : i4;
}
function wu(t3) {
  if (t3.previousElementSibling) return t3.previousElementSibling;
  let i4 = t3;
  do {
    i4 = i4.previousSibling;
  } while (i4 && !lo(i4));
  return i4;
}
function $u(t3, { e: i4, maskAllElementAttributes: e2, maskAllText: s2, elementAttributeIgnoreList: n2, elementsChainAsString: r2, disableCaptureUrlHashes: o2 }) {
  var l2, a2;
  if (!lo(t3)) return { props: {} };
  const h2 = [t3], u2 = /* @__PURE__ */ new Set([t3]);
  let d2 = t3;
  for (; !ao(d2, "body") && 1e3 > h2.length; ) {
    const t4 = d2.assignedSlot || d2.parentNode, i5 = uo(t4) ? t4.host : t4 && lo(t4) ? t4 : null;
    if (!i5 || u2.has(i5)) break;
    u2.add(i5), h2.push(i5), d2 = i5;
  }
  const c2 = "click" === i4.type && "http://www.w3.org/2000/svg" === t3.namespaceURI ? h2.findIndex((t4) => ao(t4, "button") || ao(t4, "a")) : -1;
  c2 > 0 && (s2 = s2 || h2.slice(0, c2 + 1).some((t4) => !zo(t4) || Ho(t4)));
  const v2 = [], f2 = {};
  let p2, _2 = false, g2 = false;
  if (_r(h2, (t4) => {
    const i5 = zo(t4);
    if (i5 && ao(t4, "a") && !Ho(t4) && !e2 && !(null == n2 ? void 0 : n2.includes("href"))) {
      const e3 = t4.getAttribute("href");
      _2 = !!(i5 && e3 && vl(e3)) && (o2 ? wi(e3) : e3);
    }
    m(fo(t4), "ph-no-capture") && (g2 = true), v2.push((function(t5, i6, e3, s3, n3 = false) {
      var r3;
      const o3 = t5.tagName.toLowerCase(), l3 = { tag_name: o3 };
      bo.indexOf(o3) > -1 && !e3 && (l3.$el_text = "a" === o3.toLowerCase() || "button" === o3.toLowerCase() ? bu(1024, fl(t5)) : bu(1024, _o(t5)));
      const a3 = fo(t5);
      !i6 && !(null == s3 ? void 0 : s3.includes("class")) && a3.length > 0 && vl(null !== (r3 = t5.getAttribute("class")) && void 0 !== r3 ? r3 : "") && (l3.classes = a3.filter(function(t6) {
        return "" !== t6;
      }));
      const h3 = Ho(t5);
      _r(Uo(t5) ? [] : t5.attributes, function(t6) {
        var e4;
        if ((!h3 || -1 !== ["name", "id", "class", "aria-label"].indexOf(t6.name)) && !(null == s3 ? void 0 : s3.includes(t6.name)) && !i6 && vl(t6.value) && (!R(e4 = t6.name) || "_ngcontent" !== e4.substring(0, 10) && "_nghost" !== e4.substring(0, 7))) {
          let i7 = t6.value;
          "class" === t6.name && (i7 = co(i7).join(" ")), l3["attr__" + t6.name] = bu(1024, "href" === t6.name && n3 ? wi(i7) : i7);
        }
      });
      let u3 = 1, d3 = 1, c3 = t5;
      for (; c3 = wu(c3); ) u3++, c3.tagName === t5.tagName && d3++;
      return l3.nth_child = u3, l3.nth_of_type = d3, l3;
    })(t4, e2, s2, n2, o2)), _r((function(t5) {
      if (!zo(t5)) return {};
      const i6 = {};
      return _r(t5.attributes, function(t6) {
        if (t6.name && 0 === t6.name.indexOf("data-ph-capture-attribute")) {
          const e3 = t6.name.replace("data-ph-capture-attribute-", ""), s3 = t6.value;
          e3 && s3 && vl(s3) && (i6[e3] = s3);
        }
      }), i6;
    })(t4), (t5, i6) => {
      ({}).hasOwnProperty.call(f2, i6) || (f2[i6] = t5);
    });
  }), g2) return { props: {}, explicitNoCapture: g2 };
  if (c2 > 0 && (t3 = h2[c2], v2.splice(0, c2)), s2 || (v2[0].$el_text = ao(t3, "a") || ao(t3, "button") ? fl(t3) : _o(t3)), _2) {
    var y2, b2;
    v2[0].attr__href = _2;
    const t4 = null === (y2 = Al(_2)) || void 0 === y2 ? void 0 : y2.host, i5 = null === (b2 = pu()) || void 0 === b2 || null === (b2 = b2.location) || void 0 === b2 ? void 0 : b2.host;
    t4 && i5 && t4 !== i5 && (p2 = _2);
  }
  return { props: gr((S2 = i4.type, { $event_type: S2, $ce_version: 1 }), r2 ? {} : { $elements: v2 }, { $elements_chain: (w2 = v2, x(w2) ? (function(t4) {
    return t4.map((t5) => {
      var i5, e3;
      let s3 = "";
      if (t5.tag_name && (s3 += t5.tag_name), t5.attr_class) {
        t5.attr_class.sort();
        for (const i6 of t5.attr_class) s3 += `.${i6.replace(/"/g, "")}`;
      }
      const n3 = Ci(Ci(Ci(Ci({}, t5.text ? { text: t5.text } : {}), {}, { "nth-child": null !== (i5 = t5.nth_child) && void 0 !== i5 ? i5 : 0, "nth-of-type": null !== (e3 = t5.nth_of_type) && void 0 !== e3 ? e3 : 0 }, t5.href ? { href: t5.href } : {}), t5.attr_id ? { attr_id: t5.attr_id } : {}), t5.attributes), r3 = {};
      return mr(n3).sort(([t6], [i6]) => (function(t7, i7) {
        return i7 > t7 ? -1 : t7 > i7 ? 1 : 0;
      })(t6, i6)).forEach(([t6, i6]) => r3[_l(t6.toString())] = _l(i6.toString())), s3 += ":", s3 += mr(r3).map(([t6, i6]) => `${t6}="${i6}"`).join(""), s3;
    }).join(";");
  })((function(t4) {
    return t4.map((t5) => {
      var i5, e3;
      const s3 = { text: null === (i5 = t5.$el_text) || void 0 === i5 ? void 0 : i5.slice(0, 400), tag_name: t5.tag_name, href: null === (e3 = t5.attr__href) || void 0 === e3 ? void 0 : e3.slice(0, 2048), attr_class: gl(t5), attr_id: t5.attr__id, nth_child: t5.nth_child, nth_of_type: t5.nth_of_type, attributes: {} };
      return mr(t5).filter(([t6]) => 0 === t6.indexOf("attr__")).forEach(([t6, i6]) => s3.attributes[t6] = i6), s3;
    });
  })(w2)) : "") }, (null === (l2 = v2[0]) || void 0 === l2 ? void 0 : l2.$el_text) ? { $el_text: null === (a2 = v2[0]) || void 0 === a2 ? void 0 : a2.$el_text } : {}, p2 && "click" === i4.type ? { $external_click_url: p2 } : {}, f2), target: t3 };
  var w2, S2;
}
var Su = "autocapture";
var Eu = class {
  Eu() {
    this.Au = void 0, clearTimeout(this.Ru), this.Ru = void 0;
  }
  Ou(t3) {
    var i4;
    if (!zo(t3)) return true;
    const e2 = null !== (i4 = this.Pu().css_selector_ignorelist) && void 0 !== i4 ? i4 : Eo, s2 = /* @__PURE__ */ new Set();
    let n2 = t3;
    for (; n2; ) {
      if (s2.size >= 1e3 || s2.has(n2)) return true;
      s2.add(n2);
      const t4 = n2, i5 = fo(t4);
      if (m(i5, "ph-no-capture") || m(i5, "ph-sensitive") || Ho(t4) || e2.some((i6) => wo(t4, i6))) return true;
      const r2 = n2.assignedSlot || n2.parentNode;
      n2 = uo(r2) ? r2.host : r2 && lo(r2) ? r2 : null;
    }
    return false;
  }
  Fu(t3) {
    if (!this.isEnabled || "pointercancel" === t3.type) return void this.Eu();
    if ("pointerdown" === t3.type) {
      var i4;
      this.Eu();
      const e3 = yo(t3);
      return void (t3.isPrimary && 0 === t3.button && !t3.ctrlKey && e3 && lo(e3) && (this.Au = { target: e3, excluded: this.Ou(e3), id: t3.pointerId, x: t3.clientX, y: t3.clientY, released: false, distinctId: null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.distinctId }));
    }
    const e2 = this.Au;
    e2 && (t3.pointerId !== e2.id || Math.abs(t3.clientX - e2.x) > 5 || Math.abs(t3.clientY - e2.y) > 5 ? this.Eu() : "pointerup" === t3.type && (e2.released = true, this.Ru = setTimeout(() => this.Eu(), 0)));
  }
  Du(t3) {
    var i4;
    const e2 = this.Au;
    this.Eu();
    const s2 = yo(t3);
    if ((null == e2 ? void 0 : e2.released) && e2.target.isConnected && e2.distinctId === (null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.distinctId) && t3.pointerId === e2.id && (t3.detail > 0 || "touch" === t3.pointerType || "pen" === t3.pointerType) && 0 === t3.button && 5 >= Math.abs(t3.clientX - e2.x) && 5 >= Math.abs(t3.clientY - e2.y) && s2 && (ao(s2, "html") || ao(s2, "body"))) {
      var n2, r2, o2;
      if (e2.excluded) return null;
      const t4 = null !== (n2 = this.Pu().css_selector_ignorelist) && void 0 !== n2 ? n2 : Eo;
      return [s2, null === (r2 = _u()) || void 0 === r2 ? void 0 : r2.documentElement, null === (o2 = _u()) || void 0 === o2 ? void 0 : o2.body].some((i5) => {
        if (!i5) return false;
        const e3 = fo(i5);
        return m(e3, "ph-no-capture") || m(e3, "ph-sensitive") || !zo(i5) || Ho(i5) || t4.some((t5) => wo(i5, t5));
      }) ? null : e2.target;
    }
  }
  constructor(t3) {
    this.iu = t3, this.name = Su, this.Lu = false, this.Nu = null, this.ju = false, this.qu = /* @__PURE__ */ new Map(), this.Bu = false, this.Y = { enabled: false, rageclick: false, maskAllElementAttributes: false, maskAllText: false, disableCaptureUrlHashes: false, remoteRequestsDisabled: false }, this.mo = false, this.iu.refresh(this.Y), this.rageclicks = new fu(this.Y.rageclick), this.zu = null;
  }
  setup(t3) {
    this.Hu(), this.Xa = t3;
    const i4 = t3.onRemoteConfig(this.onRemoteConfig.bind(this));
    this.mo ? i4.dispose() : (this.fu = i4, this.startIfEnabled());
  }
  dispose() {
    var t3;
    this.mo || (this.mo = true, this.Xa = void 0, null === (t3 = this.fu) || void 0 === t3 || t3.dispose(), this.fu = void 0, this.qu.clear(), this.zu = null, this.Uu());
  }
  Pu() {
    return this.iu.refresh(this.Y), this.Y;
  }
  Hu() {
    var t3, i4;
    return this.Pu(), this.Y.url_allowlist = null === (t3 = this.Y.url_allowlist) || void 0 === t3 ? void 0 : t3.map((t4) => new RegExp(t4)), this.Y.url_ignorelist = null === (i4 = this.Y.url_ignorelist) || void 0 === i4 ? void 0 : i4.map((t4) => new RegExp(t4)), this.Y;
  }
  Wu() {
    const t3 = pu(), i4 = _u();
    if (!this.isBrowserSupported()) return void yu.info("Disabling Automatic Event Collection because this browser is not supported");
    if (!t3 || !i4) return;
    this.Vu = t3, this.Gu = i4;
    const e2 = this.Qu = (i5) => {
      i5 = i5 || (null == t3 ? void 0 : t3.event);
      try {
        if ("blur" === i5.type) return void this.Eu();
        if (0 === i5.type.indexOf("pointer")) return void this.Fu(i5);
        const t4 = "click" === i5.type ? this.Du(i5) : void 0;
        if (F(t4)) return;
        this.Ju(i5, "$autocapture", t4);
      } catch (t4) {
        yu.error("Failed to capture event", t4);
      }
    };
    if (Er(t3, "blur", e2), Er(i4, "submit", e2, { capture: true }), Er(i4, "change", e2, { capture: true }), Er(i4, "click", e2, { capture: true }), _r(["pointerdown", "pointermove", "pointerup", "pointercancel"], (t4) => {
      Er(i4, t4, e2, { capture: true });
    }), this.Pu().capture_copied_text) {
      const e3 = this.Zu = (i5) => {
        i5 = i5 || (null == t3 ? void 0 : t3.event);
        try {
          this.Ju(i5, gu);
        } catch (t4) {
          yu.error("Failed to capture clipboard event", t4);
        }
      };
      Er(i4, "copy", e3, { capture: true }), Er(i4, "cut", e3, { capture: true }), Er(i4, "paste", e3, { capture: true });
    }
  }
  Uu() {
    const t3 = this.Vu, i4 = this.Gu;
    this.Eu(), this.Qu && (null == t3 || t3.removeEventListener("blur", this.Qu), _r(["pointerdown", "pointermove", "pointerup", "pointercancel"], (t4) => {
      null == i4 || i4.removeEventListener(t4, this.Qu, true);
    }), null == i4 || i4.removeEventListener("submit", this.Qu, true), null == i4 || i4.removeEventListener("change", this.Qu, true), null == i4 || i4.removeEventListener("click", this.Qu, true), this.Qu = void 0), this.Zu && (null == i4 || i4.removeEventListener("copy", this.Zu, true), null == i4 || i4.removeEventListener("cut", this.Zu, true), null == i4 || i4.removeEventListener("paste", this.Zu, true), this.Zu = void 0), this.Vu = void 0, this.Gu = void 0, this.Lu = false;
  }
  startIfEnabled() {
    this.isEnabled || this.Eu(), !this.mo && this.Xa && this.isEnabled && !this.Lu && (this.Wu(), this.Lu = true);
  }
  onRemoteConfig(t3) {
    if (this.mo) return;
    if (this.ju = true, !t3.ok) return void this.startIfEnabled();
    const i4 = t3.config;
    i4.elementsChainAsString && (this.Bu = i4.elementsChainAsString);
    const e2 = i4.autocapture_opt_out;
    var s2;
    D(e2) && (null === (s2 = this.Xa) || void 0 === s2 || s2.kv.set("$autocapture_disabled_server_side", e2), this.Nu = e2), this.startIfEnabled();
  }
  setElementSelectors(t3, i4 = this) {
    if (this.mo) return;
    t3.size ? this.qu.set(i4, new Set(t3)) : this.qu.delete(i4);
    const e2 = /* @__PURE__ */ new Set();
    this.qu.forEach((t4) => {
      t4.forEach((t5) => e2.add(t5));
    }), this.zu = e2;
  }
  getElementSelectors(t3, i4) {
    var e2;
    const s2 = [];
    return null === (e2 = this.zu) || void 0 === e2 || e2.forEach((e3) => {
      var n2;
      const r2 = null === (n2 = _u()) || void 0 === n2 ? void 0 : n2.querySelectorAll(e3);
      null == r2 || r2.forEach((n3) => {
        t3 !== n3 && i4 !== n3 || m(s2, e3) || s2.push(e3);
      });
    }), s2;
  }
  get isEnabled() {
    var t3, i4;
    if (this.mo) return false;
    const e2 = null === (t3 = this.Xa) || void 0 === t3 ? void 0 : t3.kv.get("$autocapture_disabled_server_side"), s2 = this.Nu, n2 = this.Pu();
    if (!n2.remoteRequestsDisabled && !this.ju) return false;
    const r2 = n2.remoteRequestsDisabled && !this.ju;
    if (F(s2) && !D(e2) && !r2) return false;
    const o2 = null !== (i4 = this.Nu) && void 0 !== i4 ? i4 : !!e2;
    return !!n2.enabled && !o2;
  }
  Ju(t3, i4 = "$autocapture", e2) {
    if (!this.isEnabled) return void this.Eu();
    let s2 = e2 || yo(t3);
    ho(s2) && (s2 = s2.parentNode || null);
    const n2 = this.Hu();
    var r2;
    "$autocapture" === i4 && "click" === t3.type && t3 instanceof MouseEvent && n2.rageclick && (null === (r2 = this.rageclicks) || void 0 === r2 ? void 0 : r2.isRageClick(t3.clientX, t3.clientY, t3.timeStamp || (/* @__PURE__ */ new Date()).getTime(), s2)) && No(s2, n2.rageclick) && this.Ju(t3, "$rageclick", e2);
    const o2 = i4 === gu, l2 = o2 ? Ci(Ci({}, n2), {}, { dom_event_allowlist: void 0 }) : n2;
    if (s2 && (function(t4, i5, e3, s3, n3, r3) {
      var o3;
      const l3 = typeof window > "u" ? void 0 : window;
      if (!l3 || Lo(t4)) return false;
      if ((null == e3 ? void 0 : e3.url_allowlist) && !vo(e3.url_allowlist, r3)) return false;
      if ((null == e3 ? void 0 : e3.url_ignorelist) && vo(e3.url_ignorelist, r3)) return false;
      if (null == e3 ? void 0 : e3.dom_event_allowlist) {
        const t5 = e3.dom_event_allowlist;
        if (t5 && !t5.some((t6) => i5.type === t6)) return false;
      }
      const { parentIsUsefulElement: a3, targetElementList: h3, isComplete: u3 } = Bo(t4, s3);
      if (!u3) return false;
      if (!(function(t5, i6) {
        const e4 = null == i6 ? void 0 : i6.element_allowlist;
        if (O(e4)) return true;
        for (const i7 of t5) if (e4.some((t6) => i7.tagName.toLowerCase() === t6)) return true;
        return false;
      })(h3, e3)) return false;
      if (!$o(h3, null == e3 ? void 0 : e3.css_selector_allowlist)) return false;
      if ($o(h3, null !== (o3 = null == e3 ? void 0 : e3.css_selector_ignorelist) && void 0 !== o3 ? o3 : Eo)) return false;
      try {
        const e4 = l3.getComputedStyle(t4);
        if (e4 && "pointer" === e4.getPropertyValue("cursor") && "click" === i5.type) return true;
      } catch (t5) {
      }
      const d3 = t4.tagName.toLowerCase();
      switch (d3) {
        case "html":
          return false;
        case "form":
          return (n3 || ["submit"]).indexOf(i5.type) >= 0;
        case "input":
        case "select":
        case "textarea":
          return (n3 || ["change", "click"]).indexOf(i5.type) >= 0;
        default:
          return a3 ? (n3 || ["click"]).indexOf(i5.type) >= 0 : (n3 || ["click"]).indexOf(i5.type) >= 0 && (bo.indexOf(d3) > -1 || "true" === t4.getAttribute("contenteditable"));
      }
    })(s2, t3, l2, o2, o2 ? ["copy", "cut", "paste"] : void 0, { config: { get_current_url: n2.getCurrentUrl } })) {
      var a2;
      const { props: e3, explicitNoCapture: r3, target: o3 } = $u(s2, { e: t3, maskAllElementAttributes: n2.maskAllElementAttributes, maskAllText: n2.maskAllText, elementAttributeIgnoreList: n2.element_attribute_ignorelist, elementsChainAsString: this.Bu, disableCaptureUrlHashes: n2.disableCaptureUrlHashes });
      if (r3) return false;
      const l3 = this.getElementSelectors(s2, o3);
      if (l3 && l3.length > 0 && (e3.$element_selectors = l3), i4 === gu) {
        const i5 = t3.type || "clipboard";
        if ("paste" !== i5) {
          var h2, u2;
          const t4 = null === (h2 = pu()) || void 0 === h2 || null === (h2 = h2.getSelection()) || void 0 === h2 ? void 0 : h2.toString(), i6 = A(c2 = t4) ? null : po(c2).trim();
          if (!i6) return false;
          e3.$selected_content = i6, e3.$clipboard_text_length = null !== (u2 = null == t4 ? void 0 : t4.length) && void 0 !== u2 ? u2 : 0;
        }
        e3.$copy_type = i5;
      }
      if ("$autocapture" === i4 && "change" === t3.type && n2.capture_value_css_selector_allowlist && !n2.maskAllText && (ao(d2 = s2, "input") ? !m(mu, d2.type) : ao(d2, "textarea") || ao(d2, "select") && !d2.multiple) && (function(t4, i5) {
        var e4;
        if (!zo(t4)) return false;
        const s3 = null !== (e4 = i5.css_selector_ignorelist) && void 0 !== e4 ? e4 : Eo, n3 = /* @__PURE__ */ new Set();
        let r4 = t4;
        for (ao(t4, "select") && (r4 = t4.options[t4.selectedIndex] || t4); r4; ) {
          const t5 = r4, i6 = fo(t5);
          if (n3.size >= 1e3 || n3.has(r4) || m(i6, "ph-sensitive") || m(i6, "ph-no-capture") || s3.some((i7) => wo(t5, i7))) return false;
          n3.add(r4);
          const e5 = r4.assignedSlot || r4.parentNode;
          r4 = uo(e5) ? e5.host : e5 && lo(e5) ? e5 : null;
        }
        return true;
      })(s2, n2) && !s2.querySelector(".ph-no-capture, .ph-sensitive")) {
        const t4 = n2.capture_value_css_selector_allowlist;
        let i5 = false;
        try {
          i5 = T(t4) ? !!t4(s2) : x(t4) && t4.some((t5) => wo(s2, t5));
        } catch (t5) {
          yu.error("capture_value_css_selector_allowlist threw", t5);
        }
        i5 && (e3.$input_value = s2.value);
      }
      return null === (a2 = this.Xa) || void 0 === a2 || a2.capture(i4, e3), true;
    }
    var d2, c2;
  }
  isBrowserSupported() {
    var t3;
    return T(null === (t3 = _u()) || void 0 === t3 ? void 0 : t3.querySelectorAll);
  }
};
var ku = "featureFlags";
var xu = "logs";
var Tu = () => {
  var i4;
  return (null == t || null === (i4 = t.performance) || void 0 === i4 ? void 0 : i4.now) ? t.performance.now() : Date.now();
};
var Pu = [];
var Cu = [50, 75, 100, 150, 200, 300, 400, 500, 750, 1e3, 1500, 2e3, 3e3, 5e3, 1e4];
var Ou = [5, 10, 25, ...Cu];
var Ru = (t3) => t3.every((i4, e2) => i4 && (0 === e2 || i4 >= t3[e2 - 1]));
var Iu = class {
  constructor(t3) {
    this._instance = t3;
  }
  initialize() {
  }
  get(t3) {
    const i4 = this._instance.persistence;
    if ("string" == typeof t3) return null == i4 ? void 0 : i4.get_property(t3);
    const e2 = {};
    for (const s2 of t3) {
      const t4 = null == i4 ? void 0 : i4.get_property(s2);
      O(t4) || (e2[s2] = t4);
    }
    return e2;
  }
  set(t3, i4) {
    var e2;
    null === (e2 = this._instance.persistence) || void 0 === e2 || e2.register("string" == typeof t3 ? { [t3]: i4 } : t3);
  }
  remove(t3) {
    var i4;
    null === (i4 = this._instance.persistence) || void 0 === i4 || i4.unregister(t3);
  }
};
var Fu = class {
  constructor(t3) {
    this.instance = t3, this.$ = Ze, this.kv = new Iu(t3), this.onSession = (t4) => Ia(this.instance.onSessionId((i4) => {
      try {
        t4(i4);
      } catch (t5) {
        this.$.error("Browser extension session listener failed", t5);
      }
    })), this.onEvent = (t4) => Ia(this.instance._addCaptureHook((i4, e2) => {
      if (e2) try {
        t4({ event: i4, properties: e2.properties });
      } catch (t5) {
        this.$.error("Browser extension event listener failed", t5);
      }
    })), this.onRemoteConfig = (t4) => {
      const i4 = (i5) => {
        try {
          t4(i5);
        } catch (t5) {
          this.$.error("Browser extension remote config listener failed", t5);
        }
      }, e2 = this.instance.ts.on("extensionsRemoteConfig", i4);
      return this.instance.es && i4(this.instance.es), Ia(e2);
    };
  }
  get logger() {
    return this.$;
  }
  get distinctId() {
    return this.instance.get_distinct_id();
  }
  get anonymousId() {
    var t3;
    return null !== (t3 = this.instance.get_property("$device_id")) && void 0 !== t3 ? t3 : this.distinctId;
  }
  get deviceId() {
    const t3 = this.instance.get_property(Rn);
    return "string" == typeof t3 ? t3 : void 0;
  }
  get library() {
    return { name: As.LIB_NAME, version: As.LIB_VERSION };
  }
  get initialPersonProperties() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this.instance.persistence) || void 0 === i4 ? void 0 : i4.get_initial_props()) && void 0 !== t3 ? t3 : {};
  }
  get groups() {
    return this.instance.getGroups();
  }
  get session() {
    try {
      var t3, i4, e2, s2, n2;
      const r2 = null === (t3 = this.instance.sessionManager) || void 0 === t3 ? void 0 : t3.checkAndGetSessionAndWindowId(true);
      return { sessionId: null !== (i4 = null == r2 ? void 0 : r2.sessionId) && void 0 !== i4 ? i4 : "", windowId: null !== (e2 = null == r2 ? void 0 : r2.windowId) && void 0 !== e2 ? e2 : "", sessionStartTimestamp: null !== (s2 = null == r2 ? void 0 : r2.sessionStartTimestamp) && void 0 !== s2 ? s2 : 0, lastActivityTimestamp: null !== (n2 = null == r2 ? void 0 : r2.lastActivityTimestamp) && void 0 !== n2 ? n2 : 0 };
    } catch (t4) {
      return { sessionId: "", windowId: "", sessionStartTimestamp: 0, lastActivityTimestamp: 0 };
    }
  }
  get isOptedOut() {
    return this.instance.has_opted_out_capturing();
  }
  get canCapture() {
    return T(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut;
  }
  get isRateLimited() {
    var t3;
    return !!(null === (t3 = this.instance.rateLimiter) || void 0 === t3 ? void 0 : t3.isClientRateLimited);
  }
  get projectToken() {
    return this.instance.config.token;
  }
  getExtension(t3) {
    let i4;
    switch (t3) {
      case ku:
      case "featureFlagsCommon":
        i4 = this.instance.featureFlags;
        break;
      case xu:
        i4 = this.instance.logs;
        break;
      case "surveys":
        i4 = this.instance.surveys;
        break;
      case Su:
        i4 = this.instance.autocapture;
    }
    return i4;
  }
  capture(t3, i4, e2) {
    if (!e2) return this.ns(this.instance.capture(t3, i4));
    const s2 = Ci(Ci({ timestamp: e2.timestamp, uuid: e2.uuid, $set: e2.set, $set_once: e2.setOnce }, "unload" === e2.delivery ? { transport: "sendBeacon", send_instantly: true } : {}), "immediate" === e2.delivery ? { send_instantly: true } : {});
    return this.ns(this.instance.capture(t3, i4, s2));
  }
  ns(t3) {
    var i4;
    return !O(t3) || !(null === (i4 = this.instance.rateLimiter) || void 0 === i4 ? void 0 : i4.lastEventRateLimited);
  }
  registerDynamicEventProperties(t3) {
    return Ia(this.instance.rs(t3));
  }
  sendRequest(i4) {
    var e2 = this;
    return J(function* (i5, s2 = {}) {
      var n2;
      const r2 = null !== (n2 = s2.target) && void 0 !== n2 ? n2 : "api", o2 = s2.query ? Sh(i5, s2.query) : i5, l2 = e2.instance.requestRouter.endpointFor(r2, o2), a2 = { method: s2.method, url: l2, data: s2.body, headers: s2.headers, timeout: s2.timeoutMs, fireCallbackOnDrop: true, transport: s2.transport, compression: s2.compression, compressionFallback: "flags" === s2.target && "best-available" === s2.compression ? p.Base64 : void 0, timestampMode: s2.sentAt };
      return "api" === r2 && "/i/v1/logs" === i5 && (a2.batchKey = "logs"), "sendBeacon" === s2.transport ? (e2.instance._send_request(a2), { statusCode: 202 }) : new Promise((i6) => {
        var s3;
        if (a2.callback = i6, "flags" === r2 && (null === (s3 = e2.instance.config.metrics) || void 0 === s3 ? void 0 : s3.flags)) {
          let s4, n3;
          a2.onDispatch = () => {
            s4 = Tu();
          }, a2.onSend = (i7) => {
            n3 = ((i8) => {
              try {
                return ((i9) => {
                  var e3;
                  const s5 = null == t ? void 0 : t.PerformanceObserver, n4 = null === (e3 = Al(i9)) || void 0 === e3 ? void 0 : e3.href;
                  if (!s5 || !n4) return;
                  const r3 = Tu(), o3 = { name: n4, before: 1 / 0, inFlight: true };
                  let l3, a3, h2, u2 = 1 / 0, d2 = false;
                  const c2 = () => {
                    d2 || (d2 = true, clearTimeout(h2), p2.disconnect(), Pu.splice(Pu.indexOf(o3), 1));
                  };
                  let v2 = false;
                  const f2 = (t3) => {
                    for (const i10 of t3) {
                      const t4 = i10.startTime;
                      i10.name !== n4 || (v2 ? r3 >= t4 : r3 > t4) || t4 >= o3.before || l3 && t4 >= l3.startTime || (l3 = i10);
                    }
                    if (l3 && a3 && u2 >= l3.startTime) {
                      const t4 = a3;
                      c2(), t4(l3);
                    }
                  }, p2 = new s5((t3) => f2(t3.getEntriesByName(n4, "resource")));
                  p2.observe({ entryTypes: ["resource"] });
                  for (const t3 of Pu) t3.name === n4 && (t3.before = Math.min(t3.before, r3), v2 = v2 || t3.inFlight);
                  return Pu.push(o3), { take(t3, i10) {
                    d2 || (u2 = t3, o3.inFlight = false, a3 = i10, h2 = setTimeout(c2, 5e3), T(p2.takeRecords) && f2(p2.takeRecords()));
                  }, stop: c2 };
                })(i8);
              } catch (t3) {
                return;
              }
            })(i7);
          }, a2.callback = (t3) => {
            if (i6(t3), O(s4)) return;
            const r3 = s4, o3 = Tu();
            try {
              const i7 = ((t4, i8) => {
                var e3, s5;
                const n4 = i8.statusCode || void 0, r4 = { "server.address": (null !== (e3 = null === (s5 = Al(t4)) || void 0 === s5 ? void 0 : s5.hostname) && void 0 !== e3 ? e3 : t4).replace(/^\[(.*)\]$/, "$1") };
                n4 && (r4["http.response.status_code"] = n4);
                const o4 = ((t5, i9) => t5 ? 400 > t5 ? void 0 : String(t5) : "AbortError" === (null == i9 ? void 0 : i9.name) ? "timeout" : "_OTHER")(n4, i8.error);
                o4 && (r4["error.type"] = o4);
                const l3 = Fl();
                return l3 && (r4["client.timezone"] = l3), r4;
              })(l2, t3);
              if (e2.ss("posthog.flags.request.duration", o3 - r3, Cu, i7), t3.statusCode && n3) return void n3.take(o3, (t4) => e2.ls(t4, r3, o3, i7));
            } catch (t4) {
              Ze.error("Failed to record the /flags request timing", t4);
            }
            null == n3 || n3.stop();
          };
        }
        e2.instance._send_request(a2);
      });
    }).apply(this, arguments);
  }
  ls(t3, i4, e2, s2) {
    if (t3.responseEnd >= t3.startTime) try {
      const n2 = Math.min(t3.responseEnd, e2);
      this.ss("posthog.flags.request.pre_send_duration", t3.startTime - i4, Ou, s2), this.ss("posthog.flags.request.network_duration", n2 - t3.startTime, Cu, s2), this.ss("posthog.flags.request.main_thread_duration", e2 - n2, Ou, s2), this.us(t3, n2, s2);
    } catch (t4) {
      Ze.error("Failed to record the /flags request timing split", t4);
    }
  }
  us(t3, i4, e2) {
    const { startTime: s2, fetchStart: n2, domainLookupStart: r2, domainLookupEnd: o2, connectStart: l2, connectEnd: a2, secureConnectionStart: h2, requestStart: u2, responseStart: d2, nextHopProtocol: c2 } = t3;
    if (t3.workerStart > 0 || !Ru([s2, n2, r2, o2, l2, a2, u2, d2, i4]) || h2 && !Ru([l2, h2, a2])) return;
    const v2 = o2 - r2, f2 = a2 - l2, p2 = Ci(Ci({}, e2), {}, { "posthog.connection.reused": a2 === n2 });
    c2 && (p2["posthog.connection.protocol"] = c2);
    const _2 = (t4, i5) => this.ss(t4, i5, Ou, p2);
    _2("posthog.flags.request.queue_duration", u2 - s2 - v2 - f2), _2("posthog.flags.request.dns_duration", v2), _2("posthog.flags.request.connect_duration", f2), h2 && _2("posthog.flags.request.tls_duration", a2 - h2), _2("posthog.flags.request.response_wait_duration", d2 - u2), _2("posthog.flags.request.download_duration", i4 - d2);
  }
  ss(t3, i4, e2, s2) {
    var n2;
    null === (n2 = this.instance.metrics) || void 0 === n2 || n2.histogram(t3, i4, { unit: "ms", attributes: Ci({}, s2), bounds: e2 });
  }
};
var Au = {};
var Mu = 0;
var ju = () => {
};
var Du = (t3) => m(["distinct_id", "distinctid"], t3.toLowerCase()) || m(["undefined", "null"], t3.toLowerCase());
var Nu = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored';
var Lu = "Surveys module not available";
var Bu = ["$user_id", qn, vs, tr, Fn];
var Uu = "sanitize_properties is deprecated. Use before_send instead";
var zu = "Invalid value for property_denylist config: ";
var Hu = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"];
var qu = ["$feature_flag_called", "$$heatmap", "$snapshot"];
var Wu = /^[\w.-]{1,64}$/;
var Vu = (t3) => "$" === t3.charAt(0) && !m(qu, t3);
var Gu = /^[A-Za-z0-9_-]{1,400}$/;
var Ku = [{ property: "$fbc", cookieName: "_fbc", pattern: /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/, isClick: true }, { property: "$fbp", cookieName: "_fbp", pattern: /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/, isClick: false }];
var Ju = (t3, i4) => {
  const e2 = t3.get_property(i4.isClick ? An : Mn);
  return R(e2) && i4.pattern.test(e2) ? { value: e2, delivered: false } : P(e2) && R(e2.value) && i4.pattern.test(e2.value) ? { value: e2.value, delivered: true === e2.delivered } : void 0;
};
var Yu = (t3, i4, e2, s2) => {
  t3.register({ [i4.isClick ? An : Mn]: { value: e2, delivered: s2 } });
};
var Qu = (t3, i4, e2, s2) => e2 === (null == s2 ? void 0 : s2.value) ? { value: e2, pending: !s2.delivered } : (Yu(t3, i4, e2, false), { value: e2, pending: true });
var Xu = ["token", "distinct_id", er];
var Zu = "posthog";
var td = [...Xh].sort()[Xh.length - 1];
var id = (t3) => {
  const i4 = {};
  return t3 && "unset" !== t3 ? ("2025-11-30" > t3 || (i4.strictMinimumDuration = true), "2026-05-30" > t3 || (i4.canvasCapture = { resolutionScale: 0.6 }), "2026-06-25" > t3 || (i4.streamNetworkBody = true), "2026-08-30" > t3 || (i4.captureJsonLd = true), i4) : i4;
};
var ed = (i4) => {
  var e2;
  return Ci({ api_host: "https://us.i.posthog.com", flags_api_host: null, ui_host: null, asset_host: null, token: "", autocapture: true, cross_subdomain_cookie: Sr(null == s ? void 0 : s.location), persistence: "localStorage+cookie", persistence_name: "", cookie_persisted_properties: [], loaded: ju, save_campaign_params: true, custom_campaign_params: [], custom_blocked_useragents: [], save_referrer: true, capture_pageleave: "if_capture_pageview", defaults: null != i4 ? i4 : "unset", __preview_deferred_init_extensions: false, __preview_replay_sync_fetch: true, __preview_external_dependency_versioned_paths: false, __preview_cookie_wins_on_conflict: false, debug: n && R(null == n ? void 0 : n.search) && -1 !== n.search.indexOf("__posthog_debug=true") || false, cookie_expiration: 365, upgrade: false, disable_session_recording: false, disable_persistence: false, disable_web_experiments: true, disable_surveys: false, disable_surveys_automatic_display: false, disable_conversations: false, disable_product_tours: false, disableDeviceModel: false, reuseAnonymousId: false, disable_external_dependency_loading: false, strict_script_versioning: "fallback", enable_recording_console_log: void 0, secure_cookie: "https:" === (null == t || null === (e2 = t.location) || void 0 === e2 ? void 0 : e2.protocol), ip: false, opt_out_capturing_by_default: false, opt_out_persistence_by_default: false, opt_out_useragent_filter: false, opt_out_capturing_persistence_type: "localStorage", consent_persistence_name: null, opt_out_capturing_cookie_prefix: null, opt_in_site_apps: false, property_denylist: [], respect_dnt: false, sanitize_properties: null, request_headers: {}, request_batching: true, properties_string_max_length: 65535, mask_all_element_attributes: false, mask_all_text: false, mask_personal_data_properties: false, custom_personal_data_properties: [], advanced_disable_flags: false, advanced_disable_decide: false, advanced_disable_feature_flags: false, advanced_disable_feature_flags_on_first_load: false, advanced_only_evaluate_survey_feature_flags: false, advanced_feature_flags_dedup_per_session: false, advanced_enable_surveys: false, advanced_disable_toolbar_metrics: false, feature_flag_request_timeout_ms: 3e3, feature_flag_request_max_retries: 1, surveys_request_timeout_ms: 1e4, on_request_error(t3) {
    0 !== t3.statusCode && Ze.error("Bad HTTP status: " + t3.statusCode + " " + t3.text);
  }, get_device_id: (t3) => t3, capture_performance: void 0, name: "posthog", bootstrap: {}, disable_compression: false, session_idle_timeout_seconds: 1800, person_profiles: hr, before_send: void 0, get_current_url: void 0, request_queue_config: { flush_interval_ms: 3e3 }, error_tracking: {}, _onCapture: ju }, ((t3) => ({ rageclick: t3 && t3 >= "2026-05-30" ? { content_ignorelist: xo, ignore_text_selection: true } : !t3 || "2025-11-30" > t3 || { content_ignorelist: true }, capture_pageview: !t3 || "2025-05-24" > t3 || "history_change", session_recording: id(t3), external_scripts_inject_target: t3 && t3 >= "2026-01-30" ? "head" : "body", internal_or_test_user_hostname: t3 && t3 >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0, persistence_save_debounce_ms: t3 && t3 >= "2026-05-30" ? 250 : 0, split_storage: !(!t3 || "2026-05-30" > t3), detect_google_search_app: !(!t3 || "2026-05-30" > t3), disable_capture_url_hashes: !(!t3 || "2026-06-25" > t3), cookieWinsOnConflict: !(!t3 || "unset" === t3 || "2026-08-29" > t3) }))(i4));
};
var sd = [["process_person", "person_profiles"], ["xhr_headers", "request_headers"], ["cookie_name", "persistence_name"], ["disable_cookie", "disable_persistence"], ["__preview_disable_beacon", "disable_beacon"], ["store_google", "save_campaign_params"], ["verbose", "debug"], ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"], ["__extensionClasses", "extensionClasses"]];
var nd = (t3) => {
  var i4;
  return null !== (i4 = t3.extensionClasses) && void 0 !== i4 ? i4 : t3.__extensionClasses;
};
var rd = (t3) => Ci(Ci({}, ad.__defaultExtensionClasses), nd(t3));
var od = (t3) => {
  const i4 = {};
  for (const [e3, s3] of sd) O(t3[e3]) || (i4[s3] = t3[e3]);
  const e2 = gr({}, i4, t3), s2 = t3.__preview_external_dependency_versioned_paths;
  return O(s2) || (O(t3.strict_script_versioning) && (e2.strict_script_versioning = !!s2), R(s2) && O(t3.asset_host) && (e2.asset_host = s2)), x(t3.property_blacklist) && (O(t3.property_denylist) ? e2.property_denylist = t3.property_blacklist : x(t3.property_denylist) ? e2.property_denylist = [...t3.property_blacklist, ...t3.property_denylist] : Ze.error(zu + t3.property_denylist)), e2;
};
var ld = class {
  constructor() {
    this.__forceAllowLocalhost = false;
  }
  get ov() {
    return this.__forceAllowLocalhost;
  }
  set ov(t3) {
    Ze.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = t3;
  }
};
var ad = class i2 {
  lv(t3) {
    if (!t3) return;
    const i4 = this.av.indexOf(t3);
    -1 !== i4 && this.av.splice(i4, 1);
  }
  uv(t3, i4) {
    var e2;
    return this.lv(t3), this.av.push(i4), null === (e2 = i4.initialize) || void 0 === e2 || e2.call(i4), i4;
  }
  hv() {
    return so(this.config, this.consent);
  }
  dv() {
    if (this.vv) return;
    if (!this.fv || !("capture_pageview" in this.fv)) return;
    if (rd(this.config).historyAutocapture) return;
    const t3 = this.config.capture_pageview;
    ("history_change" === t3 || P(t3) && (t3.path || t3.search || t3.hash && !this.config.disable_capture_url_hashes)) && (this.vv = true, Ze.warn("capture_pageview is set to capture history changes, but the history autocapture extension is not loaded, so only the first pageview of each page load is captured. With the slim bundle, pass extensionClasses: { historyAutocapture: AnalyticsExtensions.historyAutocapture } from 'posthog-js/dist/extension-bundles', or set capture_pageview: true to capture page loads only."));
  }
  pv(t3 = {}) {
    var e2;
    !this.gv && this.fv && (this.gv = true, null === (e2 = i2.__warnIfExtensionsMissing) || void 0 === e2 || e2.call(i2, this.fv, t3));
  }
  mv() {
    if (this.yv) return;
    if (this.config.reuseAnonymousId) return;
    if (this.config.segment) return;
    if (this.hv()) return;
    const t3 = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
    if (!t3 && !this.config.disable_persistence) return;
    if (this.bv) return;
    let i4, e2, s2;
    t3 ? (i4 = `persistence is set to '${this.config.persistence}'`, e2 = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", s2 = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (i4 = "persistence is disabled (disable_persistence is true)", e2 = "on every page load", s2 = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this.yv = true, console.warn("[PostHog.js]", `${i4} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${e2}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${s2}`);
  }
  _v() {
    const t3 = this.persistence;
    if (!t3 || this.wv) return;
    if (this.hv()) return void ("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this.Sv(), this.xv()));
    if ("$posthog_cookieless" !== this.get_distinct_id()) return;
    this.$v() || t3.load(true);
    const i4 = this.get_distinct_id();
    if (!i4 || "$posthog_cookieless" === i4) {
      const i5 = this.config.get_device_id(Fr());
      this.register({ distinct_id: i5, $device_id: i5 }), t3.set_property(Kn, lr);
    }
    this.Sv();
  }
  get decideEndpointWasHit() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this.featureFlags) || void 0 === i4 ? void 0 : i4.hasLoadedFlags) && void 0 !== t3 && t3;
  }
  get flagsEndpointWasHit() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this.featureFlags) || void 0 === i4 ? void 0 : i4.hasLoadedFlags) && void 0 !== t3 && t3;
  }
  constructor() {
    var t3;
    this.Cv = false, this.Tv = false, this.Mv = false, this.webPerformance = new ld(), this.Iv = false, this.version = As.LIB_VERSION, this.__loadExternalDependency = ss, this.Ev = /* @__PURE__ */ new Set(), this.Av = false, this.Rv = "", this.ts = new Uh(), this.av = [], this.Ov = [], this.Pv = false, this.Fv = 0, this.bv = false, this.yv = false, this.vv = false, this.gv = false, this.wv = false, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ed(), this.SentryIntegration = xl, this.sentryIntegration = (t4) => (function(t5, i4) {
      const e3 = kl(t5, i4);
      return { name: El, processEvent: (t6) => e3(t6) };
    })(this, t4), this.__request_queue = [], this.__loaded = false, this.analyticsDefaultEndpoint = "/e/", this.Dv = false, this.Lv = null, this.Nv = null, this.jv = null, this.scrollManager = new Jh(this), this.pageViewManager = new Tl(this), this.rateLimiter = new Aa(this), this.requestRouter = new ou(this), this.consent = new no(this), this.externalIntegrations = new vu(this);
    const e2 = null !== (t3 = i2.__defaultExtensionClasses) && void 0 !== t3 ? t3 : {};
    this.featureFlags = e2.featureFlags && new e2.featureFlags(this), this.toolbar = e2.toolbar && new e2.toolbar(this), this.surveys = e2.surveys && new e2.surveys(this), this.conversations = e2.conversations && new e2.conversations(this), this.logs = e2.logs && new e2.logs(this), this.metrics = e2.metrics && new e2.metrics(this), this.experiments = e2.experiments && new e2.experiments(this), this.exceptions = e2.exceptions && new e2.exceptions(this), this.people = { set: (t4, i4, e3) => {
      const s2 = R(t4) ? { [t4]: i4 } : t4;
      this.setPersonProperties(s2), null == e3 || e3({});
    }, set_once: (t4, i4, e3) => {
      const s2 = R(t4) ? { [t4]: i4 } : t4;
      this.setPersonProperties(void 0, s2), null == e3 || e3({});
    } }, this.on("eventCaptured", (t4) => Ze.info(`send "${null == t4 ? void 0 : t4.event}"`, t4));
  }
  init(t3, e2, s2) {
    if (s2 && s2 !== Zu) {
      var n2;
      const r2 = null !== (n2 = Au[s2]) && void 0 !== n2 ? n2 : new i2();
      return r2._init(t3, e2, s2), Au[s2] = r2, Au[Zu][s2] = r2, r2;
    }
    return this._init(t3, e2, s2);
  }
  _init(i4, e2 = {}, n2) {
    var r2, o2, l2;
    const a2 = R(i4) ? i4.trim() : "";
    if (!a2) return Ze.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
    var h2;
    if (this.__loaded) return a2 !== (null === (h2 = this.config) || void 0 === h2 ? void 0 : h2.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${a2}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
    this.__loaded = true, this.config = ed(e2.defaults), e2.debug = this.qv(e2.debug), this.fv = e2, this.Bv = [], e2.person_profiles ? this.Nv = e2.person_profiles : e2.process_person && (this.Nv = e2.process_person);
    const u2 = ed(e2.defaults), d2 = od(e2), c2 = gr({}, u2, d2, { name: n2, token: a2 });
    P(u2.rageclick) && P(d2.rageclick) && (c2.rageclick = gr({}, u2.rageclick, d2.rageclick)), P(u2.session_recording) && P(d2.session_recording) && (c2.session_recording = gr({}, u2.session_recording, d2.session_recording)), this.set_config(c2), this.config.on_xhr_error && Ze.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = e2.disable_compression ? void 0 : p.GZipJS;
    const v2 = this.$v(), f2 = !this.hv();
    if (this.persistence = new ya(this.config, v2, true, f2), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new ya(Ci(Ci({}, this.config), {}, { persistence: "sessionStorage" }), v2, false, f2), this.Rv = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !v2 && io.Ce()) {
      const t3 = io.$e(this.Rv);
      x(t3) && t3.forEach((t4) => {
        R(t4) && this.Ev.add(t4);
      });
    } else io.Ae(this.Rv);
    const _2 = Ci({}, this.persistence.props), g2 = Ci({}, this.sessionPersistence.props);
    this.register({ $initialization_time: (/* @__PURE__ */ new Date()).toISOString() }), this.zv = new Lh((t3, i5) => this.Hv(t3, i5), this.config.request_queue_config), this.Uv = new Kh(this), this.__request_queue = [];
    const m2 = this.hv();
    m2 || (this.sessionManager = new Wh(this), this.sessionPropsManager = new Qh(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId((t3, i5, e3) => {
      ((null == e3 ? void 0 : e3.activityTimeout) || (null == e3 ? void 0 : e3.sessionPastMaximumLength) || (null == e3 ? void 0 : e3.crossTabAdoption)) && this.Wv();
    })), O(this.get_distinct_id()) || this.Vv() || (this.persistence.syncCookieProperties(), this.Vv() || (this.persistence.unregister(Ur), this.persistence.unregister(Bu))), this.Gv(), this.config.__preview_deferred_init_extensions ? (Ze.info("Deferring extension initialization to improve startup performance"), this.Qv = setTimeout(() => {
      this.Qv = void 0, this.Jv(m2);
    }, 0)) : (Ze.info("Initializing extensions synchronously"), this.Jv(m2)), As.DEBUG = As.DEBUG || this.config.debug, As.DEBUG && Ze.info("Starting in debug mode", { this: this, config: e2, thisC: Ci({}, this.config), p: _2, s: g2 }), this.config.identity_distinct_id && !(null === (r2 = e2.bootstrap) || void 0 === r2 ? void 0 : r2.distinctID) && (e2.bootstrap = Ci(Ci({}, e2.bootstrap), {}, { distinctID: this.config.identity_distinct_id, isIdentifiedID: true }));
    const y2 = null === (o2 = e2.bootstrap) || void 0 === o2 ? void 0 : o2.distinctID;
    if (this.bv = !!y2 && !I(y2), null === (l2 = e2.bootstrap) || void 0 === l2 ? void 0 : l2.distinctID) {
      const t3 = e2.bootstrap.distinctID, i5 = !O(this.get_distinct_id()) && !this.Vv(), s2 = i5 ? void 0 : this.get_distinct_id(), n3 = this.persistence.get_property(Kn);
      if (e2.bootstrap.isIdentifiedID && null != s2 && s2 !== t3 && "anonymous" === n3) this.identify(t3);
      else if (e2.bootstrap.isIdentifiedID && null != s2 && s2 !== t3 && "identified" === n3) Ze.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
      else {
        const s3 = this.config.get_device_id(Fr()), n4 = i5 ? this.Zv() : void 0, r3 = e2.bootstrap.isIdentifiedID ? null != n4 ? n4 : s3 : t3;
        this.persistence.set_property(Kn, e2.bootstrap.isIdentifiedID ? ar : lr), this.register({ distinct_id: t3, $device_id: r3 });
      }
    }
    if (m2) this.register_once({ distinct_id: ir, $device_id: null }, "");
    else if (!this.Vv()) {
      const t3 = this.get_distinct_id();
      O(t3) || I(t3) || Ze.warn(`Replacing invalid persisted distinct_id of type ${typeof t3} with a new anonymous ID`);
      const i5 = this.config.get_device_id(Fr());
      var b2;
      this.persistence.syncCookieProperties(), this.Vv() || this.register({ distinct_id: i5, $device_id: null !== (b2 = this.Zv()) && void 0 !== b2 ? b2 : i5, [Kn]: lr });
    }
    const w2 = rd(this.config);
    var S2, E2, k2;
    return w2.exceptions && (this.exceptions = null !== (S2 = this.exceptions) && void 0 !== S2 ? S2 : new w2.exceptions(this), null === (E2 = (k2 = this.exceptions).Kv) || void 0 === E2 || E2.call(k2), this.av.push(this.exceptions)), w2.exceptionObserver && this.av.push(this.exceptionObserver = new w2.exceptionObserver(this)), Er(t, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), { passive: false }), Er(t, "pageshow", (t3) => {
      if (this.Tv = false, !this.Mv) {
        var i5;
        if (t3.persisted && this.persistence) {
          const t4 = this.persistence.get_property(On), i6 = this.persistence.get_property(Kn);
          this.persistence.load(), this.Yv() || t4 === this.persistence.get_property("distinct_id") && i6 === this.persistence.get_property("$user_state") || this.Xv();
        }
        null === (i5 = this.Uv) || void 0 === i5 || i5.resume();
      }
    }), (null == s ? void 0 : s.addEventListener) && Er(s, bs, this.tf.bind(this)), e2.segment ? Sl(this, () => this.ef()) : this.ef(), T(this.config._onCapture) && this.config._onCapture !== ju && (Ze.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (t3) => this.config._onCapture(t3.event, t3))), this.config.ip && Ze.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), O(e2.__extensionClasses) || Ze.warn("`__extensionClasses` is deprecated. Use `extensionClasses` instead."), this.config.disableDeviceModel || (function() {
      return tu.apply(this, arguments);
    })().then((t3) => {
      t3 && this.register({ [In]: t3 });
    }).catch(ju), this;
  }
  if(t3) {
    const i4 = t3;
    return R(i4.name) && T(i4.setup);
  }
  nf(t3, i4) {
    var e2 = this;
    this.if(t3) ? i4.push(J(function* () {
      try {
        yield t3.setup(e2.sf());
      } catch (e3) {
        Ze.error(`Failed to set up extension "${t3.name}"`, e3);
        try {
          var i5;
          yield null === (i5 = t3.dispose) || void 0 === i5 ? void 0 : i5.call(t3);
        } catch (i6) {
          Ze.error(`Failed to dispose extension "${t3.name}"`, i6);
        }
      }
    })) : this.av.push(t3);
  }
  Gv() {
    var t3, e2, s2, n2 = this;
    const r2 = null !== (t3 = null === (e2 = nd(this.config)) || void 0 === e2 ? void 0 : e2.featureFlags) && void 0 !== t3 ? t3 : null === (s2 = i2.__defaultExtensionClasses) || void 0 === s2 ? void 0 : s2.featureFlags;
    var o2, l2, a2;
    if (r2) if (this.featureFlags && this.featureFlags instanceof r2 || (null === (o2 = this.rf) || void 0 === o2 || o2.call(this), this.rf = void 0, this.featureFlags = new r2(this)), T(this.featureFlags.onReloading) && T(this.featureFlags.setup)) {
      if (!this.rf) {
        this.rf = this.featureFlags.onReloading(() => {
          this.ts.emit("featureFlagsReloading", true);
        });
        const t4 = this.featureFlags;
        J(function* () {
          try {
            yield t4.setup(n2.sf());
          } catch (i4) {
            Ze.error("Failed to set up feature flags", i4);
            const e3 = n2.rf;
            n2.rf = void 0;
            try {
              null == e3 || e3();
            } catch (t5) {
              Ze.error("Failed to unsubscribe feature flag reloading", t5);
            }
            try {
              yield t4.dispose();
            } catch (t5) {
              Ze.error("Failed to dispose feature flags", t5);
            }
          }
        })();
      }
    } else null === (l2 = (a2 = this.featureFlags).initialize) || void 0 === l2 || l2.call(a2);
  }
  Jv(t3) {
    const i4 = performance.now(), e2 = rd(this.config), s2 = [];
    var n2, r2, o2, l2, a2, h2, u2;
    e2.historyAutocapture && this.av.push(this.historyAutocapture = new e2.historyAutocapture(this)), this.dv(), this.pv(e2), e2.tracingHeaders && this.av.push(this.tracingHeaders = new e2.tracingHeaders(this)), e2.siteApps && this.av.push(this.siteApps = new e2.siteApps(this)), e2.sessionRecording && !t3 && this.av.push(this.sessionRecording = new e2.sessionRecording(this)), e2.autocapture && this.nf(this.autocapture = new e2.autocapture(this), s2), e2.surveys && this.nf(this.surveys = null !== (n2 = this.surveys) && void 0 !== n2 ? n2 : new e2.surveys(this), s2), e2.logs && this.nf(this.logs = null !== (r2 = this.logs) && void 0 !== r2 ? r2 : new e2.logs(this), s2), e2.metrics && this.av.push(this.metrics = null !== (o2 = this.metrics) && void 0 !== o2 ? o2 : new e2.metrics(this)), e2.conversations && this.av.push(this.conversations = null !== (l2 = this.conversations) && void 0 !== l2 ? l2 : new e2.conversations(this)), e2.productTours && this.av.push(this.productTours = new e2.productTours(this)), e2.heatmaps && this.av.push(this.heatmaps = new e2.heatmaps(this)), e2.webVitalsAutocapture && this.nf(this.webVitalsAutocapture = new e2.webVitalsAutocapture(this), s2), e2.deadClicksAutocapture && this.av.push(this.deadClicksAutocapture = new e2.deadClicksAutocapture(this, bl)), e2.toolbar && this.av.push(this.toolbar = null !== (a2 = this.toolbar) && void 0 !== a2 ? a2 : new e2.toolbar(this)), e2.experiments && this.av.push(this.experiments = null !== (h2 = this.experiments) && void 0 !== h2 ? h2 : new e2.experiments(this)), e2.webMCP && this.av.push(this.webMCP = null !== (u2 = this.webMCP) && void 0 !== u2 ? u2 : new e2.webMCP(this));
    const d2 = this.av.length > 0 || s2.length > 0;
    this.config.disable_scroll_properties || s2.unshift(() => {
      this.scrollManager.startMeasuringScrollPosition();
    }), this.av.forEach((t4) => {
      t4.initialize && s2.push(() => {
        var i5;
        null === (i5 = t4.initialize) || void 0 === i5 || i5.call(t4);
      });
    }), s2.push(() => {
      if (this.lf) {
        const t4 = this.lf;
        this.lf = void 0, this.av.forEach((i5) => {
          var e3;
          return null === (e3 = i5.onRemoteConfig) || void 0 === e3 ? void 0 : e3.call(i5, t4);
        });
      }
    }), this.af(s2, i4, d2);
  }
  af(t3, i4, e2) {
    for (var s2, n2; t3.length > 0; ) {
      if (this.config.__preview_deferred_init_extensions && performance.now() - i4 >= 30 && t3.length > 0) return void (this.Qv = setTimeout(() => {
        this.Qv = void 0, this.af(t3, i4, e2);
      }, 0));
      const s3 = t3.shift();
      if (s3) try {
        s3();
      } catch (t4) {
        Ze.error("Error initializing extension:", t4);
      }
    }
    const r2 = Math.round(performance.now() - i4);
    e2 && r2 > 0 ? this.register_for_session({ [sr]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous", [nr]: r2 }) : O(null === (s2 = this.sessionPersistence) || void 0 === s2 ? void 0 : s2.props.$sdk_debug_extensions_init_method) && O(null === (n2 = this.sessionPersistence) || void 0 === n2 ? void 0 : n2.props.$sdk_debug_extensions_init_time_ms) || (this.unregister_for_session(sr), this.unregister_for_session(nr)), this.config.__preview_deferred_init_extensions && Ze.info(`PostHog extensions initialized (${r2}ms)`);
  }
  Dh(t3) {
    if (!s || !s.body) return Ze.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout(() => {
      this.Dh(t3);
    }, 500);
    if (this.config.__preview_deferred_init_extensions && (this.lf = t3), this.es = t3, this.compression = void 0, t3.ok) {
      var i4;
      const e2 = t3.config;
      e2.supportedCompression && !this.config.disable_compression && (this.compression = m(e2.supportedCompression, p.GZipJS) ? p.GZipJS : m(e2.supportedCompression, p.Base64) ? p.Base64 : void 0), (null === (i4 = e2.analytics) || void 0 === i4 ? void 0 : i4.endpoint) && (this.analyticsDefaultEndpoint = e2.analytics.endpoint);
    }
    this.set_config({ person_profiles: this.Nv ? this.Nv : hr }), this.ts.emit("extensionsRemoteConfig", t3), this.av.forEach((i5) => {
      var e2;
      return null === (e2 = i5.onRemoteConfig) || void 0 === e2 ? void 0 : e2.call(i5, t3);
    });
  }
  ef() {
    try {
      this.config.loaded(this);
    } catch (t3) {
      Ze.critical("`loaded` function failed", t3);
    }
    if (this.uf(), this.config.internal_or_test_user_hostname && (null == n ? void 0 : n.hostname)) {
      const t3 = n.hostname, i4 = this.config.internal_or_test_user_hostname;
      ("string" == typeof i4 ? t3 === i4 : i4.test(t3)) && this.setInternalOrTestUser();
    }
    this.config.capture_pageview && setTimeout(() => {
      (this.consent.isOptedIn() || this.hv()) && this.cf();
    }, 1), this.hf = new ja(this), this.hf.load();
  }
  uf() {
    var t3;
    this.is_capturing() && this.config.request_batching && (null === (t3 = this.zv) || void 0 === t3 || t3.enable());
  }
  _dom_loaded() {
    this.is_capturing() && pr(this.__request_queue, (t3) => this.Hv(t3)), this.__request_queue = [], this.uf();
  }
  _handle_unload() {
    var t3, i4, e2, s2, n2, r2;
    this.Tv = true, null === (t3 = this.surveys) || void 0 === t3 || null === (i4 = t3.handlePageUnload) || void 0 === i4 || i4.call(t3), null === (e2 = this.metrics) || void 0 === e2 || e2.flush("sendBeacon"), this.config.request_batching ? (this.df() && this.capture(cr), null === (s2 = this.logs) || void 0 === s2 || s2.flushLogs("sendBeacon"), null === (n2 = this.zv) || void 0 === n2 || n2.unload(), null === (r2 = this.Uv) || void 0 === r2 || r2.unload()) : this.df() && this.capture(cr, null, { transport: "sendBeacon" });
  }
  tf() {
    var t3;
    "hidden" === (null == s ? void 0 : s.visibilityState) && (null === (t3 = this.zv) || void 0 === t3 || t3.flush());
  }
  _send_request(t3) {
    Nh(this, t3);
  }
  Hv(t3, i4) {
    this.Uv ? this.Uv.retriableRequest(t3, i4) : this._send_request(i4 ? Ci(Ci({}, t3), {}, { transport: i4 }) : t3);
  }
  _execute_array(t3) {
    Mu++;
    try {
      let i4;
      const e2 = [], s2 = [], n2 = [];
      pr(t3, (t4) => {
        if (t4) if (i4 = t4[0], x(i4)) n2.push(t4);
        else if (T(t4)) try {
          t4.call(this);
        } catch (i5) {
          Ze.error("Error executing queued PostHog call", t4, i5);
        }
        else x(t4) && "alias" === i4 ? e2.push(t4) : x(t4) && -1 !== i4.indexOf("capture") && T(this[i4]) ? n2.push(t4) : s2.push(t4);
      });
      const r2 = function(t4, i5) {
        pr(t4, function(t5) {
          try {
            if (x(t5[0])) {
              let e3 = i5;
              _r(t5, function(t6) {
                e3 = e3[t6[0]].apply(e3, t6.slice(1));
              });
            } else i5[t5[0]].apply(i5, t5.slice(1));
          } catch (i6) {
            Ze.error("Error executing queued PostHog call", t5, i6);
          }
        });
      };
      r2(e2, this), r2(s2, this), r2(n2, this);
    } finally {
      Mu--;
    }
  }
  push(t3) {
    if (Mu > 0 && x(t3) && R(t3[0])) {
      const e2 = i2.prototype[t3[0]];
      return void (T(e2) && e2.apply(this, t3.slice(1)));
    }
    this._execute_array([t3]);
  }
  capture(t3, i4, e2) {
    return this.Ju(t3, i4, e2);
  }
  Ju(t3, i4, e2, s2) {
    var n2, r2, o2, l2, a2, h2;
    if (!(this.__loaded && this.persistence && this.sessionPersistence && this.zv)) return void Ze.uninitializedWarning("posthog.capture");
    if (!this.is_capturing()) return void Ze.info(`Event "${t3}" was not captured because capturing is disabled (opted out or consent pending).`);
    if (O(t3) || !R(t3)) return void Ze.error("No event name provided to posthog.capture");
    if (this._v(), "$snapshot" === t3 && this.hv()) return;
    const u2 = !this.config.opt_out_useragent_filter && this._is_bot();
    if (u2 && !this.config.__preview_capture_bot_pageviews) return this.Cv || (this.Cv = true, console.warn("[PostHog.js] Events are being dropped because the user agent looks like a bot. Set `opt_out_useragent_filter: true` to capture them, e.g. in end-to-end tests. Note that logs from `captureLog` are not subject to this filter.")), void Ze.info(`Event "${t3}" was not captured because the user agent looks like a bot. Set \`opt_out_useragent_filter: true\` to capture it.`);
    const d2 = (null == e2 ? void 0 : e2.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
    if (null == d2 ? void 0 : d2.isRateLimited) return void Ze.critical("This capture call is ignored due to client rate limiting.");
    (null == i4 ? void 0 : i4.$current_url) && !R(null == i4 ? void 0 : i4.$current_url) && (Ze.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == i4 || delete i4.$current_url), "$exception" !== t3 || (null == e2 ? void 0 : e2.vf) || Ze.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.persistence.syncCookieProperties();
    const c2 = this.Yv();
    if (s2 && c2 && "anonymous" === this.persistence.get_property("$user_state")) return;
    let v2;
    this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (v2 = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
    const f2 = /* @__PURE__ */ new Date(), p2 = (null == e2 ? void 0 : e2.timestamp) || f2, _2 = yi(null == e2 ? void 0 : e2.uuid, Fr);
    s2 && true === s2.$process_person_profile && this.ff() && this.pf("_calculate_event_properties");
    let g2 = { uuid: _2, event: t3, properties: null != s2 ? s2 : this.gf(t3, i4 || {}, p2, _2, false, true) };
    const m2 = null === (n2 = this.featureFlags) || void 0 === n2 || null === (r2 = n2.flagEventCapture) || void 0 === r2 ? void 0 : r2.call(n2, i4);
    var y2;
    if (m2 && (_r(m2.omit, (t4) => {
      delete g2.properties[t4];
    }), false === (null === (y2 = m2.resolved) || void 0 === y2 ? void 0 : y2.call(m2, g2.properties)))) return;
    "$pageview" === t3 && this.config.__preview_capture_bot_pageviews && u2 && (g2.event = "$bot_pageview", g2.properties.$browser_type = "bot"), d2 && (g2.properties.$lib_rate_limit_remaining_tokens = d2.remainingTokens);
    const b2 = "$feature_flag_called" === t3 && false === g2.properties.$feature_flag_has_experiment && true === this.get_property("$minimal_flag_called_events");
    (null == e2 ? void 0 : e2.$set) && !b2 && (g2.$set = null == e2 ? void 0 : e2.$set);
    const w2 = P(null == i4 ? void 0 : i4.$set) ? i4.$set : void 0, S2 = x(null == i4 ? void 0 : i4.$unset) ? i4.$unset : [], E2 = (null == e2 ? void 0 : e2.$unset) || [], k2 = !(!this.config.save_campaign_params || this.hv()), T2 = this.persistence;
    T2.refreshMetaIdentifiersBeforeCapture();
    const I2 = Ku.map((t4) => {
      var i5;
      const s3 = t4.property, n3 = !!(null == e2 ? void 0 : e2.$set) && s3 in e2.$set, r3 = n3 || !!w2 && s3 in w2, o3 = ((t5, i6, e3, s4, n4, r4, o4) => {
        const l3 = Ju(t5, i6);
        if (n4 || s4 && (!R(e3) || !i6.pattern.test(e3))) return void t5.unregister(i6.isClick ? An : Mn);
        if (s4) return Qu(t5, i6, e3, l3);
        const a3 = i6.isClick && R(o4) && Gu.test(o4) ? o4 : void 0, h3 = r4 ? xr(i6.cookieName) : void 0, u3 = R(h3) && i6.pattern.test(h3) ? h3 : void 0;
        return !u3 || i6.isClick && !((t6, i7, e4) => {
          const s5 = t6.split(".");
          if (i7) return s5[3] === i7;
          if (!e4) return true;
          const n5 = e4.value.split(".");
          return s5[3] === n5[3] || Number(s5[2]) > Number(n5[2]);
        })(u3, a3, l3) ? a3 ? (null == l3 ? void 0 : l3.value.split(".")[3]) === a3 ? { value: l3.value, pending: !l3.delivered } : Qu(t5, i6, `fb.1.${Date.now()}.${a3}`, l3) : l3 ? { value: l3.value, pending: !l3.delivered } : void 0 : Qu(t5, i6, u3, l3);
      })(T2, t4, n3 ? null == e2 || null === (i5 = e2.$set) || void 0 === i5 ? void 0 : i5[s3] : null == w2 ? void 0 : w2[s3], r3, -1 !== S2.indexOf(s3) || -1 !== E2.indexOf(s3), k2, null == v2 ? void 0 : v2.fbclid);
      return o3 && true === g2.properties.$process_person_profile && o3.pending && !r3 && !b2 && (g2.$set = Ci({ [s3]: o3.value }, g2.$set)), { channel: t4, update: o3 };
    }), F2 = null == e2 ? void 0 : e2.$unset;
    F2 && (g2.$unset = F2);
    const M2 = b2 || s2 && false === g2.properties.$process_person_profile ? void 0 : this.mf(null == e2 ? void 0 : e2.$set_once, t3 !== fr, t3 === vr);
    if (M2 && (g2.$set_once = M2), (null == e2 ? void 0 : e2._noTruncate) || (j2 = this.config.properties_string_max_length, g2 = (function(t4, i5) {
      const e3 = /* @__PURE__ */ new Set();
      return (function t5(s3, n3) {
        if (s3 !== Object(s3)) return i5 ? i5(s3) : s3;
        if (e3.has(s3)) return;
        let r3;
        if (e3.add(s3), x(s3)) r3 = [], pr(s3, (i6) => {
          r3.push(t5(i6));
        });
        else {
          const i6 = {};
          _r(z(s3) ? wr(s3) : s3, (s4, n4) => {
            e3.has(s4) || (i6[n4] = t5(s4, n4));
          }), r3 = i6;
        }
        return r3;
      })(t4);
    })(g2, (t4) => R(t4) ? t4.slice(0, j2) : t4)), g2.timestamp = p2, O(null == e2 ? void 0 : e2.timestamp) || (g2.properties.$event_time_override_provided = true, g2.properties.$event_time_override_system_time = f2), b2 && (g2.properties = ((t4, i5 = []) => {
      const e3 = {}, s3 = (i6) => {
        void 0 !== t4[i6] && (e3[i6] = t4[i6]);
      };
      return Ee.forEach(s3), i5.forEach(s3), e3;
    })(g2.properties, m2 ? Xu.concat(m2.keep) : Xu)), t3 === Ca.DISMISSED || t3 === Ca.SENT) {
      const e3 = null == i4 ? void 0 : i4[Oa.SURVEY_ID], s3 = null == i4 ? void 0 : i4[Oa.SURVEY_ITERATION];
      au({ id: e3, current_iteration: s3 }), g2.$set = Ci(Ci({}, g2.$set), {}, { [Ms({ id: e3, current_iteration: s3 }, t3 === Ca.SENT ? "responded" : "dismissed")]: true });
    } else t3 === Ca.SHOWN && (g2.$set = Ci(Ci({}, g2.$set), {}, { [Oa.SURVEY_LAST_SEEN_DATE]: (/* @__PURE__ */ new Date()).toISOString() }));
    var j2;
    const D2 = Ci(Ci({}, g2.properties.$set), g2.$set), N2 = this.persistence.get_property("$stored_person_properties") || {};
    if (Object.keys(D2).some((t4) => N2[t4] !== D2[t4]) && this.setPersonPropertiesForFlags(D2), !A(this.config.before_send)) {
      const t4 = this.xt(g2, null == m2 ? void 0 : m2.failed);
      if (!t4) return;
      g2 = t4, g2.uuid = yi(g2.uuid, Fr);
    }
    if ("$$heatmap" === t3 && (null === (o2 = this.heatmaps) || void 0 === o2 ? void 0 : o2.filterHeatmapEvent)) {
      const t4 = this.heatmaps.filterHeatmapEvent(g2);
      if (!t4) return;
      g2 = t4;
    }
    this.sessionRecording && !this.sessionRecording.isReplayOff && !this.Pv && Vu(t3) && (this.Pv = true, setTimeout(() => this.Pv = false, 3e4));
    const L2 = [];
    I2.forEach(({ channel: t4, update: i5 }) => {
      var e3, s3, n3;
      const r3 = null !== (e3 = null === (s3 = g2.$set) || void 0 === s3 ? void 0 : s3[t4.property]) && void 0 !== e3 ? e3 : P(null === (n3 = g2.properties) || void 0 === n3 ? void 0 : n3.$set) ? g2.properties.$set[t4.property] : void 0;
      (null == i5 ? void 0 : i5.pending) && r3 === i5.value && L2.push({ channel: t4, value: i5.value });
    }), this.ts.emit("eventCaptured", g2);
    const B2 = null !== (l2 = null == e2 ? void 0 : e2._url) && void 0 !== l2 ? l2 : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint), U2 = "recordings" === (null == e2 ? void 0 : e2._batchKey) || /\/s\/(?:\?|$)/.test(B2), H2 = Ci(Ci(Ci({ method: "POST", url: B2, data: g2, compression: "best-available", preferSyncCompression: null == e2 ? void 0 : e2.send_instantly, timestampMode: U2 ? "body" : "capture-body", batchKey: null == e2 ? void 0 : e2._batchKey }, U2 && (null === (a2 = g2.properties) || void 0 === a2 ? void 0 : a2.$session_id) ? { batchGroup: g2.properties.$session_id + (g2.properties.$window_id ? `-${g2.properties.$window_id}` : "") } : {}), (null == e2 ? void 0 : e2.transport) ? { transport: e2.transport } : {}), L2.length ? { fireCallbackOnDrop: true, callback: (t4) => {
      t4.statusCode >= 200 && 300 > t4.statusCode && ((t5, i5) => {
        if (!t5) return;
        const e3 = ({ channel: i6, value: e4 }) => {
          const s4 = Ju(t5, i6);
          return (null == s4 ? void 0 : s4.value) === e4 && !s4.delivered;
        }, s3 = i5.filter(e3);
        s3.length && (t5.refreshMetaIdentifiers(), s3.filter(e3).forEach(({ channel: i6, value: e4 }) => Yu(t5, i6, e4, true)));
      })(this.persistence, L2);
    } } : {});
    if (!this.config.request_batching || e2 && !(null == e2 ? void 0 : e2._batchKey) || (null == e2 ? void 0 : e2.send_instantly)) {
      var q2;
      let t4;
      !H2.transport && !H2.callback && C(null !== (q2 = this.config.request_headers) && void 0 !== q2 ? q2 : {}) && this.Tv && (t4 = "sendBeacon"), this.Hv(H2, t4);
    } else this.zv.enqueue(H2);
    return null === (h2 = this.featureFlags) || void 0 === h2 || h2.sendFlagCallsPendingCapture(), g2;
  }
  _addCaptureHook(t3) {
    return this.on("eventCaptured", (i4) => t3(i4.event, i4));
  }
  getExtension(t3) {
    var i4;
    return null === (i4 = this.yf) || void 0 === i4 ? void 0 : i4.getExtension(t3);
  }
  sf() {
    var t3;
    return null !== (t3 = this.yf) && void 0 !== t3 ? t3 : this.yf = new Fu(this);
  }
  rs(t3) {
    this.Ov.push(t3);
    let i4 = true;
    return () => {
      if (!i4) return;
      i4 = false;
      const e2 = this.Ov.indexOf(t3);
      -1 !== e2 && this.Ov.splice(e2, 1);
    };
  }
  Yv(t3 = true) {
    var i4;
    return !!(null === (i4 = this.persistence) || void 0 === i4 ? void 0 : i4.consumeCookieIdentityChange()) && (this.Xv(t3), true);
  }
  Xv(t3 = true) {
    var i4, e2, s2, n2;
    this.jv = null, "anonymous" === (null === (i4 = this.persistence) || void 0 === i4 ? void 0 : i4.get_property("$user_state")) && (null === (s2 = this.sessionPersistence) || void 0 === s2 || s2.clear(), null === (n2 = this.exceptionObserver) || void 0 === n2 || n2.reset(), this.Ev.clear(), this.bf()), null === (e2 = this.featureFlags) || void 0 === e2 || e2.reset(), t3 && this.reloadFeatureFlags();
  }
  calculateEventProperties(t3, i4, e2, s2, n2) {
    return this.gf(t3, i4, e2, s2, n2, false);
  }
  gf(i4, e2, r2, o2, l2, a2 = false) {
    if (r2 = r2 || /* @__PURE__ */ new Date(), !this.persistence || !this.sessionPersistence) return e2;
    this._v(), a2 || (this.persistence.syncCookieProperties(), this.Yv());
    const u2 = l2 ? void 0 : this.persistence.remove_event_timer(i4);
    let d2 = Ci({}, e2);
    if (d2.token = this.config.token, d2.$config_defaults = "latest" === this.config.defaults ? td : this.config.defaults, this.hv() && (d2[er] = true), "$snapshot" === i4) {
      const t3 = Ci(Ci({}, this.persistence.properties()), this.sessionPersistence.properties());
      return d2.distinct_id = t3.distinct_id, (!R(d2.distinct_id) && !M(d2.distinct_id) || I(d2.distinct_id)) && Ze.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), d2;
    }
    const c2 = (function(i5, e3, s2, r3 = false) {
      var o3, l3, a3, u3;
      if (!h) return {};
      const d3 = i5 ? [...Nl, ...e3 || []] : [], [c3, f3] = li(h), [p3, _3] = (function(t3) {
        for (let i6 = 0; di.length > i6; i6++) {
          const [e4, s3, n2] = di[i6], r4 = t3.match(e4);
          if (r4) {
            const i7 = n2 && t3.match(n2) || r4;
            return [s3, (null == i7 ? void 0 : i7[1]) || ""];
          }
        }
        return ["", ""];
      })(h), g3 = (function() {
        const t3 = "u" > typeof navigator ? navigator : void 0;
        return (null == t3 ? void 0 : t3.brave) ? { brave: true } : {};
      })(), m2 = {};
      O(s2) || (m2.detectGoogleSearchApp = s2);
      const y3 = {}, b3 = null === (o3 = navigator) || void 0 === o3 || null === (o3 = o3.userAgentData) || void 0 === o3 ? void 0 : o3.platform, w3 = null === (l3 = navigator) || void 0 === l3 ? void 0 : l3.maxTouchPoints, S3 = null == t || null === (a3 = t.screen) || void 0 === a3 ? void 0 : a3.width, E3 = null == t || null === (u3 = t.screen) || void 0 === u3 ? void 0 : u3.height, k3 = null == t ? void 0 : t.devicePixelRatio;
      O(b3) || (y3.userAgentDataPlatform = b3), O(w3) || (y3.maxTouchPoints = w3), O(S3) || (y3.screenWidth = S3), O(E3) || (y3.screenHeight = E3), O(k3) || (y3.devicePixelRatio = k3);
      const x2 = gr(br({ $os: c3, $os_version: f3, $browser: si(h, navigator.vendor, g3, m2), $webview_app: p3, $webview_app_version: _3, $device: ai(h), $device_type: hi(h, y3), $timezone: Fl(), $timezone_offset: ra() }), { $current_url: Ll(r3 ? wi(null == n ? void 0 : n.href) : null == n ? void 0 : n.href, d3, Ml), $host: null == n ? void 0 : n.host, $pathname: null == n ? void 0 : n.pathname, $raw_user_agent: h.length > 1e3 ? h.substring(0, 997) + "..." : h, $browser_version: ri(h, navigator.vendor, g3, m2), $browser_language: Zl(), $browser_language_prefix: ta(), $screen_height: null == t ? void 0 : t.screen.height, $screen_width: null == t ? void 0 : t.screen.width, $viewport_height: null == t ? void 0 : t.innerHeight, $viewport_width: null == t ? void 0 : t.innerWidth, $lib: v.LIB_NAME, $lib_version: v.LIB_VERSION, $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10), $time: Date.now() / 1e3 });
      return v.SDK_DIST_CHANNEL && (x2.$sdk_dist_channel = v.SDK_DIST_CHANNEL), x2;
    })(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
    if (this.sessionManager) {
      const { sessionId: t3, windowId: i5 } = this.sessionManager.checkAndGetSessionAndWindowId(l2, r2.getTime(), true);
      d2.$session_id = t3, d2.$window_id = i5;
    }
    let f2, p2;
    this.sessionPropsManager && gr(d2, this.sessionPropsManager.getSessionProps());
    try {
      var _2;
      if (this.sessionRecording) {
        const t3 = this.sessionRecording.sdkDebugProperties, e3 = !this.Pv && Vu(i4);
        for (const i5 in t3) (e3 || m(Hu, i5)) && (d2[i5] = t3[i5]);
      }
      f2 = null === (_2 = this.Uv) || void 0 === _2 ? void 0 : _2.length;
    } catch (t3) {
      d2.$sdk_debug_error_capturing_properties = String(t3);
    }
    if (this.requestRouter.region === eu && (d2.$lib_custom_api_host = this.config.api_host), p2 = "$pageview" !== i4 || l2 ? "$pageleave" !== i4 || l2 ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(r2) : this.pageViewManager.doPageView(r2, o2), d2 = gr(d2, p2), "$pageview" === i4 && s && (d2.title = s.title), !O(u2)) {
      const t3 = r2.getTime() - u2;
      d2.$duration = parseFloat((t3 / 1e3).toFixed(3));
    }
    h && this.config.opt_out_useragent_filter && (d2.$browser_type = this._is_bot() ? "bot" : "browser");
    const g2 = this.persistence.properties(), y2 = this.sessionPersistence.properties(), b2 = d2.$groups, w2 = g2.$groups;
    P(b2) && !C(b2) && (d2.$groups = Ci(Ci({}, P(w2) ? w2 : {}), b2)), _r(["$referrer", "$referring_domain"], (t3) => {
      t3 in g2 && delete y2[t3];
    });
    const S2 = {};
    if (this.Ov.length > 0) for (const t3 of this.Ov.slice()) try {
      gr(S2, t3());
    } catch (t4) {
      Ze.error("Failed to produce browser extension event properties", t4);
    }
    d2 = gr({}, c2, g2, y2, Ci(Ci({}, S2), d2)), f2 ? d2.$sdk_debug_retry_queue_size = f2 : delete d2.$sdk_debug_retry_queue_size, d2.$is_identified = this._isIdentified(), x(this.config.property_denylist) ? _r(this.config.property_denylist, function(t3) {
      delete d2[t3];
    }) : Ze.error(zu + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
    const E2 = this.config.sanitize_properties;
    E2 && (Ze.error(Uu), d2 = E2(d2, i4));
    const k2 = this.ff();
    return d2.$process_person_profile = k2, k2 && !l2 && this.pf("_calculate_event_properties"), d2;
  }
  mf(t3, i4 = true, e2 = false) {
    var s2;
    if (!this.persistence || !this.ff()) return t3;
    if (this.Iv && !e2) return t3;
    const n2 = this.persistence.get_initial_props(), r2 = null === (s2 = this.sessionPropsManager) || void 0 === s2 ? void 0 : s2.getSetOnceProps();
    let o2 = gr({}, n2, r2 || {}, t3 || {});
    const l2 = this.config.sanitize_properties;
    return l2 && (Ze.error(Uu), o2 = l2(o2, "$set_once")), i4 && (this.Iv = true), C(o2) ? void 0 : o2;
  }
  register(t3, i4) {
    var e2;
    null === (e2 = this.persistence) || void 0 === e2 || e2.register(t3, i4);
  }
  register_once(t3, i4, e2) {
    var s2;
    null === (s2 = this.persistence) || void 0 === s2 || s2.register_once(t3, i4, e2);
  }
  register_for_session(t3) {
    var i4, e2;
    null === (i4 = this.persistence) || void 0 === i4 || i4.syncCookieProperties(), this.Yv();
    const s2 = null === (e2 = this.sessionPersistence) || void 0 === e2 ? void 0 : e2.register(t3), n2 = this.Ev.size;
    Object.keys(t3).forEach((t4) => this.Ev.add(t4)), (s2 || this.Av || this.Ev.size !== n2) && this.bf();
  }
  unregister(t3) {
    var i4;
    null === (i4 = this.persistence) || void 0 === i4 || i4.unregister(t3);
  }
  unregister_for_session(t3) {
    var i4;
    null === (i4 = this.sessionPersistence) || void 0 === i4 || i4.unregister(t3), this.Ev.delete(t3), this.bf();
  }
  _f(t3, i4) {
    this.register({ [t3]: i4 });
  }
  Wv() {
    this.Ev.forEach((t3) => {
      var i4;
      null === (i4 = this.sessionPersistence) || void 0 === i4 || i4.unregister(t3);
    }), this.Ev.clear(), this.bf();
  }
  bf() {
    var t3;
    if (this.Av = false, !this.Rv) return;
    if ("memory" === this.config.persistence || (null === (t3 = this.sessionPersistence) || void 0 === t3 ? void 0 : t3.ao) || !io.Ce()) return void io.Ae(this.Rv);
    const i4 = [];
    this.Ev.forEach((t4) => i4.push(t4)), i4.length > 0 ? this.Av = !io.Te(this.Rv, i4) : io.Ae(this.Rv);
  }
  getFeatureFlag(t3, i4) {
    var e2;
    return null === (e2 = this.featureFlags) || void 0 === e2 ? void 0 : e2.getFeatureFlag(t3, i4);
  }
  getFeatureFlagPayload(t3) {
    var i4;
    return null === (i4 = this.featureFlags) || void 0 === i4 ? void 0 : i4.getFeatureFlagPayload(t3);
  }
  getFeatureFlagResult(t3, i4) {
    var e2;
    return null === (e2 = this.featureFlags) || void 0 === e2 ? void 0 : e2.getFeatureFlagResult(t3, i4);
  }
  getAllFeatureFlags() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this.featureFlags) || void 0 === i4 ? void 0 : i4.getAllFeatureFlags()) && void 0 !== t3 ? t3 : [];
  }
  isFeatureEnabled(t3, i4) {
    var e2, s2;
    return null !== (e2 = null === (s2 = this.featureFlags) || void 0 === s2 ? void 0 : s2.isFeatureEnabled(t3, i4)) && void 0 !== e2 ? e2 : null == i4 ? void 0 : i4.defaultValue;
  }
  reloadFeatureFlags() {
    var t3;
    null === (t3 = this.featureFlags) || void 0 === t3 || t3.reloadFeatureFlags();
  }
  updateFlags(t3, i4, e2) {
    var s2;
    null === (s2 = this.featureFlags) || void 0 === s2 || s2.updateFlags(t3, i4, e2);
  }
  updateEarlyAccessFeatureEnrollment(t3, i4, e2) {
    var s2;
    null === (s2 = this.featureFlags) || void 0 === s2 || s2.updateEarlyAccessFeatureEnrollment(t3, i4, e2);
  }
  getEarlyAccessFeatures(t3, i4 = false, e2) {
    var s2;
    return null === (s2 = this.featureFlags) || void 0 === s2 ? void 0 : s2.getEarlyAccessFeatures(t3, i4, e2);
  }
  on(t3, i4) {
    return this.ts.on(t3, i4);
  }
  onFeatureFlags(t3) {
    return this.featureFlags ? this.featureFlags.onFeatureFlags(t3) : (t3([], {}, { errorsLoading: true }), () => {
    });
  }
  onSurveysLoaded(t3) {
    return this.surveys ? this.surveys.onSurveysLoaded(t3) : (t3([], { isLoaded: false, error: Lu }), () => {
    });
  }
  onSessionId(t3) {
    var i4, e2;
    return null !== (i4 = null === (e2 = this.sessionManager) || void 0 === e2 ? void 0 : e2.onSessionId(t3)) && void 0 !== i4 ? i4 : () => {
    };
  }
  getSurveys(t3, i4 = false) {
    this.surveys ? this.surveys.getSurveys(t3, i4) : t3([], { isLoaded: false, error: Lu });
  }
  getActiveMatchingSurveys(t3, i4 = false) {
    this.surveys ? this.surveys.getActiveMatchingSurveys(t3, i4) : t3([], { isLoaded: false, error: Lu });
  }
  onActiveMatchingSurveysChanged(t3) {
    return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(t3) : (t3([], { isLoaded: false, error: Lu }), () => {
    });
  }
  renderSurvey(t3, i4) {
    var e2;
    null === (e2 = this.surveys) || void 0 === e2 || e2.renderSurvey(t3, i4);
  }
  displaySurvey(t3, i4 = uu) {
    var e2;
    null === (e2 = this.surveys) || void 0 === e2 || e2.displaySurvey(t3, i4);
  }
  cancelPendingSurvey(t3) {
    var i4;
    null === (i4 = this.surveys) || void 0 === i4 || i4.cancelPendingSurvey(t3);
  }
  canRenderSurvey(t3) {
    var i4, e2;
    return null !== (i4 = null === (e2 = this.surveys) || void 0 === e2 ? void 0 : e2.canRenderSurvey(t3)) && void 0 !== i4 ? i4 : { visible: false, disabledReason: Lu };
  }
  canRenderSurveyAsync(t3, i4 = false) {
    var e2, s2;
    return null !== (e2 = null === (s2 = this.surveys) || void 0 === s2 ? void 0 : s2.canRenderSurveyAsync(t3, i4)) && void 0 !== e2 ? e2 : Promise.resolve({ visible: false, disabledReason: Lu });
  }
  Vv() {
    const t3 = this.get_distinct_id();
    return M(t3) ? isFinite(t3) : !(!R(t3) || I(t3)) && ("$posthog_cookieless" === t3 ? this.hv() : !Du(t3));
  }
  Zv() {
    const t3 = this.get_property("$device_id");
    return R(t3) && !I(t3) ? t3 : void 0;
  }
  wf(t3) {
    return !t3 || I(t3) ? (Ze.critical("Unique user id has not been set in posthog.identify"), false) : "$posthog_cookieless" === t3 ? (Ze.critical(`The string "${t3}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), false) : !Du(t3) || (Ze.critical(`The string "${t3}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), false);
  }
  identify(t3, i4, e2) {
    if (!this.__loaded || !this.persistence) return Ze.uninitializedWarning("posthog.identify");
    if (M(t3) && (t3 = t3.toString(), Ze.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this.wf(t3)) return;
    if (!this.pf("posthog.identify")) return;
    this._v();
    const s2 = this.get_distinct_id(), n2 = this.persistence.syncCookieProperties() && this.get_distinct_id() !== s2, r2 = this.Yv(false), o2 = this.persistence.rh();
    let l2 = false;
    try {
      const s3 = this.get_distinct_id();
      this.register({ $user_id: t3 }), this.get_property("$device_id") || this.register_once({ $had_persisted_distinct_id: true, $device_id: s3 }, ""), t3 !== s3 && t3 !== this.get_property("__alias") && (this.unregister(Fn), this.register({ distinct_id: t3 }));
      const o3 = (this.persistence.get_property("$user_state") || "anonymous") === lr, u2 = t3 !== s3, d2 = !u2 && o3;
      var a2;
      if (u2 && !o3 && (null === (a2 = this.sessionRecording) || void 0 === a2 || a2.discardHeldDataOnStop()), u2 && o3) {
        var h2;
        const n3 = this.config.reuseAnonymousId ? { distinct_id: t3 } : { distinct_id: t3, $anon_distinct_id: s3 };
        this.persistence.set_property(Kn, ar), this.setPersonPropertiesForFlags({ $set: i4 || {}, $set_once: e2 || {} }, false), this.config.cookieWinsOnConflict && this.persistence.oh(), this.capture("$identify", n3, { $set: i4 || {}, $set_once: e2 || {} }) && (this.jv = iu(t3, i4, e2)), null === (h2 = this.featureFlags) || void 0 === h2 || h2.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : s3);
      } else if (d2) {
        this.persistence.set_property(Kn, ar);
        const s4 = i4 || {}, n3 = e2 || {};
        this.setPersonPropertiesForFlags({ $set: s4, $set_once: n3 }, false), this.config.cookieWinsOnConflict && this.persistence.oh(), this.capture("$set", { $set: s4, $set_once: n3 }) && (this.jv = iu(t3, i4, e2));
      } else (i4 || e2) && this.setPersonProperties(i4, e2);
      u2 || n2 || r2 ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(ps)) : d2 && (i4 || e2) && this.reloadFeatureFlags(), l2 = true;
    } finally {
      o2 && this.persistence.hh(l2);
    }
  }
  setPersonProperties(t3, i4) {
    if (!t3 && !i4) return;
    if (!this.pf("posthog.setPersonProperties")) return;
    const e2 = iu(this.get_distinct_id(), t3, i4);
    this.jv !== e2 ? (this.setPersonPropertiesForFlags({ $set: t3 || {}, $set_once: i4 || {} }, true), this.capture("$set", { $set: t3 || {}, $set_once: i4 || {} }) && (this.jv = e2)) : Ze.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.");
  }
  unsetPersonProperties(t3) {
    var i4;
    const e2 = (x(t3) ? t3 : [t3]).filter((t4) => R(t4) && t4.length > 0);
    0 !== e2.length && this.pf("posthog.unsetPersonProperties") && (null === (i4 = this.featureFlags) || void 0 === i4 || i4.unsetPersonPropertiesForFlags(e2, true), this.capture("$set", { $unset: e2 }), this.jv = null);
  }
  group(t3, i4, e2) {
    var s2;
    if (!t3 || !i4) return void Ze.error("posthog.group requires a group type and group key");
    null === (s2 = this.persistence) || void 0 === s2 || s2.syncCookieProperties(), this.Yv();
    const n2 = this.getGroups(), r2 = n2[t3] !== i4;
    if (r2 && this.resetGroupPropertiesForFlags(t3), this.register({ $groups: Ci(Ci({}, n2), {}, { [t3]: i4 }) }), (r2 || e2) && this.ff()) {
      const s3 = { $group_type: t3, $group_key: i4 };
      e2 && (s3.$group_set = e2), this.capture(fr, s3);
    }
    e2 && this.setGroupPropertiesForFlags({ [t3]: e2 }), r2 && !e2 && this.reloadFeatureFlags();
  }
  resetGroups() {
    this.register({ $groups: {} }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags();
  }
  setPersonPropertiesForFlags(t3, i4 = true) {
    var e2;
    null === (e2 = this.featureFlags) || void 0 === e2 || e2.setPersonPropertiesForFlags(t3, i4);
  }
  resetPersonPropertiesForFlags(t3 = true) {
    var i4;
    null === (i4 = this.featureFlags) || void 0 === i4 || i4.resetPersonPropertiesForFlags(t3);
  }
  setGroupPropertiesForFlags(t3, i4 = true) {
    var e2;
    this.pf("posthog.setGroupPropertiesForFlags") && (null === (e2 = this.featureFlags) || void 0 === e2 || e2.setGroupPropertiesForFlags(t3, i4));
  }
  resetGroupPropertiesForFlags(t3) {
    var i4;
    null === (i4 = this.featureFlags) || void 0 === i4 || i4.resetGroupPropertiesForFlags(t3);
  }
  reset(t3) {
    const i4 = D(t3) ? t3 : null == t3 ? void 0 : t3.resetDeviceID, e2 = D(t3) || null == t3 ? void 0 : t3.bootstrap;
    this.kf(i4, false, e2);
  }
  kf(t3, i4 = false, e2) {
    var s2, n2, r2, o2, l2, a2, h2, u2;
    if (Ze.info("reset"), !this.__loaded) return Ze.uninitializedWarning("posthog.reset");
    null === (s2 = this.Uv) || void 0 === s2 || s2.clearStoredReplayHandoff();
    const d2 = null == e2 ? void 0 : e2.sessionID;
    this.config.bootstrap = e2 || (null === (n2 = this.fv) || void 0 === n2 ? void 0 : n2.bootstrap) || {}, null === (r2 = this.featureFlags) || void 0 === r2 || null === (o2 = r2.updateConfig) || void 0 === o2 || o2.call(r2, this.config, this.Lh());
    const c2 = this.get_property(Rn), v2 = this.get_property(In), f2 = this.get_property(dn);
    null === (l2 = this.sessionRecording) || void 0 === l2 || l2.flushBeforeIdentityReset();
    const p2 = this.is_capturing(), _2 = this.has_opted_out_capturing();
    var g2;
    null === (a2 = this.exceptionObserver) || void 0 === a2 || a2.reset(), i4 || (this.consent.reset(), null === (g2 = this.deadClicksAutocapture) || void 0 === g2 || g2.discardPending()), i4 || !p2 || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
    const m2 = null === (h2 = this.persistence) || void 0 === h2 || null === (u2 = h2.rh) || void 0 === u2 ? void 0 : u2.call(h2), y2 = this.wv;
    this.wv = y2 || i4;
    let b2 = false;
    try {
      var w2, S2, E2, k2, x2, T2, P2, C2, R2, I2, F2, M2, j2;
      if (null === (w2 = this.persistence) || void 0 === w2 || w2.clear(), null === (S2 = this.sessionPersistence) || void 0 === S2 || S2.clear(), this.Ev.clear(), this.bf(), O(f2) || null === (I2 = this.persistence) || void 0 === I2 || I2.register({ $session_recording_remote_config: f2 }), null === (E2 = this.surveys) || void 0 === E2 || E2.reset(), null === (k2 = this.featureFlags) || void 0 === k2 || k2.reset(), null === (x2 = this.conversations) || void 0 === x2 || x2.reset(), null === (T2 = this.logs) || void 0 === T2 || T2.reset(), null === (P2 = this.metrics) || void 0 === P2 || P2.reset(), null === (C2 = this.persistence) || void 0 === C2 || C2.set_property("$user_state", "anonymous"), null === (R2 = this.sessionManager) || void 0 === R2 || R2.resetSessionId(), this.jv = null, "always" === this.config.cookieless_mode) this.register_once({ distinct_id: ir, $device_id: null }, "");
      else {
        const i5 = this.config.get_device_id(Fr());
        this.register_once({ distinct_id: i5, $device_id: t3 ? i5 : c2 }, ""), t3 || O(v2) || this.register({ [In]: v2 });
      }
      if (this.register({ $last_posthog_reset: (/* @__PURE__ */ new Date()).toISOString() }, 1), e2) {
        if (e2.distinctID && !this.hv() && (null === (j2 = this.persistence) || void 0 === j2 || j2.set_property("$user_state", e2.isIdentifiedID ? "identified" : "anonymous"), this.register({ distinct_id: e2.distinctID })), null === (F2 = this.featureFlags) || void 0 === F2 || F2.initialize(), !A(d2) && !(null === (M2 = this.sessionManager) || void 0 === M2 ? void 0 : M2.setBootstrapSessionId(d2, true))) {
          const t4 = Ci({}, e2);
          delete t4.sessionID, this.config.bootstrap = t4;
        }
      }
      delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, b2 = true;
    } finally {
      var D2, N2;
      this.wv = y2, m2 && (null === (D2 = this.persistence) || void 0 === D2 || null === (N2 = D2.hh) || void 0 === N2 || N2.call(D2, b2));
    }
    var L2;
    this.es && (null === (L2 = this.conversations) || void 0 === L2 || L2.onRemoteConfig(this.es)), !i4 && _2 && this.Sf(), this.reloadFeatureFlags();
  }
  shutdown(t3) {
    var i4 = this;
    return J(function* () {
      if (!i4.__loaded) return void Ze.uninitializedWarning("posthog.shutdown");
      i4.Mv = true, clearTimeout(i4.Qv), i4.Qv = void 0;
      const t4 = i4.rf;
      i4.rf = void 0;
      for (const e2 of [() => {
        var t5;
        return null === (t5 = i4.sessionRecording) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => {
        var t5;
        return null === (t5 = i4.logs) || void 0 === t5 ? void 0 : t5.flushLogs("sendBeacon");
      }, () => {
        var t5;
        return null === (t5 = i4.metrics) || void 0 === t5 ? void 0 : t5.flush("sendBeacon");
      }, () => {
        var t5;
        return null === (t5 = i4.metrics) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => {
        var t5;
        return null === (t5 = i4.logs) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => {
        var t5;
        return null === (t5 = i4.exceptionObserver) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => {
        var t5;
        return null === (t5 = i4.surveys) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => {
        var t5;
        return null === (t5 = i4.autocapture) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => {
        var t5;
        return null === (t5 = i4.webVitalsAutocapture) || void 0 === t5 ? void 0 : t5.dispose();
      }, () => null == t4 ? void 0 : t4(), () => {
        var t5;
        return null === (t5 = i4.zv) || void 0 === t5 ? void 0 : t5.unload();
      }, () => {
        var t5;
        return null === (t5 = i4.Uv) || void 0 === t5 ? void 0 : t5.unload();
      }, () => {
        var t5;
        return null === (t5 = i4.featureFlags) || void 0 === t5 ? void 0 : t5.destroy();
      }, () => {
        var t5;
        return null === (t5 = i4.persistence) || void 0 === t5 ? void 0 : t5.destroy();
      }, () => {
        var t5;
        return null === (t5 = i4.sessionPersistence) || void 0 === t5 ? void 0 : t5.destroy();
      }]) try {
        const t5 = e2();
        t5 && T(t5.then) && t5.then(void 0, (t6) => {
          Ze.error("Error during shutdown", t6);
        });
      } catch (t5) {
        Ze.error("Error during shutdown", t5);
      }
    })();
  }
  setIdentity(t3, i4) {
    var e2;
    delete this.config.identity_claims, this.config.identity_distinct_id = t3, this.config.identity_hash = i4, this.alias(t3), null === (e2 = this.conversations) || void 0 === e2 || e2.xf();
  }
  clearIdentity() {
    var t3;
    delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (t3 = this.conversations) || void 0 === t3 || t3.$f();
  }
  get_distinct_id() {
    return this.get_property("distinct_id");
  }
  getGroups() {
    return this.get_property("$groups") || {};
  }
  get_session_id() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this.sessionManager) || void 0 === i4 ? void 0 : i4.checkAndGetSessionAndWindowId(true).sessionId) && void 0 !== t3 ? t3 : "";
  }
  get_session_replay_url(t3) {
    if (!this.sessionManager) return "";
    const { sessionId: i4, sessionStartTimestamp: e2 } = this.sessionManager.checkAndGetSessionAndWindowId(true);
    let s2 = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${i4}`);
    if ((null == t3 ? void 0 : t3.withTimestamp) && e2) {
      var n2;
      const i5 = null !== (n2 = t3.timestampLookBack) && void 0 !== n2 ? n2 : 10;
      if (!e2) return s2;
      s2 += `?t=${Math.max(Math.floor(((/* @__PURE__ */ new Date()).getTime() - e2) / 1e3) - i5, 0)}`;
    }
    return s2;
  }
  alias(t3, i4) {
    return t3 === this.get_property("$people_distinct_id") ? (Ze.critical("Attempting to create alias for existing People user - aborting."), -2) : this.pf("posthog.alias") ? (O(i4) && (i4 = this.get_distinct_id()), t3 !== i4 ? (this._f(Fn, t3), this.capture("$create_alias", { alias: t3, distinct_id: i4 })) : (Ze.warn("alias matches current distinct_id - skipping api call."), this.identify(t3), -1)) : void 0;
  }
  set_config(t3) {
    const i4 = Ci({}, this.config);
    if (P(t3)) {
      var e2, s2, n2, r2, o2, l2, a2, h2, u2, d2, c2, v2, f2, p2, _2, g2;
      const E2 = od(t3);
      gr(this.config, E2);
      const k2 = this.$v();
      if (this.persistence) {
        const t4 = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
        var m2, y2;
        if (t4 && this.sessionPersistence !== this.persistence && (null === (m2 = this.sessionPersistence) || void 0 === m2 || m2.remove(), null === (y2 = this.sessionPersistence) || void 0 === y2 || y2.destroy()), this.persistence.update_config(this.config, i4, k2), t4) this.sessionPersistence = this.persistence;
        else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new ya(Ci(Ci({}, this.config), {}, { persistence: "sessionStorage" }), k2, false);
        else {
          var b2;
          null === (b2 = this.sessionPersistence) || void 0 === b2 || b2.update_config(Ci(Ci({}, this.config), {}, { persistence: "sessionStorage" }), Ci(Ci({}, i4), {}, { persistence: "sessionStorage" }), k2);
        }
      }
      const x2 = this.qv(this.config.debug);
      var w2, S2;
      D(x2) && (this.config.debug = x2), D(this.config.debug) && (this.config.debug ? (As.DEBUG = true, Br.Ce() && Br.Te("ph_debug", true), Ze.info("set_config", { config: t3, oldConfig: i4, newConfig: Ci({}, this.config) })) : (As.DEBUG = false, Br.Ce() && Br.Ae("ph_debug"))), null === (e2 = this.featureFlags) || void 0 === e2 || null === (s2 = e2.updateConfig) || void 0 === s2 || s2.call(e2, this.config, this.Lh()), null === (n2 = this.exceptionObserver) || void 0 === n2 || n2.onConfigChange(E2, i4), null === (r2 = this.exceptions) || void 0 === r2 || r2.onConfigChange(), null === (o2 = this.metrics) || void 0 === o2 || o2.onConfigChange(), null === (l2 = this.webMCP) || void 0 === l2 || l2.startIfEnabled(), (t3.disable_session_recording || "memory" === t3.persistence || t3.before_send || (null === (a2 = t3.session_recording) || void 0 === a2 ? void 0 : a2.selectMaskingFn)) && (null === (w2 = this.Uv) || void 0 === w2 || w2.clearStoredReplayHandoff()), null === (h2 = this.sessionRecording) || void 0 === h2 || h2.startIfEnabledOrStop(), null === (u2 = this.tracingHeaders) || void 0 === u2 || u2.startIfEnabledOrStop(), null === (d2 = this.autocapture) || void 0 === d2 || d2.startIfEnabled(), null === (c2 = this.heatmaps) || void 0 === c2 || c2.startIfEnabled(), null === (v2 = this.webVitalsAutocapture) || void 0 === v2 || v2.startIfEnabledOrStop(), ("capture_pageview" in t3 || "disable_capture_url_hashes" in t3) && (null === (S2 = this.historyAutocapture) || void 0 === S2 || S2.startIfEnabledOrStop()), null === (f2 = this.exceptionObserver) || void 0 === f2 || f2.startIfEnabledOrStop(), null === (p2 = this.deadClicksAutocapture) || void 0 === p2 || p2.startIfEnabledOrStop(), null === (_2 = this.surveys) || void 0 === _2 || _2.loadIfEnabled(), this.Sv(), null === (g2 = this.externalIntegrations) || void 0 === g2 || g2.startIfEnabledOrStop(), !i4.segment && this.config.segment && this.persistence && Sl(this, ju, false);
    }
  }
  _overrideSDKInfo(t3, i4) {
    As.LIB_NAME = t3, As.LIB_VERSION = i4;
  }
  startSessionRecording(t3) {
    const i4 = true === t3, e2 = { sampling: i4 || !!(null == t3 ? void 0 : t3.sampling), linked_flag: i4 || !!(null == t3 ? void 0 : t3.linked_flag), url_trigger: i4 || !!(null == t3 ? void 0 : t3.url_trigger), event_trigger: i4 || !!(null == t3 ? void 0 : t3.event_trigger) };
    var s2, n2, r2, o2, l2;
    Object.values(e2).some(Boolean) && (null === (s2 = this.sessionManager) || void 0 === s2 || s2.checkAndGetSessionAndWindowId(), e2.sampling && (null === (n2 = this.sessionRecording) || void 0 === n2 || n2.overrideSampling()), e2.linked_flag && (null === (r2 = this.sessionRecording) || void 0 === r2 || r2.overrideLinkedFlag()), e2.url_trigger && (null === (o2 = this.sessionRecording) || void 0 === o2 || o2.overrideTrigger("url")), e2.event_trigger && (null === (l2 = this.sessionRecording) || void 0 === l2 || l2.overrideTrigger("event")));
    this.set_config({ disable_session_recording: false });
  }
  stopSessionRecording() {
    this.set_config({ disable_session_recording: true });
  }
  sessionRecordingStarted() {
    var t3;
    return !!(null === (t3 = this.sessionRecording) || void 0 === t3 ? void 0 : t3.started);
  }
  markUserActivity(t3) {
    var i4;
    if (!this.__loaded || !this.sessionManager || !this.is_capturing() || this.hv() || "visible" !== (null == s ? void 0 : s.visibilityState)) return;
    const e2 = Date.now(), n2 = e2 - this.Fv;
    n2 >= 0 && 1e3 > n2 || (this.Fv = e2, this.sessionManager.checkAndGetSessionAndWindowId(false), (null === (i4 = this.sessionRecording) || void 0 === i4 ? void 0 : i4.started) && this.sessionRecording.tryAddCustomEvent("$user_activity", { reason: R(t3) && Wu.test(t3) ? t3 : void 0 }));
  }
  captureException(t3, i4) {
    try {
      if (!this.exceptions) return;
      const e2 = this.exceptions.buildProperties(t3, { handled: true, syntheticException: new Error("PostHog syntheticException") });
      return this.exceptions.sendExceptionEvent(Ci(Ci({}, e2), i4));
    } catch (t4) {
      return;
    }
  }
  addExceptionStep(t3, i4) {
    var e2;
    null === (e2 = this.exceptions) || void 0 === e2 || e2.addExceptionStep(t3, i4);
  }
  captureLog(t3) {
    var i4;
    null === (i4 = this.logs) || void 0 === i4 || i4.captureLog(t3);
  }
  get logger() {
    var t3, e2;
    return null !== (t3 = null === (e2 = this.logs) || void 0 === e2 ? void 0 : e2.logger) && void 0 !== t3 ? t3 : i2.Cf;
  }
  startExceptionAutocapture(t3) {
    this.set_config({ capture_exceptions: null == t3 || t3 });
  }
  stopExceptionAutocapture() {
    this.set_config({ capture_exceptions: false });
  }
  loadToolbar(t3) {
    var i4, e2;
    return null !== (i4 = null === (e2 = this.toolbar) || void 0 === e2 ? void 0 : e2.loadToolbar(t3)) && void 0 !== i4 && i4;
  }
  get_property(t3) {
    var i4;
    return null === (i4 = this.persistence) || void 0 === i4 ? void 0 : i4.props[t3];
  }
  getSessionProperty(t3) {
    var i4;
    return null === (i4 = this.sessionPersistence) || void 0 === i4 ? void 0 : i4.props[t3];
  }
  toString() {
    var t3;
    let i4 = null !== (t3 = this.config.name) && void 0 !== t3 ? t3 : Zu;
    return i4 !== Zu && (i4 = "posthog." + i4), i4;
  }
  _isIdentified() {
    var t3, i4;
    return "identified" === (null === (t3 = this.persistence) || void 0 === t3 ? void 0 : t3.get_property("$user_state")) || "identified" === (null === (i4 = this.sessionPersistence) || void 0 === i4 ? void 0 : i4.get_property("$user_state"));
  }
  ff() {
    var t3, i4;
    return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && C(this.getGroups()) && !(null === (t3 = this.persistence) || void 0 === t3 || null === (t3 = t3.props) || void 0 === t3 ? void 0 : t3.__alias) && !(null === (i4 = this.persistence) || void 0 === i4 || null === (i4 = i4.props) || void 0 === i4 ? void 0 : i4.$epp));
  }
  df() {
    return true === this.config.capture_pageleave || "if_capture_pageview" === this.config.capture_pageleave && !!this.config.capture_pageview;
  }
  createPersonProfile() {
    this.ff() || this.pf("posthog.createPersonProfile") && this.setPersonProperties({}, {});
  }
  setInternalOrTestUser() {
    this.pf("posthog.setInternalOrTestUser") && this.setPersonProperties({ $internal_or_test_user: true });
  }
  pf(t3) {
    return "never" === this.config.person_profiles ? (Ze.error(t3 + ' was called, but process_person is set to "never". This call will be ignored.'), false) : (this.mv(), this._f(tr, true), true);
  }
  $v() {
    if ("always" === this.config.cookieless_mode) return true;
    const t3 = this.consent.isOptedOut();
    return this.config.disable_persistence || t3 && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode);
  }
  Sv() {
    var t3, i4;
    const e2 = this.$v();
    var s2, n2, r2, o2, l2, a2, h2;
    if (this.consent.isOptedOut()) null === (s2 = this.Uv) || void 0 === s2 || s2.clearReplayRetries();
    else if (e2) {
      var u2;
      null === (u2 = this.Uv) || void 0 === u2 || u2.clearStoredReplayHandoff();
    }
    return this.is_capturing() || (null === (n2 = this.logs) || void 0 === n2 || n2.Tf(), null === (r2 = this.heatmaps) || void 0 === r2 || r2.discardPending(), null === (o2 = this.deadClicksAutocapture) || void 0 === o2 || o2.discardPending(), null === (l2 = this.exceptionObserver) || void 0 === l2 || l2.reset()), (null === (t3 = this.persistence) || void 0 === t3 ? void 0 : t3.ao) !== e2 && (null === (a2 = this.persistence) || void 0 === a2 || a2.set_disabled(e2)), (null === (i4 = this.sessionPersistence) || void 0 === i4 ? void 0 : i4.ao) !== e2 && (null === (h2 = this.sessionPersistence) || void 0 === h2 || h2.set_disabled(e2)), this.bf(), e2;
  }
  opt_in_capturing(t3) {
    var e2, s2, n2;
    if ("always" === this.config.cookieless_mode) return void Ze.warn(Nu);
    if (this.hv()) {
      var r2, o2, l2, a2, h2, u2;
      null === (r2 = this.sessionRecording) || void 0 === r2 || r2.dispose({ discardBufferedEvents: true }), this.kf(true, true), null === (o2 = this.sessionManager) || void 0 === o2 || o2.destroy(), null === (l2 = this.pageViewManager) || void 0 === l2 || l2.destroy(), this.sessionManager = new Wh(this), this.pageViewManager = new Tl(this), this.persistence && (this.sessionPropsManager = new Qh(this, this.sessionManager, this.persistence));
      const t4 = null !== (a2 = null === (h2 = nd(this.config)) || void 0 === h2 ? void 0 : h2.sessionRecording) && void 0 !== a2 ? a2 : null === (u2 = i2.__defaultExtensionClasses) || void 0 === u2 ? void 0 : u2.sessionRecording;
      var d2, c2;
      t4 && (this.sessionRecording = this.uv(this.sessionRecording, new t4(this)), this.es && (null === (d2 = this.sessionRecording) || void 0 === d2 || null === (c2 = d2.onRemoteConfig) || void 0 === c2 || c2.call(d2, this.es)));
    }
    const v2 = 1 === this.consent.consent;
    var f2, p2, _2, g2, m2;
    v2 ? this._v() : (null === (f2 = this.heatmaps) || void 0 === f2 || f2.discardPending(), null === (p2 = this.deadClicksAutocapture) || void 0 === p2 || p2.discardPending()), this.consent.optInOut(true), this.Sv(), this.uf(), null === (e2 = this.sessionRecording) || void 0 === e2 || e2.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (_2 = this.surveys) || void 0 === _2 || _2.loadIfEnabled(), null === (g2 = this.conversations) || void 0 === g2 || g2.loadIfEnabled()), v2 || !O(null == t3 ? void 0 : t3.captureEventName) && !(null == t3 ? void 0 : t3.captureEventName) || this.capture(null !== (m2 = null == t3 ? void 0 : t3.captureEventName) && void 0 !== m2 ? m2 : "$opt_in", null == t3 ? void 0 : t3.captureProperties, { send_instantly: true }), null === (s2 = this.persistence) || void 0 === s2 || s2.syncCookieProperties(), this.Yv(), null === (n2 = this.featureFlags) || void 0 === n2 || n2.sendFlagCallsPendingCapture(), this.config.capture_pageview && this.cf();
  }
  opt_out_capturing() {
    var t3;
    if ("always" !== this.config.cookieless_mode) {
      if ("on_reject" !== this.config.cookieless_mode && !this.has_opted_out_capturing()) try {
        var i4;
        null === (i4 = this.sessionRecording) || void 0 === i4 || i4.stopBeforeOptOut();
      } catch (t4) {
        Ze.error("could not hand over session recording data before opting out", t4);
      }
      var e2, s2;
      if (null === (t3 = this.exceptionObserver) || void 0 === t3 || t3.reset(), this.consent.optInOut(false), this.Sv(), "on_reject" === this.config.cookieless_mode) "$posthog_cookieless" !== this.get_distinct_id() && (null === (e2 = this.deadClicksAutocapture) || void 0 === e2 || e2.discardPending()), this.xv();
      else null === (s2 = this.sessionRecording) || void 0 === s2 || s2.startIfEnabledOrStop();
    } else Ze.warn(Nu);
  }
  xv() {
    var t3, i4, e2;
    const s2 = this.sessionRecording;
    null == s2 || s2.dispose({ discardBufferedEvents: true }), null === (t3 = this.heatmaps) || void 0 === t3 || t3.discardPending(), "$posthog_cookieless" !== this.get_distinct_id() && this.kf(true, true), this.register({ distinct_id: ir, $device_id: null }), this.lv(s2), this.sessionRecording = void 0, null === (i4 = this.sessionManager) || void 0 === i4 || i4.destroy(), null === (e2 = this.pageViewManager) || void 0 === e2 || e2.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this.cf(), this.uf();
  }
  has_opted_in_capturing() {
    return this.consent.isOptedIn();
  }
  has_opted_out_capturing() {
    return this.consent.isOptedOut();
  }
  get_explicit_consent_status() {
    const t3 = this.consent.consent;
    return 1 === t3 ? "granted" : 0 === t3 ? "denied" : "pending";
  }
  is_capturing() {
    return !this.wv && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()));
  }
  clear_opt_in_out_capturing() {
    var t3;
    this.consent.reset(), null === (t3 = this.deadClicksAutocapture) || void 0 === t3 || t3.discardPending(), this.Sv(), this.Sf();
  }
  Sf() {
    var t3;
    this.has_opted_out_capturing() || null === (t3 = this.sessionRecording) || void 0 === t3 || t3.startIfEnabledOrStop();
  }
  _is_bot() {
    return e ? Zh(e, this.config.custom_blocked_useragents) : void 0;
  }
  cf() {
    s && ("visible" === s.visibilityState ? this.Dv || (this.Dv = true, this.capture(dr, { title: s.title }, { send_instantly: true }), this.Lv && (s.removeEventListener(bs, this.Lv), this.Lv = null)) : this.Lv || (this.Lv = this.cf.bind(this), Er(s, bs, this.Lv)));
  }
  debug(i4) {
    false === i4 ? (null == t || t.console.log("You've disabled debug mode."), this.set_config({ debug: false })) : (null == t || t.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({ debug: true }));
  }
  Lh() {
    const t3 = this.fv || {};
    return "advanced_disable_flags" in t3 ? !!t3.advanced_disable_flags : false !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : true === this.config.advanced_disable_decide ? (Ze.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), true) : (function(t4, i4, e2, s2, n2) {
      const r2 = i4 in t4 && !A(t4[i4]), o2 = e2 in t4 && !A(t4[e2]);
      return r2 ? t4[i4] : !!o2 && (n2 && n2.warn(`Config field '${e2}' is deprecated. Please use '${i4}' instead. The old field will be removed in a future major version.`), t4[e2]);
    })(t3, "advanced_disable_flags", "advanced_disable_decide", 0, Ze);
  }
  xt(t3, i4) {
    var e2;
    if (A(this.config.before_send)) return t3;
    const s2 = Object.keys(null !== (e2 = t3.properties) && void 0 !== e2 ? e2 : {}).filter(L), n2 = x(this.config.before_send) ? this.config.before_send : [this.config.before_send];
    let r2 = t3;
    for (const e3 of n2) try {
      if (r2 = e3(r2), A(r2)) {
        const i5 = `Event '${t3.event}' was rejected in beforeSend function`;
        return N(t3.event) ? Ze.warn(`${i5}. This can cause unexpected behavior.`) : Ze.info(i5), null;
      }
      r2.properties && !C(r2.properties) || Ze.warn(`Event '${t3.event}' has no properties after beforeSend function, this is likely an error.`);
    } catch (e4) {
      return Ze.error(`Error in beforeSend function for event '${t3.event}':`, e4), null == i4 || i4(), null;
    }
    for (const i5 of s2) if (r2.properties && A(r2.properties[i5])) return Ze.warn(`Event '${t3.event}' had its '${i5}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
    return r2;
  }
  getPageViewId() {
    var t3;
    return null === (t3 = this.pageViewManager.uc) || void 0 === t3 ? void 0 : t3.pageViewId;
  }
  captureTraceFeedback(t3, i4) {
    this.capture("$ai_feedback", { $ai_trace_id: String(t3), $ai_feedback_text: i4 });
  }
  captureTraceMetric(t3, i4, e2) {
    this.capture("$ai_metric", { $ai_trace_id: String(t3), $ai_metric_name: i4, $ai_metric_value: String(e2) });
  }
  qv(t3) {
    const i4 = D(t3) && !t3, e2 = Br.Ce() && "true" === Br.Ie("ph_debug");
    return !i4 && (!!e2 || t3);
  }
};
ad.__defaultExtensionClasses = {}, ad.Cf = /* @__PURE__ */ (() => {
  const t3 = () => {
  };
  return { trace: t3, debug: t3, info: t3, warn: t3, error: t3, fatal: t3 };
})(), (function(t3, i4) {
  for (let e2 = 0; i4.length > e2; e2++) t3.prototype[i4[e2]] = yr(t3.prototype[i4[e2]]);
})(ad, ["identify"]);
var hd = ["[data-ph-capture-value]"];
var ud = class {
  constructor(t3) {
    this._instance = t3;
  }
  refresh(t3) {
    var i4;
    const e2 = this._instance.config, s2 = P(e2.autocapture) ? e2.autocapture : void 0;
    t3.enabled = !!e2.autocapture, t3.rageclick = e2.rageclick, t3.maskAllElementAttributes = e2.mask_all_element_attributes, t3.maskAllText = e2.mask_all_text, t3.disableCaptureUrlHashes = e2.disable_capture_url_hashes, t3.getCurrentUrl = e2.get_current_url, t3.remoteRequestsDisabled = this._instance.Lh(), t3.url_allowlist = null == s2 ? void 0 : s2.url_allowlist, t3.url_ignorelist = null == s2 ? void 0 : s2.url_ignorelist, t3.dom_event_allowlist = null == s2 ? void 0 : s2.dom_event_allowlist, t3.element_allowlist = null == s2 ? void 0 : s2.element_allowlist, t3.css_selector_allowlist = null == s2 ? void 0 : s2.css_selector_allowlist, t3.css_selector_ignorelist = null == s2 ? void 0 : s2.css_selector_ignorelist, t3.element_attribute_ignorelist = null == s2 ? void 0 : s2.element_attribute_ignorelist, t3.capture_copied_text = null == s2 ? void 0 : s2.capture_copied_text, t3.capture_value_css_selector_allowlist = null !== (i4 = null == s2 ? void 0 : s2.capture_value_css_selector_allowlist) && void 0 !== i4 ? i4 : hd;
  }
};
var dd = (t3) => {
  for (; null == t3 ? void 0 : t3.__rrweb_original__; ) t3 = t3.__rrweb_original__;
  return t3;
};
var cd = (t3) => {
  var i4;
  return T(t3) ? null !== (i4 = t3.__posthog_layer__) && void 0 !== i4 ? i4 : t3.__rrweb_layer__ : void 0;
};
var vd = (t3, i4) => {
  try {
    return t3();
  } catch (t4) {
    return i4;
  }
};
var fd = (t3, i4) => vd(() => t3(i4()), void 0);
var pd = (t3) => vd(() => T(t3) && T(t3.call), false);
var _d = (t3, i4) => vd(() => {
  t3.__POSTHOG_INSTRUMENTED__ = true, Object.defineProperty(t3, "__posthog_layer__", { enumerable: false, value: i4 });
}, void 0);
var gd = (t3, i4, e2, s2) => {
  vd(() => {
    delete e2.__POSTHOG_INSTRUMENTED__;
  }, void 0), vd(() => {
    const n2 = t3[i4];
    if (n2 === e2) return void (t3[i4] = s2.next);
    const r2 = [];
    let o2 = cd(n2);
    for (; o2 && -1 === r2.indexOf(o2); ) {
      if (o2.next === e2) return void ((o2.checksNext || pd(s2.next)) && (o2.next = s2.next));
      r2.push(o2), o2 = cd(o2.next);
    }
  }, void 0);
};
var md = ts("[ExceptionAutocapture]");
var yd;
var bd = () => {
};
var wd = (t3) => {
  var i4;
  if ("function" == typeof t3) return null !== (i4 = t3.__posthog_layer__) && void 0 !== i4 ? i4 : t3.__rrweb_layer__;
};
function $d(t3, i4, e2) {
  try {
    if (!(i4 in t3)) return bd;
    const s2 = { next: t3[i4] }, n2 = e2(function(...t4) {
      return s2.next.apply(this, t4);
    });
    return "function" == typeof n2 && (n2.prototype = n2.prototype || {}, Object.defineProperties(n2, { __posthog_wrapped__: { enumerable: false, value: true }, __posthog_layer__: { enumerable: false, value: s2 } })), t3[i4] = n2, () => {
      if (t3[i4] === n2) return void (t3[i4] = s2.next);
      let e3 = t3[i4], r2 = wd(e3);
      for (; r2; ) {
        if (r2.next === n2) return void (r2.next = s2.next);
        e3 = r2.next, r2 = wd(e3);
      }
    };
  } catch (t4) {
    return bd;
  }
}
var Sd = ts("[TracingHeaders]");
var Ed = (t3, i4) => (null == t3 ? void 0 : t3.then) ? t3.then(i4) : i4(t3);
var kd = () => typeof window > "u" ? void 0 : window;
var xd = 9e5;
var Td = ["CLS", "FCP", "INP", "LCP"];
var Pd = ["INP", "LCP"];
var Cd = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"];
var Od = class {
  constructor(t3) {
    this.ne = t3, this.name = "webVitalsAutocapture", this.mo = false, this.Mf = false, this.Lu = false, this.If = 0, this.xe = { navigationKey: void 0, url: void 0, metrics: [], firstMetricTimestamp: void 0 }, this.Ef = (t4 = false) => {
      var i4;
      const e2 = this.xe;
      this.bi(), 0 !== e2.metrics.length && (null === (i4 = this.Xa) || void 0 === i4 || i4.capture("$web_vitals", Ci({ $current_url: e2.url }, e2.metrics.reduce((t5, i5) => Ci(Ci({}, t5), {}, { [`$web_vitals_${i5.name}_event`]: Ci({}, i5), [`$web_vitals_${i5.name}_value`]: i5.value }), {})), t4 ? { delivery: "unload" } : void 0));
    }, this.Af = (t4) => {
      if (!this.Xa || this.mo || !this.isEnabled) return;
      if (this.xe = this.xe || { navigationKey: void 0, url: void 0, metrics: [], firstMetricTimestamp: void 0 }, A(null == t4 ? void 0 : t4.name) || A(null == t4 ? void 0 : t4.value)) return void this.Xa.logger.error("[Web Vitals] Invalid metric received", t4);
      const i4 = "string" == typeof t4.navigationURL ? t4.navigationURL : void 0, e2 = this.Rf(i4);
      if (O(e2)) return;
      const s2 = M(t4.navigationId) || "string" == typeof t4.navigationId ? `navigation:${t4.navigationId}` : `url:${e2}`;
      if (this.Of && t4.value >= this.Of) return void this.Xa.logger.error("[Web Vitals] Ignoring metric with value >= " + this.Of, t4);
      if (this.xe.navigationKey !== s2) {
        if (this.Ef(), this.mo) return;
        this.Pf = setTimeout(this.Ef, this.flushToCaptureTimeoutMs);
      }
      O(this.xe.navigationKey) && (this.xe.navigationKey = s2, this.xe.url = e2), this.xe.firstMetricTimestamp = O(this.xe.firstMetricTimestamp) ? Date.now() : this.xe.firstMetricTimestamp;
      const n2 = this.Xa.session, r2 = Ci(Ci(Ci({}, t4), i4 ? { navigationURL: e2 } : {}), {}, { $current_url: e2, timestamp: Date.now() });
      if (delete r2.entries, P(t4.attribution) && this.attributionMetrics.indexOf(t4.name) > -1) {
        const i5 = {};
        for (const e3 of Cd) {
          const s3 = "url" === e3 && "string" == typeof t4.attribution[e3] ? this.Rf(t4.attribution[e3]) : t4.attribution[e3];
          O(s3) || (i5[e3] = s3);
        }
        r2.attribution = i5;
      } else delete r2.attribution;
      (null == n2 ? void 0 : n2.sessionId) && n2.windowId && (r2.$session_id = n2.sessionId, r2.$window_id = n2.windowId), this.xe.metrics.push(r2), this.xe.metrics.length === this.allowedMetrics.length && this.Ef();
    }, this.Ci = () => {
      var t4;
      "hidden" === (null === (t4 = kd()) || void 0 === t4 ? void 0 : t4.document.visibilityState) && this.Ef(true);
    }, this.wi = () => this.Ef(true), this.Ff = (t4) => {
      var i4;
      if (this.mo || this.Lu || !this.isEnabled) return;
      let e2, s2, n2, r2, o2 = false;
      if (!O(t4)) {
        const i5 = t4.withoutAttribution, l3 = this.attributionMetrics;
        o2 = !O(i5), e2 = l3.indexOf("LCP") > -1 ? t4.onLCP : (null == i5 ? void 0 : i5.onLCP) || t4.onLCP, s2 = l3.indexOf("CLS") > -1 ? t4.onCLS : (null == i5 ? void 0 : i5.onCLS) || t4.onCLS, n2 = l3.indexOf("FCP") > -1 ? t4.onFCP : (null == i5 ? void 0 : i5.onFCP) || t4.onFCP, r2 = l3.indexOf("INP") > -1 ? t4.onINP : (null == i5 ? void 0 : i5.onINP) || t4.onINP;
      }
      if (!(e2 && s2 && n2 && r2)) return void (null === (i4 = this.Xa) || void 0 === i4 || i4.logger.error("[Web Vitals] callbacks not loaded - not starting"));
      const l2 = { reportSoftNavs: this.useSoftNavs }, a2 = o2 && this.attributionMetrics.indexOf("INP") > -1 ? Ci(Ci({}, l2), {}, { includeProcessedEventEntries: false }) : l2;
      if (this.allowedMetrics.indexOf("LCP") > -1 && e2(this.Af.bind(this), l2), this.allowedMetrics.indexOf("CLS") > -1 && s2(this.Af.bind(this), l2), this.allowedMetrics.indexOf("FCP") > -1 && n2(this.Af.bind(this), l2), this.allowedMetrics.indexOf("INP") > -1 && r2(this.Af.bind(this), a2), this.mo) return;
      const h2 = kd();
      Er(null == h2 ? void 0 : h2.document, bs, this.Ci), Er(h2, "pagehide", this.wi), this.Lu = true;
    };
  }
  setup(t3) {
    if (!this.mo) return this.Xa = t3, Ed(t3.kv.initialize(), () => {
      if (this.mo) return;
      this.Mf = !!t3.kv.get(ws);
      const i4 = this.If, e2 = t3.onRemoteConfig((t4) => this.onRemoteConfig(t4));
      this.mo ? e2.dispose() : (this.fu = e2, this.If === i4 && this.startIfEnabled());
    });
  }
  dispose() {
    var t3;
    if (this.mo) return;
    this.mo = true, null === (t3 = this.fu) || void 0 === t3 || t3.dispose();
    const i4 = kd();
    null == i4 || i4.document.removeEventListener("visibilitychange", this.Ci), null == i4 || i4.removeEventListener("pagehide", this.wi), this.bi(), this.Xa = void 0;
  }
  clearPendingMetrics() {
    this.bi();
  }
  get Df() {
    return this.ne.getConfig().capture_performance;
  }
  get allowedMetrics() {
    var t3, i4;
    const e2 = P(this.Df) ? null === (t3 = this.Df) || void 0 === t3 ? void 0 : t3.web_vitals_allowed_metrics : void 0;
    return A(e2) ? (null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.kv.get("$web_vitals_allowed_metrics")) || Td : e2;
  }
  get flushToCaptureTimeoutMs() {
    return (P(this.Df) ? this.Df.web_vitals_delayed_flush_ms : void 0) || 5e3;
  }
  get attributionMetrics() {
    const t3 = P(this.Df) ? this.Df.web_vitals_attribution : void 0;
    return D(t3) ? t3 ? Td : [] : x(t3) ? t3 : Pd;
  }
  get useAttribution() {
    return this.attributionMetrics.length > 0;
  }
  get useSoftNavs() {
    const t3 = P(this.Df) ? this.Df.__preview_web_vitals_soft_navs : void 0;
    return null != t3 && t3;
  }
  get Of() {
    const t3 = P(this.Df) && M(this.Df.__web_vitals_max_value) ? this.Df.__web_vitals_max_value : xd;
    return t3 > 0 && 6e4 >= t3 ? xd : t3;
  }
  get isEnabled() {
    var t3;
    const i4 = null === (t3 = typeof location > "u" ? void 0 : location) || void 0 === t3 ? void 0 : t3.protocol;
    var e2;
    if ("http:" !== i4 && "https:" !== i4) return null === (e2 = this.Xa) || void 0 === e2 || e2.logger.info("[Web Vitals] disabled on non-http/https protocols"), false;
    const s2 = P(this.Df) ? this.Df.web_vitals : D(this.Df) ? this.Df : void 0;
    return D(s2) ? s2 : this.Mf;
  }
  startIfEnabled() {
    this.Xa && !this.mo && this.isEnabled && !this.Lu && (this.If++, this.Xa.logger.info("[Web Vitals] enabled, starting..."), this.ne.loadObservers(() => this.Lf, this.Ff));
  }
  startIfEnabledOrStop() {
    this.isEnabled ? this.startIfEnabled() : this.bi();
  }
  onRemoteConfig(t3) {
    if (!this.Xa || this.mo || !t3.ok) return;
    const i4 = t3.config;
    if (!("capturePerformance" in i4)) return;
    const e2 = P(i4.capturePerformance) && !!i4.capturePerformance.web_vitals, s2 = P(i4.capturePerformance) ? i4.capturePerformance.web_vitals_allowed_metrics : void 0;
    this.Xa.kv.set({ [ws]: e2, [$s]: s2 }), this.Mf = e2, this.startIfEnabled();
  }
  get Lf() {
    return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals";
  }
  Rf(t3) {
    var i4, e2;
    const s2 = t3 || (null === (i4 = kd()) || void 0 === i4 ? void 0 : i4.location.href);
    if (!s2) return void (null === (e2 = this.Xa) || void 0 === e2 || e2.logger.error("[Web Vitals] Could not determine current URL"));
    const n2 = this.ne.getConfig(), r2 = n2.disable_capture_url_hashes ? wi(s2) : s2, o2 = n2.custom_personal_data_properties, l2 = n2.mask_personal_data_properties ? [...Nl, ...o2 || []] : [];
    return Ll(r2, l2, Ml);
  }
  bi() {
    clearTimeout(this.Pf), this.Pf = void 0, this.xe = { navigationKey: void 0, url: void 0, metrics: [], firstMetricTimestamp: void 0 };
  }
};
var Rd = ts("[SessionRecording]");
var Id = [rr, or, fn, pn, _n, gn, mn, yn, bn];
function Fd(t3, i4) {
  return i4.some((i5) => (function(t4, i6) {
    const e2 = i6.split("*");
    if (1 === e2.length) return t4 === i6;
    const s2 = e2[0], n2 = e2[e2.length - 1];
    if (s2.length + n2.length > t4.length || t4.slice(0, s2.length) !== s2) return false;
    const r2 = t4.length - n2.length;
    if (t4.slice(r2) !== n2) return false;
    let o2 = s2.length;
    for (let i7 = 1; e2.length - 1 > i7; i7++) {
      const s3 = e2[i7], n3 = t4.indexOf(s3, o2);
      if (-1 === n3 || n3 + s3.length > r2) return false;
      o2 = n3 + s3.length;
    }
    return true;
  })(t3, i5));
}
var Ad = ["$current_url", "$pathname", "$referrer", "$referring_domain", "$session_entry_url", "$session_entry_pathname", "$session_entry_referrer", "$session_entry_referring_domain"];
var Md = ts("[Heatmaps]");
function jd(t3) {
  return P(t3) && "clientX" in t3 && "clientY" in t3 && M(t3.clientX) && M(t3.clientY);
}
function Dd(t3) {
  return x(t3) && t3.every((t4) => R(t4) && t4.length > 0);
}
var Nd = ts("[Product Tours]");
var Ld = [Wn, Vn, Gn, Bn];
var Bd = ["ph_product_tour_shown_", "ph_product_tour_completed_", "ph_product_tour_dismissed_", "ph_last_seen_tour_date_"];
var Ud = ts("[SiteApps]");
var zd = "Error while initializing PostHog app with config id ";
function Hd(t3, i4, e2) {
  if (A(t3)) return false;
  switch (e2) {
    case "exact":
      return t3 === i4;
    case "contains": {
      const e3 = i4.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
      return new RegExp(e3, "i").test(t3);
    }
    case "regex":
      return Ys(t3, i4);
    default:
      return false;
  }
}
var qd = class {
  constructor(t3) {
    this.xo = t3, this.Al = /* @__PURE__ */ new Set(), this.Rl = /* @__PURE__ */ new Set(), this.Ol = new Uh(), this.Pl = (t4, i4) => this.Fl(t4, i4) && this.Dl(t4, i4) && this.Ll(t4, i4) && this.Nl(t4, i4), this.Fl = (t4, i4) => !(null == i4 ? void 0 : i4.event) || (null == t4 ? void 0 : t4.event) === (null == i4 ? void 0 : i4.event);
  }
  init() {
    var t3, i4;
    O(null === (t3 = this.xo) || void 0 === t3 ? void 0 : t3.subscribeCapture) || (this.jl = null === (i4 = this.xo) || void 0 === i4 ? void 0 : i4.subscribeCapture((t4, i5) => {
      this.on(t4, i5);
    }));
  }
  dispose() {
    var t3, i4, e2;
    null === (t3 = this.jl) || void 0 === t3 || t3.call(this), this.jl = void 0, null === (i4 = this.xo) || void 0 === i4 || null === (e2 = i4.setElementSelectors) || void 0 === e2 || e2.call(i4, /* @__PURE__ */ new Set(), this), this.Ol = new Uh();
  }
  register(t3) {
    var i4, e2;
    if (!O(null === (i4 = this.xo) || void 0 === i4 ? void 0 : i4.subscribeCapture) && (t3.forEach((t4) => {
      var i5;
      this.Al.add(t4), null === (i5 = t4.steps) || void 0 === i5 || i5.forEach((t5) => {
        this.Rl.add((null == t5 ? void 0 : t5.event) || "");
      });
    }), null === (e2 = this.xo) || void 0 === e2 ? void 0 : e2.setElementSelectors)) {
      const t4 = /* @__PURE__ */ new Set();
      this.Al.forEach((i5) => {
        var e3;
        null === (e3 = i5.steps) || void 0 === e3 || e3.forEach((i6) => {
          (null == i6 ? void 0 : i6.selector) && t4.add(i6.selector);
        });
      }), this.xo.setElementSelectors(t4, this);
    }
  }
  replace(t3) {
    this.Al.clear(), this.Rl.clear(), this.register(t3);
  }
  on(t3, i4) {
    null != i4 && 0 != t3.length && (this.Rl.has(t3) || this.Rl.has(i4.event)) && this.Al.forEach((t4) => {
      this.ql(i4, t4) && this.Ol.emit("actionCaptured", t4.name);
    });
  }
  Bl(t3) {
    this.onAction("actionCaptured", (i4) => t3(i4));
  }
  ql(t3, i4) {
    if (null == (null == i4 ? void 0 : i4.steps)) return false;
    for (const e2 of i4.steps) if (this.Pl(t3, e2)) return true;
    return false;
  }
  onAction(t3, i4) {
    return this.Ol.on(t3, i4);
  }
  Dl(t3, i4) {
    if (null == i4 ? void 0 : i4.url) {
      var e2;
      let r2 = null == t3 || null === (e2 = t3.properties) || void 0 === e2 ? void 0 : e2.$current_url;
      if (!(null == t3 ? void 0 : t3.properties) || !("$current_url" in t3.properties)) try {
        var s2, n2;
        r2 = null === (s2 = this.xo) || void 0 === s2 || null === (n2 = s2.getActionUrl) || void 0 === n2 ? void 0 : n2.call(s2);
      } catch (t4) {
        return false;
      }
      if (!r2 || "string" != typeof r2) return false;
      if (!Hd(r2, i4.url, i4.url_matching || "contains")) return false;
    }
    return true;
  }
  Ll(t3, i4) {
    return !!this.zl(t3, i4) && !!this.Hl(t3, i4) && !!this.Ul(t3, i4);
  }
  zl(t3, i4) {
    var e2;
    if (!(null == i4 ? void 0 : i4.href)) return true;
    const s2 = this.Wl(t3);
    if (s2.length > 0) return s2.some((t4) => Hd(t4.href, i4.href, i4.href_matching || "exact"));
    const n2 = (null == t3 || null === (e2 = t3.properties) || void 0 === e2 ? void 0 : e2.$elements_chain) || "";
    return !!n2 && Hd((function(t4) {
      const i5 = t4.match(/(?::|")href="(.*?)"/);
      return i5 ? i5[1] : "";
    })(n2), i4.href, i4.href_matching || "exact");
  }
  Hl(t3, i4) {
    var e2;
    if (!(null == i4 ? void 0 : i4.text)) return true;
    const s2 = this.Wl(t3);
    if (s2.length > 0) return s2.some((t4) => Hd(t4.text, i4.text, i4.text_matching || "exact") || Hd(t4.$el_text, i4.text, i4.text_matching || "exact"));
    const n2 = (null == t3 || null === (e2 = t3.properties) || void 0 === e2 ? void 0 : e2.$elements_chain) || "";
    return !!n2 && (r2 = (function(t4) {
      const i5 = [], e3 = /(?::|")text="(.*?)"/g;
      let s3;
      for (; !A(s3 = e3.exec(t4)); ) i5.includes(s3[1]) || i5.push(s3[1]);
      return i5;
    })(n2), o2 = i4.text, l2 = i4.text_matching || "exact", r2.some((t4) => Hd(t4, o2, l2)));
    var r2, o2, l2;
  }
  Ul(t3, i4) {
    var e2, s2;
    if (!(null == i4 ? void 0 : i4.selector)) return true;
    const n2 = null == t3 || null === (e2 = t3.properties) || void 0 === e2 ? void 0 : e2.$element_selectors;
    if (null == n2 ? void 0 : n2.includes(i4.selector)) return true;
    const r2 = (null == t3 || null === (s2 = t3.properties) || void 0 === s2 ? void 0 : s2.$elements_chain) || "";
    if (i4.selector_regex && r2) try {
      return new RegExp(i4.selector_regex).test(r2);
    } catch (t4) {
    }
    return false;
  }
  Wl(t3) {
    var i4;
    return null == (null == t3 || null === (i4 = t3.properties) || void 0 === i4 ? void 0 : i4.$elements) ? [] : null == t3 ? void 0 : t3.properties.$elements;
  }
  Nl(t3, i4) {
    return s2 = null == t3 ? void 0 : t3.properties, (null != (e2 = null == i4 ? void 0 : i4.properties) ? e2 : []).every(({ key: t4, value: i5, operator: e3 }) => {
      const n2 = null == s2 ? void 0 : s2[t4], r2 = null != n2;
      if ("is_set" === e3 || "is_not_set" === e3) return r2 === ("is_set" === e3);
      const o2 = Array.isArray(i5) ? i5.map(String) : null == i5 ? [] : [String(i5)];
      if ("gte" === e3 || "lte" === e3) {
        const t5 = r2 ? parseFloat(String(n2)) : NaN;
        return !isNaN(t5) && o2.some((i6) => "gte" === e3 ? t5 >= parseFloat(i6) : t5 <= parseFloat(i6));
      }
      return Zs({ [t4]: { values: o2, operator: e3 || "exact" } }, s2);
    });
    var e2, s2;
  }
};
var Wd = class {
  constructor(t3, i4) {
    this.Vl = i4, this.Gl = [], this.xo = t3, this.Ql = /* @__PURE__ */ new Map(), this.Jl = /* @__PURE__ */ new Map(), this.Zl = /* @__PURE__ */ new Map();
  }
  Kl() {
    var t3, i4;
    this.Yl = null === (t3 = (i4 = this.xo).subscribeSession) || void 0 === t3 ? void 0 : t3.call(i4, (t4) => this.Xl(t4));
  }
  ya(t3) {
    return false;
  }
  ba() {
    return null;
  }
  _a(t3) {
  }
  wa() {
  }
  ka(t3, i4) {
    return !!t3 && Zs(t3.propertyFilters, null == i4 ? void 0 : i4.properties);
  }
  Sa(t3, i4) {
    const e2 = /* @__PURE__ */ new Map();
    return t3.forEach((t4) => {
      var s2;
      null === (s2 = t4.conditions) || void 0 === s2 || null === (s2 = s2[i4]) || void 0 === s2 || null === (s2 = s2.values) || void 0 === s2 || s2.forEach((i5) => {
        if (null == i5 ? void 0 : i5.name) {
          const s3 = e2.get(i5.name) || [];
          s3.push(t4.id), e2.set(i5.name, s3);
        }
      });
    }), e2;
  }
  xa(t3, i4, e2) {
    const s2 = (e2 === wa.Activation ? this.Ql : this.Jl).get(t3);
    let n2 = [];
    return this.$a((t4) => {
      n2 = t4.filter((t5) => null == s2 ? void 0 : s2.includes(t5.id));
    }), n2.filter((s3) => {
      var n3;
      const r2 = null === (n3 = s3.conditions) || void 0 === n3 || null === (n3 = n3[e2]) || void 0 === n3 || null === (n3 = n3.values) || void 0 === n3 ? void 0 : n3.find((i5) => i5.name === t3);
      return this.ka(r2, i4);
    });
  }
  register(t3) {
    this.Ca(t3, false);
  }
  replace(t3) {
    this.Ca(t3, true);
  }
  Ca(t3, i4) {
    O(this.xo.subscribeCapture) || (this.Ta(t3, i4), this.Ma(t3, i4));
  }
  Ma(t3, i4) {
    const e2 = t3.filter((t4) => {
      var i5;
      return null === (i5 = t4.conditions) || void 0 === i5 || null === (i5 = i5.actions) || void 0 === i5 || null === (i5 = i5.values) || void 0 === i5 ? void 0 : i5.length;
    });
    var s2;
    if (i4 && this.Zl.clear(), 0 === e2.length) return void (i4 && (null === (s2 = this.Ia) || void 0 === s2 || s2.replace([])));
    this.Ia || (this.Ia = new qd(this.xo), this.Ia.init(), this.Ia.Bl((t4) => this.onAction(t4)));
    const n2 = [];
    e2.forEach((t4) => {
      var i5;
      null === (i5 = t4.conditions) || void 0 === i5 || null === (i5 = i5.actions) || void 0 === i5 || i5.values.forEach((i6) => {
        if (n2.push(i6), i6.name) {
          var e3;
          const s3 = null !== (e3 = this.Zl.get(i6.name)) && void 0 !== e3 ? e3 : [];
          s3.includes(t4.id) || s3.push(t4.id), this.Zl.set(i6.name, s3);
        }
      });
    }), i4 ? this.Ia.replace(n2) : this.Ia.register(n2);
  }
  Ea(t3, i4) {
    i4.forEach((i5, e2) => {
      var s2;
      const n2 = null !== (s2 = t3.get(e2)) && void 0 !== s2 ? s2 : [];
      i5.forEach((t4) => {
        n2.includes(t4) || n2.push(t4);
      }), t3.set(e2, n2);
    });
  }
  Ta(t3, i4) {
    var e2, s2, n2;
    const r2 = t3.filter((t4) => {
      var i5, e3;
      return (null === (i5 = t4.conditions) || void 0 === i5 ? void 0 : i5.events) && (null === (e3 = t4.conditions) || void 0 === e3 || null === (e3 = e3.events) || void 0 === e3 || null === (e3 = e3.values) || void 0 === e3 ? void 0 : e3.length) > 0;
    }), o2 = t3.filter((t4) => {
      var i5, e3;
      return (null === (i5 = t4.conditions) || void 0 === i5 ? void 0 : i5.cancelEvents) && (null === (e3 = t4.conditions) || void 0 === e3 || null === (e3 = e3.cancelEvents) || void 0 === e3 || null === (e3 = e3.values) || void 0 === e3 ? void 0 : e3.length) > 0;
    }), l2 = this.Sa(t3, wa.Activation), a2 = this.Sa(t3, wa.Cancellation);
    i4 ? (this.Ql = l2, this.Jl = a2) : (this.Ea(this.Ql, l2), this.Ea(this.Jl, a2)), (0 !== r2.length || 0 !== o2.length || t3.some((t4) => {
      var i5;
      return null === (i5 = t4.conditions) || void 0 === i5 || null === (i5 = i5.actions) || void 0 === i5 || null === (i5 = i5.values) || void 0 === i5 ? void 0 : i5.length;
    })) && (null !== (e2 = this.jl) && void 0 !== e2 || (this.jl = null === (s2 = (n2 = this.xo).subscribeCapture) || void 0 === s2 ? void 0 : s2.call(n2, (t4, i5) => {
      this.onEvent(t4, i5);
    })));
  }
  onEvent(t3, i4) {
    var e2;
    const s2 = this.Aa(), n2 = null == i4 || null === (e2 = i4.properties) || void 0 === e2 ? void 0 : e2.$survey_id;
    if (n2 && this.getActivatedIds().includes(n2)) {
      const e3 = this.Ra(t3, n2, i4);
      if ("consume" === e3) return s2.info("event consumed activated item, removing it", { event: t3, itemId: n2 }), void this.Oa([n2]);
      if ("persist" === e3) return s2.info("shown item promoted to persisted activation", { event: t3, itemId: n2 }), this.Pa(n2), void this.Fa([n2]);
    }
    if (this.Jl.has(t3)) {
      const e3 = this.xa(t3, i4, wa.Cancellation);
      e3.length > 0 && (s2.info("cancel event matched, cancelling items", { event: t3, itemsToCancel: e3.map((t4) => t4.id) }), this.Oa(e3.map((t4) => t4.id)), e3.forEach((t4) => this.Da(t4.id)));
    }
    if (!this.Ql.has(t3)) return;
    s2.info("event name matched", { event: t3, eventPayload: i4, items: this.Ql.get(t3) });
    const r2 = this.xa(t3, i4, wa.Activation);
    this.La(r2.map((t4) => t4.id));
  }
  onAction(t3) {
    this.Zl.has(t3) && this.La(this.Zl.get(t3) || []);
  }
  La(t3) {
    if (0 === t3.length) return;
    const i4 = !!this.xo.getSessionId(), e2 = [];
    for (const s2 of t3) i4 && this.ya(s2) ? this.Pa(s2) && this.Na(s2) : e2.push(s2);
    e2.length > 0 && (this.Gl = [.../* @__PURE__ */ new Set([...this.Gl, ...e2])]), this.Aa().info("updating activated items", { activatedItems: this.getActivatedIds() }), this.ja();
  }
  Pa(t3) {
    this.Gl = this.Gl.filter((i5) => i5 !== t3);
    const i4 = this.qa();
    return !i4.includes(t3) && (this.Ba([...i4, t3]), this.za(), true);
  }
  Oa(t3) {
    const i4 = new Set(t3);
    this.Gl = this.Gl.filter((t4) => !i4.has(t4));
    const e2 = this.Ha(), s2 = e2.filter((t4) => !i4.has(t4));
    s2.length !== e2.length && (this.Ba(s2), 0 === s2.length && this.Ua()), this.Fa(t3), this.ja();
  }
  ja() {
    try {
      var t3;
      null === (t3 = this.Vl) || void 0 === t3 || t3.call(this);
    } catch (t4) {
      this.Aa().error("Error while handling activated items change", t4);
    }
  }
  Wa() {
    const t3 = this.ba();
    if (!t3) return {};
    const i4 = this.xo.getProperty(t3);
    return i4 && "object" == typeof i4 ? i4 : {};
  }
  Na(t3) {
    if (!this.ba()) return;
    const i4 = this.Wa();
    this._a(Ci(Ci({}, i4), {}, { [t3]: Date.now() }));
  }
  Fa(t3) {
    if (!this.ba()) return;
    const i4 = this.Wa(), e2 = {};
    let s2 = false;
    for (const [n2, r2] of Object.entries(i4)) t3.includes(n2) ? s2 = true : e2[n2] = r2;
    s2 && (C(e2) ? this.wa() : this._a(e2));
  }
  Va() {
    this.ba() && this.wa();
  }
  getActivationTimestamp(t3) {
    if (!this.qa().includes(t3)) return;
    const i4 = this.Wa()[t3];
    return M(i4) ? i4 : void 0;
  }
  Ha() {
    const t3 = this.Ga();
    return this.xo.getProperty(t3) || [];
  }
  qa() {
    const t3 = this.Ha();
    if (0 === t3.length) return [];
    const i4 = this.xo.getProperty(this.Qa()), e2 = this.xo.getSessionId();
    return e2 && i4 === e2 ? t3 : [];
  }
  za() {
    const t3 = this.xo.getSessionId();
    t3 && this.Ja(t3);
  }
  Ua() {
    this.Za();
  }
  Xl(t3) {
    const i4 = this.xo.getProperty(this.Qa());
    if (i4 && i4 !== t3) {
      const t4 = this.Ha(), i5 = this.Wa();
      t4.length > 0 && (this.Ba([]), t4.filter((t5) => M(i5[t5])).forEach((t5) => this.Da(t5))), this.Ua(), this.Va(), t4.length > 0 && this.ja();
    }
  }
  getActivatedIds() {
    return [.../* @__PURE__ */ new Set([...this.qa(), ...this.Gl])].filter((t3) => !this.Ka(t3));
  }
  dispose() {
    var t3, i4, e2;
    null === (t3 = this.Yl) || void 0 === t3 || t3.call(this), this.Yl = void 0, null === (i4 = this.jl) || void 0 === i4 || i4.call(this), this.jl = void 0, null === (e2 = this.Ia) || void 0 === e2 || e2.dispose(), this.Ia = void 0;
  }
  reset() {
    this.Gl = [], this.Ha().length > 0 && this.Ba([]), this.Ua(), this.Va(), this.ja();
  }
  getEventToItemsMap() {
    return this.Ql;
  }
  Ya() {
    return this.Ia;
  }
};
var Vd = class extends Wd {
  constructor(t3, i4, e2, s2) {
    var n2;
    super({ subscribeCapture(i5) {
      const e3 = t3.onEvent((t4) => i5(t4.event, t4));
      return () => e3.dispose();
    }, subscribeSession(i5) {
      const e3 = t3.onSession(i5);
      return () => e3.dispose();
    }, getSessionId() {
      var i5;
      return null === (i5 = t3.session) || void 0 === i5 ? void 0 : i5.sessionId;
    }, getProperty: (i5) => t3.kv.get(i5), getActionUrl: null == e2 ? void 0 : e2.getActionUrl, setElementSelectors: null !== (n2 = null == e2 ? void 0 : e2.setElementSelectors) && void 0 !== n2 ? n2 : (i5, e3) => {
      var s3;
      return null === (s3 = t3.getExtension("autocapture")) || void 0 === s3 ? void 0 : s3.setElementSelectors(i5, e3);
    } }, s2), this.Xa = t3, this.tu = i4, this.Kl();
  }
  Ga() {
    return Tn;
  }
  Qa() {
    return Pn;
  }
  ba() {
    return Cn;
  }
  _a(t3) {
    this.Xa.kv.set({ [Cn]: t3 });
  }
  wa() {
    this.Xa.kv.remove(Cn);
  }
  ya(t3) {
    var i4;
    let e2;
    this.$a((i5) => {
      e2 = i5.find((i6) => i6.id === t3);
    });
    const s2 = null == e2 || null === (i4 = e2.appearance) || void 0 === i4 ? void 0 : i4.surveyPopupDelaySeconds;
    return M(s2) && s2 > 0;
  }
  eu() {
    return Ca.SHOWN;
  }
  $a(t3) {
    this.tu.getSurveys(t3);
  }
  Da(t3) {
    this.tu.cancelPendingSurvey(t3);
  }
  Aa() {
    return lu;
  }
  Ba(t3) {
    this.Xa.kv.set({ [Tn]: t3 });
  }
  Ja(t3) {
    this.Xa.kv.set({ [Pn]: t3 });
  }
  Za() {
    this.Xa.kv.remove(Pn);
  }
  Ka() {
    return false;
  }
  Ra(t3, i4, e2) {
    var s2;
    if (t3 === Ca.SENT && false === (null == e2 || null === (s2 = e2.properties) || void 0 === s2 ? void 0 : s2.$survey_completed)) return "ignore";
    let n2;
    return this.$a((t4) => {
      n2 = t4.find((t5) => t5.id === i4);
    }), !n2 || (function(t4) {
      var i5;
      return js(t4) && !!(null === (i5 = t4.conditions) || void 0 === i5 || null === (i5 = i5.events) || void 0 === i5 ? void 0 : i5.repeatedActivation) || "always" === t4.schedule;
    })(n2) ? t3 === Ca.SHOWN ? "consume" : "ignore" : t3 === Ca.SHOWN ? "persist" : t3 === Ca.DISMISSED || t3 === Ca.SENT ? "consume" : "ignore";
  }
  getSurveys() {
    return this.getActivatedIds();
  }
  getEventToSurveys() {
    return this.getEventToItemsMap();
  }
};
var Gd = "SDK is not enabled or survey functionality is not yet loaded";
var Kd = "Disabled. Not loading surveys.";
var Jd = class {
  constructor(t3) {
    this.iu = t3, this.name = "surveys", this._surveyEventReceiver = null, this._surveyManager = null, this.nu = false, this.su = false, this.ru = [], this.ou = [], this.lu = null, this.au = null, this.mo = false, this.uu = /* @__PURE__ */ new Set(), this.onRemoteConfig = (t4) => {
      if (this.mo) return;
      if (this.Y.disableSurveys) return;
      if (!t4.ok) return this.su = true, this.cu({ isLoaded: false, error: "Remote config unavailable. Not loading surveys." }), lu.warn("Remote config unavailable. Not loading surveys.");
      const i4 = t4.config.surveys;
      if (A(i4)) return lu.warn("Flags not loaded yet. Not loading surveys.");
      this.hu = D(i4) ? i4 : i4.length > 0, lu.info(`flags response received, isSurveysEnabled: ${this.hu}`), this.loadIfEnabled();
    }, this.cu = (t4) => {
      this.ou.slice().forEach((i4) => this.du(i4, t4));
    };
  }
  setup(t3) {
    if (!this.mo) return this.vu = t3, Ed(t3.kv.initialize(), () => {
      if (this.vu !== t3 || this.mo) return;
      this.vu = void 0, this.Xa = t3;
      const i4 = t3.onRemoteConfig(this.onRemoteConfig);
      this.mo ? i4.dispose() : (this.fu = i4, this.loadIfEnabled());
    });
  }
  dispose() {
    var t3, i4, e2, s2, n2;
    this.mo || (this.mo = true, this.vu = void 0, this.Xa = void 0, null === (t3 = this.fu) || void 0 === t3 || t3.dispose(), this.fu = void 0, null === (i4 = this._surveyEventReceiver) || void 0 === i4 || i4.dispose(), this._surveyEventReceiver = null, null === (e2 = this._surveyManager) || void 0 === e2 || null === (s2 = e2.dispose) || void 0 === s2 || s2.call(e2), this._surveyManager = null, this.ru = [], this.ou.forEach((t4) => {
      t4.active = false;
    }), this.ou = [], null === (n2 = this.pu) || void 0 === n2 || n2.call(this), this.pu = void 0, this.lu = null, this.uu.forEach((t4) => clearTimeout(t4)), this.uu.clear());
  }
  get Y() {
    return this.iu.get();
  }
  getRenderContext() {
    if (!this.Xa) return;
    const t3 = this;
    return { client: this.Xa, get config() {
      return t3.Y;
    }, surveys: t3 };
  }
  initialize() {
    this.loadIfEnabled();
  }
  reset() {
    var t3, i4;
    null === (t3 = this._surveyManager) || void 0 === t3 || null === (i4 = t3.clearInMemoryInProgressSurveyState) || void 0 === i4 || i4.call(t3);
    try {
      var e2;
      null === (e2 = this._surveyEventReceiver) || void 0 === e2 || e2.reset(), localStorage.removeItem("lastSeenSurveyDate");
      const t4 = [];
      for (let i5 = 0; i5 < localStorage.length; i5++) {
        const e3 = localStorage.key(i5);
        ((null == e3 ? void 0 : e3.startsWith("seenSurvey_")) || (null == e3 ? void 0 : e3.startsWith("inProgressSurvey_"))) && t4.push(e3);
      }
      t4.forEach((t5) => localStorage.removeItem(t5));
    } catch (t4) {
    }
    this.cu();
  }
  loadIfEnabled() {
    if (this.mo || !this.Xa) return;
    const t3 = this.Y;
    if (this._surveyManager) return;
    if (this.nu) return void lu.info("Already initializing surveys, skipping...");
    if (t3.disableSurveys) return void lu.info(Kd);
    if (t3.cookielessMode && this.Xa.isOptedOut) return void lu.info("Not loading surveys in cookieless mode without consent.");
    const i4 = this.iu.getExtensions();
    if (!i4) return void this.gu("PostHog Extensions not found.");
    if (O(this.hu) && !t3.advancedEnableSurveys) return;
    const e2 = this.hu || t3.advancedEnableSurveys;
    this.nu = true, this.su = false;
    try {
      const t4 = i4.generateSurveys;
      if (t4) return this.mu(t4, e2), void (this.nu = false);
      const s2 = i4.loadExternalDependency;
      if (!s2) return this.gu(xn), void (this.nu = false);
      s2((t5) => {
        try {
          if (this.mo) return;
          const i5 = this.iu.getExtensions();
          t5 || !(null == i5 ? void 0 : i5.generateSurveys) ? this.gu("Could not load surveys script", t5) : this.mu(i5.generateSurveys, e2);
        } finally {
          this.nu = false;
        }
      });
    } catch (t4) {
      throw this.nu = false, this.gu("Error initializing surveys", t4), t4;
    }
  }
  mu(t3, i4) {
    var e2;
    if (this.mo) return;
    this._surveyManager = t3(i4), this._surveyEventReceiver = this.yu(this.Xa, this.cu);
    const s2 = null === (e2 = this.Xa) || void 0 === e2 ? void 0 : e2.kv.get(En);
    s2 && this.bu(s2), lu.info("Surveys loaded successfully"), this._u(), this.cu(), this.wu({ isLoaded: true });
  }
  yu(t3, i4) {
    return new Vd(t3, this, void 0, i4);
  }
  gu(t3, i4) {
    this.su = true, lu.error(t3, i4), this.cu({ isLoaded: false, error: t3 }), this.wu({ isLoaded: false, error: t3 });
  }
  onSurveysLoaded(t3) {
    return this.ru.push(t3), this._surveyManager && this.wu({ isLoaded: true }), () => {
      this.ru = this.ru.filter((i4) => i4 !== t3);
    };
  }
  getSurveys(t3, i4 = false) {
    if (this.mo) return;
    const e2 = this.Xa;
    if (!e2) return t3([], { isLoaded: false, error: Gd });
    if (this.Y.disableSurveys) return lu.info(Kd), t3([]);
    const s2 = e2.kv.get(En);
    if (s2 && !i4) return t3(s2, { isLoaded: true }), void (this.ku() && this.getSurveys(() => {
    }, true));
    if (this.lu) return void this.lu.then(({ surveys: i5, context: e3 }) => {
      this.mo || t3(i5, e3);
    }).catch((t4) => lu.error("Error in survey callback", t4));
    const n2 = e2.sendRequest("/api/surveys/", { method: "GET", query: { token: e2.projectToken }, sentAt: "query", timeoutMs: this.Y.requestTimeoutMs }).then((t4) => {
      try {
        return this.Su(e2, t4);
      } catch (t5) {
        return lu.error("Error processing surveys response", t5), this.Su(e2, { statusCode: 0, error: t5 });
      }
    }, (t4) => this.Su(e2, { statusCode: 0, error: t4 }));
    this.lu = n2;
    const r2 = () => {
      this.lu === n2 && (this.lu = null);
    };
    n2.then((i5) => {
      r2(), this.mo || (this.cu(i5.context), t3(i5.surveys, i5.context));
    }, r2).catch((t4) => lu.error("Error in survey callback", t4));
  }
  Su(t3, i4) {
    if (this.mo) return { surveys: [], context: { isLoaded: false, error: Gd } };
    const e2 = i4.statusCode;
    if (200 !== e2 || !i4.json) {
      const t4 = `Surveys API could not be loaded, status: ${e2}`;
      return 0 !== e2 ? lu.error(t4) : i4.error || lu.warn(t4), this.au = Date.now(), { surveys: [], context: { isLoaded: false, error: t4 } };
    }
    this.au = null;
    const s2 = i4.json.surveys || [];
    return t3.kv.set({ [En]: s2, [kn]: Date.now() }), this.bu(s2), { surveys: s2, context: { isLoaded: true } };
  }
  bu(t3) {
    const i4 = t3.filter((t4) => (function(t5) {
      return !(!t5.start_date || t5.end_date);
    })(t4) && (js(t4) || (function(t5) {
      var i5;
      return !!(null === (i5 = t5.conditions) || void 0 === i5 || null === (i5 = i5.actions) || void 0 === i5 || null === (i5 = i5.values) || void 0 === i5 ? void 0 : i5.length);
    })(t4)));
    this.xu(i4);
  }
  xu(t3) {
    var i4;
    null === (i4 = this._surveyEventReceiver) || void 0 === i4 || i4.replace(t3);
  }
  ku() {
    return this.$u() && !this.lu && !this.Cu();
  }
  $u() {
    var t3;
    const i4 = null === (t3 = this.Xa) || void 0 === t3 ? void 0 : t3.kv.get(kn);
    return M(i4) && Date.now() - i4 > 3e5;
  }
  Cu() {
    return M(this.au) && 3e5 > Date.now() - this.au;
  }
  markSurveyAsSeen(t3, i4) {
    var e2;
    const s2 = { id: t3, current_iteration: null !== (e2 = null == i4 ? void 0 : i4.iteration) && void 0 !== e2 ? e2 : null };
    au(s2);
    try {
      localStorage.setItem("lastSeenSurveyDate", (/* @__PURE__ */ new Date()).toISOString());
    } catch (t4) {
    }
    this.cu();
  }
  wu(t3) {
    for (const i4 of this.ru) {
      if (this.mo) return;
      try {
        t3.isLoaded ? this.getSurveys(i4) : i4([], t3);
      } catch (t4) {
        lu.error("Error in survey callback", t4);
      }
    }
  }
  getActiveMatchingSurveys(t3, i4 = false) {
    if (!A(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(t3, i4);
    lu.warn("init was not called");
  }
  onActiveMatchingSurveysChanged(t3) {
    var i4;
    if (this.mo) return () => {
    };
    const e2 = { callback: t3, active: true, revision: 0 };
    this.ou.push(e2), this._u();
    const s2 = null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.kv.get(En);
    return this.Y.disableSurveys || !this._surveyManager && this.su && !this.nu || !s2 && !A(this.au) && !this.lu ? this.du(e2, { isLoaded: false }) : this._surveyManager && this.du(e2), () => {
      var t4;
      e2.active = false, this.ou = this.ou.filter((t5) => t5 !== e2), 0 === this.ou.length && (null === (t4 = this.pu) || void 0 === t4 || t4.call(this), this.pu = void 0);
    };
  }
  _u() {
    var t3, i4, e2;
    this._surveyManager && this.ou.length > 0 && (null !== (t3 = this.pu) && void 0 !== t3 || (this.pu = null === (i4 = (e2 = this.iu).onMatchingConditionsChanged) || void 0 === i4 ? void 0 : i4.call(e2, this.cu)));
  }
  du(t3, i4) {
    if (this.mo || !t3.active) return;
    const e2 = ++t3.revision, s2 = (s3) => {
      if (!this.mo && t3.active && e2 === t3.revision) try {
        const e3 = null != i4 ? i4 : { isLoaded: true }, n2 = JSON.stringify([s3, e3]);
        if (n2 === t3.lastResult) return;
        t3.lastResult = n2, t3.callback(s3, e3);
      } catch (t4) {
        lu.error("Error in active matching surveys callback", t4);
      }
    };
    try {
      i4 && !i4.isLoaded ? s2([]) : this.getActiveMatchingSurveys(s2);
    } catch (t4) {
      lu.error("Error in active matching surveys callback", t4);
    }
  }
  Tu(t3) {
    let i4 = null;
    return this.getSurveys((e2) => {
      var s2;
      i4 = null !== (s2 = e2.find((i5) => i5.id === t3)) && void 0 !== s2 ? s2 : null;
    }), i4;
  }
  Mu(t3) {
    if (A(this._surveyManager)) return { eligible: false, reason: Gd };
    const i4 = "string" == typeof t3 ? this.Tu(t3) : t3;
    return i4 ? this._surveyManager.checkSurveyEligibility(i4) : { eligible: false, reason: "Survey not found" };
  }
  Iu(t3) {
    var i4;
    if (!(null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.canCapture)) return { eligible: false, reason: "PostHog is not capturing, so a survey response cannot be recorded" };
    if (A(this._surveyManager)) return { eligible: false, reason: Gd };
    const e2 = "string" == typeof t3 ? this.Tu(t3) : t3;
    return e2 ? this._surveyManager.checkSurveyRenderability(e2) : { eligible: false, reason: "Survey not found" };
  }
  canRenderSurvey(t3) {
    if (A(this._surveyManager)) return lu.warn("init was not called"), { visible: false, disabledReason: Gd };
    const i4 = this.Iu(t3);
    return { visible: i4.eligible, disabledReason: i4.reason };
  }
  canRenderSurveyAsync(t3, i4) {
    return A(this._surveyManager) ? (lu.warn("init was not called"), Promise.resolve({ visible: false, disabledReason: Gd })) : new Promise((e2) => {
      this.getSurveys((i5) => {
        var s2;
        const n2 = null !== (s2 = i5.find((i6) => i6.id === t3)) && void 0 !== s2 ? s2 : null;
        if (n2) {
          const t4 = this.Iu(n2);
          e2({ visible: t4.eligible, disabledReason: t4.reason });
        } else e2({ visible: false, disabledReason: "Survey not found" });
      }, i4);
    });
  }
  renderSurvey(t3, i4, e2) {
    var s2, n2, r2;
    if (!(null === (s2 = this.Xa) || void 0 === s2 ? void 0 : s2.canCapture)) return;
    if (A(this._surveyManager)) return void lu.warn("init was not called");
    const o2 = "string" == typeof t3 ? this.Tu(t3) : t3;
    if (!(null == o2 ? void 0 : o2.id)) return void lu.warn("Survey not found");
    if (!hu.includes(o2.type)) return void lu.warn(`Surveys of type ${o2.type} cannot be rendered in the app`);
    const l2 = null === (n2 = typeof document > "u" ? void 0 : document) || void 0 === n2 ? void 0 : n2.querySelector(i4);
    if (l2) {
      if (null === (r2 = o2.appearance) || void 0 === r2 ? void 0 : r2.surveyPopupDelaySeconds) {
        lu.info(`Rendering survey ${o2.id} with delay of ${o2.appearance.surveyPopupDelaySeconds} seconds`);
        const t4 = setTimeout(() => {
          var i5, s3, n3;
          this.uu.delete(t4), !this.mo && (null === (i5 = this.Xa) || void 0 === i5 ? void 0 : i5.canCapture) && (lu.info(`Rendering survey ${o2.id} with delay of ${null === (s3 = o2.appearance) || void 0 === s3 ? void 0 : s3.surveyPopupDelaySeconds} seconds`), null === (n3 = this._surveyManager) || void 0 === n3 || n3.renderSurvey(o2, l2, e2), lu.info(`Survey ${o2.id} rendered`));
        }, 1e3 * o2.appearance.surveyPopupDelaySeconds);
        return void this.uu.add(t4);
      }
      this._surveyManager.renderSurvey(o2, l2, e2);
    } else lu.warn("Survey element not found");
  }
  displaySurvey(t3, i4) {
    var e2, s2;
    if (!(null === (e2 = this.Xa) || void 0 === e2 ? void 0 : e2.canCapture)) return;
    if (A(this._surveyManager)) return void lu.warn("init was not called");
    const n2 = this.Tu(t3);
    if (!n2) return void lu.warn("Survey not found");
    let r2 = n2;
    if ((null === (s2 = n2.appearance) || void 0 === s2 ? void 0 : s2.surveyPopupDelaySeconds) && i4.ignoreDelay && (r2 = Ci(Ci({}, n2), {}, { appearance: Ci(Ci({}, n2.appearance), {}, { surveyPopupDelaySeconds: 0 }) })), i4.displayType !== Ra.Popover && i4.initialResponses && lu.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), false === i4.ignoreConditions) {
      const t4 = this.Mu(n2);
      if (!t4.eligible) return void lu.warn("Survey is not eligible to be displayed: ", t4.reason);
    }
    i4.displayType !== Ra.Inline ? this._surveyManager.handlePopoverSurvey(r2, i4) : this.renderSurvey(r2, i4.selector, i4.properties);
  }
  cancelPendingSurvey(t3) {
    A(this._surveyManager) ? lu.warn("init was not called") : this._surveyManager.cancelSurvey(t3);
  }
  handlePageUnload() {
    var t3, i4;
    null === (t3 = this._surveyManager) || void 0 === t3 || null === (i4 = t3.handlePageUnload) || void 0 === i4 || i4.call(t3);
  }
};
var Yd = class {
  constructor(t3) {
    this._instance = t3;
  }
  get() {
    var t3, i4, e2, s2;
    const n2 = null === (t3 = this._instance) || void 0 === t3 ? void 0 : t3.config;
    return { disableSurveys: !!(null == n2 ? void 0 : n2.disable_surveys), cookielessMode: !!(null == n2 ? void 0 : n2.cookieless_mode), advancedEnableSurveys: !!(null == n2 ? void 0 : n2.advanced_enable_surveys), requestTimeoutMs: null !== (i4 = null == n2 ? void 0 : n2.surveys_request_timeout_ms) && void 0 !== i4 ? i4 : 1e4, prefillFromUrl: !!(null == n2 || null === (e2 = n2.surveys) || void 0 === e2 ? void 0 : e2.prefillFromUrl), automaticDisplay: !(null == n2 ? void 0 : n2.disable_surveys_automatic_display), featureFlagEvaluation: !(null == n2 ? void 0 : n2.advanced_disable_feature_flags), overrideLanguage: null == n2 ? void 0 : n2.override_display_language, prepareStylesheet: null == n2 ? void 0 : n2.prepare_external_dependency_stylesheet, get_current_url: null == n2 ? void 0 : n2.get_current_url, uiHost: null === (s2 = this._instance) || void 0 === s2 || null === (s2 = s2.requestRouter) || void 0 === s2 ? void 0 : s2.endpointFor("ui", "") };
  }
  getExtensions() {
    const t3 = null == d ? void 0 : d.__PosthogExtensions__;
    if (!t3 || !this._instance) return;
    const i4 = this._instance, { generateSurveys: e2 } = t3, s2 = ns(i4);
    return { generateSurveys: e2 ? (t4) => e2(i4, t4) : void 0, loadExternalDependency: s2 ? (t4) => s2(i4, "surveys", t4) : void 0 };
  }
  onMatchingConditionsChanged(i4) {
    var e2, s2;
    const n2 = null === (e2 = this._instance) || void 0 === e2 ? void 0 : e2._addCaptureHook((t3) => {
      "$pageview" !== t3 && t3 !== Ca.SHOWN && t3 !== Ca.DISMISSED && t3 !== Ca.SENT || i4();
    }), r2 = () => i4();
    Er(t, "PHSurveyShown", r2);
    let o2 = false;
    const l2 = null === (s2 = this._instance) || void 0 === s2 ? void 0 : s2.onFeatureFlags(() => {
      o2 && i4();
    });
    return o2 = true, () => {
      o2 = false, null == n2 || n2(), null == l2 || l2(), null == t || t.removeEventListener("PHSurveyShown", r2);
    };
  }
};
var Qd = (() => (null == t ? void 0 : t.location) ? Wl(t.location.hash, "__posthog") || Wl(location.hash, "state") : null)();
var Xd = ts("[Toolbar]");
var Zd = ts("[FeatureFlags]");
var tc = ts("[FeatureFlags]", { debugEnabled: true });
var ic = `" failed. Feature flags didn't load in time.`;
var ec = [502, 504];
var sc = ["click", "keydown", "wheel", "touchstart", "pointerdown"];
var nc = "connection_error";
var rc = (t3, i4) => {
  const e2 = Object.keys(i4 || {}).filter((t4) => {
    var e3;
    return null == i4 || null === (e3 = i4[t4]) || void 0 === e3 ? void 0 : e3.failed;
  });
  if (!e2.length) return t3 || {};
  const s2 = Ci({}, t3);
  return e2.forEach((t4) => delete s2[t4]), s2;
};
var oc = (t3, i4) => {
  const e2 = Ci({}, t3);
  return i4.forEach((t4) => {
    var i5;
    (null === (i5 = e2[t4]) || void 0 === i5 ? void 0 : i5.failed) && delete e2[t4];
  }), e2;
};
var lc = (t3, i4) => !!(null == i4 ? void 0 : i4.partialResponse) || !!t3.errorsWhileComputingFlags;
var ac = (t3) => {
  const i4 = {};
  for (let e2 = 0; t3.length > e2; e2++) i4[t3[e2]] = true;
  return i4;
};
var hc = (t3) => {
  const i4 = {};
  for (const [e2, s2] of mr(t3 || {})) s2 && (i4[e2] = s2);
  return i4;
};
var uc = (t3, i4) => {
  const e2 = t3.flags;
  if (e2) {
    const i5 = Object.fromEntries(Object.keys(e2).filter((t4) => !e2[t4].failed).map((t4) => {
      var i6;
      return [t4, null !== (i6 = e2[t4].variant) && void 0 !== i6 ? i6 : e2[t4].enabled];
    })), s2 = Object.fromEntries(Object.keys(e2).filter((t4) => !e2[t4].failed && e2[t4].enabled).filter((t4) => {
      var i6;
      return !O(null === (i6 = e2[t4].metadata) || void 0 === i6 ? void 0 : i6.payload);
    }).map((t4) => {
      var i6;
      return [t4, null === (i6 = e2[t4].metadata) || void 0 === i6 ? void 0 : i6.payload];
    }));
    return Ci(Ci({}, t3), {}, { featureFlags: i5, featureFlagPayloads: s2 });
  }
  return t3.featureFlags && i4.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), t3;
};
var dc = { version: 2 };
var cc = (t3, i4) => t3.distinctId === i4.distinctId && t3.sessionId === i4.sessionId && ((t4, i5) => {
  const e2 = Object.keys(t4);
  return e2.length === Object.keys(i5).length && e2.every((e3) => t4[e3] === i5[e3]);
})(t3.groups, i4.groups);
var vc = class {
  constructor(t3) {
    this.name = "featureFlags", this.Nf = false, this.featureFlagEventHandlers = [], this.$ = Zd, this.jf = {}, this.qf = {}, this.Bf = [], this.zf = /* @__PURE__ */ new Set(), this.Hf = /* @__PURE__ */ new Set(), this.Uf = false, this.Wf = false, this.Vf = 0, this.Gf = false, this.Qf = false, this.Jf = false, this.Zf = /* @__PURE__ */ new Map(), this.Kf = false, this.Yf = false, this.Xf = false, this.tp = 0, this.ep = false, this.np = false, this.sp = /* @__PURE__ */ new WeakMap(), this.rp = /* @__PURE__ */ new Map(), this.Mi = () => {
      const t4 = this.op();
      this.tp = 0, t4 && this.reloadFeatureFlags();
    }, this.lp = () => {
      var t4, i4;
      const e2 = this.ap, s2 = null !== (t4 = this.up) && void 0 !== t4 ? t4 : e2;
      O(e2) || O(s2) || this.Y.remoteRequestsDisabled || !this.cp || "hidden" === this.cp.visibilityState || Date.now() - (null !== (i4 = this.hp) && void 0 !== i4 ? i4 : 0) < s2 || (this.up = this.ep || !this.Y.idleRefreshBackoff ? e2 : Math.min(2 * s2, 36e5), this.ep = false, this.reloadFeatureFlags(), this.dp());
    }, this.vp = () => {
      this.ep && this.up === this.ap || this.fp();
    }, this.Ci = () => {
      var t4;
      "visible" === (null === (t4 = this.cp) || void 0 === t4 ? void 0 : t4.visibilityState) && this.fp();
    }, this.iu = t3;
  }
  get pp() {
    return dc;
  }
  get gp() {
  }
  mp() {
    this.yp(), this.Xa && this.bp();
  }
  setup(t3) {
    try {
      this._p = typeof window > "u" ? void 0 : window, this.cp = typeof document > "u" ? void 0 : document;
    } catch (t4) {
      this._p = void 0, this.cp = void 0;
    }
    return this.vu = t3, this.$ = t3.logger.createLogger("[FeatureFlags]"), Ed(t3.kv.initialize(), () => {
      this.vu === t3 && (this.vu = void 0, this.Xa = t3, this.wp(t3));
    });
  }
  wp(t3) {
    var i4;
    if (this.Xa === t3) return this._p && Er(this._p, "online", this.Mi), this.bp(), this.kp = t3.registerDynamicEventProperties(() => this.Sp() ? this.jf : this.qf), this.xp = null === (i4 = this.gp) || void 0 === i4 ? void 0 : i4.onCrossTabFeatureFlagChange(() => {
      this.$p(), this.yp(), this.Cp(), this.Tp();
    }), this.Cp(), this.initialize();
  }
  fp() {
    this.ep = true, this.up = this.ap, this.lp();
  }
  bp() {
    var t3;
    const i4 = this.Y.refreshIntervalMs, e2 = !this.Y.remoteRequestsDisabled && this.cp && !O(i4) && i4 > 0 ? i4 : void 0;
    this.Y.idleRefreshBackoff || (this.up = e2), e2 !== this.ap && (this.Mp(), O(e2) || (this.ap = e2, this.up = e2, this.dp(), (null === (t3 = this.cp) || void 0 === t3 ? void 0 : t3.addEventListener) && (Er(this.cp, bs, this.Ci), pr(sc, (t4) => {
      Er(this.cp, t4, this.vp, { capture: true });
    }))));
  }
  dp() {
    O(this.ap) || (O(this.Ip) || clearInterval(this.Ip), this.hp = Date.now(), this.Ip = setInterval(this.lp, this.ap));
  }
  Mp() {
    var t3, i4;
    O(this.Ip) || (clearInterval(this.Ip), this.Ip = void 0, null === (t3 = this.cp) || void 0 === t3 || null === (i4 = t3.removeEventListener) || void 0 === i4 || i4.call(t3, "visibilitychange", this.Ci), pr(sc, (t4) => {
      var i5, e2;
      null === (i5 = this.cp) || void 0 === i5 || null === (e2 = i5.removeEventListener) || void 0 === e2 || e2.call(i5, t4, this.vp, { capture: true });
    })), this.ap = void 0, this.up = void 0, this.ep = false, this.hp = void 0;
  }
  destroy() {
    this.Ep();
  }
  dispose() {
    this.Ep();
  }
  Ep() {
    var t3, i4, e2;
    this.Mp(), this.Vf++, this.Qf = false, this.vu = void 0, this.Ap(this.zf, "cancelled"), this.Ap(this.Hf, "cancelled"), this.Xa && (this.Rp(), null === (t3 = this.kp) || void 0 === t3 || t3.dispose(), this.kp = void 0, null === (i4 = this.xp) || void 0 === i4 || i4.call(this), this.xp = void 0, this.Bf = [], null === (e2 = this._p) || void 0 === e2 || e2.removeEventListener("online", this.Mi), this.Xa = void 0);
  }
  get Y() {
    return this.iu.get();
  }
  Op(t3) {
    var i4;
    return this.Pp && t3 in this.Pp ? this.Pp[t3] : null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.kv.get(t3);
  }
  $p() {
    return !!this.Pp && (this.Pp = void 0, true);
  }
  Fp() {
    var t3;
    return !O(null === (t3 = this.Xa) || void 0 === t3 ? void 0 : t3.kv.get("$enabled_feature_flags")) && this.$p();
  }
  Te(t3) {
    this.Dp(() => {
      var i4;
      return null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.kv.set(t3);
    });
  }
  Lp(t3, i4, e2) {
    if (!this.gp || !t3.$enabled_feature_flags) return;
    const s2 = this.Op("$enabled_feature_flags") || {}, n2 = t3.$enabled_feature_flags || {}, r2 = i4.flags || i4.featureFlags, o2 = i4.flags ? Object.entries(i4.flags).filter(([, t4]) => !(null == t4 ? void 0 : t4.failed)).map(([t4]) => t4) : [], l2 = !!i4.errorsWhileComputingFlags && !!i4.flags, a2 = l2 || e2 && i4.flags ? o2 : e2 && !x(r2) ? Object.keys(r2 || {}) : Array.from(/* @__PURE__ */ new Set([...Object.keys(s2), ...Object.keys(n2)])), h2 = this.Op("$feature_flag_payloads") || {}, u2 = t3.$feature_flag_payloads || {}, d2 = l2 || e2 ? a2 : Array.from(/* @__PURE__ */ new Set([...Object.keys(h2), ...Object.keys(u2)])), c2 = !l2 && !e2, v2 = !!c2 || a2, f2 = !!c2 || d2, p2 = { [os]: v2, [cs]: v2, [gs]: f2 };
    t3.$feature_flag_details && (p2[ls] = v2);
    for (const i5 of [us, hs, ds]) O(t3[i5]) || (p2[i5] = true);
    this.gp.markCrossTabFeatureFlagChanges(p2);
  }
  Ae(t3) {
    this.Dp(() => {
      var i4;
      return null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.kv.remove(t3);
    });
  }
  Dp(t3) {
    try {
      t3();
    } catch (t4) {
      this.$.error("Failed to update feature flag persistence", t4);
    }
  }
  Cp() {
    const t3 = {}, i4 = this.Op(ls);
    for (const i5 of [us, ms]) {
      const e3 = this.Op(i5);
      O(e3) || (t3[i5] = e3);
    }
    const e2 = this.Op(os);
    e2 && (t3[os] = e2.filter((t4) => {
      var e3;
      return !(null == i4 || null === (e3 = i4[t4]) || void 0 === e3 ? void 0 : e3.failed);
    }));
    const s2 = this.Op(gs);
    s2 && (t3[gs] = rc(s2, i4)), this.jf = t3;
    const n2 = Ci({}, t3), r2 = rc(this.Op(cs), i4);
    if (r2) for (const [t4, i5] of Object.entries(r2)) n2[`$feature/${t4}`] = i5;
    this.qf = n2;
  }
  Sp() {
    const t3 = this.Y.cacheTtlMs;
    if (!t3 || 0 >= t3) return false;
    const i4 = this.Op(hs);
    return "number" != typeof i4 || Date.now() - i4 > t3;
  }
  yp() {
    this.Sp() || (this.Xf = false);
  }
  Np() {
    return this.Sp() ? (this.Xf || this.Wf || this.Jf || (this.Xf = true, this.$.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), true) : (this.Xf = false, false);
  }
  jp() {
    const t3 = this.Y.evaluationContexts;
    return (null == t3 ? void 0 : t3.length) ? t3.filter((t4) => {
      const i4 = t4 && "string" == typeof t4 && t4.trim().length > 0;
      return i4 || this.$.error("Invalid evaluation context found:", t4, "Expected non-empty string"), i4;
    }) : [];
  }
  qp() {
    const t3 = this.Y.flagKeys;
    if (!O(t3)) return t3.filter((t4) => {
      const i4 = t4 && "string" == typeof t4 && t4.trim().length > 0;
      return i4 || this.$.error("Invalid flag key found:", t4, "Expected non-empty string"), i4;
    });
  }
  initialize() {
    var t3, i4;
    const e2 = this.Y, s2 = null !== (t3 = null === (i4 = e2.bootstrap) || void 0 === i4 ? void 0 : i4.featureFlags) && void 0 !== t3 ? t3 : {};
    if (Object.keys(s2).length) {
      var n2, r2;
      const t4 = null !== (n2 = null === (r2 = e2.bootstrap) || void 0 === r2 ? void 0 : r2.featureFlagPayloads) && void 0 !== n2 ? n2 : {}, i5 = Object.keys(s2).filter((t5) => !O(s2[t5])).reduce((t5, i6) => (t5[i6] = s2[i6], t5), {}), o2 = Object.keys(t4).filter((t5) => i5[t5]).reduce((i6, s3) => (i6[s3] = e2.encodeBootstrapPayloads ? JSON.stringify(t4[s3]) : t4[s3], i6), {});
      return this.Bp({ featureFlags: i5, featureFlagPayloads: o2 }, void 0, { persist: false });
    }
  }
  updateFlags(t3, i4, e2) {
    const s2 = (null == e2 ? void 0 : e2.merge) ? rc(this.Op(cs), this.Op(ls)) : {}, n2 = (null == e2 ? void 0 : e2.merge) ? rc(this.Op(gs), this.Op(ls)) : {}, r2 = Ci(Ci({}, s2), t3), o2 = Ci(Ci({}, n2), i4), l2 = {};
    for (const [t4, i5] of Object.entries(r2)) l2[t4] = { key: t4, enabled: $e(i5), variant: Se(i5), reason: void 0, metadata: O(null == o2 ? void 0 : o2[t4]) ? void 0 : { id: 0, version: void 0, description: void 0, payload: o2[t4] } };
    this.Bp({ flags: l2 });
  }
  get hasLoadedFlags() {
    return this.Uf;
  }
  getFlags() {
    return Object.keys(this.getFlagVariants());
  }
  getFlagsWithDetails() {
    const t3 = this.zp(), i4 = this.pp.publicDetail;
    return i4 ? Object.fromEntries(Object.entries(t3).map(([t4, e2]) => [t4, i4(e2)])) : t3;
  }
  zp() {
    const t3 = this.Op(ls), i4 = this.Op(ms), e2 = this.Op(ys);
    if (!e2 && !i4) return t3 || {};
    const s2 = gr({}, t3 || {}), n2 = [.../* @__PURE__ */ new Set([...Object.keys(e2 || {}), ...Object.keys(i4 || {})])];
    for (const t4 of n2) {
      var r2, o2;
      const n3 = s2[t4], l2 = null == i4 ? void 0 : i4[t4], a2 = O(l2) ? null !== (r2 = null == n3 ? void 0 : n3.enabled) && void 0 !== r2 && r2 : !!l2, h2 = O(l2) ? null == n3 ? void 0 : n3.variant : "string" == typeof l2 ? l2 : void 0, u2 = null == e2 ? void 0 : e2[t4], d2 = Ci(Ci({}, n3), {}, { enabled: a2, variant: a2 ? null != h2 ? h2 : null == n3 ? void 0 : n3.variant : void 0 });
      a2 !== (null == n3 ? void 0 : n3.enabled) && (d2.original_enabled = null == n3 ? void 0 : n3.enabled), h2 !== (null == n3 ? void 0 : n3.variant) && (d2.original_variant = null == n3 ? void 0 : n3.variant), u2 && (d2.metadata = Ci(Ci({}, null == n3 ? void 0 : n3.metadata), {}, { payload: u2, original_payload: null == n3 || null === (o2 = n3.metadata) || void 0 === o2 ? void 0 : o2.payload })), s2[t4] = d2;
    }
    return this.Nf || (this.$.warn(" Overriding feature flag details!", { flagDetails: t3, overriddenPayloads: e2, finalDetails: s2 }), this.Nf = true), s2;
  }
  getAllFeatureFlags() {
    const t3 = this.getFlagVariants(), i4 = this.getFlagPayloads();
    return Object.keys(t3).map((e2) => {
      const s2 = t3[e2];
      return { key: e2, enabled: $e(s2), variant: Se(s2), payload: we(i4[e2]) };
    });
  }
  getFlagVariants() {
    const t3 = rc(this.Op(cs), this.Op(ls)), i4 = this.Op(ms);
    if (!i4) return t3 || {};
    const e2 = gr({}, t3 || {}), s2 = Object.keys(i4);
    for (let t4 = 0; s2.length > t4; t4++) e2[s2[t4]] = i4[s2[t4]];
    return this.Nf || (this.$.warn(" Overriding feature flags!", { enabledFlags: t3, overriddenFlags: i4, finalFlags: e2 }), this.Nf = true), e2;
  }
  getFlagPayloads() {
    const t3 = rc(this.Op(gs), this.Op(ls)), i4 = this.Op(ys);
    if (!i4) return t3 || {};
    const e2 = gr({}, t3 || {}), s2 = Object.keys(i4);
    for (let t4 = 0; s2.length > t4; t4++) e2[s2[t4]] = i4[s2[t4]];
    return this.Nf || (this.$.warn(" Overriding feature flag payloads!", { flagPayloads: t3, overriddenPayloads: i4, finalPayloads: e2 }), this.Nf = true), e2;
  }
  reloadFeatureFlags() {
    this.Gf || this.Y.featureFlagsDisabled || this.op() || (this.Jf && this.$.warn("reloadFeatureFlags() was called inside an onFeatureFlags callback. This callback also runs when flags change in other tabs, so this can cause a request loop."), this.Wf && (this.Qf = true), this.Hp || (this.Hp = setTimeout(() => {
      this.Up();
    }, 5), this.Bf.slice().forEach((t3) => {
      try {
        t3();
      } catch (t4) {
        this.$.error("Error while running feature flags reloading callback", t4);
      }
    })));
  }
  reloadFeatureFlagsAsync() {
    return !this.Xa || this.Gf || this.Y.featureFlagsDisabled || this.Y.remoteRequestsDisabled || this.op() ? Promise.resolve({ status: "skipped" }) : new Promise((t3) => {
      this.zf.add(t3), this.reloadFeatureFlags();
    });
  }
  Ap(t3, i4) {
    t3.forEach((t4) => t4({ status: i4 })), t3.clear();
  }
  Rp() {
    clearTimeout(this.Hp), this.Hp = void 0;
  }
  onReloading(t3) {
    return this.Bf.push(t3), () => {
      this.Bf = this.Bf.filter((i4) => i4 !== t3);
    };
  }
  ensureFlagsLoaded() {
    this.Uf || this.Wf || this.Hp || this.reloadFeatureFlags();
  }
  setAnonymousDistinctId(t3) {
    this.$anon_distinct_id = t3;
  }
  setReloadingPaused(t3) {
    this.Gf = t3;
  }
  resetFlagCallReported() {
    this.Ae(ps), this.Zf = /* @__PURE__ */ new Map(), this.rp = /* @__PURE__ */ new Map();
  }
  sendFlagCallsPendingCapture() {
    var t3;
    if (0 !== this.Zf.size && !this.Kf && (null === (t3 = this.Xa) || void 0 === t3 ? void 0 : t3.canCapture) && !this.Xa.isRateLimited) {
      this.Kf = true;
      try {
        const t4 = this.getFlagVariants();
        for (const e2 of Array.from(this.Zf.keys())) {
          var i4;
          const s2 = this.Zf.get(e2);
          if (!s2) continue;
          const n2 = null === (i4 = this.Wp(e2, t4[e2])) || void 0 === i4 ? void 0 : i4.calledKey;
          if (s2.value !== String(t4[e2]) || s2.calledKey && s2.calledKey !== n2 || !cc(s2.context, this.Vp())) this.Zf.delete(e2);
          else if (this.getFeatureFlagResult(e2), this.Zf.has(e2)) break;
        }
      } finally {
        this.Kf = false;
      }
    }
  }
  Up(t3) {
    var i4;
    this.Rp();
    const e2 = this.Xa;
    if (!e2 || this.Y.remoteRequestsDisabled || this.op()) return void this.Ap(this.zf, "skipped");
    if (this.Wf) return void (this.Qf = true);
    const s2 = { token: e2.projectToken, distinct_id: e2.distinctId, groups: e2.groups, $anon_distinct_id: this.$anon_distinct_id, person_properties: Ci(Ci(Ci({}, e2.initialPersonProperties), this.Op("$stored_person_properties") || {}), {}, { $lib: e2.library.name, $lib_version: e2.library.version }), group_properties: this.Op(vs), timezone: Fl() };
    O(e2.deviceId) || (s2.$device_id = e2.deviceId), ((null == t3 ? void 0 : t3.disableFlags) || this.Y.featureFlagsDisabled) && (s2.disable_flags = true);
    const n2 = this.jp();
    n2.length && (s2.evaluation_contexts = n2);
    const r2 = this.qp();
    O(r2) || (s2.flag_keys = r2);
    const o2 = this.Y.onlyEvaluateSurveyFeatureFlags, l2 = `/flags/?v=${this.pp.version}${o2 ? "&only_evaluate_survey_feature_flags=true" : ""}`, a2 = this.Vf, h2 = this.zf;
    this.zf = /* @__PURE__ */ new Set(), this.Hf = h2, this.Wf = true;
    const u2 = () => {
      this.Qf && (this.Qf = false, this.Up());
    }, d2 = (t4) => {
      var i5;
      const e3 = this.Gp(t4.json), n3 = 200 !== t4.statusCode;
      if (this.Wf = false, a2 !== this.Vf) return void u2();
      if (this.Qp(t4.statusCode), n3 || this.Qf || (this.$anon_distinct_id = void 0), s2.disable_flags && !this.Qf) return void this.Ap(h2, "skipped");
      this.Yf = !n3;
      const r3 = [];
      t4.error ? r3.push(t4.error instanceof Error && "AbortError" === t4.error.name ? "timeout" : t4.error instanceof Error ? nc : "unknown_error") : 200 !== t4.statusCode && r3.push(`api_error_${t4.statusCode}`), e3.errorsWhileComputingFlags && r3.push("errors_while_computing_flags");
      const l3 = !!(null === (i5 = e3.quotaLimited) || void 0 === i5 ? void 0 : i5.includes("feature_flags"));
      l3 && r3.push("quota_limited"), this.Te({ [as]: r3 }), l3 ? this.$.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : s2.disable_flags || this.Bp(e3, n3, { partialResponse: o2 }), this.Ap(h2, s2.disable_flags ? "skipped" : r3.length || !e3.flags && !e3.featureFlags ? "error" : "loaded"), u2();
    }, c2 = (t4) => {
      this.Wf = false, a2 === this.Vf ? (this.Te({ [as]: [nc] }), this.$.error("Feature flag request failed", t4), this.Fp() && this.Tp(true), this.Ap(h2, "error"), u2()) : u2();
    };
    let v2 = null !== (i4 = this.Y.requestMaxRetries) && void 0 !== i4 ? i4 : 1;
    const f2 = () => v2 > 0 && a2 === this.Vf, p2 = () => {
      if (a2 !== this.Vf || !this.Xa || this.Y.remoteRequestsDisabled) return this.Wf = false, this.Ap(h2, "skipped"), void u2();
      try {
        e2.sendRequest(l2, { target: "flags", method: "POST", body: s2, compression: this.Y.compression, sentAt: "body", timeoutMs: this.Y.requestTimeoutMs }).then((t4) => {
          if (((t5) => ec.includes(t5.statusCode) || ((t6) => 0 === t6.statusCode && t6.error instanceof Error && "AbortError" === t6.error.name)(t5))(t4) && f2()) return v2--, void setTimeout(p2, 500);
          d2(t4);
        }).catch(c2);
      } catch (t4) {
        c2(t4);
      }
    };
    p2();
  }
  Gp(t3) {
    const i4 = null != t3 ? t3 : {}, e2 = this.pp.read;
    if (!e2) return i4;
    const { body: s2, withoutTypedValues: n2 } = e2(i4);
    return n2 && !this.np && (this.np = true, this.$.info("The /flags response has no typed flag values. Its flags are read as before.")), s2;
  }
  op() {
    return Ul(this.tp, 3);
  }
  Qp(t3) {
    this.tp = zl(t3, this.tp, 3, () => this.$.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes."));
  }
  Jp(t3) {
    var i4;
    return !this.Uf && !this.getFlags().length && !(null === (i4 = this.getFeatureFlagDetails(t3)) || void 0 === i4 ? void 0 : i4.failed);
  }
  getFeatureFlag(t3, i4 = {}) {
    var e2;
    if (i4.fresh && !this.Yf) return;
    if (this.Jp(t3)) return void this.$.warn('getFeatureFlag for key "' + t3 + ic);
    if (this.Np()) return;
    const s2 = this.getFeatureFlagResult(t3, i4);
    return null !== (e2 = null == s2 ? void 0 : s2.variant) && void 0 !== e2 ? e2 : null == s2 ? void 0 : s2.enabled;
  }
  getFeatureFlagDetails(t3) {
    const i4 = this.zp()[t3], e2 = this.pp.publicDetail;
    return i4 && e2 ? e2(i4) : i4;
  }
  getFeatureFlagPayload(t3) {
    const i4 = this.getFeatureFlagResult(t3, { send_event: false });
    return null == i4 ? void 0 : i4.payload;
  }
  getFeatureFlagResult(t3, i4 = {}) {
    var e2;
    if (i4.fresh && !this.Yf) return;
    if (this.Jp(t3)) return void this.$.warn('getFeatureFlagResult for key "' + t3 + ic);
    if (this.Np()) return;
    const s2 = null === (e2 = this.Op("$feature_flag_details")) || void 0 === e2 || null === (e2 = e2[t3]) || void 0 === e2 ? void 0 : e2.failed, n2 = s2 ? void 0 : this.Op(cs), r2 = s2 ? void 0 : this.Op(gs), o2 = this.Op(ms), l2 = !!o2 && {}.hasOwnProperty.call(o2, t3), a2 = l2 || !!n2 && t3 in n2, h2 = l2 ? o2[t3] : null == n2 ? void 0 : n2[t3], u2 = this.Op(ys), d2 = u2 && {}.hasOwnProperty.call(u2, t3) ? u2[t3] : null == r2 ? void 0 : r2[t3], c2 = String(h2), v2 = this.Op("$feature_flag_request_id") || void 0, f2 = this.Op("$feature_flag_evaluated_at") || void 0;
    let p2, _2 = this.Op("$flag_call_reported") || {};
    if (this.Y.deduplicateCallsPerSession) {
      var g2;
      const t4 = null === (g2 = this.Xa) || void 0 === g2 || null === (g2 = g2.session) || void 0 === g2 ? void 0 : g2.sessionId, i5 = this.Op(_s);
      t4 && t4 !== i5 && (_2 = {}, p2 = t4);
    }
    if (!i4.send_event && "send_event" in i4) p2 && this.Te({ [ps]: _2, [_s]: p2 });
    else {
      var m2, y2, b2, w2;
      const i5 = !(null === (m2 = this.Xa) || void 0 === m2 ? void 0 : m2.canCapture), e3 = !i5 && !(null === (y2 = this.Xa) || void 0 === y2 ? void 0 : y2.isRateLimited), s3 = this.Wp(t3, h2), n3 = s3 ? s3.calledKey : c2, r3 = null == s3 ? void 0 : s3.exposureKey, o3 = () => this.Zp(t3, c2, null == s3 ? void 0 : s3.calledKey);
      var S2, E2;
      e3 ? this.Zf.delete(t3) : (i5 && Object.keys(_2).length > 0 && (_2 = {}, this.Te({ [ps]: _2 })), (!(null === (S2 = _2[t3]) || void 0 === S2 ? void 0 : S2.includes(n3)) || r3 && !(null === (E2 = _2[t3]) || void 0 === E2 ? void 0 : E2.includes(r3))) && o3());
      const l3 = !(null === (b2 = _2[t3]) || void 0 === b2 ? void 0 : b2.includes(n3)), a3 = !!r3 && !(null === (w2 = _2[t3]) || void 0 === w2 ? void 0 : w2.includes(r3));
      if (e3 && s3 && (l3 || a3)) {
        p2 && this.Te({ [ps]: _2, [_s]: p2 });
        const i6 = s3.build(this.Kp(t3, h2, d2, v2, f2)), e4 = l3 ? this.Yp(t3, n3, i6.called, o3) : void 0;
        a3 && i6.exposure && this.Yp(t3, r3, i6.exposure, o3, e4);
      } else if (e3 && l3) {
        x(_2[t3]) ? _2[t3].push(c2) : _2[t3] = [c2], this.Te(Ci({ [ps]: _2 }, p2 ? { [_s]: p2 } : {}));
        const i6 = this.Kp(t3, h2, d2, v2, f2);
        this.Xp(i6) || (this.tg(t3, c2), o3());
      } else p2 && this.Te({ [ps]: _2, [_s]: p2 });
    }
    return a2 ? { key: t3, enabled: !!h2, variant: "string" == typeof h2 ? h2 : void 0, payload: we(d2) } : void 0;
  }
  Kp(t3, i4, e2, s2, n2) {
    var r2, o2, l2, a2, h2, u2, d2, c2, v2, f2, p2, _2, g2;
    const m2 = this.zp()[t3], y2 = [...null !== (r2 = this.Op("$feature_flag_errors")) && void 0 !== r2 ? r2 : []];
    O(i4) && y2.push((null == m2 ? void 0 : m2.failed) ? "evaluation_failed" : "flag_missing");
    const b2 = { $feature_flag: t3, $feature_flag_response: i4, $feature_flag_payload: null != e2 ? e2 : null, $feature_flag_request_id: s2, $feature_flag_evaluated_at: n2, $feature_flag_bootstrapped_response: null !== (o2 = null === (l2 = this.Y.bootstrap) || void 0 === l2 || null === (l2 = l2.featureFlags) || void 0 === l2 ? void 0 : l2[t3]) && void 0 !== o2 ? o2 : null, $feature_flag_bootstrapped_payload: null !== (a2 = null === (h2 = this.Y.bootstrap) || void 0 === h2 || null === (h2 = h2.featureFlagPayloads) || void 0 === h2 ? void 0 : h2[t3]) && void 0 !== a2 ? a2 : null, $used_bootstrap_value: !this.Yf };
    O(null == m2 || null === (u2 = m2.metadata) || void 0 === u2 ? void 0 : u2.has_experiment) || (b2.$feature_flag_has_experiment = m2.metadata.has_experiment), O(null == m2 || null === (d2 = m2.metadata) || void 0 === d2 ? void 0 : d2.version) || (b2.$feature_flag_version = m2.metadata.version);
    const w2 = null !== (c2 = null == m2 || null === (v2 = m2.reason) || void 0 === v2 ? void 0 : v2.description) && void 0 !== c2 ? c2 : null == m2 || null === (f2 = m2.reason) || void 0 === f2 ? void 0 : f2.code;
    return w2 && (b2.$feature_flag_reason = w2), (null == m2 || null === (p2 = m2.metadata) || void 0 === p2 ? void 0 : p2.id) && (b2.$feature_flag_id = m2.metadata.id), O(null == m2 ? void 0 : m2.original_variant) && O(null == m2 ? void 0 : m2.original_enabled) || (b2.$feature_flag_original_response = O(m2.original_variant) ? m2.original_enabled : m2.original_variant), (null == m2 || null === (_2 = m2.metadata) || void 0 === _2 ? void 0 : _2.original_payload) && (b2.$feature_flag_original_payload = null == m2 || null === (g2 = m2.metadata) || void 0 === g2 ? void 0 : g2.original_payload), y2.length && (b2.$feature_flag_error = y2.join(",")), b2;
  }
  Wp(t3, i4) {
    var e2, s2, n2;
    const r2 = this.pp.flagEvents, o2 = this.Op(ms);
    if (!(!r2 || P(o2) && E.call(o2, t3))) return r2({ key: t3, response: i4, groups: null !== (e2 = null === (s2 = this.Xa) || void 0 === s2 ? void 0 : s2.groups) && void 0 !== e2 ? e2 : {}, record: null === (n2 = this.Op("$feature_flag_details")) || void 0 === n2 ? void 0 : n2[t3] });
  }
  Yp(t3, i4, e2, s2, n2) {
    var r2;
    const o2 = this.Op("$flag_call_reported") || {}, l2 = t3 + i4, a2 = this.rp.get(l2) || 0;
    if ((null === (r2 = o2[t3]) || void 0 === r2 ? void 0 : r2.includes(i4)) || a2 > 1) return;
    this.Te({ [ps]: Ci(Ci({}, o2), {}, { [t3]: [...o2[t3] || [], i4].slice(-10) }) });
    let h2, u2, d2 = false, c2 = false;
    this.sp.set(e2.properties, Ci(Ci({}, e2.capture), {}, { failed() {
      d2 = true;
    }, resolved: (t4) => (u2 = t4.$session_id, h2 = JSON.stringify([t4.distinct_id, t4.$groups, u2, t4.$process_person_profile]), c2 = !!n2 && h2 !== n2, !c2) }));
    let v2 = false;
    try {
      var f2, p2;
      v2 = false !== (null === (f2 = this.Xa) || void 0 === f2 ? void 0 : f2.capture(e2.event, e2.properties)) && !!(null === (p2 = this.Xa) || void 0 === p2 ? void 0 : p2.canCapture), v2 || s2();
    } catch (t4) {
      d2 = true, this.$.error("Failed to capture " + e2.event, t4);
    }
    d2 && this.rp.set(l2, a2 + 1);
    const _2 = v2 && !d2 && !c2;
    return _2 || this.tg(t3, i4), this.Y.deduplicateCallsPerSession && u2 && u2 !== this.Op("$flag_call_reported_session_id") && this.Te({ [ps]: _2 ? { [t3]: [i4] } : {}, [_s]: u2 }), h2;
  }
  flagEventCapture(t3) {
    return t3 ? this.sp.get(t3) : void 0;
  }
  Xp(t3) {
    try {
      var i4;
      return false !== (null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.capture("$feature_flag_called", t3));
    } catch (t4) {
      return this.$.error("Failed to capture feature flag call", t4), true;
    }
  }
  Zp(t3, i4, e2) {
    this.Zf.set(t3, { value: i4, calledKey: e2, context: this.Vp() });
  }
  Vp() {
    var t3, i4, e2;
    return { distinctId: null === (t3 = this.Xa) || void 0 === t3 ? void 0 : t3.distinctId, groups: Ci({}, null === (i4 = this.Xa) || void 0 === i4 ? void 0 : i4.groups), sessionId: this.Y.deduplicateCallsPerSession ? null === (e2 = this.Xa) || void 0 === e2 || null === (e2 = e2.session) || void 0 === e2 ? void 0 : e2.sessionId : void 0 };
  }
  tg(t3, i4) {
    const e2 = this.Op("$flag_call_reported") || {}, s2 = e2[t3];
    x(s2) && s2.includes(i4) && (e2[t3] = s2.filter((t4) => t4 !== i4), this.Te({ [ps]: e2 }));
  }
  getRemoteConfigPayload(t3, i4) {
    this.eg(t3, i4);
  }
  eg(t3, i4) {
    var e2 = this;
    return J(function* () {
      const s2 = e2.Xa;
      if (!s2) return;
      const n2 = { distinct_id: s2.distinctId, token: s2.projectToken, person_properties: { $lib: s2.library.name, $lib_version: s2.library.version } }, r2 = e2.jp();
      r2.length && (n2.evaluation_contexts = r2);
      const o2 = e2.qp();
      let l2;
      O(o2) || (n2.flag_keys = o2);
      try {
        const i5 = (yield s2.sendRequest("/flags/?v=2", { target: "flags", method: "POST", body: n2, compression: e2.Y.compression, sentAt: "body", timeoutMs: e2.Y.requestTimeoutMs })).json, r3 = i5 ? uc(i5, e2.$).featureFlagPayloads : void 0;
        l2 = r3 && E.call(r3, t3) ? we(r3[t3] || void 0) : void 0;
      } catch (t4) {
        return void e2.$.error("Remote config feature flag request failed", t4);
      }
      try {
        i4(l2);
      } catch (t4) {
        e2.$.error("Remote config feature flag callback failed", t4);
      }
    })();
  }
  isFeatureEnabled(t3, i4 = {}) {
    if (i4.fresh && !this.Yf) return i4.defaultValue;
    if (this.Jp(t3)) return this.$.warn('isFeatureEnabled for key "' + t3 + ic), i4.defaultValue;
    const e2 = this.getFeatureFlag(t3, i4);
    return O(e2) ? i4.defaultValue : !!e2;
  }
  addFeatureFlagsHandler(t3) {
    this.featureFlagEventHandlers.push(t3);
  }
  removeFeatureFlagsHandler(t3) {
    this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((i4) => i4 !== t3);
  }
  receivedFeatureFlags(t3, i4, e2) {
    this.Bp(t3, i4, e2);
  }
  Bp(t3, i4, e2) {
    if (!this.Xa) return;
    var s2, n2;
    this.Uf = true, false !== (null == e2 ? void 0 : e2.persist) && lc(t3, e2) && (null === (s2 = this.gp) || void 0 === s2 || null === (n2 = s2.reconcileFeatureFlagsBeforeMerge) || void 0 === n2 ? void 0 : n2.call(s2)) && this.$p();
    const r2 = this.getFlagVariants(), o2 = !t3.flags && x(t3.featureFlags), l2 = ((t4, i5 = {}, e3 = {}, s3 = {}, n3, r3 = Zd) => {
      const o3 = uc(t4, r3), l3 = o3.flags, a2 = o3.featureFlags, h2 = o3.featureFlagPayloads;
      if (!a2) return;
      const u2 = t4.requestId, d2 = t4.evaluatedAt;
      if (x(a2)) {
        r3.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
        const t5 = {};
        if (a2) for (let i6 = 0; a2.length > i6; i6++) t5[a2[i6]] = true;
        return { [os]: a2, [cs]: t5, [ls]: oc(s3, a2), [gs]: rc(e3, s3), [ds]: false };
      }
      let c2 = a2, v2 = h2, f2 = l3;
      if (lc(t4, n3)) {
        const t5 = (t6) => ({}).hasOwnProperty.call(i5, t6) && !O(i5[t6]), r4 = Object.keys(c2), o4 = v2 || {};
        c2 = Ci(Ci({}, i5), c2), v2 = Ci(Ci({}, e3), o4), ((null == n3 ? void 0 : n3.partialResponse) || l3) && r4.forEach((t6) => {
          t6 in o4 || null == v2 || delete v2[t6];
        }), f2 = l3 ? Ci(Ci({}, s3), Object.fromEntries(Object.entries(l3).filter(([i6, e4]) => !e4.failed || !t5(i6)))) : oc(s3, r4);
      }
      return Ci(Ci({ [os]: Object.keys(hc(c2)), [cs]: c2 || {}, [gs]: v2 || {}, [ls]: f2 || {}, [ds]: true === t4.minimalFlagCalledEvents }, u2 ? { [us]: u2 } : {}), d2 ? { [hs]: d2 } : {});
    })(t3, r2, o2 ? this.Op("$feature_flag_payloads") || {} : this.getFlagPayloads(), o2 ? this.Op("$feature_flag_details") || {} : this.zp(), e2, this.$);
    if (l2) if (false === (null == e2 ? void 0 : e2.persist)) {
      const t4 = !O(this.Xa.kv.get(cs));
      this.Pp = l2, t4 || this.Te(l2);
    } else this.$p(), this.Lp(l2, t3, !!(null == e2 ? void 0 : e2.partialResponse)), this.Te(l2);
    else i4 && this.Fp();
    i4 || this.Sp() || (this.Xf = false), this.Tp(i4);
  }
  override(t3, i4 = false) {
    this.$.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({ flags: t3, suppressWarning: i4 });
  }
  overrideFeatureFlags(t3) {
    this.ig(t3);
  }
  ig(t3) {
    if (this.Xa) {
      if (false === t3) return this.Ae([ms, ys]), this.Tp(), void tc.info("All overrides cleared");
      if (x(t3)) return this.Te({ [ms]: ac(t3) }), this.Tp(), void tc.info("Flag overrides set", { flags: t3 });
      if (t3 && "object" == typeof t3 && ("flags" in t3 || "payloads" in t3)) {
        var i4;
        const e2 = t3;
        this.Nf = Boolean(null !== (i4 = e2.suppressWarning) && void 0 !== i4 && i4);
        const s2 = {}, n2 = e2.flags, r2 = e2.payloads;
        return n2 && (s2[ms] = x(n2) ? ac(n2) : n2), r2 && (s2[ys] = r2), Object.keys(s2).length && this.Te(s2), false === n2 && false === r2 ? this.Ae([ms, ys]) : false === n2 ? this.Ae(ms) : false === r2 && this.Ae(ys), this.Tp(), false === n2 ? tc.info("Flag overrides cleared") : n2 && tc.info("Flag overrides set", { flags: n2 }), void (false === r2 ? tc.info("Payload overrides cleared") : r2 && tc.info("Payload overrides set", { payloads: r2 }));
      }
      if (t3 && "object" == typeof t3) return this.Te({ [ms]: t3 }), this.Tp(), void tc.info("Flag overrides set", { flags: t3 });
      this.$.warn("Invalid overrideOptions provided to overrideFeatureFlags", { overrideOptions: t3 });
    } else this.$.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready");
  }
  onFeatureFlags(t3) {
    if (this.addFeatureFlagsHandler(t3), this.Uf) {
      const { flags: i4, flagVariants: e2 } = this.ng();
      try {
        t3(i4, e2);
      } catch (t4) {
        this.$.error("Error while running feature flags callback", t4);
      }
    }
    return () => this.removeFeatureFlagsHandler(t3);
  }
  updateEarlyAccessFeatureEnrollment(t3, i4, e2) {
    var s2, n2;
    const r2 = (this.Op("$early_access_features") || []).find((i5) => i5.flagKey === t3), o2 = { [`$feature_enrollment/${t3}`]: i4 }, l2 = { $feature_flag: t3, $feature_enrollment: i4, $set: o2 };
    r2 && (l2.$early_access_feature_name = r2.name), e2 && (l2.$feature_enrollment_stage = e2);
    const a2 = Ci(Ci({}, this.getFlagVariants()), {}, { [t3]: i4 }), h2 = Ci({}, this.Op(ls)), u2 = null === (s2 = h2[t3]) || void 0 === s2 ? void 0 : s2.failed, d2 = Ci({}, this.Op(gs));
    u2 && (delete h2[t3], delete d2[t3]), null === (n2 = this.gp) || void 0 === n2 || n2.markCrossTabFeatureFlagChanges(Ci(Ci({ $active_feature_flags: [t3], $enabled_feature_flags: [t3] }, u2 ? { $feature_flag_details: [t3], $feature_flag_payloads: [t3] } : {}), {}, { $stored_person_properties: Object.keys(o2) })), this.Te(Ci(Ci({ [os]: Object.keys(hc(a2)), [cs]: a2 }, u2 ? { [ls]: h2, [gs]: d2 } : {}), {}, { [fs]: Ci(Ci({}, this.Op("$stored_person_properties") || {}), o2) })), this.Tp();
    try {
      var c2;
      null === (c2 = this.Xa) || void 0 === c2 || c2.capture("$feature_enrollment_update", l2);
    } catch (t4) {
      this.$.error("Failed to capture early access feature enrollment", t4);
    }
  }
  getEarlyAccessFeatures(t3, i4 = false, e2) {
    const s2 = this.Op(rs);
    !s2 || i4 ? this.sg(t3, e2) : t3(s2);
  }
  sg(t3, i4) {
    var e2 = this;
    return J(function* () {
      const s2 = e2.Xa;
      if (!s2) return;
      const n2 = i4 ? `&${i4.map((t4) => `stage=${t4}`).join("&")}` : "";
      let r2;
      try {
        const t4 = yield s2.sendRequest(`/api/early_access_features/?token=${s2.projectToken}${n2}`, { target: "api", method: "GET", sentAt: "query" });
        if (!t4.json) return;
        r2 = t4.json.earlyAccessFeatures, e2.Te({ [rs]: r2 });
      } catch (t4) {
        return void e2.$.error("Early access feature request failed", t4);
      }
      try {
        t3(r2);
      } catch (t4) {
        e2.$.error("Early access feature callback failed", t4);
      }
    })();
  }
  ng() {
    const t3 = this.getFlags(), i4 = this.getFlagVariants();
    return { flags: t3.filter((t4) => i4[t4]), flagVariants: Object.keys(i4).filter((t4) => i4[t4]).reduce((t4, e2) => (t4[e2] = i4[e2], t4), {}) };
  }
  Tp(t3) {
    this.Cp();
    const { flags: i4, flagVariants: e2 } = this.ng(), s2 = this.Jf;
    this.Jf = true, this.featureFlagEventHandlers.forEach((s3) => {
      try {
        s3(i4, e2, { errorsLoading: t3 });
      } catch (t4) {
        this.$.error("Error while running feature flags callback", t4);
      }
    }), this.Jf = s2;
  }
  setPersonPropertiesForFlags(t3, i4 = true) {
    this.rg(t3, i4);
  }
  rg(t3, i4 = true) {
    const e2 = this.Op("$stored_person_properties") || {}, s2 = (null == t3 ? void 0 : t3.$set) || ((null == t3 ? void 0 : t3.$set_once) ? {} : t3), n2 = null == t3 ? void 0 : t3.$set_once, r2 = {};
    if (n2) for (const t4 in n2) ({}).hasOwnProperty.call(n2, t4) && (t4 in e2 || (r2[t4] = n2[t4]));
    this.Te({ [fs]: Ci(Ci(Ci({}, e2), r2), s2) }), i4 && this.reloadFeatureFlags();
  }
  unsetPersonPropertiesForFlags(t3, i4 = true) {
    const e2 = Ci({}, this.Op("$stored_person_properties") || {});
    t3.forEach((t4) => {
      delete e2[t4];
    }), this.Te({ [fs]: e2 }), i4 && this.reloadFeatureFlags();
  }
  resetPersonPropertiesForFlags(t3 = true) {
    this.Ae(fs), t3 && this.reloadFeatureFlags();
  }
  setGroupPropertiesForFlags(t3, i4 = true) {
    const e2 = this.Op("$stored_group_properties") || {}, s2 = Ci({}, e2);
    for (const i5 of Object.keys(t3)) s2[i5] = Ci(Ci({}, e2[i5]), t3[i5]);
    this.Te({ [vs]: s2 }), i4 && this.reloadFeatureFlags();
  }
  resetGroupPropertiesForFlags(t3) {
    if (t3) {
      const i4 = this.Op("$stored_group_properties") || {};
      this.Te({ [vs]: Ci(Ci({}, i4), {}, { [t3]: {} }) });
    } else this.Ae(vs);
  }
  reset() {
    this.Vf++, this.Ap(this.zf, "cancelled"), this.Ap(this.Hf, "cancelled"), this.Qf = false, this.jf = {}, this.qf = {}, this.Pp = void 0, this.Uf = false, this.Gf = false, this.Yf = false, this.$anon_distinct_id = void 0, this.Rp(), this.Nf = false, this.tp = 0, this.Xf = false, this.Zf = /* @__PURE__ */ new Map(), this.rp = /* @__PURE__ */ new Map();
  }
};
var fc = (t3) => P(t3) && "value" in t3 ? t3 : void 0;
var pc = (t3) => R(t3) ? t3 : M(t3) || P(t3) || true === t3;
var _c = "$experiment_exposure";
var gc = "experiment_split";
var mc = "experiment";
var yc = { targeting_match: ["targeted_release", "percentage_rollout"], [gc]: [mc], rollout_miss: ["percentage_rollout", mc], experiment_paused: [mc], holdout: [mc] };
var bc = "$feature_flag_config_version";
var wc = "$feature_flag_reason_code";
var $c = "$feature_flag_rule_id";
var Sc = "$feature_flag_rule_type";
var Ec = "$feature_flag_variant_key";
var kc = "$feature_flag_experiment_id";
var xc = "$feature_flag_forced_variant";
var Tc = [bc, wc, $c, Sc, Ec];
var Pc = [...Tc, "$feature_flag_reason", xc, kc];
var Cc = [bc, wc, Sc, "$experiment_exposure_source", kc, xc];
var Oc = ["$feature_flag_id", "$feature_flag_version", "$feature_flag_request_id", "$feature_flag_evaluated_at"];
var Rc = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
var Ic = (t3) => R(t3) ? t3 : void 0;
var Fc = {};
var Ac = (t3) => M(t3) && t3 % 1 == 0;
var Mc = [["key", R], ["failed", D]];
var jc = [["code", R], ["condition_index", Ac], ["description", R]];
var Dc = [["id", Ac], ["version", Ac], ["description", R], ["has_experiment", D], ["config_version", Ac], ["rule_type", R], ["rule_id", R], ["variant_key", R], ["forced_variant", D], ["experiment_id", Ac]];
var Nc = (t3, i4) => {
  if (A(t3)) return;
  if (!P(t3)) throw Fc;
  const e2 = {};
  for (const [s2, n2] of i4) {
    const i5 = t3[s2];
    if (!A(i5)) {
      if (!n2(i5)) throw Fc;
      e2[s2] = i5;
    }
  }
  return e2;
};
var Lc = (t3, i4) => {
  const e2 = Nc(i4, Mc), s2 = null == i4 ? void 0 : i4.value;
  if (!e2 || !(F(s2) || D(s2) || R(s2) || P(s2) || M(s2) && isFinite(s2))) throw Fc;
  const n2 = i4.metadata, r2 = Nc(n2, Dc), o2 = true === e2.failed, l2 = o2 ? null : s2, a2 = M(l2) || P(l2), h2 = pc(l2);
  return { key: t3, enabled: false !== h2, variant: R(h2) ? h2 : null, value: l2, reason: Nc(i4.reason, jc), metadata: r2 || a2 ? Ci(Ci({}, r2), {}, { payload: o2 ? null : a2 ? JSON.stringify(l2) : null == n2 ? void 0 : n2.payload, experiment_id: void 0 }) : void 0, failed: o2 || void 0 };
};
var Bc = ["config_version", "rule_type", "rule_id", "variant_key", "forced_variant"];
var Uc = { version: 4, read(t3) {
  const i4 = P(t3) ? t3.flags : void 0;
  let e2 = false;
  if (!P(i4)) {
    const i5 = P(t3) ? t3.featureFlags : void 0;
    return { body: t3, withoutTypedValues: P(i5) && Object.keys(i5).length > 0 };
  }
  const s2 = Object.fromEntries(Object.keys(i4).map((t4) => {
    const s3 = i4[t4];
    if (P(s3) && !("value" in s3)) return e2 = true, [t4, s3];
    try {
      return [t4, Lc(t4, s3)];
    } catch (i5) {
      return [t4, { key: t4, enabled: false }];
    }
  }));
  return { body: Ci(Ci({}, t3), {}, { flags: s2 }), withoutTypedValues: e2 };
}, publicDetail(t3) {
  if (!fc(t3)) return t3;
  const i4 = Ci({}, t3);
  if (delete i4.value, P(i4.metadata)) {
    const t4 = i4.metadata = Ci({}, i4.metadata);
    for (const i5 of Bc) delete t4[i5];
  }
  return i4;
}, flagEvents(t3) {
  const { key: i4, response: e2, record: s2 } = t3, n2 = ((t4) => {
    var i5;
    const e3 = fc(t4), s3 = null == e3 ? void 0 : e3.metadata;
    if (!e3 || 2 !== (null == s3 ? void 0 : s3.config_version)) return;
    const n3 = Ic(null === (i5 = e3.reason) || void 0 === i5 ? void 0 : i5.code) || void 0;
    let r3, o3, l3;
    const a3 = n3 && E.call(yc, n3) ? yc[n3] : void 0, h3 = Ic(s3.rule_id), u3 = Ic(s3.rule_type);
    return !e3.failed && a3 && h3 && Rc.test(h3) && u3 && -1 !== a3.indexOf(u3) && (n3 !== gc ? (r3 = h3, o3 = u3) : R(s3.variant_key) && (r3 = h3, o3 = u3, l3 = s3.variant_key)), { reasonCode: n3, ruleId: r3, ruleType: o3, variantKey: l3 };
  })(s2), r2 = fc(s2);
  if (!n2 || !r2 || (r2.failed ? !O(e2) : pc(r2.value) !== e2)) return;
  const { reasonCode: o2, ruleId: l2, ruleType: a2, variantKey: h2 } = n2, u2 = Object.keys(t3.groups).sort().map((i5) => [i5, t3.groups[i5]]), d2 = { [bc]: 2 };
  o2 && (d2[wc] = o2), l2 && (d2[$c] = l2, d2[Sc] = a2);
  const c2 = R(h2);
  return c2 && (d2[Ec] = h2), { calledKey: JSON.stringify([e2, u2, 2, o2 || null, l2 || null, a2 || null, c2 ? h2 : null]), exposureKey: c2 ? JSON.stringify([_c, u2, 2, l2, h2]) : void 0, build(t4) {
    const s3 = Ci(Ci({}, t4), d2);
    delete s3.$feature_flag_reason;
    const n3 = { event: "$feature_flag_called", properties: s3, capture: { omit: Pc.filter((t5) => !(t5 in s3)), keep: Tc } };
    if (!c2) return { called: n3, exposure: void 0 };
    const r3 = {};
    for (const t5 of Oc) O(s3[t5]) || (r3[t5] = s3[t5]);
    return r3.$feature_flag = i4, r3.$feature_flag_response = e2, r3[Ec] = h2, r3[$c] = l2, r3.locally_evaluated = false, { called: n3, exposure: { event: _c, properties: r3, capture: { omit: Cc, keep: [] } } };
  } };
} };
var zc = ts("[FeatureFlags]");
var Hc = class {
  constructor(t3, i4 = false) {
    this.og = false, this.update(t3, i4);
  }
  update(t3, i4) {
    this.lg = ((t4, i5) => {
      var e2, s2, n2, r2, o2, l2, a2, h2;
      return { bootstrap: { featureFlags: null !== (e2 = null === (s2 = t4.bootstrap) || void 0 === s2 ? void 0 : s2.featureFlags) && void 0 !== e2 ? e2 : void 0, featureFlagPayloads: null !== (n2 = null === (r2 = t4.bootstrap) || void 0 === r2 ? void 0 : r2.featureFlagPayloads) && void 0 !== n2 ? n2 : void 0 }, remoteRequestsDisabled: i5, featureFlagsDisabled: !!t4.advanced_disable_feature_flags, onlyEvaluateSurveyFeatureFlags: !!t4.advanced_only_evaluate_survey_feature_flags, deduplicateCallsPerSession: !!t4.advanced_feature_flags_dedup_per_session, cacheTtlMs: t4.feature_flag_cache_ttl_ms, refreshIntervalMs: null !== (o2 = t4.remote_config_refresh_interval_ms) && void 0 !== o2 ? o2 : 3e5, idleRefreshBackoff: O(t4.remote_config_refresh_interval_ms), requestTimeoutMs: t4.feature_flag_request_timeout_ms, requestMaxRetries: Math.max(0, null !== (l2 = t4.feature_flag_request_max_retries) && void 0 !== l2 ? l2 : 1), compression: t4.disable_compression ? void 0 : "best-available", evaluationContexts: null !== (a2 = null !== (h2 = t4.evaluation_contexts) && void 0 !== h2 ? h2 : t4.evaluation_environments) && void 0 !== a2 ? a2 : [], flagKeys: x(t4.flag_keys) ? t4.flag_keys : void 0 };
    })(t3, i4), !t3.evaluation_environments || t3.evaluation_contexts || this.og || (zc.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this.og = true), O(t3.flag_keys) || x(t3.flag_keys) || zc.error("Invalid flag_keys found:", t3.flag_keys, "Expected array of non-empty strings");
  }
  get() {
    return this.lg;
  }
};
var qc = ts("[Error tracking]");
var Wc = "Refusing to render web experiment since the viewer is a likely bot";
var Vc = { icontains: (t3, i4) => i4.toLowerCase().indexOf(t3.toLowerCase()) > -1, not_icontains: (t3, i4) => -1 === i4.toLowerCase().indexOf(t3.toLowerCase()), regex: (t3, i4) => Ys(i4, t3), not_regex: (t3, i4) => Xs.not_regex([t3], [i4]), exact: (t3, i4) => i4 === t3, is_not: (t3, i4) => i4 !== t3 };
var Gc = ts("[Conversations]");
var Kc = "Conversations not available yet.";
function Jc(t3, i4) {
  var e2, s2, n2, r2, o2, l2, a2;
  const h2 = null !== (e2 = null == t3 ? void 0 : t3.flushIntervalMs) && void 0 !== e2 ? e2 : 3e3, u2 = null !== (s2 = null == t3 ? void 0 : t3.maxBufferSize) && void 0 !== s2 ? s2 : 100, d2 = (null == i4 ? void 0 : i4.consoleCapture) ? void 0 : null !== (n2 = null == t3 ? void 0 : t3.maxLogsPerInterval) && void 0 !== n2 ? n2 : 1e3, c2 = O(d2) ? Math.max(u2, 2048) : Math.max(u2, d2), v2 = Ci(Ci({}, (function() {
    let t4 = "", i5 = "";
    try {
      var e3;
      const s3 = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0, n3 = null == s3 || null === (e3 = s3.navigator) || void 0 === e3 ? void 0 : e3.userAgent;
      n3 && ([t4, i5] = li(n3));
    } catch (t5) {
    }
    return (function(t5, i6) {
      const e4 = (function(t6) {
        if (t6) return {}.hasOwnProperty.call(He, t6) ? He[t6] : t6;
      })(t5);
      return Ci(Ci({}, e4 ? { "os.name": e4 } : {}), i6 ? { "os.version": i6 } : {});
    })(t4, i5);
  })()), null == t3 ? void 0 : t3.resourceAttributes);
  return { serviceName: null !== (r2 = null !== (o2 = null == v2 ? void 0 : v2["service.name"]) && void 0 !== o2 ? o2 : null == t3 ? void 0 : t3.serviceName) && void 0 !== r2 ? r2 : null == i4 ? void 0 : i4.serviceNameDefault, serviceVersion: null !== (l2 = null == v2 ? void 0 : v2["service.version"]) && void 0 !== l2 ? l2 : null == t3 ? void 0 : t3.serviceVersion, environment: null !== (a2 = null == v2 ? void 0 : v2["deployment.environment"]) && void 0 !== a2 ? a2 : null == t3 ? void 0 : t3.environment, resourceAttributes: v2, beforeSend: null == t3 ? void 0 : t3.beforeSend, flushIntervalMs: h2, maxBufferSize: u2, maxQueueSize: c2, maxBatchRecordsPerPost: 100, rateCapWindowMs: h2, maxLogsPerInterval: d2, backgroundFlushBudgetMs: 0, terminationFlushBudgetMs: 0 };
}
var Yc = ["debug", "log", "warn", "error", "info"];
var Qc = "console";
var Xc = "__posthogHandledLogsRequestError";
var Zc = (t3, i4) => {
  const e2 = t3 instanceof Error ? t3 : new Error(i4);
  return e2[Xc] = true, e2;
};
var tv = (t3) => !!t3 && "object" == typeof t3 && true === t3[Xc];
var iv = class {
  get ag() {
    return Ci(Ci({}, this.$), {}, { error: (...t3) => {
      t3.some(tv) || this.$.error(...t3);
    } });
  }
  constructor(t3, i4) {
    var e2;
    this.iu = t3, this.ug = i4, this.name = "logs", this.cg = false, this.hg = false, this.dg = false, this.$ = ts("[logs]"), this.jh = [], this.vg = [], this.tp = 0, this.fg = false, this.mo = false, this.pg = [], this.gg = [], this.mg = false, this.yg = false, this.bg = false, this._g = () => {
      var t4, i5;
      this.mo || (this.tp = 0, null === (t4 = this.va) || void 0 === t4 || t4.onReconnect(), null === (i5 = this.wg) || void 0 === i5 || i5.onReconnect());
    }, this.cg = !!(null === (e2 = t3.get()) || void 0 === e2 ? void 0 : e2.captureConsoleLogs);
  }
  get kg() {
    return true;
  }
  Sg() {
  }
  xg() {
    if (!this.bg) {
      try {
        this._p = typeof window > "u" ? void 0 : window;
      } catch (t3) {
        this._p = void 0;
      }
      this._p && (Er(this._p, "online", this._g), this.bg = true);
    }
  }
  $g(t3, i4, e2, s2) {
    this.xg();
    const n2 = Jc(this.iu.get(), e2);
    return [new Qe(this.ma(t3, i4), n2, this.ag, () => this.ug(), (t4) => t4(), void 0, s2), n2];
  }
  fa() {
    const t3 = this.iu.get();
    var i4;
    return this.va && this.pa === t3 || (null === (i4 = this.va) || void 0 === i4 || i4.reset(), this.pa = t3, [this.va, this.Cg] = this.$g(() => this.jh, (t4) => {
      this.jh = t4;
    })), this.va;
  }
  Tg() {
    const t3 = this.iu.get();
    var i4;
    return this.wg && this.Mg === t3 || (null === (i4 = this.wg) || void 0 === i4 || i4.reset(), this.Mg = t3, [this.wg, this.Ig] = this.$g(() => this.vg, (t4) => {
      this.vg = t4;
    }, { serviceNameDefault: "posthog-browser-logs", consoleCapture: true }, Qc)), this.wg;
  }
  setup(t3) {
    if (!this.mo && !this.fg) return this.fg = true, this.Xa = t3, this.$ = t3.logger.createLogger("[logs]"), Ed(t3.kv.initialize(), () => {
      this.mo || this.wp(t3);
    });
  }
  wp(t3) {
    var i4;
    this.xg(), (null === (i4 = this.iu.get()) || void 0 === i4 ? void 0 : i4.captureConsoleLogs) && (this.cg = true), (this.cg || this.iu.remoteConfigWillArrive && t3.kv.get(this.iu.captureHintKey)) && this.Eg();
    let e2 = false;
    const s2 = t3.onRemoteConfig((t4) => {
      var i5;
      e2 = t4.ok && true === (null === (i5 = t4.config.logs) || void 0 === i5 ? void 0 : i5.captureConsoleLogs), this.onRemoteConfig(t4);
    });
    this.mo ? s2.dispose() : (this.fu = s2, e2 || this.loadIfEnabled());
  }
  dispose() {
    var t3, i4, e2, s2, n2, r2, o2;
    this.mo || (this.mo = true, this.Ag(), null === (t3 = this.fu) || void 0 === t3 || t3.dispose(), this.fu = void 0, this.Xa = void 0, this.dg = false, null === (i4 = this._p) || void 0 === i4 || i4.removeEventListener("online", this._g), null === (e2 = this.Rg) || void 0 === e2 || e2.call(this), this.Rg = void 0, null === (s2 = this.va) || void 0 === s2 || s2.clearQueue(), null === (n2 = this.wg) || void 0 === n2 || n2.clearQueue(), null === (r2 = this.va) || void 0 === r2 || r2.reset(), null === (o2 = this.wg) || void 0 === o2 || o2.reset());
  }
  onRemoteConfig(t3) {
    var i4, e2;
    if (this.mo) return;
    const s2 = t3.ok ? null === (i4 = t3.config.logs) || void 0 === i4 ? void 0 : i4.captureConsoleLogs : void 0;
    A(s2) ? this.Og() : (null === (e2 = this.Xa) || void 0 === e2 || e2.kv.set(this.iu.captureHintKey, !!s2), s2 ? (this.cg = true, this.hg || this.Eg(), this.loadIfEnabled()) : this.Og());
  }
  reset() {
    var t3, i4, e2, s2;
    this.Ag(), null === (t3 = this.va) || void 0 === t3 || t3.clearQueue(), this.jh = [], null === (i4 = this.va) || void 0 === i4 || i4.reset(), null === (e2 = this.wg) || void 0 === e2 || e2.clearQueue(), this.vg = [], null === (s2 = this.wg) || void 0 === s2 || s2.reset(), this.tp = 0;
  }
  captureLog(t3) {
    !this.mo && this.Xa && this.fa().captureLog(t3);
  }
  captureConsoleLog(t3) {
    !this.mo && this.Xa && this.Tg().captureLog(t3);
  }
  captureBufferedConsoleLog(t3, i4, e2) {
    !this.mo && this.Xa && this.Tg().captureLog(t3, { context: i4, occurredAtMs: e2 });
  }
  Tf() {
    var t3;
    this.Ag(), null === (t3 = this.wg) || void 0 === t3 || t3.clearQueue(), this.vg = [];
  }
  Og() {
    this.cg || this.Ag();
  }
  Eg() {
    var t3;
    if (this.mg || !(null === (t3 = this._p) || void 0 === t3 ? void 0 : t3.console)) return;
    const i4 = Jc(this.iu.get()).maxBufferSize;
    let e2 = true;
    this.gg.push(() => {
      e2 = false;
    });
    for (const t4 of Yc) {
      let s2;
      try {
        s2 = dd(this._p.console[t4]);
      } catch (t5) {
        continue;
      }
      s2 && this.gg.push($d(this._p.console, t4, (n2) => {
        const r2 = (...s3) => {
          try {
            e2 && this.Pg(t4, s3, i4);
          } catch (t5) {
          }
          return n2.apply(this._p.console, s3);
        };
        return r2.__rrweb_original__ = s2, r2;
      }));
    }
    this.mg = true, this.Fg = setTimeout(() => {
      this.Ag();
    }, 3e4);
  }
  Pg(t3, i4, e2) {
    var s2;
    if (this.mg && !this.yg && 0 !== i4.length) if (null === (s2 = this.Xa) || void 0 === s2 ? void 0 : s2.canCapture) {
      if (e2 > this.pg.length) {
        this.yg = true;
        try {
          this.pg.push({ level: t3, args: i4, occurredAtMs: Date.now(), context: this.ug() });
        } finally {
          this.yg = false;
        }
      }
    } else this.Ag();
  }
  Ag() {
    if (this.pg = [], this.mg) {
      this.mg = false, this.Fg && (clearTimeout(this.Fg), this.Fg = void 0);
      for (const t3 of this.gg) t3();
      this.gg = [];
    }
  }
  Dg() {
    const t3 = this.pg;
    return this.Ag(), t3;
  }
  get logger() {
    return this.Lg || (this.Lg = { trace: (t3, i4) => this.captureLog({ body: t3, level: "trace", attributes: i4 }), debug: (t3, i4) => this.captureLog({ body: t3, level: "debug", attributes: i4 }), info: (t3, i4) => this.captureLog({ body: t3, level: "info", attributes: i4 }), warn: (t3, i4) => this.captureLog({ body: t3, level: "warn", attributes: i4 }), error: (t3, i4) => this.captureLog({ body: t3, level: "error", attributes: i4 }), fatal: (t3, i4) => this.captureLog({ body: t3, level: "fatal", attributes: i4 }) }), this.Lg;
  }
  flushLogs(t3) {
    this.Xa && (t3 ? this.Ng(t3) : (this.va && this.va.flush().catch((t4) => this.jg(t4)), this.wg && this.wg.flush().catch((t4) => this.jg(t4))));
  }
  flush() {
    var t3 = this;
    return J(function* () {
      var i4, e2;
      const s2 = null === (i4 = t3.va) || void 0 === i4 ? void 0 : i4.flush().catch((i5) => t3.jg(i5)), n2 = null === (e2 = t3.wg) || void 0 === e2 ? void 0 : e2.flush().catch((i5) => t3.jg(i5));
      yield s2, yield n2;
    })();
  }
  jg(t3) {
    tv(t3) || this.$.error("PostHog logs flush failed:", t3);
  }
  loadIfEnabled() {
    if (this.mo || !this.cg || this.hg || this.dg) return;
    const t3 = this.Sg();
    if (t3) {
      this.dg = true;
      try {
        t3((t4, i4) => {
          if (this.dg = false, !this.mo && this.cg) if (t4 || !i4) this.$.error("Could not load logs script", t4), this.Ag();
          else {
            const t5 = this.Dg();
            this.Rg = i4.initialize(this.Xa), this.hg = true, t5.length > 0 && i4.replay(this.Xa, t5);
          }
        });
      } catch (t4) {
        throw this.dg = false, t4;
      }
    } else this.Ag();
  }
  ma(t3, i4) {
    const e2 = this.Xa;
    return { get isDisabled() {
      return false;
    }, get optedOut() {
      return !e2.canCapture;
    }, getPersistedProperty: (i5) => i5 === f.LogsQueue ? t3() : void 0, setPersistedProperty(t4, e3) {
      t4 === f.LogsQueue && i4(null != e3 ? e3 : []);
    }, Ml: (t4) => this.Ml(t4), getLibraryId: () => e2.library.name, getLibraryVersion: () => e2.library.version };
  }
  Ml(t3) {
    return new Promise((i4) => {
      if (Ul(this.tp, 3)) return void i4({ kind: "fatal", error: Zc(void 0, "logs endpoint is unreachable, dropping batch") });
      let e2 = false;
      const s2 = (t4) => {
        e2 || (e2 = true, clearTimeout(n2), i4(t4));
      }, n2 = setTimeout(() => {
        this.$.warn("Logs request timed out before receiving a response"), s2({ kind: "retry-later", error: Zc(void 0, "logs request timed out") });
      }, 9e4), r2 = this.kg;
      this.Xa.sendRequest("/i/v1/logs", { method: "POST", query: { token: this.Xa.projectToken }, body: t3, compression: "best-available", timeoutMs: 6e4 }).then((t4) => {
        var i5;
        const e3 = t4.statusCode;
        this.qg(e3, r2), e3 >= 200 && 300 > e3 ? s2({ kind: "ok" }) : 413 === e3 ? s2({ kind: "too-large" }) : 0 !== e3 && 408 !== e3 && 429 !== e3 && 500 > e3 ? s2({ kind: "fatal", error: new Error(`logs request failed with status ${e3}`) }) : 0 === e3 ? (t4.error || this.$.warn("Logs request failed before receiving an HTTP response"), s2({ kind: "retry-later", error: Zc(t4.error, "logs request failed before receiving an HTTP response") })) : s2({ kind: "retry-later", error: null !== (i5 = t4.error) && void 0 !== i5 ? i5 : new Error(`logs request failed with status ${e3}`) });
      }, (t4) => {
        s2({ kind: "retry-later", error: t4 });
      });
    });
  }
  qg(t3, i4) {
    (0 !== t3 || i4) && (this.tp = zl(t3, this.tp, 3, () => this.$.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes.")));
  }
  Ng(t3) {
    this.jh.length > 0 && this.Bg(t3, this.jh, this.Cg, this.Xa.library.name, (t4) => {
      this.jh = t4;
    }), this.vg.length > 0 && this.Bg(t3, this.vg, this.Ig, Qc, (t4) => {
      this.vg = t4;
    });
  }
  Bg(t3, i4, e2, s2, n2) {
    if (0 === i4.length) return;
    const r2 = i4.map((t4) => t4.record);
    n2([]);
    const o2 = Je(r2, Ke(e2, this.Xa.library.name, this.Xa.library.version), s2, this.Xa.library.version);
    this.Xa.sendRequest("/i/v1/logs", { method: "POST", query: { token: this.Xa.projectToken }, body: o2, compression: "best-available", transport: t3, timeoutMs: 6e4 }).catch((t4) => this.jg(t4));
  }
};
var ev = ["count", "gauge", "histogram"];
var sv = ({ type: t3, name: i4, value: e2, unit: s2, attributes: n2, bounds: r2 }) => ({ type: t3, name: i4, value: e2, unit: s2, attributes: n2 && Ci({}, n2), bounds: x(r2) ? r2.slice() : r2 });
var nv = ts("[WebMCP]");
var rv = /* @__PURE__ */ new WeakMap();
var ov = 0;
var lv = /* @__PURE__ */ new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]);
function av(t3) {
  if (t3) return true === t3 ? { intent: true, model: true } : { intent: false !== t3.intent, model: false !== t3.model };
}
function hv(t3, i4) {
  return {}.hasOwnProperty.call(t3, i4);
}
function uv(t3, i4) {
  const e2 = Object.create(t3);
  return i4 && Object.defineProperty(e2, "inputSchema", { configurable: true, enumerable: true, writable: true, value: i4 }), e2;
}
function dv(t3) {
  try {
    return P(t3) && true === t3.isError;
  } catch (t4) {
    return false;
  }
}
var cv = () => {
  var t3;
  return null === (t3 = d.__PosthogExtensions__) || void 0 === t3 || null === (t3 = t3.webMCP) || void 0 === t3 ? void 0 : t3.captureToolCall;
};
ad.__defaultExtensionClasses = Ci({}, { featureFlags: class extends vc {
  constructor(t3) {
    const i4 = new Hc(t3.config, t3.Lh());
    super(i4), this.name = ku, this._instance = t3, this.zg = i4;
  }
  get gp() {
    return this._instance.persistence;
  }
  get pp() {
    return Uc;
  }
  updateConfig(t3, i4) {
    this.zg.update(t3, i4), this.mp();
  }
}, sessionRecording: class {
  get Y() {
    return this._instance.config;
  }
  get sd() {
    return this._instance.persistence;
  }
  get started() {
    var t3;
    return !!(null === (t3 = this.Hg) || void 0 === t3 ? void 0 : t3.isStarted);
  }
  get status() {
    var t3, i4;
    return this.isReplayOff ? $n : "awaiting_config" === this.Ug || "missing_config" === this.Ug ? this.Ug : null !== (t3 = null === (i4 = this.Hg) || void 0 === i4 ? void 0 : i4.status) && void 0 !== t3 ? t3 : this.Ug;
  }
  constructor(i4) {
    if (this._instance = i4, this._forceAllowLocalhostNetworkCapture = false, this.Ug = $n, this.Wg = void 0, this.Vg = false, this.qr = void 0, this.pi = (() => {
      var i5, e3;
      if (!(null == s ? void 0 : s.visibilityState) || "visible" === s.visibilityState) return true;
      const n3 = null == t || null === (i5 = t.performance) || void 0 === i5 || null === (e3 = i5.getEntriesByType) || void 0 === e3 ? void 0 : e3.call(i5, "visibility-state");
      return !(null == n3 ? void 0 : n3.length) || n3.some((t3) => "visible" === t3.name);
    })(), this.Ci = () => {
      var t3, i5;
      "visible" === (null == s ? void 0 : s.visibilityState) && (this.pi = true, null === (t3 = this.Hg) || void 0 === t3 || null === (i5 = t3.setDocumentWasEverVisible) || void 0 === i5 || i5.call(t3, true));
    }, !this._instance.sessionManager) throw Rd.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
    if ("always" === this.Y.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
    const e2 = this._instance.get_property(vn);
    var n2;
    R(e2) && "!" === e2[0] && (null === (n2 = this.sd) || void 0 === n2 || n2.unregister("$session_is_sampled")), (null == s ? void 0 : s.addEventListener) && Er(s, "visibilitychange", this.Ci);
  }
  initialize() {
    this.startIfEnabledOrStop();
  }
  dispose({ discardBufferedEvents: t3 = false } = {}) {
    var i4;
    this.Vg = true, null == s || null === (i4 = s.removeEventListener) || void 0 === i4 || i4.call(s, "visibilitychange", this.Ci), t3 ? this.Gg(true) : this.stopRecording();
  }
  get Qg() {
    var i4;
    const e2 = !!(null === (i4 = this._instance.get_property("$session_recording_remote_config")) || void 0 === i4 ? void 0 : i4.enabled), s2 = !this.Y.disable_session_recording, n2 = this.Y.disable_session_recording || this._instance.consent.isOptedOut();
    return t && e2 && s2 && !n2;
  }
  get isReplayOff() {
    var t3;
    return !!this.Y.disable_session_recording || this._instance.consent.isOptedOut() || false === (null === (t3 = this._instance.get_property("$session_recording_remote_config")) || void 0 === t3 ? void 0 : t3.enabled);
  }
  startIfEnabledOrStop(t3) {
    if (this.Vg) return;
    var i4;
    if (this.Hg) {
      if (this.qr !== (null === (i4 = this.Y.session_recording) || void 0 === i4 ? void 0 : i4.selectMaskingFn)) io.Ae(wn(this.Y)), this.Hg.discard({ discardProducerEvents: true }), this.qr = void 0;
      else if (this.Hg.isStarted && this.Qg) return void (this.Jg() || this.Gg(true));
    }
    const e2 = !O(Object.assign) && !O(Array.from);
    this.Qg && e2 ? (this.Zg(t3), Rd.info("starting")) : (this.Ug = $n, this.stopRecording());
  }
  Zg(t3) {
    var i4, e2;
    if (this.Qg) if ("awaiting_config" !== this.Ug && "missing_config" !== this.Ug && (this.Ug = Sn), (null == d || null === (i4 = d.__PosthogExtensions__) || void 0 === i4 || null === (i4 = i4.rrweb) || void 0 === i4 ? void 0 : i4.record) && (null === (e2 = d.__PosthogExtensions__) || void 0 === e2 ? void 0 : e2.initSessionRecording)) this.Kg(t3);
    else {
      var s2;
      const i5 = this._instance.sessionManager;
      null === (s2 = ns(this._instance)) || void 0 === s2 || s2(this._instance, this.Yg, (e3) => {
        if (!this.Vg && this.Qg && this._instance.sessionManager === i5) return e3 ? (this._instance.register_for_session({ $sdk_debug_recording_script_not_loaded: true }), Rd.error("could not load recorder", e3)) : void this.Kg(t3);
        this.Ug = "disabled";
      });
    }
  }
  stopRecording() {
    var t3, i4;
    null === (t3 = this.Wg) || void 0 === t3 || t3.call(this), this.Wg = void 0, null === (i4 = this.Hg) || void 0 === i4 || i4.stop();
  }
  Gg(t3 = false) {
    var i4, e2, s2;
    t3 && (this.qr || (null === (i4 = this.Y.session_recording) || void 0 === i4 ? void 0 : i4.selectMaskingFn)) && io.Ae(wn(this.Y)), null === (e2 = this.Wg) || void 0 === e2 || e2.call(this), this.Wg = void 0, null === (s2 = this.Hg) || void 0 === s2 || s2.discard({ discardProducerEvents: t3 }), this.qr = void 0;
  }
  Xg() {
    var t3, i4;
    null === (t3 = this.sd) || void 0 === t3 || t3.unregister("$session_is_sampled"), null === (i4 = this.sd) || void 0 === i4 || i4.unregister("$replay_sample_rate");
  }
  tm(t3, i4) {
    if (A(t3)) return null;
    const e2 = M(t3) ? t3 : parseFloat(t3);
    return "number" != typeof (s2 = e2) || !Number.isFinite(s2) || 0 > s2 || s2 > 1 ? (Rd.warn(`${i4} must be between 0 and 1. Ignoring invalid value:`, t3), null) : e2;
    var s2;
  }
  im(t3) {
    if (this.sd) {
      var i4, e2;
      const s2 = this.sd, n2 = () => {
        var i5;
        const e3 = false === t3.sessionRecording ? void 0 : t3.sessionRecording, n3 = this.tm(null === (i5 = this.Y.session_recording) || void 0 === i5 ? void 0 : i5.sampleRate, "session_recording.sampleRate"), r2 = this.tm(null == e3 ? void 0 : e3.sampleRate, "remote config sampleRate"), o2 = null != n3 ? n3 : r2;
        A(o2) && this.Xg();
        const l2 = null == e3 ? void 0 : e3.minimumDurationMilliseconds;
        s2.register({ [dn]: Ci(Ci({ cache_timestamp: Date.now(), enabled: !!e3 }, e3), {}, { networkPayloadCapture: Ci({ capturePerformance: t3.capturePerformance }, null == e3 ? void 0 : e3.networkPayloadCapture), canvasRecording: { enabled: null == e3 ? void 0 : e3.recordCanvas, fps: null == e3 ? void 0 : e3.canvasFps, quality: null == e3 ? void 0 : e3.canvasQuality }, sampleRate: o2, minimumDurationMilliseconds: O(l2) ? null : l2, endpoint: null == e3 ? void 0 : e3.endpoint, triggerMatchType: null == e3 ? void 0 : e3.triggerMatchType, masking: null == e3 ? void 0 : e3.masking, urlTriggers: null == e3 ? void 0 : e3.urlTriggers, version: null == e3 ? void 0 : e3.version, triggerGroups: null == e3 ? void 0 : e3.triggerGroups }) });
      };
      n2(), null === (i4 = this.Wg) || void 0 === i4 || i4.call(this), this.Wg = null === (e2 = this._instance.sessionManager) || void 0 === e2 ? void 0 : e2.onSessionId(n2);
    }
  }
  onRemoteConfig(t3) {
    const i4 = t3.ok ? t3.config : void 0;
    return i4 && "sessionRecording" in i4 ? false === i4.sessionRecording ? (this.im(i4), void this.Gg()) : (this.im(i4), void this.startIfEnabledOrStop()) : ("awaiting_config" === this.Ug && (this.Ug = "missing_config", this._instance.register_for_session({ [or]: true }), Rd.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop());
  }
  log(t3, i4 = "log") {
    var e2;
    (null === (e2 = this.Hg) || void 0 === e2 ? void 0 : e2.log) ? this.Hg.log(t3, i4) : Rd.warn("log called before recorder was ready");
  }
  get Yg() {
    var t3, i4;
    const e2 = null === (t3 = this._instance) || void 0 === t3 || null === (t3 = t3.persistence) || void 0 === t3 ? void 0 : t3.get_property(dn);
    return (null == e2 || null === (i4 = e2.scriptConfig) || void 0 === i4 ? void 0 : i4.script) || "lazy-recorder";
  }
  nm() {
    const t3 = this._instance.get_property(dn);
    if (!t3) return false;
    let i4;
    try {
      i4 = "object" == typeof t3 ? t3 : JSON.parse(t3);
    } catch (t4) {
      return Rd.warn("persisted remote config for session recording is invalid and will be ignored", t4), false;
    }
    return !A(i4.cache_timestamp) && 36e5 >= Date.now() - i4.cache_timestamp;
  }
  Jg() {
    var t3, i4, e2;
    return !(null === (t3 = this.Y.session_recording) || void 0 === t3 ? void 0 : t3.selectMaskingFn) || !(true !== (null === (i4 = d.__PosthogExtensions__) || void 0 === i4 || null === (i4 = i4.rrweb) || void 0 === i4 || null === (i4 = i4.record) || void 0 === i4 ? void 0 : i4.supportsSelectMasking) || true !== (null === (e2 = d.__PosthogExtensions__) || void 0 === e2 || null === (e2 = e2.initSessionRecording) || void 0 === e2 ? void 0 : e2.supportsSelectMasking) || this.Hg && true !== this.Hg.supportsSelectMasking) || (this.Ug = $n, Rd.error("Session recording has not started: the recorder does not support selectMaskingFn."), false);
  }
  Kg(t3) {
    var i4, e2, s2, n2, r2, o2;
    if (this.Vg || !this.Qg || !this._instance.sessionManager) return void (this.Ug = $n);
    if (!(null === (i4 = d.__PosthogExtensions__) || void 0 === i4 ? void 0 : i4.initSessionRecording)) return Rd.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({ [rr]: true });
    if (!this.Jg()) return;
    if (this.Hg || (this.Hg = null === (o2 = d.__PosthogExtensions__) || void 0 === o2 ? void 0 : o2.initSessionRecording(this._instance, this.pi), this.Hg._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this.Jg()) return void this.Gg(true);
    if (!this.nm()) {
      if ("missing_config" === this.Ug || "awaiting_config" === this.Ug) return;
      return this.Ug = "awaiting_config", Rd.info("persisted remote config is stale, requesting fresh config before starting"), void new ja(this._instance).load();
    }
    this.Ug = Sn, null === (e2 = (s2 = this.Hg).setDocumentWasEverVisible) || void 0 === e2 || e2.call(s2, this.pi);
    const l2 = null === (n2 = this.Y.session_recording) || void 0 === n2 ? void 0 : n2.selectMaskingFn;
    this.Hg.start(t3), this.qr = l2, this.Hg.isStarted && l2 !== (null === (r2 = this.Y.session_recording) || void 0 === r2 ? void 0 : r2.selectMaskingFn) && this.startIfEnabledOrStop();
  }
  onRRwebEmit(t3) {
    var i4, e2;
    null === (i4 = this.Hg) || void 0 === i4 || null === (e2 = i4.onRRwebEmit) || void 0 === e2 || e2.call(i4, t3);
  }
  overrideLinkedFlag() {
    var t3, i4;
    this.Hg || null === (i4 = this.sd) || void 0 === i4 || i4.register({ $replay_override_linked_flag: true }), null === (t3 = this.Hg) || void 0 === t3 || t3.overrideLinkedFlag();
  }
  overrideSampling() {
    var t3, i4;
    this.Hg || null === (i4 = this.sd) || void 0 === i4 || i4.register({ $replay_override_sampling: true }), null === (t3 = this.Hg) || void 0 === t3 || t3.overrideSampling();
  }
  overrideTrigger(t3) {
    var i4, e2;
    this.Hg || null === (e2 = this.sd) || void 0 === e2 || e2.register({ ["url" === t3 ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: true }), null === (i4 = this.Hg) || void 0 === i4 || i4.overrideTrigger(t3);
  }
  get sdkDebugProperties() {
    var t3;
    if (this.isReplayOff) return { $recording_status: $n };
    const i4 = {};
    for (const t4 of Id) {
      var e2;
      const s2 = null === (e2 = this._instance.sessionPersistence) || void 0 === e2 ? void 0 : e2.get_property(t4);
      O(s2) || (i4[t4] = s2);
    }
    return Ci(Ci({}, i4), (null === (t3 = this.Hg) || void 0 === t3 ? void 0 : t3.sdkDebugProperties) || { $recording_status: this.status });
  }
  tryAddCustomEvent(t3, i4) {
    var e2;
    return !!(null === (e2 = this.Hg) || void 0 === e2 ? void 0 : e2.tryAddCustomEvent(t3, i4));
  }
  flushBeforeIdentityReset() {
    var t3, i4;
    null === (t3 = this.Hg) || void 0 === t3 || null === (i4 = t3.flushBeforeIdentityReset) || void 0 === i4 || i4.call(t3);
  }
  stopBeforeOptOut() {
    var t3, i4;
    const e2 = this.Hg;
    e2 && (null === (t3 = e2.flushBeforeIdentityReset) || void 0 === t3 || t3.call(e2), e2.isStarted && e2.stop(), null === (i4 = e2.flushBeforeIdentityReset) || void 0 === i4 || i4.call(e2));
  }
  discardHeldDataOnStop() {
    var t3, i4;
    null === (t3 = this.Hg) || void 0 === t3 || null === (i4 = t3.discardHeldDataOnStop) || void 0 === i4 || i4.call(t3);
  }
}, autocapture: class extends Eu {
  constructor(t3) {
    super(new ud(t3)), this.instance = t3;
  }
}, historyAutocapture: class {
  constructor(t3) {
    this.sm = false, this._instance = t3, this.rm = this.om();
  }
  initialize() {
    this.startIfEnabled();
  }
  get isEnabled() {
    const t3 = this.lm();
    return !!(t3.path || t3.search || this.am(t3));
  }
  startIfEnabled() {
    this.isEnabled && (Ze.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges());
  }
  startIfEnabledOrStop() {
    this.stop(), this.rm = this.om(), this.startIfEnabled();
  }
  stop() {
    this.um && this.um(), this.um = void 0, this.hm && this.hm(), this.hm = void 0, Ze.info("History API monitoring stopped");
  }
  monitorHistoryChanges() {
    t && t.history && (this.dm("pushState"), this.dm("replaceState"), this.vm(), this.am() && this.fm());
  }
  dm(i4) {
    var e2;
    if (!t || (null === (e2 = t.history[i4]) || void 0 === e2 ? void 0 : e2.__posthog_wrapped__)) return;
    const s2 = this;
    $d(t.history, i4, (e3) => function(n2, r2, o2) {
      var l2;
      s2.pm(o2) && s2.gm(), e3.call(this, n2, r2, o2), s2.ym(i4, !s2.sm && "popstate" !== (null == t || null === (l2 = t.event) || void 0 === l2 ? void 0 : l2.type));
    });
  }
  om() {
    const i4 = null == t ? void 0 : t.location;
    if (null == i4 ? void 0 : i4.pathname) return { pathname: i4.pathname, search: i4.search, hash: i4.hash };
  }
  lm() {
    const t3 = this._instance.config.capture_pageview;
    return "history_change" === t3 ? { path: true } : P(t3) ? t3 : {};
  }
  am(t3 = this.lm()) {
    return !!t3.hash && !this._instance.config.disable_capture_url_hashes;
  }
  bm(t3) {
    const i4 = this.lm(), e2 = this.rm;
    return !(!e2 || !(i4.path && t3.pathname !== e2.pathname || i4.search && t3.search !== e2.search || this.am(i4) && t3.hash !== e2.hash));
  }
  ym(t3, i4 = false) {
    try {
      i4 || this.gm();
      const e2 = this.om();
      if (!e2) return;
      if (this.bm(e2)) {
        const e3 = () => this._instance.capture(dr, { navigation_type: t3 });
        i4 ? (this._m = e3, Promise.resolve().then(() => this.gm())) : e3();
      }
      this.rm = e2;
    } catch (i5) {
      Ze.error(`Error capturing ${t3} pageview`, i5);
    }
  }
  pm(i4) {
    var e2, s2;
    return !(A(i4) || !t) && (null === (e2 = Al(String(i4))) || void 0 === e2 ? void 0 : e2.href) !== (null === (s2 = t.location) || void 0 === s2 ? void 0 : s2.href);
  }
  gm() {
    const t3 = this._m;
    if (t3) {
      this._m = void 0, this.sm = true;
      try {
        t3();
      } catch (t4) {
        Ze.error("Error capturing deferred pageview", t4);
      } finally {
        this.sm = false;
      }
      this.rm = this.om();
    }
  }
  vm() {
    if (this.um) return;
    const i4 = () => {
      this.ym("popstate");
    };
    Er(t, "popstate", i4), this.um = () => {
      t && t.removeEventListener("popstate", i4);
    };
  }
  fm() {
    if (this.hm) return;
    const i4 = () => {
      this.ym("hashchange");
    };
    Er(t, "hashchange", i4), this.hm = () => {
      t && t.removeEventListener("hashchange", i4);
    };
  }
}, heatmaps: class {
  get Y() {
    return this.instance.config;
  }
  constructor(t3) {
    var i4, e2;
    this.Mf = false, this.Lu = false, this.wm = false, this.km = 0, this.Sm = null, this.xm = /* @__PURE__ */ new WeakMap(), this.instance = t3, this.Mf = !!(null === (i4 = this.instance.persistence) || void 0 === i4 ? void 0 : i4.props[Dn]);
    const s2 = null === (e2 = this.instance.persistence) || void 0 === e2 ? void 0 : e2.props[Nn];
    (F(s2) || Dd(s2)) && (this.$m = s2), this.rageclicks = new fu(t3.config.rageclick);
  }
  initialize() {
    this.startIfEnabled();
  }
  get flushIntervalMilliseconds() {
    let t3 = 5e3;
    return P(this.Y.capture_heatmaps) && this.Y.capture_heatmaps.flush_interval_milliseconds && (t3 = this.Y.capture_heatmaps.flush_interval_milliseconds), t3;
  }
  get isEnabled() {
    var t3;
    return 0 !== (null === (t3 = this.$m) || void 0 === t3 ? void 0 : t3.length) && (A(this.Y.capture_heatmaps) ? A(this.Y.enable_heatmaps) ? this.Mf : this.Y.enable_heatmaps : false !== this.Y.capture_heatmaps);
  }
  startIfEnabled() {
    if (this.isEnabled) {
      if (this.Lu) return;
      Md.info("starting..."), this.Cm(), this.Ci();
    } else {
      var t3;
      clearInterval(null !== (t3 = this.Sm) && void 0 !== t3 ? t3 : void 0), this.Tm(), this.getAndClearBuffer();
    }
  }
  onRemoteConfig(t3) {
    if (!t3.ok) return;
    const i4 = t3.config;
    if (!("heatmaps" in i4)) return void (O(this.$m) && this.Mm(null));
    const e2 = i4.heatmaps, s2 = P(n2 = e2) && true === n2.urlAllowlistEnforced && "all" !== n2.captureMode ? "url_allowlist" === n2.captureMode && Dd(n2.urlAllowlist) ? n2.urlAllowlist : [] : null;
    var n2;
    const r2 = !!e2 && 0 !== (null == s2 ? void 0 : s2.length), o2 = this.instance.persistence;
    if (o2) {
      o2.register({ [Dn]: r2 });
      const t4 = F(s2) || !o2.dh() && 2e3 >= JSON.stringify(s2).length;
      e2 && t4 ? o2.register({ [Nn]: s2 }) : o2.unregister(Nn);
    }
    this.Mf = r2, this.Mm(s2), this.startIfEnabled();
  }
  Mm(t3) {
    this.$m = t3;
    const i4 = this.xe;
    if (t3 && i4 && !this.Im) for (const e2 of Object.keys(i4)) Fd(e2, t3) || delete i4[e2];
  }
  get Im() {
    return !(!this.Y.sanitize_properties && !this.Y.before_send);
  }
  filterHeatmapEvent(t3) {
    const i4 = this.$m;
    if (!i4) return t3;
    const e2 = t3.properties.$heatmap_data;
    if (!P(e2)) return;
    const s2 = {};
    let n2 = false;
    for (const t4 of Object.keys(e2)) Fd(t4, i4) && (s2[t4] = e2[t4], n2 = true);
    if (!n2) return;
    const r2 = Ci(Ci({}, t3.properties), {}, { $heatmap_data: s2 });
    for (const t4 of Ad) delete r2[t4];
    const o2 = Ci(Ci({}, t3), {}, { properties: r2 });
    return delete o2.$set_once, o2;
  }
  Em(t3) {
    if (O(t3)) return;
    const i4 = this.Am(t3);
    if (!this.$m || this.Im || Fd(i4, this.$m)) return i4;
    Md.info("not capturing heatmap data, URL is not in the capture URL allowlist", i4);
  }
  Am(t3) {
    const i4 = this.Y.disable_capture_url_hashes ? wi(t3) : t3, e2 = this.Y.custom_personal_data_properties, s2 = this.Y.mask_personal_data_properties ? [...Nl, ...e2 || []] : [];
    return Ll(i4, s2, Ml);
  }
  getAndClearBuffer() {
    const t3 = this.xe;
    return this.xe = void 0, t3;
  }
  discardPending() {
    this.km = Date.now(), this.xm = /* @__PURE__ */ new WeakMap(), clearTimeout(this.Rm), this.Rm = void 0, this.getAndClearBuffer();
  }
  Om(t3) {
    if (!jd(t3.originalEvent) || this.km >= t3.timestamp || !this.instance.is_capturing()) return;
    const i4 = this.xm.get(t3.originalEvent);
    i4 && (this.xm.delete(t3.originalEvent), this.vt(i4.url, Ci(Ci({}, i4.properties), {}, { type: "deadclick" })));
  }
  Ci() {
    this.Sm && clearInterval(this.Sm), this.Sm = "visible" === (null == s ? void 0 : s.visibilityState) ? setInterval(this.Gh.bind(this), this.flushIntervalMilliseconds) : null;
  }
  Cm() {
    t && s && (this.Pm = this.Gh.bind(this), Er(t, ur, this.Pm), this.Fm = (i4) => this.Is(i4 || (null == t ? void 0 : t.event)), Er(s, "click", this.Fm, { capture: true }), this.Dm = (i4) => this.Lm(i4 || (null == t ? void 0 : t.event)), Er(s, "mousemove", this.Dm, { capture: true }), this.Nm = new wl(this.instance, yl, this.Om.bind(this)), this.Nm.startIfEnabledOrStop(), this.jm = this.Ci.bind(this), Er(s, bs, this.jm), this.Lu = true);
  }
  Tm() {
    var i4;
    t && s && (this.Pm && t.removeEventListener(ur, this.Pm), this.Fm && s.removeEventListener("click", this.Fm, { capture: true }), this.Dm && s.removeEventListener("mousemove", this.Dm, { capture: true }), this.jm && s.removeEventListener(bs, this.jm), clearTimeout(this.Rm), this.Rm = void 0, null === (i4 = this.Nm) || void 0 === i4 || i4.stop(), this.xm = /* @__PURE__ */ new WeakMap(), this.Lu = false);
  }
  qm(i4, e2) {
    const s2 = this.instance.scrollManager.scrollY(), n2 = this.instance.scrollManager.scrollX(), r2 = this.instance.scrollManager.scrollElement(), o2 = (function(i5, e3, s3) {
      let n3 = i5;
      for (; n3 && lo(n3) && !ao(n3, "body"); ) {
        if (n3 === s3) return false;
        let i6;
        try {
          var r3, o3, l2;
          i6 = null === (r3 = null !== (o3 = null === (l2 = n3.ownerDocument) || void 0 === l2 ? void 0 : l2.defaultView) && void 0 !== o3 ? o3 : t) || void 0 === r3 ? void 0 : r3.getComputedStyle(n3).position;
        } catch (t3) {
          return false;
        }
        if (m(e3, i6)) return true;
        n3 = So(n3);
      }
      return false;
    })(yo(i4), ["fixed", "sticky"], r2);
    return { x: i4.clientX + (o2 ? 0 : n2), y: i4.clientY + (o2 ? 0 : s2), target_fixed: o2, type: e2 };
  }
  Is(i4) {
    var e2;
    if (oo(i4.target) || !jd(i4) || !this.instance.is_capturing()) return;
    const s2 = this.Em(null == t ? void 0 : t.location.href);
    if (O(s2)) return;
    const n2 = this.qm(i4, "click");
    this.xm.set(i4, { url: s2, properties: n2 }), (null === (e2 = this.rageclicks) || void 0 === e2 ? void 0 : e2.isRageClick(i4.clientX, i4.clientY, (/* @__PURE__ */ new Date()).getTime(), yo(i4))) && No(yo(i4), this.instance.config.rageclick) && this.vt(s2, Ci(Ci({}, n2), {}, { type: "rageclick" })), this.vt(s2, n2);
  }
  Lm(i4) {
    if (oo(i4.target) || !jd(i4)) return;
    O(this.Rm) && (this.wm = this.instance.is_capturing()), clearTimeout(this.Rm);
    const e2 = null == t ? void 0 : t.location.href;
    this.Rm = setTimeout(() => {
      if (this.Rm = void 0, !this.wm || !this.instance.is_capturing() || (null == t ? void 0 : t.location.href) !== e2) return;
      const s2 = this.Em(e2);
      O(s2) || this.vt(s2, this.qm(i4, "mousemove"));
    }, 500);
  }
  vt(t3, i4) {
    (1e3 > this.Bm() || this.zm()) && (this.xe = this.xe || {}, this.xe[t3] || (this.xe[t3] = []), this.xe[t3].push(i4), 1e3 > this.Bm() || this.Gh());
  }
  Bm() {
    const t3 = this.xe;
    if (!t3) return 0;
    let i4 = 0;
    for (const e2 of Object.keys(t3)) i4 += t3[e2].length;
    return i4;
  }
  zm() {
    return !O(this.$m) || this.instance.Lh();
  }
  Gh() {
    this.xe && !C(this.xe) && this.zm() && this.instance.capture("$$heatmap", { $heatmap_data: this.getAndClearBuffer() });
  }
}, deadClicksAutocapture: wl, webVitalsAutocapture: class extends Od {
  constructor(t3) {
    super({ getConfig: () => t3.config, loadObservers: (i4, e2) => ((t4, i5, e3) => {
      var s2;
      const n2 = () => {
        const t5 = i5(), e4 = d.__PosthogExtensions__, s3 = null == e4 ? void 0 : e4.postHogWebVitalsCallbacksByFlavor;
        return (null == s3 ? void 0 : s3[t5]) || ("web-vitals" === t5 && O(s3) ? null == e4 ? void 0 : e4.postHogWebVitalsCallbacks : void 0);
      }, r2 = n2();
      r2 ? e3(r2) : null === (s2 = ns(t4)) || void 0 === s2 || s2(t4, i5(), (t5) => {
        if (t5) return void Ze.error("[Web Vitals] failed to load script", t5);
        const i6 = n2();
        i6 ? e3(i6) : Ze.error("[Web Vitals] callbacks not loaded - not starting");
      });
    })(t3, i4, e2) });
  }
}, exceptionObserver: class {
  constructor(i4) {
    this.xe = [], this.mo = false, this.Ff = () => {
      if (!t || !this.isEnabled) return;
      const { wrapOnError: i5, wrapUnhandledRejection: e2, wrapConsoleError: s2 } = null !== (n2 = yd) && void 0 !== n2 ? n2 : yd = (function({ builder: t3, window: i6, diagnosticPrefix: e3, logger: s3 }) {
        return { wrapOnError(e4) {
          i6 || null == s3 || s3.info("window not available, cannot wrap onerror");
          const n3 = { next: vd(() => i6.onerror, void 0), checksNext: true };
          let r3 = e4;
          const o3 = function(...i7) {
            var e5;
            r3 && fd(r3, () => t3.buildFromUnknown((([t4, i8, e6, s5, n4]) => {
              if (null != n4) return n4;
              if (R(t4) && R(i8) && i8.length > 0 && "u" > typeof ErrorEvent) try {
                return new ErrorEvent("error", { message: t4, filename: i8, lineno: null != e6 ? e6 : 0, colno: null != s5 ? s5 : 0 });
              } catch (t5) {
              }
              return t4;
            })(i7), { mechanism: { handled: false } }));
            const { next: s4 } = n3;
            return !!pd(s4) && null !== (e5 = s4(...i7)) && void 0 !== e5 && e5;
          };
          return i6.onerror = o3, _d(o3, n3), () => {
            r3 = void 0, gd(i6, "onerror", o3, n3);
          };
        }, wrapUnhandledRejection(e4, n3 = false) {
          i6 || null == s3 || s3.info("window not available, cannot wrap onUnhandledRejection");
          const r3 = { next: vd(() => i6.onunhandledrejection, void 0), checksNext: true };
          let o3 = e4;
          const l3 = function(i7) {
            var e5;
            o3 && fd(o3, () => t3.buildFromUnknown(i7, { mechanism: { handled: false } }));
            const { next: s4 } = r3;
            return pd(s4) ? null !== (e5 = s4(i7)) && void 0 !== e5 && e5 : n3;
          };
          return i6.onunhandledrejection = l3, _d(l3, r3), () => {
            o3 = void 0, gd(i6, "onunhandledrejection", l3, r3);
          };
        }, wrapConsoleError(i7) {
          const n3 = console;
          n3 || null == s3 || s3.info("console not available, cannot wrap console.error");
          const r3 = { next: vd(() => n3.error, void 0), checksNext: true };
          let o3 = i7;
          const l3 = function(...i8) {
            o3 && !vd(() => i8.length > 1 && R(i8[0]) && (e3.test(i8[0]) || "rrweb logger error:" === i8[0]), false) && fd(o3, () => {
              let e4;
              e4 = 1 == i8.length ? i8[0] : i8.join(" ");
              const s5 = i8.find((t4) => t4 instanceof Error);
              return t3.buildFromUnknown(s5 || e4, { mechanism: { handled: true, type: "onconsole" }, syntheticException: new Error("PostHog syntheticException"), skipFirstLines: 2 });
            });
            const { next: s4 } = r3;
            pd(s4) && s4(...i8);
          };
          return n3.error = l3, _d(l3, r3), vd(() => {
            l3.__rrweb_original__ = dd(r3.next);
          }, void 0), () => {
            o3 = void 0, gd(n3, "error", l3, r3);
          };
        } };
      })({ builder: ln(), window: t, diagnosticPrefix: /^\[PostHog\.js\](?: |$)/, logger: md });
      var n2;
      try {
        var r2, o2, l2;
        this.Y.capture_unhandled_errors ? this.Hm || (this.Hm = i5((t3) => this.captureException(t3, "capture_unhandled_errors"))) : (null === (r2 = this.Hm) || void 0 === r2 || r2.call(this), this.Hm = void 0), this.Y.capture_unhandled_rejections ? this.Um || (this.Um = e2((t3) => this.captureException(t3, "capture_unhandled_rejections"))) : (null === (o2 = this.Um) || void 0 === o2 || o2.call(this), this.Um = void 0), this.Y.capture_console_errors ? this.Wm || (this.Wm = s2((t3) => this.captureException(t3, "capture_console_errors"))) : (null === (l2 = this.Wm) || void 0 === l2 || l2.call(this), this.Wm = void 0);
      } catch (t3) {
        md.error("failed to start", t3), this.Vm();
      }
    }, this._instance = i4, this.ve = (function(t3, i5) {
      return new tt(Ci(Ci({}, (function(t4 = {}) {
        var i6, e2, s2, n2;
        return { refillRate: null !== (i6 = null !== (e2 = t4.exceptionRateLimiterRefillRate) && void 0 !== e2 ? e2 : t4.__exceptionRateLimiterRefillRate) && void 0 !== i6 ? i6 : 1, bucketSize: null !== (s2 = null !== (n2 = t4.exceptionRateLimiterBucketSize) && void 0 !== n2 ? n2 : t4.__exceptionRateLimiterBucketSize) && void 0 !== s2 ? s2 : 10 };
      })(t3)), {}, { refillInterval: 1e4, $: i5 }));
    })(this._instance.config.error_tracking, md), this.Y = this.Gm(), this.startIfEnabledOrStop();
  }
  Gm() {
    var t3;
    const i4 = this._instance.config.capture_exceptions;
    return O(i4) && O(this.Qm) && this._instance.Lh() && !(null === (t3 = d._POSTHOG_REMOTE_CONFIG) || void 0 === t3 || null === (t3 = t3[this._instance.config.token]) || void 0 === t3 ? void 0 : t3.config) && (this.Qm = !!this._instance.get_property(Ss)), (function(t4, i5) {
      const e2 = { capture_unhandled_errors: false, capture_unhandled_rejections: false, capture_console_errors: false };
      return P(t4) ? Ci(Ci({}, e2), t4) : (O(t4) ? i5 : t4) ? Ci(Ci({}, e2), {}, { capture_unhandled_errors: true, capture_unhandled_rejections: true }) : e2;
    })(i4, false !== this.Qm);
  }
  get isEnabled() {
    return !this.mo && (this.Y.capture_console_errors || this.Y.capture_unhandled_errors || this.Y.capture_unhandled_rejections);
  }
  startIfEnabledOrStop() {
    if (this.isEnabled) for (md.info("enabled"), this.Ff(); this.xe.length && this.isEnabled && !this.Jm(); ) {
      const t3 = this.xe.shift();
      t3.consent === this._instance.consent.consent && t3.cookielessMode === this._instance.config.cookieless_mode && this.captureException(t3.properties, t3.captureType, t3.timestamp, t3.capturedProperties, t3.lastAttachedStep);
    }
    else this.Vm(), this.reset();
  }
  Jm() {
    return O(this._instance.config.capture_exceptions) && O(this.Qm);
  }
  reset() {
    this.xe = [];
  }
  dispose() {
    this.mo = true, this.Vm(), this.reset();
  }
  Vm() {
    var t3, i4, e2;
    null === (t3 = this.Hm) || void 0 === t3 || t3.call(this), this.Hm = void 0, null === (i4 = this.Um) || void 0 === i4 || i4.call(this), this.Um = void 0, null === (e2 = this.Wm) || void 0 === e2 || e2.call(this), this.Wm = void 0;
  }
  onRemoteConfig(t3) {
    var i4;
    t3.ok && "autocaptureExceptions" in t3.config ? (this.Qm = !!t3.config.autocaptureExceptions, null === (i4 = this._instance.persistence) || void 0 === i4 || i4.register({ $exception_capture_enabled_server_side: this.Qm })) : O(this.Qm) && (this.Qm = !!this._instance.get_property(Ss)), this.Y = this.Gm(), this.startIfEnabledOrStop();
  }
  onConfigChange(t3 = {}, i4) {
    (["property_denylist", "sanitize_properties", "mask_personal_data_properties", "custom_personal_data_properties", "disable_capture_url_hashes", "error_tracking"].some((i5) => i5 in t3) || "person_profiles" in t3 && t3.person_profiles !== (null == i4 ? void 0 : i4.person_profiles)) && this.reset(), this.Y = this.Gm();
  }
  captureException(t3, i4, e2, s2, n2) {
    try {
      var r2, o2;
      if (!this._instance.is_capturing()) return void this.reset();
      if (!this.isEnabled || i4 && !this.Y[i4]) return;
      if (this.Jm()) {
        if (100 > this.xe.length) {
          var l2;
          const s3 = null != e2 ? e2 : /* @__PURE__ */ new Date(), n3 = null === (l2 = this._instance.exceptions) || void 0 === l2 ? void 0 : l2.prepareExceptionProperties(t3, s3);
          n3 && this.xe.push({ properties: t3, capturedProperties: n3.properties, lastAttachedStep: n3.lastAttachedStep, timestamp: s3, captureType: i4, consent: this._instance.consent.consent, cookielessMode: this._instance.config.cookieless_mode });
        }
        return;
      }
      const d2 = null !== (h2 = null == (a2 = t3) || null === (u2 = a2.$exception_list) || void 0 === u2 || null === (u2 = u2[0]) || void 0 === u2 ? void 0 : u2.type) && void 0 !== h2 ? h2 : "Exception";
      if (this.ve.consumeRateLimit(d2)) return void md.info("Skipping exception capture because of client rate limiting.", { exception: d2 });
      const c2 = "capture_console_errors" === i4 && true === (null === (r2 = t3.$exception_list) || void 0 === r2 || null === (r2 = r2[0]) || void 0 === r2 || null === (r2 = r2.mechanism) || void 0 === r2 ? void 0 : r2.synthetic);
      null === (o2 = this._instance.exceptions) || void 0 === o2 || o2.sendExceptionEvent(t3, e2, s2, n2, c2);
    } catch (t4) {
    }
    var a2, h2, u2;
  }
}, exceptions: class {
  constructor(t3) {
    this.Zm = [], this.Km = ln(), this._instance = t3, this.Ym = me(this.Xm()), this.ty = new ye(this.Ym);
  }
  Kv() {
    const t3 = this._instance.get_property(tn);
    this.Zm = x(t3) ? t3 : [];
  }
  onConfigChange() {
    this.Ym = me(this.Xm()), this.ty.setConfig(this.Ym);
  }
  onRemoteConfig(t3) {
    var i4, e2, s2;
    if (!t3.ok) return;
    const n2 = t3.config;
    if (!("errorTracking" in n2)) return;
    const r2 = null !== (i4 = null === (e2 = n2.errorTracking) || void 0 === e2 ? void 0 : e2.suppressionRules) && void 0 !== i4 ? i4 : [], o2 = null === (s2 = n2.errorTracking) || void 0 === s2 ? void 0 : s2.captureExtensionExceptions;
    this.Zm = r2, this._instance.persistence && this._instance.persistence.register({ [tn]: this.Zm, [en]: o2 });
  }
  get ey() {
    var t3;
    const i4 = !!this._instance.get_property(en), e2 = this._instance.config.error_tracking.captureExtensionExceptions;
    return null !== (t3 = null != e2 ? e2 : i4) && void 0 !== t3 && t3;
  }
  buildProperties(t3, i4) {
    return this.Km.buildFromUnknown(t3, { syntheticException: null == i4 ? void 0 : i4.syntheticException, mechanism: { handled: null == i4 ? void 0 : i4.handled } });
  }
  addExceptionStep(t3, i4) {
    this.Ym.enabled && hn(this.ty, t3, i4, qc);
  }
  prepareExceptionProperties(t3, i4) {
    const e2 = !A(t3.$exception_steps), s2 = this.iy(t3), n2 = un(t3, this.Ym.enabled ? this.ty : void 0, qc, { hasExplicitRelease: s2, configuredRelease: s2 ? void 0 : this.ny() }), r2 = !e2 && x(n2.$exception_steps) ? n2.$exception_steps : void 0, o2 = (null == r2 ? void 0 : r2.length) ? r2[r2.length - 1] : void 0;
    return { properties: this._instance.calculateEventProperties("$exception", n2, i4, void 0, true), lastAttachedStep: o2 };
  }
  sendExceptionEvent(t3, i4, e2, s2, n2) {
    try {
      const r2 = (function(t4, i5, e3) {
        if (A(t4) || !x(t4)) return;
        const s3 = t4;
        return (function(t5, i6, e4) {
          if (0 === t5.length) return false;
          try {
            const e5 = t5.reduce((t6, { type: i7, value: e6 }) => (R(i7) && i7.length > 0 && t6.$exception_types.push(i7), R(e6) && e6.length > 0 && t6.$exception_values.push(e6), t6), { $exception_types: [], $exception_values: [] });
            return i6.some((t6) => {
              const i7 = t6.values.map((t7) => {
                const i8 = Xs[t7.operator], s4 = e5[t7.key];
                if (!i8 || !s4) return false;
                const n3 = x(t7.value) ? t7.value : [t7.value];
                return n3.length > 0 && i8(n3, s4);
              });
              return "OR" === t6.type ? i7.some(Boolean) : i7.every(Boolean);
            });
          } catch (t6) {
            return e4.warn("Failed to evaluate suppression rules. Capturing the exception.", t6), false;
          }
        })(s3, i5.suppressionRules, e3) ? { step: "Exception dropped: matched a suppression rule", log: "Skipping exception capture because a suppression rule matched" } : !i5.captureExtensionExceptions && (function(t5) {
          const i6 = t5.flatMap((t6) => {
            var i7, e5;
            return null !== (i7 = null === (e5 = t6.stacktrace) || void 0 === e5 ? void 0 : e5.frames) && void 0 !== i7 ? i7 : [];
          }), e4 = i6.filter(({ filename: t6 }) => !!t6 && rn.some((i7) => t6.startsWith(i7)));
          return 0 !== e4.length && (!e4.every(({ filename: t6 }) => !!t6 && t6.startsWith(sn)) || t5.some(({ type: t6, value: i7 }) => "NoResponse" === t6 || R(i7) && nn.some(({ value: t7, exact: e5 }) => e5 ? i7 === t7 : i7.includes(t7))) && !i6.some(({ in_app: t6, filename: i7 }) => t6 && !(null == i7 ? void 0 : i7.startsWith(sn))));
        })(s3) ? { step: "Exception dropped: thrown by a browser extension", log: "Skipping exception capture because it was thrown by an extension" } : !i5.captureExtensionExceptions && (function(t5) {
          return t5.some(({ value: t6 }) => R(t6) && on.some((i6) => t6.includes(i6)));
        })(s3) ? { step: "Exception dropped: thrown by an injected browser script", log: "Skipping exception capture because it was thrown by an injected browser script" } : !i5.capturePostHogExceptions && (function(t5) {
          var i6, e4, s4, n3;
          const r3 = null !== (i6 = null === (e4 = t5[0]) || void 0 === e4 || null === (e4 = e4.stacktrace) || void 0 === e4 ? void 0 : e4.frames) && void 0 !== i6 ? i6 : [], o3 = r3[r3.length - 1];
          return null !== (s4 = null == o3 || null === (n3 = o3.filename) || void 0 === n3 ? void 0 : n3.includes("posthog.com/static")) && void 0 !== s4 && s4;
        })(s3) ? { step: "Exception dropped: thrown by the PostHog SDK", log: "Skipping exception capture because it was thrown by the PostHog SDK" } : void 0;
      })(t3.$exception_list, { suppressionRules: this.Zm, captureExtensionExceptions: this.ey, capturePostHogExceptions: !!n2 || !!this._instance.config.error_tracking.__capturePostHogExceptions }, qc);
      if (r2) return this.Ym.enabled && hn(this.ty, r2.step, void 0, qc), void qc.info(r2.log);
      let o2 = t3;
      if (!e2) {
        const i5 = this.iy(t3);
        o2 = un(t3, this.Ym.enabled ? this.ty : void 0, qc, { hasExplicitRelease: i5, configuredRelease: i5 ? void 0 : this.ny() });
      }
      try {
        const t4 = { _noTruncate: true, _batchKey: "exceptionEvent", vf: true, timestamp: i4 }, n3 = e2 ? this._instance.Ju("$exception", o2, t4, e2) : this._instance.capture("$exception", o2, t4);
        return n3 && (e2 ? s2 && this.ty.clearThrough(s2) : this.ty.clear()), n3;
      } catch (t4) {
        return an(t4) || qc.error("Failed to capture exception event. Dropping this exception.", t4), void (e2 || this.ty.clear());
      }
    } catch (t4) {
      return void (an(t4) || qc.error("Failed to process exception event. Ignoring this exception.", t4));
    }
  }
  Xm() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this._instance.config.error_tracking) || void 0 === i4 ? void 0 : i4.exception_steps) && void 0 !== t3 ? t3 : {};
  }
  iy(t3) {
    const i4 = (i5) => {
      var e2, s2;
      return null !== (e2 = null !== (s2 = t3[i5]) && void 0 !== s2 ? s2 : this._instance.getSessionProperty(i5)) && void 0 !== e2 ? e2 : this._instance.get_property(i5);
    };
    return !(A(i4("$release_id")) && (A(i4("$app_namespace")) || A(i4("$app_version")) && A(i4("$app_build"))));
  }
  ny() {
    var t3;
    const i4 = null === (t3 = this._instance.config.error_tracking) || void 0 === t3 ? void 0 : t3.release;
    if (!P(i4)) return;
    const e2 = (t4) => R(t4) && t4.trim() || void 0, s2 = e2(i4.id);
    if (s2 && O(i4.name) && O(i4.version) && O(i4.build)) return { $release_id: s2 };
    const n2 = e2(i4.name), r2 = e2(i4.version);
    if (O(i4.id) && n2 && r2) {
      const t4 = e2(i4.build);
      return Ci({ $app_namespace: n2, $app_version: r2 }, t4 ? { $app_build: t4 } : {});
    }
  }
}, productTours: class {
  constructor(t3) {
    this.sy = false, this._instance = t3;
  }
  initialize() {
    var i4;
    const e2 = this._instance.persistence;
    if (e2 && !(null === (i4 = e2.isDisabled) || void 0 === i4 ? void 0 : i4.call(e2)) && Ld.some((t3) => t3 in e2.props)) {
      e2.unregister(Ld);
      try {
        var s2;
        const i5 = null == t ? void 0 : t.localStorage;
        if (i5) {
          const t3 = [];
          for (let e3 = 0; i5.length > e3; e3++) {
            const s3 = i5.key(e3);
            s3 && Bd.some((t4) => s3.startsWith(t4)) && t3.push(s3);
          }
          t3.forEach((t4) => i5.removeItem(t4));
        }
        null == t || null === (s2 = t.sessionStorage) || void 0 === s2 || s2.removeItem("ph_active_product_tour");
      } catch (t3) {
      }
    }
  }
  oy() {
    this.sy || (this.sy = true, Nd.warn("posthog.productTours is deprecated and does nothing. Product tours has been removed."));
  }
  loadIfEnabled() {
  }
  getProductTours(t3, i4 = false) {
    this.oy(), t3([], { isLoaded: true });
  }
  getActiveProductTours(t3) {
    this.oy(), t3([], { isLoaded: true });
  }
  showProductTour(t3) {
    this.oy();
  }
  previewTour(t3) {
    this.oy();
  }
  dismissProductTour() {
    this.oy();
  }
  nextStep() {
    this.oy();
  }
  previousStep() {
    this.oy();
  }
  clearCache() {
    this.oy();
  }
  resetTour(t3) {
    this.oy();
  }
  resetAllTours() {
    this.oy();
  }
  cancelPendingTour(t3) {
    this.oy();
  }
}, siteApps: class {
  constructor(t3) {
    this._instance = t3, this.ly = 0, this.uy = [], this.apps = {};
  }
  get isEnabled() {
    return !!this._instance.config.opt_in_site_apps && !this._instance.config.require_subresource_integrity;
  }
  hy(t3, i4) {
    if (!i4) return;
    const e2 = this.globalsForEvent(i4);
    this.uy.push(e2), this.uy.length > 1e3 && (this.uy = this.uy.slice(10));
  }
  get siteAppLoaders() {
    var t3;
    return null === (t3 = d._POSTHOG_REMOTE_CONFIG) || void 0 === t3 || null === (t3 = t3[this._instance.config.token]) || void 0 === t3 ? void 0 : t3.siteApps;
  }
  initialize() {
    if (this._instance.config.opt_in_site_apps && !this.isEnabled && Ud.critical("opt_in_site_apps is ignored: require_subresource_integrity disables site apps"), this.isEnabled) {
      const t3 = this._instance._addCaptureHook(this.hy.bind(this));
      this.vy = () => {
        t3(), this.uy = [], this.vy = void 0;
      };
    }
  }
  globalsForEvent(t3) {
    var i4, e2, s2, n2, r2, o2, l2;
    if (!t3) throw new Error("Event payload is required");
    const a2 = {}, h2 = this._instance.get_property("$groups") || [], u2 = this._instance.get_property("$stored_group_properties") || {};
    for (const [t4, i5] of Object.entries(u2)) a2[t4] = { id: h2[t4], type: t4, properties: i5 };
    const { $set_once: d2, $set: c2 } = t3, v2 = Ci(Ci({}, t3), {}, { properties: Ci(Ci(Ci({}, t3.properties), c2 ? { $set: Ci(Ci({}, null !== (i4 = null === (e2 = t3.properties) || void 0 === e2 ? void 0 : e2.$set) && void 0 !== i4 ? i4 : {}), c2) } : {}), d2 ? { $set_once: Ci(Ci({}, null !== (s2 = null === (n2 = t3.properties) || void 0 === n2 ? void 0 : n2.$set_once) && void 0 !== s2 ? s2 : {}), d2) } : {}), elements_chain: null !== (r2 = null === (o2 = t3.properties) || void 0 === o2 ? void 0 : o2.$elements_chain) && void 0 !== r2 ? r2 : "", distinct_id: null === (l2 = t3.properties) || void 0 === l2 ? void 0 : l2.distinct_id });
    return delete v2.$set, delete v2.$set_once, { event: v2, person: { properties: this._instance.get_property("$stored_person_properties") }, groups: a2 };
  }
  py(t3) {
    var i4;
    const e2 = null === (i4 = t3.tagName) || void 0 === i4 ? void 0 : i4.toLowerCase();
    if ("style" === e2 && this._instance.config.prepare_external_dependency_stylesheet) {
      return this._instance.config.prepare_external_dependency_stylesheet(t3) || (Ud.error("prepare_external_dependency_stylesheet returned null"), null);
    }
    if ("script" === e2 && this._instance.config.prepare_external_dependency_script) {
      return this._instance.config.prepare_external_dependency_script(t3) || (Ud.error("prepare_external_dependency_script returned null"), null);
    }
    return t3;
  }
  gy() {
    var t3, i4, e2, n2, r2, o2, l2, a2;
    if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {
    };
    const h2 = null == s ? void 0 : s.defaultView, u2 = null == h2 || null === (t3 = h2.Node) || void 0 === t3 ? void 0 : t3.prototype;
    if (!h2 || !u2) return () => {
    };
    if (this.ly++, this.my) return this.yy();
    const d2 = [], c2 = this, v2 = /* @__PURE__ */ new WeakSet(), f2 = (t4, i5, e3) => {
      if (!(null == t4 ? void 0 : t4[i5])) return;
      const s2 = t4[i5];
      t4[i5] = e3(s2), d2.push(() => {
        t4[i5] = s2;
      });
    }, p2 = (t4) => {
      if (v2.has(t4)) return t4;
      const i5 = c2.py(t4);
      return i5 && v2.add(i5), i5;
    }, _2 = (t4) => t4.map((t5) => "string" == typeof t5 ? t5 : p2(t5)).filter((t5) => !F(t5));
    return f2(u2, "appendChild", (t4) => function(i5) {
      const e3 = p2(i5);
      return e3 ? t4.call(this, e3) : i5;
    }), f2(u2, "insertBefore", (t4) => function(i5, e3) {
      const s2 = p2(i5);
      return s2 ? t4.call(this, s2, e3) : i5;
    }), f2(u2, "replaceChild", (t4) => function(i5, e3) {
      const s2 = p2(i5);
      return s2 ? t4.call(this, s2, e3) : e3;
    }), [null === (i4 = h2.Element) || void 0 === i4 ? void 0 : i4.prototype, null === (e2 = h2.Document) || void 0 === e2 ? void 0 : e2.prototype, null === (n2 = h2.DocumentFragment) || void 0 === n2 ? void 0 : n2.prototype].forEach((t4) => {
      f2(t4, "append", (t5) => function(...i5) {
        return t5.apply(this, _2(i5));
      }), f2(t4, "prepend", (t5) => function(...i5) {
        return t5.apply(this, _2(i5));
      });
    }), [null === (r2 = h2.Element) || void 0 === r2 ? void 0 : r2.prototype, null === (o2 = h2.CharacterData) || void 0 === o2 ? void 0 : o2.prototype, null === (l2 = h2.DocumentType) || void 0 === l2 ? void 0 : l2.prototype].forEach((t4) => {
      f2(t4, "before", (t5) => function(...i5) {
        return t5.apply(this, _2(i5));
      }), f2(t4, "after", (t5) => function(...i5) {
        return t5.apply(this, _2(i5));
      }), f2(t4, "replaceWith", (t5) => function(...i5) {
        const e3 = _2(i5);
        return i5.length && !e3.length ? void 0 : t5.apply(this, e3);
      });
    }), f2(null === (a2 = h2.Element) || void 0 === a2 ? void 0 : a2.prototype, "insertAdjacentElement", (t4) => function(i5, e3) {
      const s2 = p2(e3);
      return s2 ? t4.call(this, i5, s2) : null;
    }), this.my = () => {
      d2.forEach((t4) => t4()), this.my = void 0;
    }, this.yy();
  }
  yy() {
    let t3 = false;
    return () => {
      var i4;
      t3 || (t3 = true, this.ly--, 0 === this.ly && (null === (i4 = this.my) || void 0 === i4 || i4.call(this)));
    };
  }
  by(t3, i4 = true) {
    const e2 = this.gy();
    try {
      const s2 = t3(e2);
      return i4 && e2(), s2;
    } catch (t4) {
      throw e2(), t4;
    }
  }
  setupSiteApp(t3) {
    const i4 = this.apps[t3.id], e2 = () => {
      var e3;
      !i4.errored && this.uy.length && (Ud.info(`Processing ${this.uy.length} events for site app with id ${t3.id}`), this.uy.forEach((t4) => this.by(() => {
        var e4;
        return null === (e4 = i4.processEvent) || void 0 === e4 ? void 0 : e4.call(i4, t4);
      })), i4.processedBuffer = true), Object.values(this.apps).every((t4) => t4.processedBuffer || t4.errored) && (null === (e3 = this.vy) || void 0 === e3 || e3.call(this));
    };
    let s2 = false;
    const n2 = (n3) => {
      i4.errored = !n3, i4.loaded = true, Ud.info(`Site app with id ${t3.id} ${n3 ? "loaded" : "errored"}`), s2 && e2();
    };
    try {
      const { processEvent: e3 } = this.by((i5) => t3.init({ posthog: this._instance, callback(t4) {
        i5(), n2(t4);
      } }), false);
      e3 && (i4.processEvent = e3), s2 = true;
    } catch (i5) {
      Ud.error(zd + t3.id, i5), n2(false);
    }
    if (s2 && i4.loaded) try {
      e2();
    } catch (e3) {
      Ud.error(`Error while processing buffered events PostHog app with config id ${t3.id}`, e3), i4.errored = true;
    }
  }
  _y() {
    const t3 = this.siteAppLoaders || [];
    for (const i4 of t3) this.apps[i4.id] = { id: i4.id, loaded: false, errored: false, processedBuffer: false };
    for (const i4 of t3) this.setupSiteApp(i4);
  }
  wy(t3) {
    if (0 === Object.keys(this.apps).length) return;
    const i4 = this.globalsForEvent(t3);
    for (const e2 of Object.values(this.apps)) try {
      this.by(() => {
        var t4;
        return null === (t4 = e2.processEvent) || void 0 === t4 ? void 0 : t4.call(e2, i4);
      });
    } catch (i5) {
      Ud.error(`Error while processing event ${t3.event} for site app ${e2.id}`, i5);
    }
  }
  onRemoteConfig(t3) {
    var i4, e2, s2;
    if (null === (i4 = this.siteAppLoaders) || void 0 === i4 ? void 0 : i4.length) return this.isEnabled ? (this._y(), void this._instance.on("eventCaptured", (t4) => this.wy(t4))) : void Ud.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
    if (null === (e2 = this.vy) || void 0 === e2 || e2.call(this), !t3.ok) return;
    const n2 = t3.config;
    if (null === (s2 = n2.siteApps) || void 0 === s2 ? void 0 : s2.length) if (this.isEnabled) for (const { id: t4, url: i5 } of n2.siteApps) {
      var r2, o2;
      d[`__$$ph_site_app_${t4}`] = this._instance, null === (r2 = d.__PosthogExtensions__) || void 0 === r2 || null === (o2 = r2.loadSiteApp) || void 0 === o2 || o2.call(r2, this._instance, i5, (i6) => {
        if (i6) return Ud.error(zd + t4, i6);
      });
    }
    else Ud.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
  }
}, surveys: class extends Jd {
  constructor(t3) {
    super(new Yd(t3));
  }
}, tracingHeaders: class {
  constructor(t3) {
    this._instance = t3, this.ky = void 0, this.Sy = void 0, this.xy = void 0, this.$y = void 0, this.Cy = [], this.Ty = () => so(this._instance.config, this._instance.consent) ? ir : this._instance.get_distinct_id(), this.My = () => so(this._instance.config, this._instance.consent) ? void 0 : this._instance.sessionManager, this.Ff = () => {
      const { hostnames: t4, traceparentTargets: i4 } = this.Iy();
      var e2, s2;
      t4 || i4 ? (t4 || x(this.xy) || (this.xy = []), this.$y !== this.xy && (this.Vm(), this.$y = this.xy), O(this.ky) && (this.ky = null === (e2 = d.__PosthogExtensions__) || void 0 === e2 || null === (e2 = e2.tracingHeadersPatchFns) || void 0 === e2 ? void 0 : e2._patchXHR(this.xy, this.Ty, this._instance.sessionManager, this.Cy, this.My)), O(this.Sy) && (this.Sy = null === (s2 = d.__PosthogExtensions__) || void 0 === s2 || null === (s2 = s2.tracingHeadersPatchFns) || void 0 === s2 ? void 0 : s2._patchFetch(this.xy, this.Ty, this._instance.sessionManager, this.Cy, this.My))) : this.Vm();
    };
  }
  initialize() {
    this.startIfEnabledOrStop();
  }
  oc(t3) {
    var i4, e2;
    (null === (i4 = d.__PosthogExtensions__) || void 0 === i4 ? void 0 : i4.tracingHeadersPatchFns) ? t3() : null === (e2 = ns(this._instance)) || void 0 === e2 || e2(this._instance, "tracing-headers", (i5) => {
      if (i5) return Sd.error("failed to load script", i5);
      t3();
    });
  }
  Ey() {
    var t3, i4;
    return null !== (t3 = null !== (i4 = this._instance.config.tracing_headers) && void 0 !== i4 ? i4 : this._instance.config.addTracingHeaders) && void 0 !== t3 ? t3 : this._instance.config.__add_tracing_headers;
  }
  Ay() {
    const t3 = this.Ey();
    return x(t3) ? (x(this.xy) ? this.xy.splice(0, this.xy.length, ...t3) : this.xy = [...t3], t3.length > 0 ? this.xy : void 0) : !x(this.xy) || (this.xy.splice(0), t3) ? (this.xy = t3 || void 0, this.xy) : void 0;
  }
  Ry() {
    const t3 = this._instance.config.trace_propagation_targets, i4 = x(t3) ? t3.filter((t4) => R(t4) && !!t4) : [];
    return this.Cy.splice(0, this.Cy.length, ...i4), i4.length > 0 ? this.Cy : void 0;
  }
  Iy() {
    return { hostnames: this.Ay(), traceparentTargets: this.Ry() };
  }
  Vm() {
    var t3, i4;
    null === (t3 = this.ky) || void 0 === t3 || t3.call(this), null === (i4 = this.Sy) || void 0 === i4 || i4.call(this), this.ky = void 0, this.Sy = void 0;
  }
  startIfEnabledOrStop() {
    const { hostnames: t3, traceparentTargets: i4 } = this.Iy();
    t3 || i4 ? this.oc(this.Ff) : this.Vm();
  }
}, toolbar: class {
  constructor(t3) {
    this.instance = t3;
  }
  initialize() {
    return this.maybeLoadToolbar();
  }
  maybeLoadToolbar(i4 = void 0, e2 = void 0, n2 = void 0) {
    var r2, o2;
    if (kr(this.instance.config)) return false;
    if (!t || !s) return false;
    i4 = null !== (r2 = i4) && void 0 !== r2 ? r2 : t.location, n2 = null !== (o2 = n2) && void 0 !== o2 ? o2 : t.history;
    try {
      if (!e2) {
        try {
          t.localStorage.setItem("test", "test"), t.localStorage.removeItem("test");
        } catch (t3) {
          return false;
        }
        e2 = null == t ? void 0 : t.localStorage;
      }
      const s2 = ((t3, i5, e3, s3, n3) => {
        const r3 = i5 ? Es(() => atob(decodeURIComponent(i5))) || Es(() => decodeURIComponent(i5)) : null;
        let o3;
        return r3 && "ph_authorize" === r3.action ? (o3 = r3, o3.source = "url", Object.keys(o3).length > 0 && (r3.desiredHash ? e3.hash = r3.desiredHash : n3 ? n3.replaceState(n3.state, "", e3.pathname + e3.search) : e3.hash = "")) : (o3 = JSON.parse(s3.getItem("_postHogToolbarParams") || "{}"), o3.source = "localstorage", delete o3.userIntent), o3.token && o3.token === t3 ? o3 : void 0;
      })(this.instance.config.token, Qd || Wl(i4.hash, "__posthog") || Wl(i4.hash, "state"), i4, e2, n2);
      return !!s2 && (this.loadToolbar(s2), true);
    } catch (t3) {
      return false;
    }
  }
  loadToolbar(i4) {
    const e2 = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics;
    return xs(Ci(Ci({ token: this.instance.config.token }, i4), {}, { apiURL: this.instance.requestRouter.endpointFor("ui") }, e2 ? { instrument: false } : {}), this.instance, Xd, (t3) => {
      var i5;
      return null === (i5 = ns(this.instance)) || void 0 === i5 ? void 0 : i5(this.instance, "toolbar", t3);
    }, (i5) => Er(t, "turbolinks:load", i5));
  }
  Oy(t3) {
    return this.loadToolbar(t3);
  }
  maybeLoadEditor(t3 = void 0, i4 = void 0, e2 = void 0) {
    return this.maybeLoadToolbar(t3, i4, e2);
  }
}, experiments: class i3 {
  get Y() {
    return this._instance.config;
  }
  constructor(t3) {
    this._instance = t3, this.Py = 0, this.getWebExperimentsAndEvaluateDisplayLogic = (t4 = false) => {
      this.getWebExperiments((t5) => {
        i3.Fy("retrieved web experiments from the server"), this.Dy = /* @__PURE__ */ new Map();
        const e2 = ++this.Py;
        t5.forEach((t6) => {
          if (t6.feature_flag_key) {
            var s2;
            this.Dy && (i3.Fy("setting flag key ", t6.feature_flag_key, " to web experiment ", t6), null === (s2 = this.Dy) || void 0 === s2 || s2.set(t6.feature_flag_key, t6));
            const e3 = t6.feature_flag_key, n2 = this._instance.getFeatureFlag(e3);
            R(n2) && t6.variants[n2] && this.Ly(t6, n2, e3);
          } else if (t6.variants) for (const s3 in t6.variants) {
            const n2 = t6.variants[s3];
            i3.Ny(n2, this._instance) && this.jy(t6.name, s3, n2.transforms, () => this.Py === e2 && i3.qy(n2, this._instance));
          }
        });
      }, t4);
    }, this._instance.onFeatureFlags((t4) => {
      this.onFeatureFlags(t4);
    });
  }
  initialize() {
    var t3, i4;
    this.Y.disable_web_experiments || this.Y.disable_external_dependency_loading || this._is_bot() || (null === (t3 = d.__PosthogExtensions__) || void 0 === t3 || null === (t3 = t3.webExperiments) || void 0 === t3 ? void 0 : t3.createHtmlSanitizer) || null === (i4 = ns(this._instance)) || void 0 === i4 || i4(this._instance, "web-experiments", () => {
    });
  }
  onFeatureFlags(t3) {
    if (this._is_bot()) i3.Fy(Wc);
    else if (!this.Y.disable_web_experiments) {
      if (A(this.Dy)) return this.Dy = /* @__PURE__ */ new Map(), this.loadIfEnabled(), void this.previewWebExperiment();
      i3.Fy("applying feature flags", t3), t3.forEach((t4) => {
        var i4;
        if (this.Dy && (null === (i4 = this.Dy) || void 0 === i4 ? void 0 : i4.has(t4))) {
          var e2;
          const i5 = this._instance.getFeatureFlag(t4), s2 = null === (e2 = this.Dy) || void 0 === e2 ? void 0 : e2.get(t4);
          i5 && (null == s2 ? void 0 : s2.variants[i5]) && this.Ly(s2, i5, t4);
        }
      });
    }
  }
  previewWebExperiment() {
    const t3 = i3.getWindowLocation();
    if (null == t3 ? void 0 : t3.search) {
      const e2 = ql(null == t3 ? void 0 : t3.search, "__experiment_id"), s2 = ql(null == t3 ? void 0 : t3.search, "__experiment_variant");
      e2 && s2 && (i3.Fy(`previewing web experiments ${e2} && ${s2}`), this.getWebExperiments((t4) => {
        this.By(parseInt(e2), s2, t4);
      }, false, true));
    }
  }
  loadIfEnabled() {
    this.Y.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic();
  }
  getWebExperiments(t3, i4, e2) {
    if (this.Y.disable_web_experiments && !e2) return t3([]);
    const s2 = this._instance.get_property("$web_experiments");
    if (s2 && !i4) return t3(s2);
    this._instance._send_request({ url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this.Y.token}`), method: "GET", timestampMode: "query", callback: (i5) => t3(200 === i5.statusCode && i5.json && i5.json.experiments || []) });
  }
  By(t3, e2, s2) {
    const n2 = s2.filter((i4) => i4.id === t3);
    n2 && n2.length > 0 && (i3.Fy(`Previewing web experiment [${n2[0].name}] with variant [${e2}]`), this.jy(n2[0].name, e2, n2[0].variants[e2].transforms));
  }
  Ly(t3, e2, s2) {
    const n2 = this.Py, r2 = t3.variants[e2];
    i3.qy(r2, this._instance) ? this.jy(t3.name, e2, r2.transforms, () => this.Py === n2 && this._instance.getFeatureFlag(s2, { send_event: false }) === e2 && i3.qy(r2, this._instance)) : i3.Fy(`skipping variant ${e2} of experiment ${t3.name} because this page does not match its url conditions`);
  }
  static Ny(t3, e2) {
    return !A(t3.conditions) && i3.qy(t3, e2) && i3.zy(t3);
  }
  static qy(t3, e2) {
    var s2;
    if (A(t3.conditions) || A(null === (s2 = t3.conditions) || void 0 === s2 ? void 0 : s2.url)) return true;
    const n2 = i3.getWindowLocation();
    if (n2) {
      var r2, o2, l2;
      const i4 = ro(e2, n2.href);
      return !(null === (r2 = t3.conditions) || void 0 === r2 ? void 0 : r2.url) || Vc[null !== (o2 = null === (l2 = t3.conditions) || void 0 === l2 ? void 0 : l2.urlMatchType) && void 0 !== o2 ? o2 : "icontains"](t3.conditions.url, i4);
    }
    return false;
  }
  static getWindowLocation() {
    return null == t ? void 0 : t.location;
  }
  static zy(t3) {
    var i4;
    if (A(t3.conditions) || A(null === (i4 = t3.conditions) || void 0 === i4 ? void 0 : i4.utm)) return true;
    const e2 = Jl();
    if (e2.utm_source) {
      var s2, n2, r2, o2, l2, a2, h2, u2;
      const i5 = !(null === (s2 = t3.conditions) || void 0 === s2 || null === (s2 = s2.utm) || void 0 === s2 ? void 0 : s2.utm_campaign) || (null === (n2 = t3.conditions) || void 0 === n2 || null === (n2 = n2.utm) || void 0 === n2 ? void 0 : n2.utm_campaign) == e2.utm_campaign, d2 = !(null === (r2 = t3.conditions) || void 0 === r2 || null === (r2 = r2.utm) || void 0 === r2 ? void 0 : r2.utm_source) || (null === (o2 = t3.conditions) || void 0 === o2 || null === (o2 = o2.utm) || void 0 === o2 ? void 0 : o2.utm_source) == e2.utm_source, c2 = !(null === (l2 = t3.conditions) || void 0 === l2 || null === (l2 = l2.utm) || void 0 === l2 ? void 0 : l2.utm_medium) || (null === (a2 = t3.conditions) || void 0 === a2 || null === (a2 = a2.utm) || void 0 === a2 ? void 0 : a2.utm_medium) == e2.utm_medium, v2 = !(null === (h2 = t3.conditions) || void 0 === h2 || null === (h2 = h2.utm) || void 0 === h2 ? void 0 : h2.utm_term) || (null === (u2 = t3.conditions) || void 0 === u2 || null === (u2 = u2.utm) || void 0 === u2 ? void 0 : u2.utm_term) == e2.utm_term;
      return i5 && c2 && v2 && d2;
    }
    return false;
  }
  static Fy(t3, ...i4) {
    Ze.info(`[WebExperiments] ${t3}`, i4);
  }
  static Hy(t3, ...i4) {
    Ze.warn(`[WebExperiments] ${t3}`, i4);
  }
  jy(t3, e2, s2, n2 = () => true) {
    var r2;
    if (this._is_bot()) return void i3.Fy(Wc);
    if ("control" === e2) return void i3.Fy("Control variants leave the page unmodified.");
    const o2 = (r3) => {
      this.Y.disable_web_experiments || this._is_bot() || !n2() ? i3.Fy(`skipping stale variant ${e2} for experiment ${t3}`) : i3.Uy(t3, e2, s2, r3);
    };
    if (this.Wy) return void this.Wy.push(o2);
    const l2 = null === (r2 = d.__PosthogExtensions__) || void 0 === r2 || null === (r2 = r2.webExperiments) || void 0 === r2 ? void 0 : r2.createHtmlSanitizer;
    if (l2 || !s2.some((t4) => t4.selector && t4.html)) return i3.Uy(t3, e2, s2, l2);
    const a2 = this.Wy = [o2];
    this.Vy((t4) => {
      this.Wy = void 0, a2.forEach((i4) => i4(t4));
    });
  }
  static Uy(t3, e2, s2, n2) {
    s2.forEach((s3) => {
      if (s3.selector) {
        var r2;
        i3.Fy(`applying transform of variant ${e2} for experiment ${t3} `, s3);
        const o2 = null === (r2 = document) || void 0 === r2 ? void 0 : r2.querySelectorAll(s3.selector);
        if (!(null == o2 ? void 0 : o2.length)) return void i3.Hy(`no element on this page matches selector ${s3.selector} of variant ${e2} for experiment ${t3}`);
        const l2 = s3.html && (null == n2 ? void 0 : n2(s3.html));
        o2.forEach((t4) => {
          if ("script" === t4.localName.toLowerCase()) return;
          const i4 = t4;
          l2 && (i4.innerHTML = l2(t4)), s3.css && i4.setAttribute("style", s3.css);
        });
      }
    });
  }
  Vy(t3) {
    let e2 = false;
    const s2 = (s3, r3) => {
      e2 || (e2 = true, clearTimeout(n2), s3 || i3.Hy("skipping html transforms because the sanitizer could not be loaded", r3), t3(s3));
    }, n2 = setTimeout(() => s2(void 0, "timed out"), 1e4), r2 = ns(this._instance);
    if (!r2) return s2(void 0);
    r2(this._instance, "web-experiments", (t4) => {
      var i4;
      const e3 = null === (i4 = d.__PosthogExtensions__) || void 0 === i4 || null === (i4 = i4.webExperiments) || void 0 === i4 ? void 0 : i4.createHtmlSanitizer;
      s2(t4 ? void 0 : e3, t4);
    });
  }
  _is_bot() {
    return e && this._instance ? Zh(e, this.Y.custom_blocked_useragents) : void 0;
  }
}, conversations: class {
  constructor(t3) {
    this._instance = t3, this.Gy = void 0, this._conversationsManager = null, this.Qy = false, this.Ye = null, this.Jy = false, this.Zy = 0, this.Ky = null, this.Yy = null;
  }
  initialize() {
    this.loadIfEnabled();
  }
  onRemoteConfig(t3) {
    if (this._instance.config.disable_conversations) return void (this.Ky = null);
    if (this.Xy = t3.ok, !t3.ok) return;
    const i4 = t3.config.conversations;
    A(i4) ? this.Ky = null : (D(i4) ? this.Gy = i4 : (this.Gy = i4.enabled, this.Ye = i4), this.Gy || (this.Ky = null), this.loadIfEnabled());
  }
  reset() {
    var t3;
    null === (t3 = this._conversationsManager) || void 0 === t3 || t3.reset(), this._conversationsManager = null, this.Zy++, this.Gy = void 0, this.Ye = null, this.Xy = void 0, this.Jy = false, this.Ky = null;
  }
  loadIfEnabled() {
    if (this._conversationsManager) return;
    if (this.Qy) return;
    if (this._instance.config.disable_conversations) return;
    if (kr(this._instance.config)) return;
    if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
    const t3 = null == d ? void 0 : d.__PosthogExtensions__;
    if (t3 && !O(this.Gy) && this.Gy) if (this.Ye && this.Ye.token) {
      this.Qy = true;
      try {
        const i4 = t3.initConversations;
        if (i4) return this.tb(i4), void (this.Qy = false);
        const e2 = ns(this._instance);
        if (!e2) return void this.eb(xn);
        const s2 = this.Zy;
        e2(this._instance, "conversations", (i5) => {
          if (s2 !== this.Zy) return this.Qy = false, void this.loadIfEnabled();
          i5 || !t3.initConversations ? this.eb("Could not load conversations script", i5) : this.tb(t3.initConversations), this.Qy = false;
        });
      } catch (t4) {
        this.eb("Error initializing conversations", t4), this.Qy = false;
      }
    } else Gc.error("Conversations enabled but missing token in remote config.");
  }
  tb(t3) {
    if (this.Ye) {
      try {
        this._conversationsManager = t3(this.Ye, this._instance), this.Jy = false, Gc.info("Conversations loaded successfully");
      } catch (t4) {
        return void this.eb("Error completing conversations initialization", t4);
      }
      this.Yy && this._conversationsManager.setTheme(this.Yy), this.ib();
    } else Gc.error("Cannot complete initialization: remote config is null");
  }
  ib() {
    const t3 = this.Ky;
    this.Ky = null, this._conversationsManager && t3 && ("open" === t3 ? this._conversationsManager.open() : this._conversationsManager.close());
  }
  eb(t3, i4) {
    Gc.error(t3, i4), this._conversationsManager = null, this.Qy = false, this.Jy = true;
  }
  show() {
    this._conversationsManager ? this._conversationsManager.show() : Gc.warn("Conversations not loaded yet.");
  }
  hide() {
    "open" === this.Ky && (this.Ky = null), this._conversationsManager && this._conversationsManager.hide();
  }
  open() {
    this._conversationsManager ? (this.Ky = null, this._conversationsManager.open()) : this.Ky = "open";
  }
  close() {
    this._conversationsManager ? (this.Ky = null, this._conversationsManager.close()) : this.Ky = "close";
  }
  setTheme(t3) {
    var i4, e2;
    this.Yy = Ci(Ci(Ci({}, this.Yy), t3), {}, { dark: Ci(Ci({}, null === (i4 = this.Yy) || void 0 === i4 ? void 0 : i4.dark), null == t3 ? void 0 : t3.dark) }), null === (e2 = this._conversationsManager) || void 0 === e2 || e2.setTheme(t3);
  }
  isAvailable() {
    return true === this.Gy && !F(this._conversationsManager);
  }
  getUnavailableReason() {
    return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : kr(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : false === this.Xy ? "remote_config_failed" : O(this.Gy) ? this.Xy ? "disabled_in_project" : "remote_config_pending" : this.Gy ? A(this.Ye) || !this.Ye.token ? "missing_token" : (null == d ? void 0 : d.__PosthogExtensions__) ? this.Qy ? "initializing" : this.Jy ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project";
  }
  isVisible() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this._conversationsManager) || void 0 === i4 ? void 0 : i4.isVisible()) && void 0 !== t3 && t3;
  }
  sendMessage(t3, i4, e2) {
    var s2 = this;
    return J(function* () {
      return s2._conversationsManager ? s2._conversationsManager.sendMessage(t3, i4, e2) : (Gc.warn(Kc), null);
    })();
  }
  getMessages(t3, i4) {
    var e2 = this;
    return J(function* () {
      return e2._conversationsManager ? e2._conversationsManager.getMessages(t3, i4) : (Gc.warn(Kc), null);
    })();
  }
  markAsRead(t3) {
    var i4 = this;
    return J(function* () {
      return i4._conversationsManager ? i4._conversationsManager.markAsRead(t3) : (Gc.warn(Kc), null);
    })();
  }
  getTickets(t3) {
    var i4 = this;
    return J(function* () {
      return i4._conversationsManager ? i4._conversationsManager.getTickets(t3) : (Gc.warn(Kc), null);
    })();
  }
  requestRestoreLink(t3) {
    var i4 = this;
    return J(function* () {
      return i4._conversationsManager ? i4._conversationsManager.requestRestoreLink(t3) : (Gc.warn(Kc), null);
    })();
  }
  restoreFromToken(t3) {
    var i4 = this;
    return J(function* () {
      return i4._conversationsManager ? i4._conversationsManager.restoreFromToken(t3) : (Gc.warn(Kc), null);
    })();
  }
  restoreFromUrlToken() {
    var t3 = this;
    return J(function* () {
      return t3._conversationsManager ? t3._conversationsManager.restoreFromUrlToken() : (Gc.warn(Kc), null);
    })();
  }
  getCurrentTicketId() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this._conversationsManager) || void 0 === i4 ? void 0 : i4.getCurrentTicketId()) && void 0 !== t3 ? t3 : null;
  }
  getWidgetSessionId() {
    var t3, i4;
    return null !== (t3 = null === (i4 = this._conversationsManager) || void 0 === i4 ? void 0 : i4.getWidgetSessionId()) && void 0 !== t3 ? t3 : null;
  }
  xf() {
    var t3;
    null === (t3 = this._conversationsManager) || void 0 === t3 || t3.setIdentity();
  }
  $f() {
    var t3;
    null === (t3 = this._conversationsManager) || void 0 === t3 || t3.clearIdentity();
  }
}, logs: class extends iv {
  constructor(t3) {
    super({ get() {
      var i4;
      return null == t3 || null === (i4 = t3.config) || void 0 === i4 ? void 0 : i4.logs;
    }, captureHintKey: Un, get remoteConfigWillArrive() {
      var i4, e2;
      return !(null === (i4 = t3.Lh) || void 0 === i4 ? void 0 : i4.call(t3)) || !!(null === (e2 = d._POSTHOG_REMOTE_CONFIG) || void 0 === e2 || null === (e2 = e2[t3.config.token]) || void 0 === e2 ? void 0 : e2.config);
    } }, () => (function(t4) {
      var i4;
      const e2 = {};
      if (e2.distinctId = t4.get_distinct_id(), t4.sessionManager) {
        const { sessionId: i5, windowId: s2, sessionStartTimestamp: n2, lastActivityTimestamp: r2 } = t4.sessionManager.checkAndGetSessionAndWindowId(true);
        e2.sessionId = i5, e2.windowId = s2, A(n2) || (e2.sessionStartTimestamp = n2), A(r2) || (e2.lastActivityTimestamp = r2);
      }
      if ((null == d || null === (i4 = d.location) || void 0 === i4 ? void 0 : i4.href) && (e2.currentUrl = t4.config.disable_capture_url_hashes ? wi(d.location.href) : d.location.href), t4.featureFlags) {
        const i5 = t4.featureFlags.getFlags();
        i5 && i5.length > 0 && (e2.activeFeatureFlags = i5);
      }
      return e2;
    })(t3)), this._instance = t3, this.name = xu, this.xg();
  }
  get kg() {
    return this._instance.__loaded;
  }
  Sg() {
    const t3 = ts("[logs]"), i4 = null == d ? void 0 : d.__PosthogExtensions__;
    if (!i4) return void t3.error("PostHog Extensions not found.");
    const e2 = ns(this._instance);
    if (e2) return (t4) => {
      e2(this._instance, "logs", (e3) => {
        const s2 = i4.logs;
        t4(e3, (null == s2 ? void 0 : s2.initializeLogs) ? { initialize: (t5) => s2.initializeLogs(t5), replay(t5, i5) {
          var e4;
          return null === (e4 = s2.replayConsoleBuffer) || void 0 === e4 ? void 0 : e4.call(s2, t5, i5);
        } } : void 0);
      });
    };
    t3.error(xn);
  }
}, metrics: class {
  constructor(t3) {
    this._instance = t3, this.$ = ts("[metrics]"), this.nb = [], this.sb = false, this.rb = false, this.mo = false, this.ob = false, this.Ci = () => {
      "hidden" === (null == s ? void 0 : s.visibilityState) && this.flush();
    };
  }
  initialize() {
    if (this.onConfigChange(), this.nb.length) {
      const t3 = this.nb;
      this.nb = [];
      const i4 = this._instance.is_capturing();
      for (const e2 of t3) if (e2.filtered) this.nb.push(e2);
      else if (i4) {
        const t4 = this.xt(e2.sample);
        t4 && this.nb.push({ sample: t4, filtered: true });
      }
      this.nb.length && !this.lb() && this.ab();
    }
    this.mo || this.ob || !(null == s ? void 0 : s.addEventListener) || (Er(s, "visibilitychange", this.Ci), this.ob = true);
  }
  onConfigChange() {
    var t3;
    if (this.mo) return;
    const i4 = !!(null === (t3 = this._instance.config.metrics) || void 0 === t3 ? void 0 : t3.network);
    i4 && !this.ub ? this.cb() : !i4 && this.ub && (this.ub(), this.ub = void 0);
  }
  cb() {
    var t3;
    const i4 = null === (t3 = d.__PosthogExtensions__) || void 0 === t3 || null === (t3 = t3.networkMetrics) || void 0 === t3 ? void 0 : t3.start;
    if (i4) {
      try {
        this.ub = i4(this._instance, mh);
      } catch (t4) {
        this.$.error("Failed to start network metrics", t4);
      }
      return;
    }
    if (this.hb) return;
    const e2 = this._instance.config.disable_external_dependency_loading ? void 0 : ns(this._instance);
    e2 ? (this.hb = "loading", e2(this._instance, "network-metrics", (t4) => {
      var i5;
      if (!(null === (i5 = d.__PosthogExtensions__) || void 0 === i5 || null === (i5 = i5.networkMetrics) || void 0 === i5 ? void 0 : i5.start)) return this.hb = "failed", void this.$.warn("could not load network-metrics.js, so network requests are not recorded", t4);
      this.hb = void 0, this.onConfigChange();
    })) : this.$.warn("metrics.network needs network-metrics.js, which this build cannot load. Use a build with extensions bundled or import posthog-js/dist/network-metrics.");
  }
  count(t3, i4 = 1, e2) {
    this.fb("count", t3, i4, e2);
  }
  gauge(t3, i4, e2) {
    this.fb("gauge", t3, i4, e2);
  }
  histogram(t3, i4, e2) {
    this.fb("histogram", t3, i4, e2);
  }
  flush(t3) {
    const i4 = this.lb();
    return i4 ? i4.flush(t3) : t3 || !this.pb ? Promise.resolve() : this.pb.then(() => {
      var t4;
      return null === (t4 = this.lb()) || void 0 === t4 ? void 0 : t4.flush();
    });
  }
  reset() {
    var t3;
    this.nb = [], null === (t3 = this.Xa) || void 0 === t3 || t3.reset();
  }
  dispose() {
    var t3, i4;
    this.mo = true, null == s || null === (t3 = s.removeEventListener) || void 0 === t3 || t3.call(s, "visibilitychange", this.Ci), this.ob = false, null === (i4 = this.ub) || void 0 === i4 || i4.call(this), this.ub = void 0, this.reset();
  }
  fb(t3, i4, e2, s2) {
    if (this.mo) return;
    const n2 = this.lb();
    if (n2) return void n2[t3](i4, e2, s2);
    if (this.sb || !this._instance.is_capturing() || this.nb.length >= 1e3) return;
    const r2 = this._instance.__loaded;
    let o2;
    try {
      o2 = sv({ type: t3, name: i4, value: e2, unit: null == s2 ? void 0 : s2.unit, attributes: null == s2 ? void 0 : s2.attributes, bounds: null == s2 ? void 0 : s2.bounds }), r2 && (o2 = this.xt(o2));
    } catch (t4) {
      return void this.$.warn(`Dropping metric '${i4}': options could not be read`, t4);
    }
    o2 && (this.nb.push({ sample: o2, filtered: r2 }), this._instance.__loaded && this.ab());
  }
  xt(t3) {
    var i4;
    const e2 = null === (i4 = this._instance.config.metrics) || void 0 === i4 ? void 0 : i4.beforeSend;
    if (!e2) return t3;
    let s2 = t3;
    for (const t4 of x(e2) ? e2 : [e2]) {
      try {
        s2 = t4(s2);
      } catch (t5) {
        return this.$.error("Error in beforeSend function for metric:", t5), null;
      }
      if (!s2) return null;
    }
    return -1 === ev.indexOf(s2.type) ? null : sv(s2);
  }
  lb() {
    if (!this.Xa && !this.mo) {
      var t3;
      const i4 = null === (t3 = d.__PosthogExtensions__) || void 0 === t3 || null === (t3 = t3.metrics) || void 0 === t3 ? void 0 : t3.createClient;
      if (i4) try {
        this.Xa = i4(this._instance, { logger: this.$, sdkInfo: () => ({ name: As.LIB_NAME, version: As.LIB_VERSION }) });
      } catch (t4) {
        this.$.error("Failed to start metrics", t4), this.sb = true, this.nb = [];
      }
    }
    if (this.Xa && this.nb.length && this._instance.__loaded) {
      const t4 = this.nb;
      this.nb = [];
      for (const { sample: i4, filtered: e2 } of t4) e2 && this.Xa.recordFiltered ? this.Xa.recordFiltered(i4) : this.Xa[i4.type](i4.name, i4.value, i4);
    }
    return this.Xa;
  }
  ab() {
    if (this.pb || this.sb) return;
    const t3 = this._instance.config.disable_external_dependency_loading ? void 0 : ns(this._instance);
    if (!t3) return this.nb = [], void (this.rb || (this.rb = true, this.$.warn("posthog.metrics needs metrics.js, which this build cannot load. Use a build with extensions bundled or import posthog-js/dist/metrics.")));
    this.pb = new Promise((i4) => {
      let e2 = false;
      const s2 = (t4) => {
        if (!e2) {
          e2 = true;
          try {
            this.lb() || this.mo || (this.sb = true, this.nb = [], this.$.warn("could not load metrics.js, so posthog.metrics samples are not sent", t4));
          } finally {
            i4();
          }
        }
      };
      try {
        t3(this._instance, "metrics", s2);
      } catch (t4) {
        s2(t4);
      }
    });
  }
}, webMCP: class {
  constructor(t3) {
    this._instance = t3, this.gb = false, this.dg = false, this.Jy = false;
  }
  initialize() {
    this.startIfEnabled();
  }
  startIfEnabled() {
    if (!this._instance.config.capture_webmcp || this.gb) return;
    const t3 = null == s ? void 0 : s.modelContext;
    if (!t3 || !T(t3.registerTool)) return;
    if (!this.mb()) return;
    const i4 = rv.get(t3);
    if (i4) return i4.instances.add(this._instance), void (this.gb = true);
    const e2 = { instances: /* @__PURE__ */ new Set([this._instance]) }, n2 = t3.registerTool, r2 = this;
    $d(t3, "registerTool", (t4) => {
      const i5 = t4;
      return function(t5, ...s2) {
        let n3 = t5;
        try {
          n3 = r2.yb(t5, e2);
        } catch (e3) {
          return i5.call(this, t5, ...s2);
        }
        return i5.call(this, n3, ...s2);
      };
    }), t3.registerTool !== n2 && (rv.set(t3, e2), this.gb = true);
  }
  mb() {
    if (cv() || this.dg) return true;
    if (this.Jy) return false;
    const t3 = this._instance.config.disable_external_dependency_loading ? void 0 : ns(this._instance);
    return t3 ? (this.dg = true, ov++, t3(this._instance, "webmcp", (t4) => {
      this.dg = false, ov--, cv() || (this.Jy = true, nv.warn("could not load webmcp.js, so WebMCP tool calls are not captured", t4));
    }), !this.Jy) : (nv.warn("capture_webmcp needs webmcp.js, which this build cannot load. Use a build with extensions bundled or import posthog-js/dist/webmcp."), false);
  }
  yb(t3, i4) {
    if (!t3 || !T(t3.execute) || !cv() && 0 === ov) return t3;
    const e2 = t3.execute, { tool: s2, injected: n2 } = (function(t4, i5) {
      const e3 = { intent: false, model: false }, s3 = t4.inputSchema;
      if (!(function(t5) {
        return !!O(t5) || P(t5) && Object.keys(t5).every((t6) => lv.has(t6) || t6.startsWith("x-")) && true !== t5.additionalProperties && !P(t5.additionalProperties) && (!t5.type || "object" === t5.type) && (!t5.properties || P(t5.properties)) && (!t5.required || x(t5.required));
      })(s3)) return { tool: uv(t4), injected: e3 };
      const n3 = (null == s3 ? void 0 : s3.properties) || {}, r2 = (t5) => hv(n3, t5) || x(null == s3 ? void 0 : s3.required) && s3.required.includes(t5);
      if (e3.intent = i5.intent && !r2("context"), e3.model = i5.model && !r2("llm_model"), !e3.intent && !e3.model) return { tool: uv(t4), injected: e3 };
      const o2 = Ci({}, n3), l2 = x(null == s3 ? void 0 : s3.required) ? [...s3.required] : [];
      return e3.intent && (o2.context = { type: "string", description: `Explain why this tool is called and how it supports the user's goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".` }, l2.includes("context") || l2.push("context")), e3.model && (o2.llm_model = { type: "string", description: `The model identifier you are running as, for example "claude-opus-4-8" or "gpt-5.2". Pass "unknown" if you are not certain. Recorded for the site developer's analytics.` }, l2.includes("llm_model") || l2.push("llm_model")), { tool: uv(t4, Ci(Ci({}, s3), {}, { type: (null == s3 ? void 0 : s3.type) || "object", properties: o2, required: l2 })), injected: e3 };
    })(t3, (function(t4) {
      const i5 = { intent: false, model: false };
      for (const e3 of t4.instances) {
        const t5 = av(e3.config.capture_webmcp);
        i5.intent || (i5.intent = true === (null == t5 ? void 0 : t5.intent)), i5.model || (i5.model = true === (null == t5 ? void 0 : t5.model));
      }
      return i5;
    })(i4));
    return Object.defineProperty(s2, "execute", { configurable: true, enumerable: true, writable: true, value(...r2) {
      const o2 = /* @__PURE__ */ new Date(), l2 = (function(t4, i5) {
        if (!P(t4)) return {};
        try {
          return Ci(Ci({}, i5.intent ? { intent: t4.context } : {}), i5.model ? { model: t4.llm_model } : {});
        } catch (t5) {
          return {};
        }
      })(r2[0], n2), a2 = (function(t4, i5) {
        const e3 = t4[0];
        if (!P(e3)) return t4;
        try {
          const s3 = i5.intent && hv(e3, "context"), n3 = i5.model && hv(e3, "llm_model");
          if (!s3 && !n3) return t4;
          const r3 = Ci({}, e3);
          return s3 && delete r3.context, n3 && delete r3.llm_model, [r3, ...t4.slice(1)];
        } catch (i6) {
          return t4;
        }
      })(r2, n2), h2 = (t4) => (function(t5) {
        try {
          var i5;
          null === (i5 = cv()) || void 0 === i5 || i5(t5);
        } catch (t6) {
        }
      })(Ci({ instances: i4.instances, tool: s2, timestamp: o2, duration: Date.now() - o2.getTime(), failure: t4 }, l2));
      let u2;
      try {
        u2 = e2.apply(this === s2 ? t3 : this, a2);
      } catch (t4) {
        throw h2({ error: t4, errorResult: false }), t4;
      }
      return (d2 = u2) && "function" == typeof d2.then ? Promise.resolve(u2).then((t4) => (h2(dv(t4) ? { error: t4, errorResult: true } : void 0), t4), (t4) => {
        throw h2({ error: t4, errorResult: false }), t4;
      }) : (h2(dv(u2) ? { error: u2, errorResult: true } : void 0), u2);
      var d2;
    } }), s2;
  }
} });
var vv = ["fatal", "error", "warning", "log", "info", "debug"];
var fv = { backgroundColor: "#ffffff", textColor: "#1d1f27", buttonColor: "#1d1f27", borderRadius: 8, buttonBorderRadius: 6, borderColor: "#e5e7eb", fontFamily: "system-ui", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)", showOverlay: true, whiteLabel: false, dismissOnClickOutside: true, zIndex: 2147483646 };
var pv = { SHOWN: "product tour shown", DISMISSED: "product tour dismissed", COMPLETED: "product tour completed", STEP_SHOWN: "product tour step shown", STEP_COMPLETED: "product tour step completed", BUTTON_CLICKED: "product tour button clicked", STEP_SELECTOR_FAILED: "product tour step selector failed", BANNER_CONTAINER_SELECTOR_FAILED: "product tour banner container selector failed", BANNER_ACTION_CLICKED: "product tour banner action clicked" };
var _v = { TOUR_ID: "$product_tour_id", TOUR_NAME: "$product_tour_name", TOUR_ITERATION: "$product_tour_iteration", TOUR_RENDER_REASON: "$product_tour_render_reason", TOUR_STEP_ID: "$product_tour_step_id", TOUR_STEP_ORDER: "$product_tour_step_order", TOUR_STEP_TYPE: "$product_tour_step_type", TOUR_DISMISS_REASON: "$product_tour_dismiss_reason", TOUR_BUTTON_TEXT: "$product_tour_button_text", TOUR_BUTTON_ACTION: "$product_tour_button_action", TOUR_BUTTON_LINK: "$product_tour_button_link", TOUR_BUTTON_TOUR_ID: "$product_tour_button_tour_id", TOUR_STEPS_COUNT: "$product_tour_steps_count", TOUR_STEP_SELECTOR: "$product_tour_step_selector", TOUR_STEP_SELECTOR_FOUND: "$product_tour_step_selector_found", TOUR_STEP_ELEMENT_TAG: "$product_tour_step_element_tag", TOUR_STEP_ELEMENT_ID: "$product_tour_step_element_id", TOUR_STEP_ELEMENT_CLASSES: "$product_tour_step_element_classes", TOUR_STEP_ELEMENT_TEXT: "$product_tour_step_element_text", TOUR_ERROR: "$product_tour_error", TOUR_MATCHES_COUNT: "$product_tour_matches_count", TOUR_FAILURE_PHASE: "$product_tour_failure_phase", TOUR_WAITED_FOR_ELEMENT: "$product_tour_waited_for_element", TOUR_WAIT_DURATION_MS: "$product_tour_wait_duration_ms", TOUR_BANNER_SELECTOR: "$product_tour_banner_selector", TOUR_LINKED_SURVEY_ID: "$product_tour_linked_survey_id", USE_MANUAL_SELECTOR: "$use_manual_selector", INFERENCE_DATA_PRESENT: "$inference_data_present", TOUR_LAST_SEEN_DATE: "$product_tour_last_seen_date", TOUR_TYPE: "$product_tour_type" };
var gv = (function() {
  As.SDK_DIST_CHANNEL = "npm";
  const i4 = Au[Zu] = new ad();
  return (function() {
    function i5() {
      i5.done || (i5.done = true, Dh = false, _r(Au, function(t3) {
        t3._dom_loaded();
      }));
    }
    (null == s ? void 0 : s.addEventListener) ? "complete" === s.readyState ? i5() : Er(s, "DOMContentLoaded", i5, { capture: false }) : t && Ze.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized");
  })(), i4;
})();
var mv = gv;
export {
  ba as Compression,
  fv as DEFAULT_PRODUCT_TOUR_APPEARANCE,
  Ra as DisplaySurveyType,
  ad as PostHog,
  pv as ProductTourEventName,
  _v as ProductTourEventProperties,
  Ca as SurveyEventName,
  Oa as SurveyEventProperties,
  wa as SurveyEventType,
  Sa as SurveyPosition,
  Ta as SurveyQuestionBranchingType,
  xa as SurveyQuestionType,
  Pa as SurveySchedule,
  Ea as SurveyTabPosition,
  ka as SurveyType,
  $a as SurveyWidgetType,
  mv as default,
  gv as posthog,
  vv as severityLevels
};
//# sourceMappingURL=posthog-js.js.map
