(function(){
  'use strict';
  // IANA zone suggestions from countries-and-timezones. See vendor/NOTICE.txt.
  const regions={"AC":["Ascension Island","247",["Atlantic/St_Helena"]],"AD":["Andorra","376",["Europe/Andorra"]],"AE":["United Arab Emirates","971",["Asia/Dubai"]],"AF":["Afghanistan","93",["Asia/Kabul"]],"AG":["Antigua and Barbuda","1",["America/Puerto_Rico"]],"AI":["Anguilla","1",["America/Puerto_Rico"]],"AL":["Albania","355",["Europe/Tirane"]],"AM":["Armenia","374",["Asia/Yerevan"]],"AO":["Angola","244",["Africa/Lagos"]],"AR":["Argentina","54",["America/Argentina/Buenos_Aires","America/Argentina/Catamarca","America/Argentina/Cordoba","America/Argentina/Jujuy","America/Argentina/La_Rioja","America/Argentina/Mendoza","America/Argentina/Rio_Gallegos","America/Argentina/Salta","America/Argentina/San_Juan","America/Argentina/San_Luis","America/Argentina/Tucuman","America/Argentina/Ushuaia"]],"AS":["American Samoa","1",["Pacific/Pago_Pago"]],"AT":["Austria","43",["Europe/Vienna"]],"AU":["Australia","61",["Antarctica/Macquarie","Asia/Tokyo","Australia/Adelaide","Australia/Brisbane","Australia/Broken_Hill","Australia/Darwin","Australia/Eucla","Australia/Hobart","Australia/Lindeman","Australia/Lord_Howe","Australia/Melbourne","Australia/Perth","Australia/Sydney"]],"AW":["Aruba","297",["America/Puerto_Rico"]],"AX":["Åland Islands","358",["Europe/Helsinki"]],"AZ":["Azerbaijan","994",["Asia/Baku"]],"BA":["Bosnia and Herzegovina","387",["Europe/Belgrade"]],"BB":["Barbados","1",["America/Barbados"]],"BD":["Bangladesh","880",["Asia/Dhaka"]],"BE":["Belgium","32",["Europe/Brussels"]],"BF":["Burkina Faso","226",["Africa/Abidjan"]],"BG":["Bulgaria","359",["Europe/Sofia"]],"BH":["Bahrain","973",["Asia/Qatar"]],"BI":["Burundi","257",["Africa/Maputo"]],"BJ":["Benin","229",["Africa/Lagos"]],"BL":["Saint Barthélemy","590",["America/Puerto_Rico"]],"BM":["Bermuda","1",["Atlantic/Bermuda"]],"BN":["Brunei","673",["Asia/Kuching"]],"BO":["Bolivia","591",["America/La_Paz"]],"BQ":["Caribbean Netherlands","599",["America/Puerto_Rico"]],"BR":["Brazil","55",["America/Araguaina","America/Bahia","America/Belem","America/Boa_Vista","America/Campo_Grande","America/Cuiaba","America/Eirunepe","America/Fortaleza","America/Maceio","America/Manaus","America/Noronha","America/Porto_Velho","America/Recife","America/Rio_Branco","America/Santarem","America/Sao_Paulo"]],"BS":["Bahamas","1",["America/Toronto"]],"BT":["Bhutan","975",["Asia/Thimphu"]],"BW":["Botswana","267",["Africa/Maputo"]],"BY":["Belarus","375",["Europe/Minsk"]],"BZ":["Belize","501",["America/Belize"]],"CA":["Canada","1",["America/Cambridge_Bay","America/Dawson","America/Dawson_Creek","America/Edmonton","America/Fort_Nelson","America/Glace_Bay","America/Goose_Bay","America/Halifax","America/Inuvik","America/Iqaluit","America/Moncton","America/Panama","America/Phoenix","America/Puerto_Rico","America/Rankin_Inlet","America/Regina","America/Resolute","America/St_Johns","America/Swift_Current","America/Toronto","America/Vancouver","America/Whitehorse","America/Winnipeg"]],"CC":["Cocos Islands","61",["Asia/Yangon"]],"CD":["Democratic Republic of the Congo","243",["Africa/Lagos","Africa/Maputo"]],"CF":["Central African Republic","236",["Africa/Lagos"]],"CG":["Republic of the Congo","242",["Africa/Lagos"]],"CH":["Switzerland","41",["Europe/Zurich"]],"CI":["Ivory Coast","225",["Africa/Abidjan"]],"CK":["Cook Islands","682",["Pacific/Rarotonga"]],"CL":["Chile","56",["America/Coyhaique","America/Punta_Arenas","America/Santiago","Pacific/Easter"]],"CM":["Cameroon","237",["Africa/Lagos"]],"CN":["China","86",["Asia/Shanghai","Asia/Urumqi"]],"CO":["Colombia","57",["America/Bogota"]],"CR":["Costa Rica","506",["America/Costa_Rica"]],"CU":["Cuba","53",["America/Havana"]],"CV":["Cabo Verde","238",["Atlantic/Cape_Verde"]],"CW":["Curaçao","599",["America/Puerto_Rico"]],"CX":["Christmas Island","61",["Asia/Bangkok"]],"CY":["Cyprus","357",["Asia/Famagusta","Asia/Nicosia"]],"CZ":["Czechia","420",["Europe/Prague"]],"DE":["Germany","49",["Europe/Berlin","Europe/Zurich"]],"DJ":["Djibouti","253",["Africa/Nairobi"]],"DK":["Denmark","45",["Europe/Berlin"]],"DM":["Dominica","1",["America/Puerto_Rico"]],"DO":["Dominican Republic","1",["America/Santo_Domingo"]],"DZ":["Algeria","213",["Africa/Algiers"]],"EC":["Ecuador","593",["America/Guayaquil","Pacific/Galapagos"]],"EE":["Estonia","372",["Europe/Tallinn"]],"EG":["Egypt","20",["Africa/Cairo"]],"EH":["Western Sahara","212",["Africa/El_Aaiun"]],"ER":["Eritrea","291",["Africa/Nairobi"]],"ES":["Spain","34",["Africa/Ceuta","Atlantic/Canary","Europe/Madrid"]],"ET":["Ethiopia","251",["Africa/Nairobi"]],"FI":["Finland","358",["Europe/Helsinki"]],"FJ":["Fiji","679",["Pacific/Fiji"]],"FK":["Falkland Islands","500",["Atlantic/Stanley"]],"FM":["Micronesia","691",["Pacific/Guadalcanal","Pacific/Kosrae","Pacific/Port_Moresby"]],"FO":["Faroe Islands","298",["Atlantic/Faroe"]],"FR":["France","33",["Europe/Paris"]],"GA":["Gabon","241",["Africa/Lagos"]],"GB":["United Kingdom","44",["Europe/London"]],"GD":["Grenada","1",["America/Puerto_Rico"]],"GE":["Georgia","995",["Asia/Tbilisi"]],"GF":["French Guiana","594",["America/Cayenne"]],"GG":["Guernsey","44",["Europe/London"]],"GH":["Ghana","233",["Africa/Abidjan"]],"GI":["Gibraltar","350",["Europe/Gibraltar"]],"GL":["Greenland","299",["America/Danmarkshavn","America/Nuuk","America/Scoresbysund","America/Thule"]],"GM":["Gambia","220",["Africa/Abidjan"]],"GN":["Guinea","224",["Africa/Abidjan"]],"GP":["Guadeloupe","590",["America/Puerto_Rico"]],"GQ":["Equatorial Guinea","240",["Africa/Lagos"]],"GR":["Greece","30",["Europe/Athens"]],"GT":["Guatemala","502",["America/Guatemala"]],"GU":["Guam","1",["Pacific/Guam"]],"GW":["Guinea-Bissau","245",["Africa/Bissau"]],"GY":["Guyana","592",["America/Guyana"]],"HK":["Hong Kong","852",["Asia/Hong_Kong"]],"HN":["Honduras","504",["America/Tegucigalpa"]],"HR":["Croatia","385",["Europe/Belgrade"]],"HT":["Haiti","509",["America/Port-au-Prince"]],"HU":["Hungary","36",["Europe/Budapest"]],"ID":["Indonesia","62",["Asia/Jakarta","Asia/Jayapura","Asia/Makassar","Asia/Pontianak"]],"IE":["Ireland","353",["Europe/Dublin"]],"IL":["Israel","972",["Asia/Jerusalem"]],"IM":["Isle of Man","44",["Europe/London"]],"IN":["India","91",["Asia/Kolkata"]],"IO":["British Indian Ocean Territory","246",["Indian/Chagos"]],"IQ":["Iraq","964",["Asia/Baghdad"]],"IR":["Iran","98",["Asia/Tehran"]],"IS":["Iceland","354",["Africa/Abidjan"]],"IT":["Italy","39",["Europe/Rome"]],"JE":["Jersey","44",["Europe/London"]],"JM":["Jamaica","1",["America/Jamaica"]],"JO":["Jordan","962",["Asia/Amman"]],"JP":["Japan","81",["Asia/Tokyo"]],"KE":["Kenya","254",["Africa/Nairobi"]],"KG":["Kyrgyzstan","996",["Asia/Bishkek"]],"KH":["Cambodia","855",["Asia/Bangkok"]],"KI":["Kiribati","686",["Pacific/Kanton","Pacific/Kiritimati","Pacific/Tarawa"]],"KM":["Comoros","269",["Africa/Nairobi"]],"KN":["Saint Kitts and Nevis","1",["America/Puerto_Rico"]],"KP":["North Korea","850",["Asia/Pyongyang"]],"KR":["South Korea","82",["Asia/Seoul"]],"KW":["Kuwait","965",["Asia/Riyadh"]],"KY":["Cayman Islands","1",["America/Panama"]],"KZ":["Kazakhstan","7",["Asia/Almaty","Asia/Aqtau","Asia/Aqtobe","Asia/Atyrau","Asia/Oral","Asia/Qostanay","Asia/Qyzylorda"]],"LA":["Laos","856",["Asia/Bangkok"]],"LB":["Lebanon","961",["Asia/Beirut"]],"LC":["Saint Lucia","1",["America/Puerto_Rico"]],"LI":["Liechtenstein","423",["Europe/Zurich"]],"LK":["Sri Lanka","94",["Asia/Colombo"]],"LR":["Liberia","231",["Africa/Monrovia"]],"LS":["Lesotho","266",["Africa/Johannesburg"]],"LT":["Lithuania","370",["Europe/Vilnius"]],"LU":["Luxembourg","352",["Europe/Brussels"]],"LV":["Latvia","371",["Europe/Riga"]],"LY":["Libya","218",["Africa/Tripoli"]],"MA":["Morocco","212",["Africa/Casablanca"]],"MC":["Monaco","377",["Europe/Paris"]],"MD":["Moldova","373",["Europe/Chisinau"]],"ME":["Montenegro","382",["Europe/Belgrade"]],"MF":["Saint Martin","590",["America/Puerto_Rico"]],"MG":["Madagascar","261",["Africa/Nairobi"]],"MH":["Marshall Islands","692",["Pacific/Kwajalein","Pacific/Tarawa"]],"MK":["North Macedonia","389",["Europe/Belgrade"]],"ML":["Mali","223",["Africa/Abidjan"]],"MM":["Myanmar","95",["Asia/Yangon"]],"MN":["Mongolia","976",["Asia/Hovd","Asia/Ulaanbaatar"]],"MO":["Macao","853",["Asia/Macau"]],"MP":["Northern Mariana Islands","1",["Pacific/Guam"]],"MQ":["Martinique","596",["America/Martinique"]],"MR":["Mauritania","222",["Africa/Abidjan"]],"MS":["Montserrat","1",["America/Puerto_Rico"]],"MT":["Malta","356",["Europe/Malta"]],"MU":["Mauritius","230",["Indian/Mauritius"]],"MV":["Maldives","960",["Indian/Maldives"]],"MW":["Malawi","265",["Africa/Maputo"]],"MX":["Mexico","52",["America/Bahia_Banderas","America/Cancun","America/Chihuahua","America/Ciudad_Juarez","America/Hermosillo","America/Matamoros","America/Mazatlan","America/Merida","America/Mexico_City","America/Monterrey","America/Ojinaga","America/Tijuana"]],"MY":["Malaysia","60",["Asia/Kuching","Asia/Singapore"]],"MZ":["Mozambique","258",["Africa/Maputo"]],"NA":["Namibia","264",["Africa/Windhoek"]],"NC":["New Caledonia","687",["Pacific/Noumea"]],"NE":["Niger","227",["Africa/Lagos"]],"NF":["Norfolk Island","672",["Pacific/Norfolk"]],"NG":["Nigeria","234",["Africa/Lagos"]],"NI":["Nicaragua","505",["America/Managua"]],"NL":["Netherlands","31",["Europe/Brussels"]],"NO":["Norway","47",["Europe/Berlin"]],"NP":["Nepal","977",["Asia/Kathmandu"]],"NR":["Naoero","674",["Pacific/Nauru"]],"NU":["Niue","683",["Pacific/Niue"]],"NZ":["New Zealand","64",["Pacific/Auckland","Pacific/Chatham"]],"OM":["Oman","968",["Asia/Dubai"]],"PA":["Panama","507",["America/Panama"]],"PE":["Peru","51",["America/Lima"]],"PF":["French Polynesia","689",["Pacific/Gambier","Pacific/Marquesas","Pacific/Tahiti"]],"PG":["Papua New Guinea","675",["Pacific/Bougainville","Pacific/Port_Moresby"]],"PH":["Philippines","63",["Asia/Manila"]],"PK":["Pakistan","92",["Asia/Karachi"]],"PL":["Poland","48",["Europe/Warsaw"]],"PM":["Saint Pierre and Miquelon","508",["America/Miquelon"]],"PR":["Puerto Rico","1",["America/Puerto_Rico"]],"PS":["Palestine","970",["Asia/Gaza","Asia/Hebron"]],"PT":["Portugal","351",["Atlantic/Azores","Atlantic/Madeira","Europe/Lisbon"]],"PW":["Palau","680",["Pacific/Palau"]],"PY":["Paraguay","595",["America/Asuncion"]],"QA":["Qatar","974",["Asia/Qatar"]],"RE":["Réunion","262",["Asia/Dubai"]],"RO":["Romania","40",["Europe/Bucharest"]],"RS":["Serbia","381",["Europe/Belgrade"]],"RU":["Russia","7",["Asia/Anadyr","Asia/Barnaul","Asia/Chita","Asia/Irkutsk","Asia/Kamchatka","Asia/Khandyga","Asia/Krasnoyarsk","Asia/Magadan","Asia/Novokuznetsk","Asia/Novosibirsk","Asia/Omsk","Asia/Sakhalin","Asia/Srednekolymsk","Asia/Tomsk","Asia/Ust-Nera","Asia/Vladivostok","Asia/Yakutsk","Asia/Yekaterinburg","Europe/Astrakhan","Europe/Kaliningrad","Europe/Kirov","Europe/Moscow","Europe/Samara","Europe/Saratov","Europe/Simferopol","Europe/Ulyanovsk","Europe/Volgograd"]],"RW":["Rwanda","250",["Africa/Maputo"]],"SA":["Saudi Arabia","966",["Asia/Riyadh"]],"SB":["Solomon Islands","677",["Pacific/Guadalcanal"]],"SC":["Seychelles","248",["Asia/Dubai"]],"SD":["Sudan","249",["Africa/Khartoum"]],"SE":["Sweden","46",["Europe/Berlin"]],"SG":["Singapore","65",["Asia/Singapore"]],"SH":["Saint Helena, Ascension and Tristan da Cunha","290",["Africa/Abidjan"]],"SI":["Slovenia","386",["Europe/Belgrade"]],"SJ":["Svalbard and Jan Mayen","47",["Europe/Berlin"]],"SK":["Slovakia","421",["Europe/Prague"]],"SL":["Sierra Leone","232",["Africa/Abidjan"]],"SM":["San Marino","378",["Europe/Rome"]],"SN":["Senegal","221",["Africa/Abidjan"]],"SO":["Somalia","252",["Africa/Nairobi"]],"SR":["Suriname","597",["America/Paramaribo"]],"SS":["South Sudan","211",["Africa/Juba"]],"ST":["Sao Tome and Principe","239",["Africa/Sao_Tome"]],"SV":["El Salvador","503",["America/El_Salvador"]],"SX":["Sint Maarten","1",["America/Puerto_Rico"]],"SY":["Syria","963",["Asia/Damascus"]],"SZ":["Eswatini","268",["Africa/Johannesburg"]],"TA":["Tristan da Cunha","290",["Atlantic/St_Helena"]],"TC":["Turks and Caicos Islands","1",["America/Grand_Turk"]],"TD":["Chad","235",["Africa/Ndjamena"]],"TG":["Togo","228",["Africa/Abidjan"]],"TH":["Thailand","66",["Asia/Bangkok"]],"TJ":["Tajikistan","992",["Asia/Dushanbe"]],"TK":["Tokelau","690",["Pacific/Fakaofo"]],"TL":["Timor-Leste","670",["Asia/Dili"]],"TM":["Turkmenistan","993",["Asia/Ashgabat"]],"TN":["Tunisia","216",["Africa/Tunis"]],"TO":["Tonga","676",["Pacific/Tongatapu"]],"TR":["Türkiye","90",["Europe/Istanbul"]],"TT":["Trinidad and Tobago","1",["America/Puerto_Rico"]],"TV":["Tuvalu","688",["Pacific/Tarawa"]],"TW":["Taiwan","886",["Asia/Taipei"]],"TZ":["Tanzania","255",["Africa/Nairobi"]],"UA":["Ukraine","380",["Europe/Kyiv","Europe/Simferopol"]],"UG":["Uganda","256",["Africa/Nairobi"]],"US":["United States of America","1",["America/Adak","America/Anchorage","America/Boise","America/Chicago","America/Denver","America/Detroit","America/Indiana/Indianapolis","America/Indiana/Knox","America/Indiana/Marengo","America/Indiana/Petersburg","America/Indiana/Tell_City","America/Indiana/Vevay","America/Indiana/Vincennes","America/Indiana/Winamac","America/Juneau","America/Kentucky/Louisville","America/Kentucky/Monticello","America/Los_Angeles","America/Menominee","America/Metlakatla","America/New_York","America/Nome","America/North_Dakota/Beulah","America/North_Dakota/Center","America/North_Dakota/New_Salem","America/Phoenix","America/Sitka","America/Yakutat","Pacific/Honolulu"]],"UY":["Uruguay","598",["America/Montevideo"]],"UZ":["Uzbekistan","998",["Asia/Samarkand","Asia/Tashkent"]],"VA":["Holy See","39",["Europe/Rome"]],"VC":["Saint Vincent and the Grenadines","1",["America/Puerto_Rico"]],"VE":["Venezuela","58",["America/Caracas"]],"VG":["Virgin Islands (UK)","1",["America/Puerto_Rico"]],"VI":["Virgin Islands (US)","1",["America/Puerto_Rico"]],"VN":["Vietnam","84",["Asia/Bangkok","Asia/Ho_Chi_Minh"]],"VU":["Vanuatu","678",["Pacific/Efate"]],"WF":["Wallis and Futuna","681",["Pacific/Tarawa"]],"WS":["Samoa","685",["Pacific/Apia"]],"XK":["Kosovo","383",["Europe/Belgrade"]],"YE":["Yemen","967",["Asia/Riyadh"]],"YT":["Mayotte","262",["Africa/Nairobi"]],"ZA":["South Africa","27",["Africa/Johannesburg"]],"ZM":["Zambia","260",["Africa/Maputo"]],"ZW":["Zimbabwe","263",["Africa/Maputo"]]};
  const zoneNames=[...new Set(Object.values(regions).flatMap(r=>r[2]).concat(['UTC'],Intl.supportedValuesOf?.('timeZone')||[]))].sort();
  function international(form,kind,l){
    const locale=l('en','vi','zh-CN');
    const regionNames=Intl.DisplayNames?new Intl.DisplayNames([locale],{type:'region'}):null;
    const names=Object.keys(regions).map(id=>[id,(regionNames?.of(id)||regions[id][0])])
      .sort((a,b)=>a[1].localeCompare(b[1],locale));
    const localZone=Intl.DateTimeFormat().resolvedOptions().timeZone;
    const browserZone=({'Asia/Saigon':'Asia/Ho_Chi_Minh','Asia/Calcutta':'Asia/Kolkata','Europe/Kiev':'Europe/Kyiv'})[localZone]||localZone;
    const matches=names.filter(([id])=>regions[id][2].includes(browserZone)&&(id!=='AU'||browserZone.startsWith('Australia/')));
    const defaultCountry=matches.length===1?matches[0][0]:browserZone?.startsWith('Australia/')?'AU':'';
    const wrap=document.createElement('section');
    wrap.className='study-location';
    const heading=document.createElement('h3');
    heading.textContent=l('Where and when you study','Địa điểm và thời gian học','学习地点与时间');
    wrap.append(heading);
    const grid=document.createElement('div');
    grid.className='study-fields';
    wrap.append(grid);
    function add(name,label,tag='select',required=false){
      const field=document.createElement(tag);
      const box=document.createElement('label');
      field.name=name;
      field.required=required;
      box.append(label+(required?' *':''),field);
      grid.append(box);
      return field;
    }
    const country=add('country_code',l('Country or region','Quốc gia hoặc vùng lãnh thổ','国家或地区'),'select',true);
    country.add(new Option(l('Select country','Chọn quốc gia','请选择国家或地区'),''));
    for(const [key,name] of names)country.add(new Option(name,key));
    country.value=defaultCountry;
    const zone=add('time_zone',l('Your time zone','Múi giờ của bạn','所在时区'),'select',true);
    const curriculum=add('curriculum',l('Curriculum','Chương trình học','课程体系'),'input');
    curriculum.maxLength=100;
    curriculum.placeholder=l('Local curriculum, IB, Cambridge…','Chương trình Việt Nam, IB, Cambridge…','当地课程、IB、剑桥课程等');
    const suggestions=document.createElement('datalist');
    suggestions.id='study-curricula';
    for(const name of ['Australian Curriculum','Victorian Curriculum','VCE','IB','Cambridge International','Common Core','CBSE',l('Local curriculum','Chương trình địa phương','当地课程')])suggestions.append(new Option(name,name));
    wrap.append(suggestions);
    curriculum.setAttribute('list',suggestions.id);
    if(kind==='enquiry'){
      const grade=add('year_level',l('School year or equivalent','Lớp hoặc trình độ tương đương','当地年级或同等水平'),'input');
      grade.maxLength=80;
    }
    const availability=add('preferred_lesson_time',l('Preferred days and times (local)','Ngày và giờ mong muốn (giờ địa phương)','首选上课日期和时间（当地时间）'),'input');
    availability.maxLength=140;
    availability.placeholder=l('e.g. Tuesdays after 4 pm','Ví dụ: Thứ Ba sau 16 giờ','例如：每周二下午四点后');
    const lesson=form.elements.lesson_type;
    const mode=lesson||add('learning_mode',l('Learning mode','Hình thức học','学习方式'));
    const contest=form.elements.competitionMode;
    const options=Array.from(mode.options);
    const online=l('Online','Trực tuyến','线上');
    const phone=form.querySelector('input[type=tel]');
    const dial=form.elements.phone_region;
    const error=form.querySelector('#phoneError');
    for(const [key,name] of names){
      const option=new Option('+'+regions[key][1]+' '+key+' · '+name,key);
      dial.add(option);
    }
    let manual=phone.readOnly;
    dial.value='AU';
    dial.disabled=phone.readOnly;
    function showError(bad){
      error.hidden=!bad;
      error.textContent=bad?l('Check the calling code and enter a valid phone number.','Kiểm tra mã quốc gia và nhập số điện thoại hợp lệ.','请检查电话区号并输入有效的电话号码。'):'';
      phone.setAttribute('aria-invalid',String(bad));
      phone.setCustomValidity(error.textContent);
    }
    function validate(){
      if(!phone.readOnly&&!phone.value.trim()){showError(false);return {};}
      const result=window.mmmPhone(window.libphonenumber,phone.value,dial.value);
      showError(!result);
      return result;
    }
    function hint(){
      phone.placeholder=dial.value==='AU'?'0412 345 678':l('Phone number','Số điện thoại','电话号码');
      showError(false);
    }
    dial.onchange=()=>{manual=true;hint();if(phone.value)validate()};
    phone.addEventListener('input',()=>showError(false));
    phone.addEventListener('blur',validate);
    phone.addEventListener('invalid',()=>showError(true));
    form.addEventListener('phone-error',()=>{showError(true);phone.focus()});
    const fee=document.createElement('p');
    fee.className='study-fees';
    const price=document.createElement('a');
    price.href='pricing.html'+(kind==='club-register'?'#maths-club-fee':'#detailed-fees');
    price.target='_blank';price.rel='noopener noreferrer';
    price.textContent=l('View fees (AUD)','Xem học phí (AUD)','查看费用（澳元 AUD）');
    fee.append(price);
    wrap.append(fee);
    form.prepend(wrap);
    function changeRegion(){
      const id=country.value;
      const overseas=id&&id!=='AU';
      const zones=(regions[id]?.[2]||[]).filter(z=>id!=='AU'||z.startsWith('Australia/'));
      const suggested=zones.includes(browserZone)?browserZone:zones.length===1?zones[0]:id==='VN'?'Asia/Ho_Chi_Minh':id==='CN'?'Asia/Shanghai':'';
      zone.replaceChildren(new Option(l('Choose a time zone','Chọn múi giờ','选择时区'),''));
      for(const [label,items] of [[l('Local time zones','Múi giờ địa phương','当地时区'),zones],[l('All time zones','Tất cả múi giờ','所有时区'),zoneNames.filter(z=>!zones.includes(z))]]){
        if(!items.length)continue;
        const group=document.createElement('optgroup');
        group.label=label;
        for(const z of items)group.append(new Option(z.replaceAll('_',' '),z));
        zone.append(group);
      }
      zone.value=suggested;
      if(lesson){
        const previous=lesson.value;
        const available=options.filter(o=>!overseas||!o.value||/online|线上/i.test(o.value));
        lesson.replaceChildren(...available);
        lesson.value=available.some(o=>o.value===previous)?previous:'';
        lesson.dispatchEvent(new Event('change'));
      }else{
        const previous=mode.value;
        mode.replaceChildren(new Option(online,'Online'));
        if(!overseas){
          mode.add(new Option(l('In person, where available','Trực tiếp nếu có','面授（如有）'),'In person'));
          mode.add(new Option(l('No preference','Không có ưu tiên','无偏好'),'No preference'));
          mode.value=previous||'No preference';
        }
      }
      if(contest){
        for(const o of contest.options){
          o.disabled=o.hidden=!!overseas&&/in-person|trực tiếp|线下/i.test(o.value);
        }
        if(contest.selectedOptions[0]?.disabled)contest.value='';
        contest.dispatchEvent(new Event('change'));
      }
      if(!manual)dial.value=id||'AU';
      hint();
    }
    country.onchange=changeRegion;
    changeRegion();
    function yearOptions(){
      for(const select of form.querySelectorAll('select[name="grade[]"]')){
        if(select.dataset.hasLocalYear)continue;
        select.dataset.hasLocalYear='1';
        const other=l('Other / local year','Khác / lớp địa phương','其他／当地年级');
        select.add(new Option(other,'__local'));
        const input=document.createElement('input');
        input.className='local-grade';input.type='text';input.maxLength=80;
        input.placeholder=other;input.setAttribute('aria-label',other);
        select.after(input);
        const update=()=>{input.required=select.value==='__local';input.hidden=input.disabled=!input.required};
        select.addEventListener('change',update);update();
      }
    }
    yearOptions();
    if(kind==='club-register'){
      new MutationObserver(yearOptions).observe(form.querySelector('#studentTable tbody'),{childList:true});
    }
    return function enrich(data){
      const id=country.value;
      if(!id||!zone.value){form.reportValidity();return false;}
      data.country=regions[id][0];
      data.currency='AUD';
      if(lesson)data.learning_mode=/online|线上/i.test(lesson.value)?'Online':/face-to-face|school group|线下|校内/i.test(lesson.value)?'In person':lesson.value;
      const parsed=validate();
      if(!parsed){phone.focus();return false;}
      if(parsed.phone)Object.assign(data,parsed,{international_phone:parsed.phone,[phone.name]:parsed.phone});
      else {data[phone.name]='';delete data.phone_region;}
      if(kind==='club-register'){
        const grades=form.querySelectorAll('select[name="grade[]"]');
        data.students.forEach((student,i)=>{
          if(student.grade==='__local')student.grade=grades[i].parentElement.querySelector('.local-grade').value.trim();
        });
        data['grade[]']=data.students.map(student=>student.grade);
      }
      return true;
    };
  }
  window.mmmStudyLocation=international;
})();
