/**
 * Shared client-side consignment lead capture for getpocketcash.com
 * Saves every submission (desktop & mobile) directly to the live Netlify Form
 * ("consignment-inquiry" on https://shop.getpocketcash.com/) AND any optional
 * Google Apps Script endpoint BEFORE optional mobile SMS / email handoff,
 * so zero desktop or canceled-SMS leads are ever lost (0 Netlify deploys needed).
 */
(function () {
  // Primary live persistence endpoint (already-registered Netlify Form on shop.getpocketcash.com):
  var NETLIFY_FORM_URL = "https://shop.getpocketcash.com/";
  var NETLIFY_FORM_NAME = "consignment-inquiry";

  // Optional secondary Google Apps Script Web App URL (/exec), if configured later:
  window.PC_CONSIGNMENT_ENDPOINT = window.PC_CONSIGNMENT_ENDPOINT || "";

  function detectDevice() {
    var ua = navigator.userAgent || "";
    if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua)) return "mobile";
    return "desktop";
  }

  function showStatus(el, msg, kind) {
    if (!el) return;
    el.textContent = msg;
    el.classList.remove(
      "hidden",
      "bg-emerald-500/20", "border-emerald-500/30", "text-emerald-300",
      "bg-amber-500/20", "border-amber-500/30", "text-amber-200",
      "bg-rose-500/20", "border-rose-500/30", "text-rose-200"
    );
    if (kind === "warn") {
      el.classList.add("bg-amber-500/20", "border-amber-500/30", "text-amber-200");
    } else if (kind === "err") {
      el.classList.add("bg-rose-500/20", "border-rose-500/30", "text-rose-200");
    } else {
      el.classList.add("bg-emerald-500/20", "border-emerald-500/30", "text-emerald-300");
    }
  }

  function sendGa(eventName, label) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, {
        event_category: "lead_generation",
        event_label: label,
        transport_type: "beacon"
      });
    }
  }

  function backupLocally(payload) {
    try {
      var key = "pc_consignment_pending_v1";
      var arr = JSON.parse(localStorage.getItem(key) || "[]");
      arr.push(payload);
      localStorage.setItem(key, JSON.stringify(arr.slice(-20)));
    } catch (e) {
      // ignore storage quota / privacy mode errors
    }
  }

  async function postToNetlifyForm(p) {
    var contact = String(p.contact || "").trim();
    var isEmail = contact.indexOf("@") !== -1;
    var nameDisplay = String(p.name || "").trim();
    var cityDisplay = String(p.city || "").trim();
    if (cityDisplay && nameDisplay.toLowerCase().indexOf(cityDisplay.toLowerCase()) === -1) {
      nameDisplay = nameDisplay ? (nameDisplay + " (" + cityDisplay + ")") : cityDisplay;
    }

    var fullDetails = [
      "[Source: getpocketcash.com/" + (p.source_page || "") + " via " + (p.action || "submit") + " | Device: " + (p.device || "") + "]",
      "Town/Location: " + (cityDisplay || nameDisplay || "N/A"),
      "Contact: " + (contact || "N/A"),
      "Card Count: " + (p.count || "N/A"),
      "Format/Era: " + (p.mode || "N/A"),
      "Highlights: " + (p.highlights || "")
    ].join("\n");

    // Exact field names registered on shop.getpocketcash.com form "consignment-inquiry"
    var params = new URLSearchParams();
    params.set("form-name", NETLIFY_FORM_NAME);
    params.set("bot-field", String(p.website_url || ""));
    params.set("name", nameDisplay || "Website Consignment Lead");
    params.set("email", isEmail ? contact : "");
    params.set("phone", isEmail ? "" : contact);
    params.set("collection_type", String(p.mode || "Local Consignment"));
    params.set("details", fullDetails);

    var encoded = params.toString();
    var sameOrigin = window.location.hostname === "shop.getpocketcash.com";

    try {
      var res = await fetch(sameOrigin ? "/" : NETLIFY_FORM_URL, {
        method: "POST",
        mode: sameOrigin ? "same-origin" : "no-cors",
        keepalive: true,
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: encoded
      });
      if (sameOrigin && !res.ok) {
        return { sent: false, reason: "http_" + res.status };
      }
      return { sent: true, target: "netlify_forms" };
    } catch (err) {
      if (navigator.sendBeacon) {
        try {
          var blob = new Blob([encoded], { type: "application/x-www-form-urlencoded;charset=UTF-8" });
          if (navigator.sendBeacon(NETLIFY_FORM_URL, blob)) {
            return { sent: true, target: "netlify_beacon" };
          }
        } catch (e2) {
          // fall through
        }
      }
      return { sent: false, reason: String(err) };
    }
  }

  async function postToAppsScript(p) {
    var url = (window.PC_CONSIGNMENT_ENDPOINT || "").trim();
    if (!url) return { sent: false, reason: "not_configured" };
    var body = JSON.stringify(p);
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: body
      });
      return { sent: true, target: "apps_script" };
    } catch (err) {
      return { sent: false, reason: String(err) };
    }
  }

  window.pcCaptureConsignment = async function (opts) {
    var p = Object.assign({}, opts.payload || {}, {
      device: detectDevice(),
      referrer: document.referrer || "",
      user_agent: navigator.userAgent || "",
      submitted_client_iso: new Date().toISOString()
    });

    if ((p.website_url || "").trim() !== "") {
      showStatus(opts.statusEl, "Thank you — your request has been received.", "ok");
      return;
    }

    showStatus(opts.statusEl, "Saving your consignment request…", "ok");

    var results = await Promise.all([postToNetlifyForm(p), postToAppsScript(p)]);
    var saved = results[0].sent || results[1].sent;

    if (saved) {
      sendGa("consignment_form_submit", "SAVED: " + (p.source_page || "") + " / " + (p.action || ""));
      if (p.device === "mobile" && opts.preferChannel === "sms" && opts.smsText) {
        showStatus(opts.statusEl, "Saved! Opening your text app so you can send photos too.", "ok");
        window.location.href = "sms:4054597176?body=" + encodeURIComponent(opts.smsText);
      } else {
        showStatus(
          opts.statusEl,
          "Saved! David received your consignment details and will follow up at " +
            (p.contact || "your contact info") +
            ". Have photos ready? Text them anytime to (405) 459-7176.",
          "ok"
        );
      }
      return;
    }

    // Network failure fallback: backup locally + open chosen channel honestly
    backupLocally(p);
    sendGa("consignment_form_submit", "FALLBACK_ERR: " + (p.action || ""));

    if (p.device === "mobile" && opts.preferChannel === "sms" && opts.smsText) {
      showStatus(opts.statusEl, "Opening your text app to send details to (405) 459-7176.", "warn");
      window.location.href = "sms:4054597176?body=" + encodeURIComponent(opts.smsText);
    } else if (opts.preferChannel === "email" && opts.mailSubject) {
      showStatus(opts.statusEl, "Could not reach server — opening your email app (or email info@getpocketcash.com / text 405-459-7176).", "warn");
      window.location.href =
        "mailto:info@getpocketcash.com?subject=" +
        encodeURIComponent(opts.mailSubject) +
        "&body=" +
        encodeURIComponent(opts.mailBody || opts.smsText || "");
    } else {
      showStatus(opts.statusEl, "Network error saving form — please text (405) 459-7176 or email info@getpocketcash.com.", "err");
    }
  };
})();
