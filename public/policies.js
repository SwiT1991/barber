// Policies page: keeps the phone and email in step with the details saved in the site's admin.
(function () {
  "use strict";
  var ds = (document.currentScript || {}).dataset || {};
  if (!ds.api) return;
  function pick(o, path) { return (path || "").split(".").reduce(function (a, k) { return a && a[k]; }, o); }
  fetch(ds.api).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d) return;
    var phone = String(pick(d, ds.phone) || ""), mail = String(pick(d, ds.mail) || ""), addr = String(pick(d, ds.addr) || "");
    var digits = phone.replace(/\D/g, "");
    if (/^0\d{8,9}$/.test(digits) && !/^0?5?0{7,}$/.test(digits)) document.querySelectorAll("[data-p=phone]").forEach(function (a) { a.textContent = phone; a.href = "tel:+972" + digits.slice(1); a.closest("[data-row]").hidden = false; });
    if (/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(mail)) document.querySelectorAll("[data-p=mail]").forEach(function (a) { a.textContent = mail; a.href = "mailto:" + mail; a.closest("[data-row]").hidden = false; });
    if (addr && addr.indexOf("תתעדכן") < 0) document.querySelectorAll("[data-p=addr]").forEach(function (a) { a.textContent = addr; a.closest("[data-row]").hidden = false; });
  }).catch(function () {});
})();
