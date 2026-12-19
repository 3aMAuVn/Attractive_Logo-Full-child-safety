(function () {
  function onReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function normalisePath(pathname) {
    pathname = (pathname || '').split('?')[0].split('#')[0];
    if (pathname.endsWith('/')) pathname += 'index.html';
    return pathname.toLowerCase();
  }

  function initActiveNav() {
    const current = normalisePath(location.pathname);
    document.querySelectorAll('a[data-nav], .nav a[href]').forEach(function (a) {
      try {
        const href = a.getAttribute('href') || '';
        if (/^(mailto:|tel:|https?:|javascript:)/i.test(href)) return;
        const hrefPath = normalisePath(new URL(href, location.origin).pathname);
        if (hrefPath === current) {
          a.classList.add('active');
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'page');
        }
      } catch (e) {}
    });
  }

  function initLanguageMenu() {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const currentLangText = document.getElementById('currentLangText');
    const currentLangFlag = document.getElementById('currentLangFlag');
    const langOptions = document.querySelectorAll('.lang-option');
    if (!langBtn || !langDropdown || !currentLangText || !currentLangFlag || !langOptions.length) return;

    const path = window.location.pathname.toLowerCase();
    const fileName = (path.split('/').pop() || 'index.html').toLowerCase();
    let currentCode = 'en';
    if (path.indexOf('/vi/') !== -1) currentCode = 'vi';
    else if (path.indexOf('/cn/') !== -1) currentCode = 'zh';
    else if (path.indexOf('/hi/') !== -1) currentCode = 'hi';
    else if (path.indexOf('/es/') !== -1) currentCode = 'es';

    langOptions.forEach(function (option) {
      const code = option.getAttribute('data-lang');
      const label = option.getAttribute('data-label');
      const optionIcon = option.querySelector('img, svg');
      if (code === currentCode) {
        currentLangText.textContent = label;
        currentLangText.setAttribute('aria-hidden', 'false');
        if (optionIcon && optionIcon.tagName && optionIcon.tagName.toLowerCase() === 'img') {
          currentLangFlag.src = optionIcon.getAttribute('src');
          currentLangFlag.alt = label;
          currentLangFlag.hidden = false;
        } else {
          currentLangFlag.hidden = true;
        }
        option.classList.add('active');
      }
      option.addEventListener('click', function () {
        let target = 'index.html';
        if (code === 'vi') target = 'vi/' + fileName;
        else if (code === 'zh') target = 'cn/' + fileName;
        else if (code === 'hi') target = 'hi/' + fileName;
        else if (code === 'es') target = 'es/' + fileName;
        if (currentCode !== 'en') {
          target = code === 'en' ? '../' + fileName : '../' + target;
        }
        window.location.href = target;
      });
    });

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const isOpen = !langDropdown.hasAttribute('hidden');
      if (isOpen) {
        langDropdown.setAttribute('hidden', '');
        langBtn.setAttribute('aria-expanded', 'false');
      } else {
        langDropdown.removeAttribute('hidden');
        langBtn.setAttribute('aria-expanded', 'true');
      }
    });

    langDropdown.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('click', function () {
      langDropdown.setAttribute('hidden', '');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  }

  function initQuicklinks() {
    document.querySelectorAll('[data-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-open');
        var target = document.getElementById(id);
        if (!target) return;
        if (target.tagName && target.tagName.toLowerCase() === 'details') target.open = true;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function initPricingTool() {
    if (!document.getElementById('priceBody')) return;

    var pathLower = window.location.pathname.toLowerCase();
    var docLang = (document.documentElement.lang || '').toLowerCase();
    var bodyLang = ((document.body && document.body.getAttribute('data-page-lang')) || '').toLowerCase();
    var forcedLang = ((window.__MMM_LANG || '') + '').toLowerCase();
    var pricingLang = ((document.body && document.body.getAttribute('data-pricing-lang')) || '').toLowerCase();

    function startsWithAny(value, prefixes) {
      return prefixes.some(function (prefix) { return value.indexOf(prefix) === 0; });
    }

    function resolvePricingLocale() {
      if (pathLower.indexOf('/cn/') !== -1) return 'zh';
      if (pathLower.indexOf('/vi/') !== -1) return 'vi';
      if (/\/pricing(?:\.html)?$/.test(pathLower)) return 'en';
      if (startsWithAny(pricingLang, ['zh', 'cn'])) return 'zh';
      if (startsWithAny(pricingLang, ['vi'])) return 'vi';
      if ((document.body && document.body.classList.contains('page-cn')) || startsWithAny(bodyLang, ['zh', 'cn']) || startsWithAny(docLang, ['zh', 'cn']) || startsWithAny(forcedLang, ['zh', 'cn'])) return 'zh';
      if ((document.body && document.body.classList.contains('page-vi')) || startsWithAny(bodyLang, ['vi']) || startsWithAny(docLang, ['vi']) || startsWithAny(forcedLang, ['vi'])) return 'vi';
      return 'en';
    }

    var pricingLocale = resolvePricingLocale();
    var isVi = pricingLocale === 'vi';
    var isZh = pricingLocale === 'zh';

    function t(en, vi, zh) {
      return isVi ? vi : (isZh ? zh : en);
    }

    var rows = isVi ? [
      { icon:'👩‍🏫', program:'1 kèm 1', p30:{ online:55, inperson:60 }, p60:{ online:100, inperson:110 } },
      { icon:'👩‍👦', program:'2 học sinh', p30:{ online:45, inperson:50 }, p60:{ online:80, inperson:90 } },
      { icon:'👨‍👩‍👧', program:'3 học sinh', p30:{ online:35, inperson:40 }, p60:{ online:60, inperson:70 } },
      { icon:'👨‍👩‍👧‍👦', program:'4 học sinh', p30:{ online:30, inperson:35 }, p60:{ online:50, inperson:60 } },
      { icon:'👨‍👩‍👧‍👦🧑', program:'5 học sinh', p30:{ online:25, inperson:30 }, p60:{ online:40, inperson:50 }, min60:true },
      { icon:'👨‍👩‍👧‍👦🧑+', program:'5+ học sinh', p30:{ online:20, inperson:25 }, p60:{ online:35, inperson:45 }, min60:true }
    ] : isZh ? [
      { icon:'👩‍🏫', program:'一对一', p30:{ online:55, inperson:60 }, p60:{ online:100, inperson:110 } },
      { icon:'👩‍👦', program:'2 位学生', p30:{ online:45, inperson:50 }, p60:{ online:80, inperson:90 } },
      { icon:'👨‍👩‍👧', program:'3 位学生', p30:{ online:35, inperson:40 }, p60:{ online:60, inperson:70 } },
      { icon:'👨‍👩‍👧‍👦', program:'4 位学生', p30:{ online:30, inperson:35 }, p60:{ online:50, inperson:60 } },
      { icon:'👨‍👩‍👧‍👦🧑', program:'5 位学生', p30:{ online:25, inperson:30 }, p60:{ online:40, inperson:50 }, min60:true },
      { icon:'👨‍👩‍👧‍👦🧑+', program:'5 位以上学生', p30:{ online:20, inperson:25 }, p60:{ online:35, inperson:45 }, min60:true }
    ] : [
      { icon:'👩‍🏫', program:'One-to-One', p30:{ online:55, inperson:60 }, p60:{ online:100, inperson:110 } },
      { icon:'👩‍👦', program:'2 students', p30:{ online:45, inperson:50 }, p60:{ online:80, inperson:90 } },
      { icon:'👨‍👩‍👧', program:'3 students', p30:{ online:35, inperson:40 }, p60:{ online:60, inperson:70 } },
      { icon:'👨‍👩‍👧‍👦', program:'4 students', p30:{ online:30, inperson:35 }, p60:{ online:50, inperson:60 } },
      { icon:'👨‍👩‍👧‍👦🧑', program:'5 students', p30:{ online:25, inperson:30 }, p60:{ online:40, inperson:50 }, min60:true },
      { icon:'👨‍👩‍👧‍👦🧑+', program:'5+ students', p30:{ online:20, inperson:25 }, p60:{ online:35, inperson:45 }, min60:true }
    ];

    var adjustments = isVi ? {
      primary:{ add30:-5, add60:-10, badge:'Điều chỉnh Tiểu học', rule:'Toán Tiểu học: –$5 (30 phút) và –$10 (60 phút) mỗi học sinh.', extra:'Gợi ý: nếu con bạn cần bồi dưỡng hoặc nâng cao, hãy hỏi về lộ trình phù hợp.' },
      mid:{ add30:0, add60:0, badge:'Giá chuẩn', rule:'Toán Lớp 7–10: giá chuẩn (không điều chỉnh).', extra:'Gợi ý: buổi 60 phút có thêm thời gian luyện tập + phản hồi.' },
      vce:{ extra:'Với Toán VCE, chúng tôi khuyến nghị mạnh mẽ buổi 60 phút.' }
    } : isZh ? {
      primary:{ add30:-5, add60:-10, badge:'小学阶段调整', rule:'小学数学：每位学生 30 分钟减 $5，60 分钟减 $10。', extra:'提示：如果孩子需要巩固或拔高，请咨询适合的学习方案。' },
      mid:{ add30:0, add60:0, badge:'标准收费', rule:'7–10 年级数学：标准收费（不作调整）。', extra:'提示：60 分钟课程能提供更多练习与反馈。' },
      vce:{ extra:'对于 VCE 数学，我们强烈建议选择 60 分钟课程。' }
    } : {
      primary:{ add30:-5, add60:-10, badge:'Primary adjustment', rule:'Primary Maths: –$5 (30 min) and –$10 (60 min) per student.', extra:'Tip: If your child needs enrichment or extension, ask about a tailored plan.' },
      mid:{ add30:0, add60:0, badge:'Standard pricing', rule:'Years 7–10 Maths: standard pricing (no adjustment).', extra:'Tip: 60-minute sessions allow more practice + feedback.' },
      vce:{ extra:'For VCE Maths, 60-minute sessions are strongly recommended.' }
    };

    var vceSubjects = isVi ? {
      general:{ add30:+10, add60:+15, label:'VCE Toán Tổng quát: +$10 (30) và +$15 (60) mỗi học sinh.' },
      methods:{ add30:+15, add60:+20, label:'VCE Toán Phương pháp: +$15 (30) và +$20 (60) mỗi học sinh.' },
      specialist:{ add30:+20, add60:+25, label:'VCE Toán Chuyên sâu: +$20 (30) và +$25 (60) mỗi học sinh.' }
    } : isZh ? {
      general:{ add30:+10, add60:+15, label:'VCE 普通数学：每位学生 30 分钟加 $10，60 分钟加 $15。' },
      methods:{ add30:+15, add60:+20, label:'VCE 数学方法：每位学生 30 分钟加 $15，60 分钟加 $20。' },
      specialist:{ add30:+20, add60:+25, label:'VCE 专业数学：每位学生 30 分钟加 $20，60 分钟加 $25。' }
    } : {
      general:{ add30:+10, add60:+15, label:'VCE General Maths: +$10 (30) and +$15 (60) per student.' },
      methods:{ add30:+15, add60:+20, label:'VCE Maths Methods: +$15 (30) and +$20 (60) per student.' },
      specialist:{ add30:+20, add60:+25, label:'VCE Specialist Maths: +$20 (30) and +$25 (60) per student.' }
    };

    var tracks = isVi ? {
      standard:{ add30:0, add60:0, name:'Chuẩn', label:'Dạy kèm chuẩn: +$0.', min60:false, extra:'Trọng tâm: bám sát ở trường, hỗ trợ bài tập, xây tự tin.' },
      extension:{ add30:+5, add60:+10, name:'Nâng cao', label:'Nâng cao: +$5 (30) và +$10 (60) mỗi học sinh.', min60:false, extra:'Trọng tâm: bồi dưỡng, hiểu sâu, bài nâng cao.' },
      selective:{ add30:+10, add60:+20, name:'Thi tuyển chọn', label:'Thi tuyển chọn: +$10 (30) và +$20 (60) mỗi học sinh.', min60:true, extra:'Trọng tâm: kỹ thuật làm bài, tốc độ, lập luận, luyện đề.' },
      amc:{ add30:+15, add60:+25, name:'AMC/AMO', label:'AMC/AMO: +$15 (30) và +$25 (60) mỗi học sinh.', min60:true, extra:'Trọng tâm: chiến lược thi, tư duy nâng cao, giải quyết vấn đề.' },
      amointensive:{ add30:+20, add60:+30, name:'AMO Chuyên sâu', label:'AMO Chuyên sâu: +$20 (30) và +$30 (60) mỗi học sinh.', min60:true, extra:'Trọng tâm: luyện Olympiad nâng cao, chứng minh, bộ bài khó.' }
    } : isZh ? {
      standard:{ add30:0, add60:0, name:'标准课程', label:'标准课程辅导：+$0。', min60:false, extra:'重点：跟进学校学习、作业支持与建立信心。' },
      extension:{ add30:+5, add60:+10, name:'拓展课程', label:'拓展课程：每位学生 30 分钟加 $5，60 分钟加 $10。', min60:false, extra:'重点：拓展提升、更深入理解与更高阶题目。' },
      selective:{ add30:+10, add60:+20, name:'选拔考试', label:'选拔考试：每位学生 30 分钟加 $10，60 分钟加 $20。', min60:true, extra:'重点：做题技巧、速度、推理与模拟练习。' },
      amc:{ add30:+15, add60:+25, name:'数学竞赛', label:'数学竞赛：每位学生 30 分钟加 $15，60 分钟加 $25。', min60:true, extra:'重点：竞赛解题、策略与高阶推理。' },
      amointensive:{ add30:+20, add60:+30, name:'竞赛强化', label:'竞赛强化：每位学生 30 分钟加 $20，60 分钟加 $30。', min60:true, extra:'重点：高阶奥赛训练、证明与高难度题组。' }
    } : {
      standard:{ add30:0, add60:0, name:'Standard', label:'Standard tutoring: +$0.', min60:false, extra:'Focus: school learning, homework support, confidence building.' },
      extension:{ add30:+5, add60:+10, name:'Extension', label:'Extension: +$5 (30) and +$10 (60) per student.', min60:false, extra:'Focus: enrichment, deeper understanding, higher-level questions.' },
      selective:{ add30:+10, add60:+20, name:'Selective tests', label:'Selective tests: +$10 (30) and +$20 (60) per student.', min60:true, extra:'Focus: test technique, speed, reasoning, practice papers.' },
      amc:{ add30:+15, add60:+25, name:'AMC/AMO', label:'AMC/AMO: +$15 (30) and +$25 (60) per student.', min60:true, extra:'Focus: competition problem solving, strategies, advanced reasoning.' },
      amointensive:{ add30:+20, add60:+30, name:'AMO Intensive', label:'AMO Intensive: +$20 (30) and +$30 (60) per student.', min60:true, extra:'Focus: advanced Olympiad training, proofs, and high-difficulty problem sets.' }
    };

    var currentLevel='primary', currentVce='general', currentTrack='standard';

    function money(n){ return '$'+Math.max(0,n); }
    function yearAdj(){ return currentLevel === 'vce' ? vceSubjects[currentVce] : adjustments[currentLevel]; }
    function totalAdd30(){ var y=yearAdj(), tr=tracks[currentTrack]; return (y.add30||0)+(tr.add30||0); }
    function totalAdd60(){ var y=yearAdj(), tr=tracks[currentTrack]; return (y.add60||0)+(tr.add60||0); }
    function setText(id, txt){ var el=document.getElementById(id); if(el) el.textContent=txt; }
    function setHTML(id, html){ var el=document.getElementById(id); if(el) el.innerHTML=html; }
    function priceCells(online, inperson){
      return '<div class="cells"><div class="pricebox"><div class="price">'+money(online)+'</div><div class="tag online">'+t('🌐 Online','Trực tuyến','🌐 线上')+'</div></div><div class="pricebox"><div class="price">'+money(inperson)+'</div><div class="tag inperson">'+t('📍 In-person','Trực tiếp','📍 线下')+'</div></div></div>';
    }
    function selectionLabel(){
      var yearLabel;
      if (currentLevel === 'primary') yearLabel = t('Primary','Tiểu học','小学阶段');
      else if (currentLevel === 'mid') yearLabel = t('Years 7–10','Lớp 7–10','7–10 年级');
      else {
        yearLabel = isVi ? 'VCE ('+(currentVce==='general'?'Tổng quát':currentVce==='methods'?'Phương pháp':'Chuyên sâu')+')' :
          isZh ? 'VCE ' + (currentVce==='general'?'普通数学':currentVce==='methods'?'数学方法':'专业数学') :
          'VCE ' + currentVce.charAt(0).toUpperCase() + currentVce.slice(1);
      }
      return yearLabel + ' • ' + tracks[currentTrack].name;
    }
    function updateFeesAtGlance(){
      var add30=totalAdd30(), add60=totalAdd60(), oneToOne=rows[0], force60_1to1=!!oneToOne.min60 || tracks[currentTrack].min60;
      setText('glance-price-online', '$'+(oneToOne.p60.online+add60));
      setText('glance-price-inperson', '$'+(oneToOne.p60.inperson+add60));
      var label=selectionLabel();
      setText('glance-badge-online', t('1-to-1 • 60 min • ','1 kèm 1 • 60 phút • ','一对一 • 60 分钟 • ') + label);
      setText('glance-badge-inperson', t('1-to-1 • 60 min • ','1 kèm 1 • 60 phút • ','一对一 • 60 分钟 • ') + label);
      setText('glance-badge-30', t('1-to-1 • 30 min • ','1 kèm 1 • 30 phút • ','一对一 • 30 分钟 • ') + label);
      if(force60_1to1){
        setText('glance-price-30', t('60-min required','Bắt buộc 60 phút','必须为 60 分钟'));
        setText('glance-30-note', t('This selection requires 60-minute sessions for quality/results.','Lựa chọn này yêu cầu buổi 60 phút để đảm bảo chất lượng/kết quả.','此选项需要 60 分钟课程，以保证质量和学习效果。'));
        setHTML('glance-30-helper', t('<strong>Why?</strong> These programs need time for strategy + deep practice + feedback.','<strong>Vì sao?</strong> Cần đủ thời gian cho chiến lược + luyện sâu + phản hồi.','<strong>为什么？</strong> 这些课程需要足够时间进行策略讲解、深入练习与反馈。'));
      } else {
        setText('glance-price-30', '$'+(oneToOne.p30.online+add30)+' / $'+(oneToOne.p30.inperson+add30));
        setText('glance-30-note', t('Online / In-person (per student)','Trực tuyến / trực tiếp (mỗi học sinh)','线上 / 线下（每位学生）'));
        setText('glance-30-helper', t('Tip: 60 minutes usually gives better progress (more time for practice + feedback).','Gợi ý: 60 phút thường hiệu quả hơn (nhiều thời gian luyện tập + phản hồi).','提示：60 分钟课程通常效果更好（有更多时间进行练习与反馈）。'));
      }
      var fivePlus=rows[5];
      setText('glance-badge-5plus', t('5+ students • 60 min • ','5+ học sinh • 60 phút • ','5 人以上 • 60 分钟 • ') + label);
      setText('glance-price-5plus', '$'+(fivePlus.p60.online+add60)+' / $'+(fivePlus.p60.inperson+add60));
      setText('glance-per-5plus', t('per 60 minutes (online / in-person • per student)','mỗi 60 phút (trực tuyến / trực tiếp • mỗi học sinh)','每 60 分钟（线上 / 线下 • 每位学生）'));
    }
    function render(){
      var y=yearAdj(), tr=tracks[currentTrack], vceBox=document.getElementById('vceBox');
      if(vceBox) vceBox.style.display = currentLevel === 'vce' ? 'block' : 'none';
      setText('badgeYear', currentLevel === 'vce' ? t('VCE subject','Môn VCE','VCE 科目') : adjustments[currentLevel].badge);
      setText('badgeTrack', tr.name);
      setHTML('ruleLine', (currentLevel === 'vce' ? y.label : adjustments[currentLevel].rule) + '<br>' + tr.label);
      setText('extraLine', ((currentLevel === 'vce' ? adjustments.vce.extra : adjustments[currentLevel].extra) + ' ' + tr.extra).trim());
      var add30=totalAdd30(), add60=totalAdd60(), tbody=document.getElementById('priceBody');
      if(!tbody) return;
      tbody.innerHTML='';
      rows.forEach(function(r){
        var trEl=document.createElement('tr');
        var tdIcon=document.createElement('td'); tdIcon.className='icon'; tdIcon.textContent=r.icon;
        var tdProg=document.createElement('td'); tdProg.innerHTML='<div class="program">'+r.program+'</div>';
        var td30=document.createElement('td'); var force60=!!r.min60 || tracks[currentTrack].min60;
        if(force60){
          td30.innerHTML='<div class="locked"><div class="label">'+t('60-minute minimum','Tối thiểu 60 phút','至少 60 分钟')+'</div><div class="small">'+(r.min60 ? t('For 5+ students we only offer 60-minute sessions to keep lesson quality high.','Với nhóm 5+ học sinh, chỉ áp dụng buổi 60 phút để đảm bảo chất lượng buổi học.','对于 5 人以上小组，为保证课程质量，我们仅提供 60 分钟课程。') : t('For this program type, 60-minute sessions are required for best results.','Với loại chương trình này, buổi 60 phút là bắt buộc để đạt kết quả tốt.','对于这种课程类型，为取得最佳效果需要 60 分钟课程。'))+'</div></div>';
        } else {
          td30.innerHTML=priceCells(r.p30.online+add30, r.p30.inperson+add30);
        }
        var td60=document.createElement('td'); td60.innerHTML=priceCells(r.p60.online+add60, r.p60.inperson+add60);
        trEl.appendChild(tdIcon); trEl.appendChild(tdProg); trEl.appendChild(td30); trEl.appendChild(td60); tbody.appendChild(trEl);
      });
      updateFeesAtGlance();
    }

    document.querySelectorAll('[data-level]').forEach(function(btn){ btn.addEventListener('click', function(){ currentLevel=btn.dataset.level; document.querySelectorAll('[data-level]').forEach(function(b){ var active=b.dataset.level===currentLevel; b.classList.toggle('active',active); b.setAttribute('aria-selected', active?'true':'false'); }); render(); }); });
    document.querySelectorAll('[data-vce]').forEach(function(btn){ btn.addEventListener('click', function(){ currentVce=btn.dataset.vce; document.querySelectorAll('[data-vce]').forEach(function(b){ var active=b.dataset.vce===currentVce; b.classList.toggle('active',active); b.setAttribute('aria-selected', active?'true':'false'); }); render(); }); });
    document.querySelectorAll('[data-track]').forEach(function(btn){ btn.addEventListener('click', function(){ currentTrack=btn.dataset.track; document.querySelectorAll('[data-track]').forEach(function(b){ var active=b.dataset.track===currentTrack; b.classList.toggle('active',active); b.setAttribute('aria-selected', active?'true':'false'); }); render(); }); });
    render();
  }

  function isVietnamesePage() {
    return document.documentElement.lang === 'vi' ||
      document.body.classList.contains('page-vi') ||
      window.location.pathname.toLowerCase().indexOf('/vi/') !== -1;
  }

  function setModalOpen(modal, open) {
    if (!modal) return;
    if (open) {
      modal.hidden = false;
      modal.removeAttribute('hidden');
      modal.style.display = 'flex';
      document.body.classList.add('modal-open');
    } else {
      if (modal.classList.contains('modal-backdrop')) modal.hidden = true;
      else modal.setAttribute('hidden', '');
      modal.style.display = 'none';
      document.body.classList.remove('modal-open');
    }
  }

  function wireModalClose(modal, closeBtn) {
    if (!modal) return;
    if (closeBtn && !closeBtn.dataset.boundClose) {
      closeBtn.dataset.boundClose = 'true';
      closeBtn.addEventListener('click', function () {
        setModalOpen(modal, false);
      });
    }
    if (!modal.dataset.boundBackdrop) {
      modal.dataset.boundBackdrop = 'true';
      modal.addEventListener('click', function (event) {
        if (event.target === modal) setModalOpen(modal, false);
      });
    }
  }

  function syncSelectOther(select) {
    var targetId = select && select.dataset ? select.dataset.target : '';
    var otherValue = select && select.dataset ? select.dataset.otherValue : '';
    if (!targetId || !otherValue) return;
    var target = document.getElementById(targetId);
    if (!target) return;

    var isActive = select.value === otherValue;
    target.classList.toggle('show', isActive);

    var field = target.querySelector('input, textarea, select');
    if (field) {
      field.required = isActive;
      if (!isActive && 'value' in field) field.value = '';
    }
  }

  function initSelectOtherFields(root) {
    (root || document).querySelectorAll('select[data-target]').forEach(function (select) {
      if (select.dataset.boundOther === 'true') return;
      select.dataset.boundOther = 'true';
      select.addEventListener('change', function () {
        syncSelectOther(select);
      });
      syncSelectOther(select);
    });
  }

  const contactApi = 'https://practice.magicmathmaster.com.au/forms-api/';
  const formAddress=new URL(location.href);
  const oldFragment=new URLSearchParams(location.hash.slice(1));
  const formLink=formAddress.searchParams.get('verify_token')||oldFragment.get('verify_token');
  if(formLink){
    formAddress.searchParams.delete('verify_token');
    if(oldFragment.has('verify_token'))formAddress.hash='';
    history.replaceState(history.state,'',formAddress.pathname+formAddress.search+formAddress.hash);
  }
  const grants = new WeakMap();
  const emailFixes = new Map(Object.entries({
    'gmial.com':'gmail.com', 'gmai.com':'gmail.com', 'gmail.con':'gmail.com',
    'gmal.com':'gmail.com', 'hotmial.com':'hotmail.com', 'yaho.com':'yahoo.com',
    'outlok.com':'outlook.com'
  }));
  function contactGate(){
    const panel = document.querySelector('[data-verified-form]');
    if (!panel) return;
    const form = panel.matches('form') ? panel : panel.querySelector('form');
    const gate = document.getElementById('contact-gate');
    const kind = form.action.split('/').pop();
    const language = form.elements.language.value;
    const l = (en,vi,cn) => language === 'Chinese' ? cn : language === 'Tiếng Việt' ? vi : en;
    const input = gate.elements.contact_value;
    const channel = gate.elements.contact_type;
    const submit = gate.querySelector('button');
    const note = gate.querySelector('[role=status]');
    const error = l('This link has expired, was used or belongs to another form. Request a new one.',
      'Liên kết đã hết hạn, đã được dùng hoặc dành cho biểu mẫu khác. Vui lòng yêu cầu liên kết mới.',
      '链接已过期、已使用或不适用于此表单，请重新获取。');
    const unavailable = l('Unable to send a link. Please try again later.','Không thể gửi liên kết. Vui lòng thử lại sau.','无法发送链接，请稍后再试。');
    const details = {form_type:kind,language};
    async function call(action,data){
      const response = await fetch(contactApi + action,{method:'POST',headers:{'Content-Type':'application/json'},
        credentials:'omit',redirect:'error',cache:'no-store',body:JSON.stringify({...details,...data})});
      return response.json();
    }
    function reset(message){
      grants.delete(form);
      panel.hidden=true;
      gate.hidden=false;
      note.textContent=message;
      gate.scrollIntoView({block:'center'});
    }
    function unlock(body){
      const mobile=body.contact_type==='mobile';
      const field=form.elements[mobile ? (kind==='enquiry'?'mobile':kind==='register'?'mobile_number':'parentPhone') : (kind==='club-register'?'parentEmail':'email')];
      field.defaultValue=field.value=body.contact_value;
      field.readOnly=true;
      field.classList.add('verified-contact');
      const info=document.createElement('strong');
      info.className='verified-label';
      info.textContent=l('✓ Verified and locked','✓ Đã xác minh và khóa','✓ 已验证并锁定');
      field.after(info);
      const enrich=window.mmmStudyLocation(form,kind,l);
      grants.set(form,{enrich,token:formLink,reset:()=>reset(error),done:()=>{
        grants.delete(form);
        panel.hidden=true;
        gate.hidden=false;
        note.textContent=l('Submitted. Request a new link for another submission.','Đã gửi. Vui lòng yêu cầu liên kết mới để gửi thêm.','已提交。再次提交请获取新链接。');
      }});
      if(gate.parentElement.id){
        const anchor=gate.parentElement.id;
        gate.parentElement.removeAttribute('id');
        panel.id=anchor;
      }
      panel.hidden=false;
      gate.hidden=true;
      panel.scrollIntoView({block:'start'});
    }
    submit.disabled=false;
    const contactLabel=gate.querySelector('#contact-label'),emailLabel=contactLabel.textContent;
    channel.onchange=()=>{
      const mobile=channel.value==='mobile';
      contactLabel.textContent=mobile?l('Australian mobile number','Số điện thoại di động Úc','澳大利亚手机号'):emailLabel;
      input.type=mobile?'tel':'email';
      input.autocomplete=mobile?'tel':'email';
      input.placeholder=mobile?'04xx xxx xxx':'name@example.com';
      input.value='';
      note.textContent='';
    };
    gate.onsubmit=async event=>{
      event.preventDefault();
      if(submit.disabled)return;
      const value=input.value.trim();
      const domain=value.split('@').pop().toLowerCase();
      if(channel.value==='email' && emailFixes.has(domain)){
        const suggestion=value.split('@')[0]+'@'+emailFixes.get(domain);
        if(!confirm(l('Use this address?','Dùng địa chỉ này?','改用此邮箱？')+' '+suggestion))return;
        input.value=suggestion;
      }
      submit.disabled=true;
      note.textContent=l('Sending…','Đang gửi…','发送中…');
      try{
        const body=await call('request-contact',{contact_type:channel.value,contact_value:input.value.trim(),website:gate.elements.website.value});
        note.textContent=body.sent ? (channel.value==='mobile'?
          l('Check your text messages for the link.','Kiểm tra tin nhắn SMS để mở liên kết.','请查看短信中的链接。'):
          l('Open the link in your email. Check spam if needed.','Mở liên kết trong email. Kiểm tra cả thư rác.','请打开邮件中的链接，也请检查垃圾邮件。')) :
          body.error==='limited'?l('Please wait before requesting another link.','Vui lòng đợi trước khi yêu cầu liên kết mới.','请稍后再申请新链接。'):
          body.error==='contact'?l('Check your email or Australian mobile number.','Kiểm tra email hoặc số di động Úc.','请检查邮箱或澳大利亚手机号。'):unavailable;
      } catch {note.textContent=unavailable;}
      finally{submit.disabled=false;}
    };
    call('contact-options',{}).then(body=>{
      if(body.mobile)channel.add(new Option(l('Australian mobile','Di động Úc','澳大利亚手机号'),'mobile'));
      if(body.mobile)channel.closest('label').hidden=false;
    }).catch(()=>{});
    if(formLink){
      note.textContent=l('Checking link…','Đang kiểm tra…','正在验证链接…');
      submit.disabled=true;
      call('verify-contact',{token:formLink}).then(body=>{
        if(body.ok)unlock(body);else reset(error);
      }).catch(()=>reset(l('Could not check your link. Reopen it to retry.','Vui lòng mở lại liên kết để thử lại.','请重新打开链接重试。')))
      .finally(()=>{submit.disabled=false;});
    }
  }

  async function sendSubmission(form, success, extra) {
    const grant=grants.get(form);
    if (!grant || form.dataset.sending) return;
    const lang = form.elements.language.value;
    const local = (en, vi, cn) => lang === 'Chinese' ? cn : lang === 'Tiếng Việt' ? vi : en;
    const field = form.querySelector('input[type=email]');
    const address = field.value.trim();
    const domain = address.split('@').pop().toLowerCase();
    const fixes=emailFixes;
    function emailError() {
      field.setCustomValidity(local('Check your email address and use a permanent email domain.',
        'Vui lòng kiểm tra địa chỉ email và dùng email lâu dài.', '请检查邮箱地址并使用非临时邮箱。'));
      field.addEventListener('input', () => field.setCustomValidity(''), {once:true});
      field.reportValidity();
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) return emailError();
    if (!field.readOnly && fixes.has(domain)) {
      const suggestion = address.split('@')[0] + '@' + fixes.get(domain);
      if (confirm(local('Use this address instead?', 'Dùng địa chỉ này?', '是否改用此邮箱？') + ' ' + suggestion)) field.value = suggestion;
      else { field.focus(); return; }
    }
    const data = Object.create(null);
    for (const [key,value] of new FormData(form)) {
      data[key] = key in data ? [].concat(data[key],value) : value;
    }
    Object.assign(data,extra);
    if(!grant.enrich(data))return;
    data.verify_token=grant.token;
    const button = form.querySelector('[type=submit]');
    form.dataset.sending = '1';
    if (button) button.disabled = true;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(),20000);
    try {
      const response = await fetch(form.action, {
        method:'POST', credentials:'omit', redirect:'error', signal:controller.signal,
        headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)
      });
      const body = await response.json();
      if (body.error === 'phone') return form.dispatchEvent(new Event('phone-error'));
      if (body.error === 'invalid_link') return grant.reset();
      if (body.error === 'email' && !field.readOnly) return emailError();
      if (!response.ok || body.ok !== true) throw Error();

    } catch {
      alert(local('Submission could not be confirmed. Check your details and try again.',
        'Chưa xác nhận được việc gửi. Vui lòng kiểm tra và thử lại.', '未能确认提交。请检查资料后重试。'));
      return;
    } finally {
      clearTimeout(timeout);
      delete form.dataset.sending;
      if (button) button.disabled = false;
    }
    success();
    grant.done();
  }

  // Local lookup only. No family input is sent to a search service.
  function initSchoolLookup(fields) {
    const input = fields?.querySelector('#schoolName');
    const list = fields?.querySelector('#vicOptions');
    if (!input || !list) return () => {};
    const address = fields.querySelector('#schoolAddress');
    const status = fields.querySelector('#vicStatus');
    const manual = fields.querySelector('#vicManual');
    const msg = status.dataset;
    const normalize = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f'’]/g, '').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
    let source, timer, revision = 0, matches = [], active = -1, filled = '', manualMode = false;

    function load() {
      if (!source) source = fetch('/assets/data/vic-schools.json', {credentials:'omit'})
        .then(r => { if (!r.ok) throw Error(); return r.json(); })
        .then(rows => rows.map(row => ({
          ...row, key: normalize(row.name), town: normalize(row.suburb)
        }))).catch(() => null);
      return source;
    }
    function close() {
      clearTimeout(timer);
      revision++;
      active = -1;
      matches = [];
      input.setAttribute('aria-expanded','false');
      input.removeAttribute('aria-activedescendant');
      list.hidden = true;
      list.replaceChildren();
    }
    function mode(value) {
      manualMode = value;
      manual.textContent = value ? msg.resume : msg.manual;
      status.textContent = value ? msg.edit : '';
    }
    function reset() {
      close();
      filled = '';
      mode(false);
    }
    function select(index) {
      const school = matches[index];
      if (!school) return;
      input.value = school.name;
      address.value = filled = school.address;
      close();
      status.textContent = msg.selected;
    }
    function search() {
      close();
      if (manualMode || fields.hidden) return;
      status.textContent = '';
      const q = normalize(input.value);
      if (q.length < 2) return;
      const current = revision;
      timer = setTimeout(async () => {
        const rows = await load();
        if (current !== revision || fields.hidden || document.activeElement !== input) return;
        if (!rows) { status.textContent = msg.offline; return; }
        const words = q.split(' ');
        const rank = r => r.key === q ? 0 : r.key.startsWith(q) ? 1 : r.town === q ? 2 : 3;
        matches = rows.filter(r => {
          const haystack = r.key+' '+r.town+' '+r.postcode;
          return words.every(w => haystack.includes(w));
        }).sort((a,b) => rank(a)-rank(b)).slice(0,8);
        status.textContent = matches.length ? msg.results.replace('{n}',matches.length) : msg.empty;
        matches.forEach((row,i) => {
          const option = document.createElement('li');
          option.id = 'vic-option-'+i;
          option.setAttribute('role','option');
          option.setAttribute('aria-selected','false');
          const name = document.createElement('strong');
          name.textContent = row.name;
          option.append(name, document.createTextNode(row.address));
          option.onmousedown = e => e.preventDefault();
          option.onclick = () => select(i);
          list.append(option);
        });
        list.hidden = !matches.length;
        input.setAttribute('aria-expanded',String(!!matches.length));
      },150);
    }
    input.addEventListener('focus', () => {
      if (fields.hidden || manualMode) return;
      load();
      if (!filled) search();
    });
    input.addEventListener('input', e => {
      if (filled && address.value === filled) address.value = '';
      filled = '';
      if (!e.isComposing) search();
      else close();
    });
    input.addEventListener('compositionend',search);
    input.addEventListener('blur',close);
    input.addEventListener('keydown', e => {
      if (e.isComposing) return;
      if (e.key === 'Escape') { close(); status.textContent = ''; return; }
      if (e.key === 'Enter' && active >= 0) {
        e.preventDefault();
        select(active);
        return;
      }
      if (!['ArrowDown','ArrowUp'].includes(e.key) || manualMode) return;
      e.preventDefault();
      if (!matches.length) { search(); return; }
      active = e.key === 'ArrowDown' ? (active+1)%matches.length :
        active <= 0 ? matches.length-1 : active-1;
      Array.from(list.children).forEach((el,i)=>el.setAttribute('aria-selected',String(active===i)));
      input.setAttribute('aria-activedescendant',list.children[active].id);
      list.children[active].scrollIntoView({block:'nearest'});
    });
    manual.onclick = () => {
      close();
      if (!manualMode) input.value = address.value = filled = '';
      mode(!manualMode);
      input.focus();
    };
    return reset;
  }

  function initRegisterForm() {
    var form = document.getElementById('registerForm');
    if (!form) return;

    var isVi = isVietnamesePage();
    var checkboxGroup = Array.prototype.slice.call(form.querySelectorAll('input[name="register_for"]'));
    var registerError = document.getElementById('registerError');

    var modal = document.getElementById('registerThankYouModal') || document.getElementById('thankYouModal');
    var closeBtn = document.getElementById('registerThankYouOkBtn') || document.getElementById('closeThankYou') || document.getElementById('thankYouOkBtn');
    var copyEmailBtn = document.getElementById('copyEmailBtn');
    var copyNote = document.getElementById('copyNote');
    var supportEmail = 'magicmathmasters@gmail.com';


    const lesson = form.querySelector('#lessonType');
    const group = form.querySelector('[data-group-lessons]');
    const schoolFields = form.querySelector('#schoolGroupFields');
    const schoolNote = form.querySelector('#schoolGroupNote');
    const resetLookup = initSchoolLookup(schoolFields);
    function toggleSchoolGroup() {
      if (!schoolFields || !group || !lesson) return;
      const school = !!lesson.selectedOptions[0]?.hasAttribute('data-school-group');
      const active = school && group.checked;
      schoolNote.hidden = !school;
      schoolFields.hidden = !active;
      if (!active) resetLookup();
      schoolFields.querySelectorAll('input').forEach(input => {
        input.disabled = !active;
        input.required = active;
        if (!active) input.value = '';
      });
    }
    if (schoolFields) {
      lesson.addEventListener('change', toggleSchoolGroup);
      group.addEventListener('change', toggleSchoolGroup);
      toggleSchoolGroup();
    }

    function validatePrograms() {
      if (!checkboxGroup.length) return true;
      var hasSelection = checkboxGroup.some(function (box) { return box.checked; });
      if (registerError) registerError.classList.toggle('show', !hasSelection);
      checkboxGroup.forEach(function (box) {
        box.setCustomValidity(hasSelection ? '' : (isVi ? 'Vui lòng chọn ít nhất một chương trình.' : 'Please select at least one program.'));
      });
      return hasSelection;
    }

    function resetFormState() {
      form.reset();
      toggleSchoolGroup();
      initSelectOtherFields(form);
      validatePrograms();
      if (copyNote) copyNote.textContent = '';
    }

    function showThanks() {
      if (!modal) return;
      setModalOpen(modal, true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    checkboxGroup.forEach(function (box) {
      if (box.dataset.boundRegisterChange === 'true') return;
      box.dataset.boundRegisterChange = 'true';
      box.addEventListener('change', validatePrograms);
    });

    initSelectOtherFields(form);
    validatePrograms();
    wireModalClose(modal, closeBtn);



    if (copyEmailBtn && !copyEmailBtn.dataset.boundCopy) {
      copyEmailBtn.dataset.boundCopy = 'true';
      copyEmailBtn.addEventListener('click', function () {
        var writePromise;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          writePromise = navigator.clipboard.writeText(supportEmail);
        } else {
          writePromise = new Promise(function (resolve, reject) {
            try {
              var temp = document.createElement('input');
              temp.value = supportEmail;
              document.body.appendChild(temp);
              temp.select();
              document.execCommand('copy');
              document.body.removeChild(temp);
              resolve();
            } catch (err) {
              reject(err);
            }
          });
        }
        writePromise.then(function () {
          if (copyNote) copyNote.textContent = (isVi ? 'Đã sao chép email: ' : 'Copied email: ') + supportEmail;
        }).catch(function () {
          if (copyNote) copyNote.textContent = (isVi ? 'Không thể sao chép tự động. Vui lòng sao chép thủ công: ' : 'Could not copy automatically. Please copy manually: ') + supportEmail;
        });
      });
    }

    if (!form.dataset.boundSubmit) {
      form.dataset.boundSubmit = 'true';
      form.addEventListener('submit', function (event) {
        toggleSchoolGroup();
        var programsValid = validatePrograms();
        if (!programsValid || !form.checkValidity()) {
          event.preventDefault();
          form.reportValidity();
          return;
        }

        event.preventDefault();
        sendSubmission(form, function () { resetFormState(); showThanks(); }, {
          school_name: schoolFields.hidden ? null : form.elements.school_name.value.trim(),
          school_address: schoolFields.hidden ? null : form.elements.school_address.value.trim()
        });
      });
    }
  }

  function initEnquiryForm() {
    var form = document.getElementById('enquiryForm');
    if (!form) return;


    var modal = document.getElementById('thankYouModal');
    var closeBtn = modal ? modal.querySelector('button') : null;


    wireModalClose(modal, closeBtn);



    if (!form.dataset.boundSubmit) {
      form.dataset.boundSubmit = 'true';
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault();
          form.reportValidity();
          return;
        }

        event.preventDefault();
        sendSubmission(form, function () { form.reset(); setModalOpen(modal, true); });
      });
    }
  }

  function initMathsClubRegisterForm() {
    var form = document.getElementById('mathsClubRegisterForm');
    if (!form) return;

    var tableBody = document.querySelector('#studentTable tbody');
    if (!tableBody || !tableBody.rows.length) return;

    var firstRowTemplate = tableBody.rows[0].cloneNode(true);
    var clubOptions = document.querySelectorAll('.club-option');
    var clubRadios = document.querySelectorAll('input[name="clubStream"]');
    var prep6Radio = document.getElementById('club-prep6');
    var prepSubgroupWrap = document.getElementById('prepSubgroupWrap');
    var prepSubgroupRadios = document.querySelectorAll('input[name="prepSubgroup"]');

    var successMessage = document.getElementById('successMessage');
    var competitionMode = document.getElementById('competitionMode');
    var competitionLocationGroup = document.getElementById('competitionLocationGroup');
    var competitionLocation = document.getElementById('competitionLocation');
    var clubStreamField = document.getElementById('clubStreamField');
    var prepSubgroupField = document.getElementById('prepSubgroupField');
    var studentsField = document.getElementById('studentsField');
    var clubModal = document.getElementById('clubThankYouModal');
    var clubOkBtn = document.getElementById('clubThankYouOkBtn');


    function clearRowValues(row) {
      row.querySelectorAll('input, select, textarea').forEach(function (field) {
        if (field.type === 'checkbox' || field.type === 'radio') field.checked = false;
        else field.value = '';
      });
    }

    function updateRowNumbers() {
      document.querySelectorAll('#studentTable tbody tr').forEach(function (row, index) {
        var num = row.querySelector('.row-number');
        if (num) num.textContent = index + 1;
      });
    }

    function addRow() {
      var newRow = firstRowTemplate.cloneNode(true);
      clearRowValues(newRow);
      tableBody.appendChild(newRow);
      updateRowNumbers();
    }

    function removeRow(button) {
      if (tableBody.rows.length === 1) {
        alert('At least one student row must remain in the register.');
        return;
      }
      var row = button && button.closest ? button.closest('tr') : null;
      if (row) row.remove();
      updateRowNumbers();
    }

    function resetTable() {
      while (tableBody.rows.length > 1) tableBody.deleteRow(1);
      clearRowValues(tableBody.rows[0]);
      updateRowNumbers();
    }

    function resetClubSelection() {
      clubRadios.forEach(function (radio) { radio.checked = false; });
      prepSubgroupRadios.forEach(function (radio) {
        radio.checked = false;
        radio.required = false;
      });
      clubOptions.forEach(function (card) { card.classList.remove('active'); });
      if (prepSubgroupWrap) prepSubgroupWrap.classList.remove('show');
    }

    function updateClubUI() {
      clubOptions.forEach(function (card) {
        var radio = card.querySelector('input[type="radio"]');
        card.classList.toggle('active', !!(radio && radio.checked));
      });

      if (prep6Radio && prep6Radio.checked) {
        if (prepSubgroupWrap) prepSubgroupWrap.classList.add('show');
        prepSubgroupRadios.forEach(function (radio) { radio.required = true; });
      } else {
        if (prepSubgroupWrap) prepSubgroupWrap.classList.remove('show');
        prepSubgroupRadios.forEach(function (radio) {
          radio.required = false;
          radio.checked = false;
        });
      }
    }

    function updateCompetitionLocation() {
      var needsLocation = competitionMode && /in-person|trực tiếp|线下/i.test(competitionMode.value);
      if (!competitionLocationGroup || !competitionLocation) return;
      competitionLocationGroup.classList.toggle('util-hidden',!needsLocation);
      competitionLocationGroup.style.display = needsLocation ? 'block' : 'none';
      competitionLocation.required = !!needsLocation;
      if (!needsLocation) competitionLocation.value = '';
    }

    function collectPayload() {
      var selectedClub = document.querySelector('input[name="clubStream"]:checked');
      var selectedPrepSubgroup = document.querySelector('input[name="prepSubgroup"]:checked');
      var rows = Array.prototype.slice.call(document.querySelectorAll('#studentTable tbody tr'));
      return {
        clubStream: selectedClub ? selectedClub.value : '',
        prepSubgroup: selectedPrepSubgroup ? selectedPrepSubgroup.value : '',
        students: rows.map(function (row, index) {
          return {
            rowNumber: index + 1,
            studentName: (row.querySelector('input[name="studentName[]"]') || {}).value || '',
            preferredName: (row.querySelector('input[name="preferredName[]"]') || {}).value || '',
            grade: (row.querySelector('select[name="grade[]"]') || {}).value || '',
            school: (row.querySelector('input[name="school[]"]') || {}).value || '',
            mathsFocus: (row.querySelector('select[name="mathsFocus[]"]') || {}).value || '',
            studentNotes: (row.querySelector('input[name="studentNotes[]"]') || {}).value || ''
          };
        })
      };
    }

    function afterSuccess() {
      if (successMessage) {
        successMessage.style.display = 'block';
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      setModalOpen(clubModal, true);
      form.reset();
      resetTable();
      resetClubSelection();
      updateCompetitionLocation();
    }

    window.addRow = addRow;
    window.removeRow = removeRow;
    window.resetTable = resetTable;

    clubRadios.forEach(function (radio) {
      if (radio.dataset.boundClubUi === 'true') return;
      radio.dataset.boundClubUi = 'true';
      radio.addEventListener('change', updateClubUI);
    });
    if (competitionMode && competitionMode.dataset.boundComp !== 'true') {
      competitionMode.dataset.boundComp = 'true';
      competitionMode.addEventListener('change', updateCompetitionLocation);
    }

    wireModalClose(clubModal, clubOkBtn);


    if (!form.dataset.boundSubmit) {
      form.dataset.boundSubmit = 'true';
      form.addEventListener('submit', function (event) {
        event.preventDefault();

        var clubChosen = document.querySelector('input[name="clubStream"]:checked');
        var prepSubChosen = document.querySelector('input[name="prepSubgroup"]:checked');

        if (!clubChosen) {
          alert('Please choose one Maths Club stream before submitting.');
          return;
        }
        if (prep6Radio && prep6Radio.checked && !prepSubChosen) {
          alert('Please choose either Prep–2 or Years 3–6 for Primary Maths Club.');
          return;
        }
        var paymentPlan = document.getElementById('paymentPlan');
        var startDate = document.getElementById('startDate');
        if (paymentPlan && !paymentPlan.value) {
          if (typeof paymentPlan.reportValidity === 'function') paymentPlan.reportValidity();
          alert('Please choose a preferred payment plan.');
          return;
        }
        if (startDate && !startDate.value) {
          if (typeof startDate.reportValidity === 'function') startDate.reportValidity();
          alert('Please choose a preferred start date.');
          return;
        }
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        var payload = collectPayload();
        if (clubStreamField) clubStreamField.value = payload.clubStream;
        if (prepSubgroupField) prepSubgroupField.value = payload.prepSubgroup;
        if (studentsField) studentsField.value = JSON.stringify(payload.students);

        sendSubmission(form, afterSuccess, payload);
      });
    }

    updateClubUI();
    updateCompetitionLocation();
  }

  onReady(function () {
    initActiveNav();
    initLanguageMenu();
    initQuicklinks();
    initSelectOtherFields(document);
    initRegisterForm();
    initEnquiryForm();
    initMathsClubRegisterForm();
    contactGate();
    initPricingTool();
  });
})();

(function initBrandNav(){
  const nav=document.getElementById('mmm-main-links');
  if(!nav)return;
  const wrap=nav.parentElement, button=wrap.querySelector('.mmm-nav-toggle');
  const close=()=>button.setAttribute('aria-expanded','false');
  button.hidden=false;
  button.onclick=()=>button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('click',e=>{if(!button.contains(e.target))close()});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){close();button.focus()}
  });
})();
