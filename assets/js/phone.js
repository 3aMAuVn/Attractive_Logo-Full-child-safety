// Shared by the public forms and the submissions Worker.
(function () {
  function parse(lib, raw, region) {
    if (typeof raw !== 'string' || raw.length > 50 || !lib.isSupportedCountry(region)) return null;
    const clean = raw.replace(/[\s().-]/g, '');
    if (!/^\+?\d{6,16}$/.test(clean)) return null;
    const number = lib.parsePhoneNumberFromString(clean, {defaultCountry:region, extract:false});
    if (!number || !number.isValid() || number.countryCallingCode !== lib.getCountryCallingCode(region)) return null;
    const digits = number.nationalNumber;
    if (/^(\d)\1+$/.test(digits) || '01234567890123456789'.includes(digits) ||
        '98765432109876543210'.includes(digits)) return null;
    return {phone:number.number, phoneCountryCode:'+' + number.countryCallingCode, phone_region:region};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = parse;
  else window.mmmPhone = parse;
})();
