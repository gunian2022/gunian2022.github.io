/* ==========================================================================
   Doccure 18 Demo Browser · V2
   以 https://doccure.dreamstechnologies.com/index.html#demo-pages 的 18 个
   "View Demo" 入口为一一对应基准：主题配色取自线上 CSS 变量，标题与区块序列
   取自各演示页源码，首屏构图按各自截图还原。插画为内联 SVG 自主绘制。
   约束：零外部请求 / 零 CDN / 零图片文件，file:// 直接可用。
   ========================================================================== */
(function () {
  'use strict';

  var uid = 0;
  function nextId() { uid += 1; return 'dv' + uid; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- 线性图标 ---------- */
  var PATHS = {
    heart: '<path d="M12 20s-7-4.4-7-9.6A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 2.8C19 15.6 12 20 12 20z"/>',
    tooth: '<path d="M12 5.5c-2-1.4-5-1.2-6.3.6-1.4 2-.7 4.6-.2 7.2.4 2.2.2 5.2 1.7 5.2 1.3 0 1.2-3 2.4-4.6.7-.9 1.6-1.1 2.4-1.1s1.7.2 2.4 1.1c1.2 1.6 1.1 4.6 2.4 4.6 1.5 0 1.3-3 1.7-5.2.5-2.6 1.2-5.2-.2-7.2-1.3-1.8-4.3-2-6.3-.6z"/>',
    baby: '<circle cx="12" cy="9" r="4"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6M9.5 8.5h.01M14.5 8.5h.01M10.5 11c.9.7 2.1.7 3 0"/>',
    ear: '<path d="M8 20c-2 0-3-1.8-3-4 0-2.2 1.5-3.3 1.5-5.5A5.5 5.5 0 0 1 17 10c0 2.2-2.5 3.2-3.5 4.6-.7 1-1 2-1 3.2"/>',
    paw: '<circle cx="7" cy="8" r="1.6"/><circle cx="12" cy="6.5" r="1.6"/><circle cx="17" cy="8" r="1.6"/><path d="M12 12c-3 0-5 2.2-5 4.3 0 1.8 1.5 2.7 3 2.2 1-.3 3-.3 4 0 1.5.5 3-.4 3-2.2C17 14.2 15 12 12 12z"/>',
    eye: '<path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    home: '<path d="M3.5 10.5 12 4l8.5 6.5V20a1 1 0 0 1-1 1h-5v-6H9.5v6h-5a1 1 0 0 1-1-1z"/>',
    flask: '<path d="M9 3h6M10 3v6l-4.6 8.2A2 2 0 0 0 7.1 20h9.8a2 2 0 0 0 1.7-2.8L14 9V3M7.5 15h9"/>',
    pill: '<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-40 12 12)"/><path d="M9 9.5 15 15"/>',
    skin: '<path d="M12 3c4 0 7 3.2 7 7.5 0 4.7-3 9.5-7 10.5-4-1-7-5.8-7-10.5C5 6.2 8 3 12 3z"/><path d="M9 11h.01M15 11h.01M9.5 14.5c1.5 1.2 3.5 1.2 5 0"/>',
    brain: '<path d="M12 5.5a3 3 0 0 0-5.6-1.2A3 3 0 0 0 4 9.5a3 3 0 0 0 .7 5A3 3 0 0 0 9 19h.5V5.5zM12 5.5a3 3 0 0 1 5.6-1.2 3 3 0 0 1 2.4 5.2 3 3 0 0 1-.7 5A3 3 0 0 1 15 19h-.5V5.5z"/>',
    apple: '<path d="M12 7c-3-2-7 0-7 4.5 0 4 2.5 8.5 4.5 8.5 1 0 1.7-.5 2.5-.5s1.5.5 2.5.5c2 0 4.5-4.5 4.5-8.5C19 7 15 5 12 7z"/><path d="M12 7V4M12 4c1.5-1.5 3-1.5 4-1"/>',
    yoga: '<circle cx="12" cy="5" r="2"/><path d="M12 8v5M12 13c-3 0-5 1.5-6 4M12 13c3 0 5 1.5 6 4M6 17h12M8 20h8"/>',
    bone: '<path d="M6.5 9a2.5 2.5 0 1 1 2-4 2.5 2.5 0 1 1 3.5 3.5l4 4a2.5 2.5 0 1 1 3.5 3.5 2.5 2.5 0 1 1-4 2l-4-4A2.5 2.5 0 1 1 8 11z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    phone: '<path d="M6 3h4l1.5 5-2.5 1.5a13 13 0 0 0 5.5 5.5L16 12.5 21 14v4a2 2 0 0 1-2.2 2A17 17 0 0 1 4 5.2 2 2 0 0 1 6 3z"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.5 3 8 7.5 9.5 4.5-1.5 7.5-5 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
    cart: '<path d="M3 4h2l2.5 11h10L20 7H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6"/>',
    chart: '<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    steth: '<path d="M6 4v5a4 4 0 0 0 8 0V4M4 4h4M12 4h4M10 13v2a5 5 0 0 0 10 0v-1"/><circle cx="20" cy="12" r="2"/>',
    leaf: '<path d="M20 4C9 4 4 9 4 15a5 5 0 0 0 5 5c6 0 11-5 11-16z"/><path d="M4 20c3-5 7-8 12-10"/>',
    droplet: '<path d="M12 3c3.5 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.5 6-11z"/>',
    cross: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    lab: '<path d="M8 3h8M9 3v7l-4 8a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-4-8V3M6.5 16h11"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14c1.5 1.8 5.5 1.8 7 0M9 9h.01M15 9h.01"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>'
  };
  function ic(n, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (w ? ' width="' + w + '" height="' + w + '"' : '') + '>' + (PATHS[n] || PATHS.cross) + '</svg>'; }
  function icFill(n, w) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"' + (w ? ' width="' + w + '" height="' + w + '"' : '') + '>' + (PATHS[n] || PATHS.cross) + '</svg>'; }

  /* ---------- 内联 SVG 插画（自主绘制，不使用线上素材） ---------- */
  function person(c, o) {
    o = o || {};
    var id = nextId();
    var coat = o.coat || '#ffffff', inner = o.inner || '#dfe9f5';
    var skin = o.skin || '#efbd98', hair = o.hair || '#332f36';
    var scale = o.scale || 1, dx = o.dx || 0, dy = o.dy || 0;
    var mask = o.mask ? '<path d="M138 186q22-14 44 0v20q-22 12-44 0z" fill="#e8f2f7" stroke="#c8dce6" stroke-width="2"/>' : '';
    var bump = o.bump ? '<path d="M112 300q48 40 96 0" fill="' + coat + '" opacity=".9"/>' : '';
    var steth = o.steth ? '<path d="M126 262c-8 42 8 64 34 64s42-22 34-64" fill="none" stroke="#34495e" stroke-width="5" stroke-linecap="round"/><circle cx="194" cy="316" r="9" fill="#34495e" stroke="#cbd5e1" stroke-width="3"/>' : '';
    var accessory = o.accessory ? '<g transform="translate(214,232)" color="' + c.p + '">' + ic(o.accessory, 30) + '</g>' : '';
    return '<g transform="translate(' + dx + ',' + dy + ') scale(' + scale + ')">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.soft + '"/><stop offset="1" stop-color="' + c.p + '" stop-opacity=".35"/></linearGradient></defs>' +
      '<circle cx="160" cy="180" r="140" fill="url(#' + id + ')"/>' +
      '<circle cx="266" cy="62" r="15" fill="' + c.a + '" opacity=".55"/>' +
      '<circle cx="52" cy="112" r="9" fill="' + c.p + '" opacity=".4"/>' +
      '<path d="M46 380c0-88 44-124 114-124s114 36 114 124z" fill="' + coat + '"/>' +
      '<path d="M136 256l24 34 24-34-8-4h-32z" fill="' + inner + '"/>' +
      '<path d="M160 290v90" stroke="' + (o.coat ? '#ffffff55' : '#e7eef6') + '" stroke-width="2"/>' + bump +
      '<path d="M125 258l-22 36 25 3-11 16 43 50 42-50-10-17 27-2-24-36" fill="' + inner + '" opacity=".56"/>' +
      '<path d="M135 248l25 42 25-42 12 12-37 97-37-97z" fill="' + coat + '"/>' +
      '<rect x="199" y="333" width="43" height="23" rx="5" fill="' + inner + '"/><path d="M204 340h32m-32 7h14" stroke="' + c.p + '" stroke-width="2"/>' +
      '<ellipse cx="160" cy="180" rx="61" ry="15" fill="' + skin + '"/>' +
      '<rect x="146" y="222" width="28" height="42" rx="13" fill="' + skin + '"/>' +
      '<ellipse cx="160" cy="176" rx="52" ry="59" fill="' + skin + '"/>' +
      '<path d="M108 181c-13-32-5-66 12-72-7-22 49-8 61-13 29-2 43 37 31 84l-9-16-6-26q-38 19-74 7l-10 34z" fill="' + hair + '"/>' +
      '<path d="M130 167q10-5 20 0m20 0q10-5 20 0" fill="none" stroke="'+hair+'" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M159 180l-3 12 6 1" fill="none" stroke="#c47c5e" stroke-width="2"/>' +
      '<g fill="#ed8167" opacity=".32"><ellipse cx="131" cy="192" rx="9" ry="5"/><ellipse cx="188" cy="192" rx="9" ry="5"/></g>' +
      (o.steth ? '<path d="M118 176h8m29 1q5-4 10 0m30 0h8" stroke="#232f54" stroke-width="3"/><g stroke="#232f54" stroke-width="3" fill="#ffffff30"><circle cx="140" cy="180" r="15"/><circle cx="180" cy="180" r="15"/></g>' : '') +
      '<ellipse cx="140" cy="180" rx="3.4" ry="4" fill="#2b3543"/><ellipse cx="180" cy="180" rx="3.4" ry="4" fill="#2b3543"/>' +
      '<path d="M148 202c7 6 17 6 24 0" fill="none" stroke="#b9705c" stroke-width="3" stroke-linecap="round"/>' +
      mask + steth +
      '<circle cx="234" cy="252" r="25" fill="#fff" opacity=".93"/>' + accessory +
      '</g>';
  }
  function object(c, kind) {
    var id = nextId();
    return '<svg viewBox="0 0 320 380" role="img" aria-label="主题插画">' +
      '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="' + c.soft + '"/></radialGradient></defs>' +
      '<circle cx="160" cy="186" r="138" fill="url(#' + id + ')"/>' +
      '<circle cx="160" cy="186" r="110" fill="none" stroke="' + c.p + '" stroke-width="1.5" opacity=".28"/>' +
      '<circle cx="160" cy="186" r="86" fill="' + c.p + '" opacity=".09"/>' +
      '<g transform="translate(96,122)" color="' + c.p + '">' + ic(kind || 'cross', 128).replace('stroke-width="1.7"', 'stroke-width="1.05"') + '</g>' +
      '<circle cx="262" cy="88" r="20" fill="' + c.a + '" opacity=".7"/>' +
      '<circle cx="58" cy="284" r="12" fill="' + c.p + '" opacity=".42"/>' +
      '<path d="M36 186h36M248 186h36M160 26v30M160 316v30" stroke="' + c.p + '" stroke-width="2" opacity=".26" stroke-linecap="round"/>' +
      '</svg>';
  }
  function figure(c, kind) {
    var S = '<svg viewBox="0 0 320 380" role="img" aria-label="医疗主题插画">';
    switch (kind) {
      case 'two': return S + person(c, { coat: '#f5f7fb', inner: '#cbd8ea', hair: '#6b4a35', scale: .78, dx: -34, dy: 52, accessory: 'cross' }) + person(c, { coat: c.p, inner: '#ffffff', hair: '#3a2a24', scale: .82, dx: 82, dy: 34 }) + '</svg>';
      case 'pregnant': return S + person(c, { coat: '#f7f2f0', hair: '#8f4632', bump: true, accessory: 'heart' }) + '</svg>';
      case 'masked': return S + person(c, { coat: '#eaf2ff', inner: '#c7dcf5', mask: true, hair: '#2f3038', accessory: 'lab' }) + '</svg>';
      case 'model': return S + person(c, { coat: '#efe0d5', hair: '#241a18', skin: '#e8b493', accessory: 'skin' }) + '</svg>';
      case 'yoga': return S + person(c, { coat: '#b98ad0', inner: '#f4e2f7', hair: '#2b2030', accessory: 'yoga' }) + '</svg>';
      case 'stretch': return S + person(c, { coat: '#d6ccf5', inner: '#ffffff', hair: '#2b2740', accessory: 'bone' }) + '</svg>';
      case 'child': return S + person(c, { coat: '#f6f8ee', inner: '#dce9c8', hair: '#6b4b32', scale: .86, dx: 18, dy: 46, accessory: 'baby' }) + '</svg>';
      case 'vet': return S + person(c, { coat: '#fff3df', inner: '#e9d3b2', hair: '#4a3324', accessory: 'paw' }) + '</svg>';
      case 'group': return S + person(c, { coat: '#f0f4ee', hair: '#3b3a42', scale: .62, dx: -70, dy: 88 }) + person(c, { coat: '#d9ece2', hair: '#6b4a35', scale: .66, dx: 34, dy: 60 }) + person(c, { coat: '#e7dff0', hair: '#2f3038', scale: .6, dx: 130, dy: 92 }) + '</svg>';
      case 'doctor': return S + person(c, { steth: true, accessory: 'steth' }) + '</svg>';
      case 'scrub': return S + person(c, { coat: c.p, inner: '#ffffff', hair: '#3a2a24', accessory: 'cross' }) + '</svg>';
      case 'object': return object(c, c.obj || 'shield');
      default: return object(c, kind || 'cross');
    }
  }
  function floatCard(cls, icon, title, sub, glass) {
    return '<div class="d2-float ' + cls + (glass ? ' glass' : '') + '"><b>' + ic(icon, 15) + '</b><span>' + title + '<small>' + sub + '</small></span></div>';
  }

  /* ---------- 18 套 Demo 配置（配色/标题/区块序列取自线上演示页） ----------
     p 主色 · s 辅色 · a 点缀 · dark 深底 · soft 浅底 · ink 文字 · muted 次要文字
     url 为该套 Demo 在线演示的准确地址，用于一一对应与跳转核对。 */
  var D = [
    { no:1, key:'general', name:'General Home', tag:'Clean and Modern', cn:'综合门户', group:'general',
      url:'https://doccure.dreamstechnologies.com/html/template/index.html', theme:'默认 / :root',
      p:'#316dff', s:'#02bfff', a:'#ff4d6d', dark:'#000103', soft:'#eaf3ff', ink:'#0f172a', muted:'#64748b', line:'#e2e8f0', bg:'#ffffff', radius:'14px', font:'sans',
      chrome:'default', hero:1, art:'doctor', obj:'steth',
      h1:'Discover Health: Find Your <em>Trusted Doctors</em> Today',
      lede:'按专科、地点与症状匹配认证医生，在线预约、视频问诊与报告查询一站完成。',
      tick:['Certified Medical Professionals','Advanced Diagnostic Care','24/7 Support','Telemedicine'],
      heads:{ spec:'Highlighting the Care & Support', doc:'Our Highlighted Doctors', svc:'Our Services', why:'Why Choose Us', faq:'Frequently Asked Questions' },
      sections:['quicklinks','specialities','doctors','services','reasons','cta','testimonials','faq','app','articles'] },

    { no:2, key:'general-2', name:'General Home 2', tag:'Premium & Polished', cn:'综合门户 · 进阶', group:'general',
      url:'https://doccure.dreamstechnologies.com/html/template/index-2.html', theme:'theme-1',
      p:'#316dff', s:'#1fb257', a:'#1fb257', dark:'#07153b', soft:'#eef4ff', ink:'#14243b', muted:'#6b7a8c', line:'#dfe8f4', bg:'#ffffff', radius:'12px', font:'sans',
      chrome:'blue', hero:2, art:'two', obj:'cross',
      h1:'Consult Best Doctors <em>Your Nearby Location.</em>',
      lede:'覆盖 30+ 专科、2,000+ 认证医师，按距离与可约时段即时筛选。',
      tick:['Certified Medical Professionals','Advanced Diagnostic Care','24/7 Support & Test Reports','Telemedicine Consultations'],
      heads:{ sig:'Medical Support For Every Need.', about:'We Understand That Each One Is Unique & Their Health Journey', doc:'Top Specialists Dedicated to Your Care', plan:'Choose the Plans of your Needs', step:'4 Easy Steps to Get Your Solution', quote:'What Our Patients Say About Us', app:'Download the Doccure App today!', art:'Latest News & Stories' },
      sections:['ticker','sig','about','specialities','doctors','plans','steps','testimonials','app','articles','cta'] },

    { no:3, key:'dental', name:'Dental Home', tag:'Trendy & Inspiring', cn:'牙科', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-3.html', theme:'theme-2',
      p:'#1d1ee3', s:'#bfbe18', a:'#bfbe18', dark:'#121214', soft:'#eeeaff', ink:'#1b1740', muted:'#6b6585', line:'#e4e0f8', bg:'#ffffff', radius:'18px', font:'display',
      chrome:'white', hero:3, art:'object', obj:'tooth',
      h1:'We Take Care of <em>Your Smile</em>',
      lede:'从洁牙、正畸到种植，温和而专业的全周期口腔护理，让每一次微笑都更有底气。',
      heads:{ sig:'Expert Care for Every Tooth, Restore Your Confidence', cat:'CLEANING · WHITENING · BRACES', why:'Advanced Dental Services', doc:'Meet Our Dentists', tech:'Technology & Precision' },
      sections:['sig','categories','reasons','doctors','video','testimonials','articles','faq'] },

    { no:4, key:'pediatrics', name:'Pediatrics', tag:'Premium & Powerful', cn:'儿科', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-4.html', theme:'theme-3',
      p:'#025056', s:'#e8e828', a:'#e8e828', dark:'#01383b', soft:'#eaf4f2', ink:'#123b39', muted:'#6f8d86', line:'#d5e9e2', bg:'#ffffff', radius:'16px', font:'sans',
      chrome:'dark', hero:4, art:'child', obj:'baby',
      h1:"A Safe Care for your Children's Health with <em>Nutrition's</em>",
      lede:'为婴幼儿、儿童与青少年提供有温度的儿科咨询、营养评估与成长追踪。',
      heads:{ svc:'Professional Services Tailored for Comprehensive Pediatric Care', stat:'Where Heart Health Meets Advanced Care', about:'We Understand That Each Child Is Unique & Their Health Journey', why:'Why Parents Trust Our Care', doc:'Meet Our Professionals', faq:'Frequently Asked Questions' },
      sections:['services','sig','about','categories','doctors','testimonials','faq','articles','brands'] },

    { no:5, key:'ent', name:'ENT', tag:'Bold & Beautiful', cn:'耳鼻喉科', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-5.html', theme:'theme-4',
      p:'#192273', s:'#1accbf', a:'#1accbf', dark:'#151d65', soft:'#eef0fd', ink:'#1b2352', muted:'#767fa8', line:'#e0e4f5', bg:'#ffffff', radius:'12px', font:'sans',
      chrome:'white', hero:5, art:'doctor', obj:'ear',
      h1:'Expert ENT Care for Your <em>Ear, Nose &amp; Throat</em> Health',
      lede:'听力评估、过敏诊疗、鼻窦与咽喉专科，把每一步检查解释清楚。',
      heads:{ why:'Experience Excellence In ENT Care', svc:'Comprehensive ENT Care With Advanced Diagnostic', about:'Our ENT Clinic is Dedicated To Providing Exceptional Care.', doc:'Highly Qualified ENT Specialists', timeline:'Our Appointment Journey' },
      sections:['reasons','services','about','doctors','testimonials','timeline','stats','articles','video','cta'] },

    { no:6, key:'veterinary', name:'Veterinary', tag:'Neat & Modern', cn:'宠物医疗', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-6.html', theme:'theme-5',
      p:'#ffc269', s:'#a96e46', a:'#a96e46', dark:'#240f04', soft:'#fff7e9', ink:'#2b1a0b', muted:'#8a6a4c', line:'#f0e2d2', bg:'#ffffff', radius:'18px', font:'sans',
      chrome:'white', hero:6, art:'vet', obj:'paw',
      h1:"Your Pet's Health, <em>Our Top Priority</em>",
      lede:'疫苗、体检、急诊与术后护理，给每一位家庭成员同样细致的照护。',
      heads:{ about:'Our Story of Compassionate Veterinary Care', svc:'Our Veterinary Services', doc:'Meet Our Expert Veterinarians', why:'Why Pet Owners Trust Us', quote:'What Pet Parents Says Worldwide', faq:'Frequently Asked Questions', article:'Explore Our Latest Articles', sub:'Subscribe Newsletter' },
      sections:['about','sig','services','doctors','reasons','testimonials','faq','articles','subscribe'] },

    { no:7, key:'cardiology', name:'Cardiology', tag:'Stylish & Sleek', cn:'心脏中心', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-7.html', theme:'theme-6',
      p:'#c71f37', s:'#0a74c1', a:'#ff6b7f', dark:'#0b0c1e', soft:'#fdeef0', ink:'#1b1c2e', muted:'#7c8099', line:'#f2dfe1', bg:'#ffffff', radius:'10px', font:'sans',
      chrome:'white', hero:7, art:'object', obj:'heart',
      h1:'Redefining Modern <em>Cardiac Treatment</em>',
      lede:'专家心内科团队、先进影像与快速报告，把复杂问题讲清楚。',
      heads:{ step:'We combine advanced medical technology with compassionate care.', svc:'Comprehensive cardiac care with state-of-the-art technology', stat:'12+ / 15,000+ / 98% / 20+', about:'Compassionate patient care to deliver the best outcomes.', doc:'Explore the team cardiology in their Success', form:'Book An Appointment' },
      sections:['steps','services','sig','about','doctors','testimonials','form','articles'] },

    { no:8, key:'eye-care', name:'Eye Care', tag:'Fresh & Polished', cn:'眼科', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-8.html', theme:'theme-7',
      p:'#17a2b8', s:'#f4c95d', a:'#f4c95d', dark:'#000103', soft:'#e9f8f8', ink:'#0b1e22', muted:'#668389', line:'#d8eef4', bg:'#ffffff', radius:'16px', font:'display',
      chrome:'white', hero:8, art:'object', obj:'eye',
      h1:'Advanced Eye Care for <em>Clearer Vision</em>',
      lede:'视光检查、近视防控与白内障手术，长期随访看得见的改变。',
      heads:{ svc:'Advanced Vision Care Solutions', about:'Compassionate care to provide the quality eye care services.', doc:'Explore Team Of Expert Doctors', faq:'Commonly Asked Questions', article:'Our Updated Blogs & Articles' },
      sections:['services','about','doctors','timeline','cta','video','faq','articles'] },

    { no:9, key:'homecare', name:'Homecare', tag:'Smooth & Stunning', cn:'居家护理', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-9.html', theme:'theme-8',
      p:'#cf1415', s:'#e75e0d', a:'#e75e0d', dark:'#0b0c1e', soft:'#fff2ee', ink:'#241a17', muted:'#8a7a74', line:'#f3dfd9', bg:'#ffffff', radius:'14px', font:'sans',
      chrome:'dark', hero:9, art:'object', obj:'home',
      h1:'Compassionate Homecare, <u>Right at Your Doorstep</u>',
      lede:'上门护理、康复陪护与慢病随访，把医院级照护带回家。',
      heads:{ svc:'Our Trusted Homecare Services', about:'We provide hospital grade care in the comfort of your home', doc:'Explore Team Of Caregivers & Nurses', why:'Your Trusted Homecare Partner', quote:'What people say about us worldwide', article:'Latest Articles from Doccure Homecare', cta:'Ready Discover More? Contact Us Today!' },
      sections:['services','sig','about','brands','doctors','timeline','reasons','testimonials','articles','cta'] },

    { no:10, key:'fertility', name:'Fertility', tag:'Crisp & Minimal', cn:'生殖医学', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-10.html', theme:'theme-9',
      p:'#e7a6a1', s:'#6e3d68', a:'#6e3d68', dark:'#3d2036', soft:'#fdf0f3', ink:'#3f2233', muted:'#98788a', line:'#f3dfe8', bg:'#ffffff', radius:'20px', font:'display',
      chrome:'white', hero:10, art:'pregnant', obj:'heart',
      h1:'Your Journey to <em>Parenthood</em> Begins Here',
      lede:'以循证方案与私密陪伴，走过备孕、检查与治疗的每一步。',
      heads:{ about:'Your Path to Parenthood Begins With Trusted Care', why:'Your Trusted Partner in Fertility Care', brand:'Trusted & Recognized By', step:'A Simple Guide to Your Fertility Journey', svc:'Specialized Fertility Solutions', doc:'Meet Our Fertility Specialists', quote:'Stories of Hope & Happiness' },
      sections:['about','brands','steps','services','reasons','doctors','testimonials','articles'] },

    { no:11, key:'surgery', name:'Surgery', tag:'Clean & Captivating', cn:'美容外科', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-11.html', theme:'theme-10',
      p:'#1f6f5f', s:'#e9f3f1', a:'#d9f2c7', dark:'#0f3e37', soft:'#eef7f3', ink:'#123a30', muted:'#6f8c7f', line:'#dcece5', bg:'#ffffff', radius:'10px', font:'sans',
      chrome:'transparent', hero:11, art:'model', obj:'skin',
      h1:'WE PROVIDE ADVANCED COSMETIC <em>SURGERY</em> SOLUTIONS',
      lede:'以精细方案与可预期的恢复节奏，重新定义属于自己的美。',
      heads:{ stat:'45k+ / 12k+ / 15k+', about:'Redefining Beauty Through Precision', svc:'Creative Best Services', doc:'Our Team Members', step:'How We Transform Your Aesthetic Goals', quote:'Our Testimonials' },
      sections:['stats','about','services','doctors','steps','testimonials','reasons','articles'] },

    { no:12, key:'laboratory', name:'Laboratory', tag:'Modern and Aesthetic', cn:'医学检验', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-12.html', theme:'theme-11',
      p:'#2b4cd3', s:'#fbbb25', a:'#fbbb25', dark:'#212932', soft:'#eef2ff', ink:'#1a2340', muted:'#7681a8', line:'#dde5fb', bg:'#ffffff', radius:'12px', font:'sans',
      chrome:'white', hero:12, art:'masked', obj:'flask',
      h1:'Accurate Lab Results Delivered <em>to Your Doorstep</em>',
      lede:'上门采样、认证实验室检测，报告在线可查、可解读。',
      heads:{ plan:'Popular Test Plans for Your Needs', svc:'Our Lab Test Services', step:'How Booking Process Works', cat:'How Popular Test Categories', about:'We Bring Healthcare Closer to you with Professionalism & Care', doc:'Meet Our Experts Team', cta:'Have Questions About Your Test?', quote:'Hear From Our Happy Clients' },
      sections:['plans','services','steps','sig','about','doctors','cta','testimonials','articles'] },

    { no:13, key:'pharmacy', name:'Pharmacy', tag:'Trendy & Inspiring', cn:'线上药房', group:'commerce',
      url:'https://doccure.dreamstechnologies.com/html/template/index-13.html', theme:'theme-12',
      p:'#256aff', s:'#04bd6c', a:'#04bd6c', dark:'#010403', soft:'#ebf0fe', ink:'#161f3d', muted:'#7682a4', line:'#dde6fb', bg:'#ffffff', radius:'14px', font:'sans',
      chrome:'shop', hero:13, art:'object', obj:'pill',
      h1:'Your Trusted <span class="hl">Online Pharmacy</span>',
      lede:'正品药械、处方上传、按健康关切选购，配送进度全程可追踪。',
      heads:{ cat:'Shop by Health Concerns', prod:"Today's Best Deals for You", deal:'Flash Sales', brand:'Shop By Brand', about:'We are a digital pharmacy focused on healthcare gaps', step:'How It Works' },
      sections:['categories','products','deals','marquee','brands','steps','testimonials','app','articles','cta'] },

    { no:14, key:'dermatology', name:'Dermatology', tag:'Modern and Aesthetic', cn:'皮肤科', group:'specialty',
      url:'https://doccure.dreamstechnologies.com/html/template/index-14.html', theme:'theme-13',
      p:'#3d1f20', s:'#ed6b4b', a:'#ed6b4b', dark:'#2a1416', soft:'#f8f1ef', ink:'#3a1c1d', muted:'#967b73', line:'#f0e0d8', bg:'#ffffff', radius:'18px', font:'serif',
      chrome:'dark', hero:14, art:'model', obj:'skin',
      h1:'Skin that <em>Glows</em> With Confidence',
      lede:'痤疮、敏感肌、色素与抗衰，基于皮肤评估给出可执行的方案。',
      heads:{ stat:'95% / 8K+ / 40+', about:'Trusted Expertise, Personal Care', svc:'Medical Dermatology to Aesthetic Treatments', step:'Your Treatment Journey', deal:'Special Launch Offer', doc:'Meet Our Specialists', faq:'Commonly Asked Questions' },
      sections:['stats','about','sig','services','steps','deals','doctors','testimonials','faq','articles'] },

    { no:15, key:'mental-health', name:'Mental Health', tag:'Trendy & Inspiring', cn:'心理健康', group:'wellness',
      url:'https://doccure.dreamstechnologies.com/html/template/index-15.html', theme:'theme-15',
      p:'#aad440', s:'#103a36', a:'#aad440', dark:'#0d322e', soft:'#f4fadf', ink:'#123028', muted:'#718575', line:'#dfe9d6', bg:'#ffffff', radius:'18px', font:'sans',
      chrome:'dark', hero:15, art:'group', obj:'brain',
      h1:'Your Journey to <em>Mental Wellness</em>',
      lede:'循证心理咨询与团体支持，与理解你的专业人士一起慢慢来。',
      heads:{ brand:'Trusted & Recognized By', about:'Helping You Heal with Care & Understanding', why:'Comprehensive Care for Your Well-Being', stat:'Expert Coaching & Facilities Built for Healing', quote:'Hear From the People Who Have Experienced', step:'How Booking Process Works For You', faq:'Commonly Asked Questions', cta:"LET'S US TALK TOGETHER" },
      sections:['brands','about','reasons','stats','doctors','testimonials','steps','faq','articles','cta'] },

    { no:16, key:'nutrition', name:'Nutrition', tag:'Bold & Beautiful', cn:'营养管理', group:'wellness',
      url:'https://doccure.dreamstechnologies.com/html/template/index-16.html', theme:'theme-16',
      p:'#2d5e47', s:'#d4a574', a:'#d4a574', dark:'#0e2a20', soft:'#edf6e7', ink:'#183524', muted:'#6f8771', line:'#dcead1', bg:'#ffffff', radius:'16px', font:'sans',
      chrome:'dark', hero:16, art:'object', obj:'apple',
      h1:'Nourish Your Body, <em>Transform Your Life</em>',
      lede:'营养评估、饮食计划与随访调整，让改变可以长期坚持。',
      heads:{ about:'We are dedicated to helping individuals achieve their wellness goals', why:'Personalized nutrition plan', svc:'Custom meal plans updated biweekly', doc:'Meet Our Nutritionists', quote:'Progress tracking & analytics' },
      sections:['about','reasons','sig','services','doctors','testimonials','articles'] },

    { no:17, key:'wellness', name:'Wellness', tag:'Premium & Powerful', cn:'整体健康', group:'wellness',
      url:'https://doccure.dreamstechnologies.com/html/template/index-17.html', theme:'theme-17',
      p:'#5e2672', s:'#eeadad', a:'#eeadad', dark:'#290a2f', soft:'#f6eef8', ink:'#2f1436', muted:'#7e75a3', line:'#e8dcf0', bg:'#ffffff', radius:'20px', font:'display',
      chrome:'dark', hero:17, art:'yoga', obj:'yoga',
      h1:'Discover Your Path to <em>Holistic Wellness</em>',
      lede:'睡眠、压力、运动与代谢，把分散的健康数据连成一张图。',
      heads:{ sig:'True wellness is not the absence of illness — it is the cultivation of a life fully lived', about:'Your Path to Lasting Wellness', svc:'Comprehensive care for every dimension of you', stat:'Certified Practitioners / Personalized Care', doc:'Meet Our Practitioners', faq:'Commonly Asked Questions' },
      sections:['about','services','stats','reasons','sig','timeline','doctors','testimonials','faq','articles'] },

    { no:18, key:'physiotherapy', name:'Physiotherapy', tag:'Modern and Aesthetic', cn:'物理治疗', group:'wellness',
      url:'https://doccure.dreamstechnologies.com/html/template/index-18.html', theme:'theme-18',
      p:'#882cf2', s:'#3ac6bb', a:'#3ac6bb', dark:'#3a1b86', soft:'#f3edff', ink:'#241a4d', muted:'#7d75a2', line:'#e2d9fa', bg:'#ffffff', radius:'18px', font:'sans',
      chrome:'dark', hero:18, art:'stretch', obj:'bone',
      h1:'Recover Your <span class="hl">Movement</span>',
      lede:'运动损伤、术后康复与姿势矫正，用可量化的进度回到日常。',
      heads:{ why:'Trusted by Hundreds of Patients', svc:'Services Tailored to Your Recovery', about:'We Are Dedicated to Helping Individuals Achieve Better Mobility', step:'Your Recovery Journey', cta:'Ready to Move Without Pain?', doc:'Meet Our Therapists', faq:'Commonly Asked Questions' },
      sections:['reasons','services','sig','about','steps','cta','doctors','testimonials','faq','articles'] }
  ];

  var GROUPS = [
    { key:'all', label:'全部 18' }, { key:'general', label:'综合门户' },
    { key:'specialty', label:'专科诊所' }, { key:'commerce', label:'医药电商' }, { key:'wellness', label:'健康生活' }
  ];

  var SPECS = [
    ['heart','Cardiology','124 Doctors'], ['bone','Orthopaedics','86 Doctors'],
    ['brain','Neurology','73 Doctors'], ['baby','Pediatrics','112 Doctors'],
    ['smile','Psychiatry','64 Doctors'], ['droplet','Endocrinology','58 Doctors'],
    ['leaf','Pulmonology','47 Doctors'], ['flask','Urology','41 Doctors']
  ];
  var DOCS = [
    ['Dr. Michelle Brown','Gynaecologist · 12+ Yrs','$350','4.9'],
    ['Dr. Nicholas Tello','Ophthalmologist · 9 Yrs','$400','4.8'],
    ['Dr. Harold Bryant','Orthopaedic · 15 Yrs','$500','5.0'],
    ['Dr. Sandra Jones','Paediatrician · 8 Yrs','$550','4.9']
  ];
  var SVCS = [
    ['steth','在线问诊','随时随地与认证医生视频沟通，处方与随访在线完成。'],
    ['calendar','预约挂号','按科室、医生、时段精确筛选，改期与提醒自动同步。'],
    ['lab','检验检测','上门采样、报告在线解读，历史结果长期归档可比对。'],
    ['shield','健康管理','慢病计划、用药提醒与健康档案，数据由你掌控。']
  ];
  var FAQS = [
    ['如何修改或取消已预约的时间？','进入「我的预约」，在就诊前 4 小时可自助改期或取消，费用原路退回。'],
    ['视频问诊需要提前准备什么？','建议准备好既往病历、检查报告与正在服用的药品清单，并保持网络畅通。'],
    ['检验报告多久可以查询？','常规项目 24 小时内出具，特殊项目以采样时提示为准，报告上线后会推送通知。'],
    ['是否支持医保或商业保险结算？','支持主流商业保险直付与自费结算，具体覆盖范围可在预约页查看。']
  ];
  var ARTICLES = [
    ['leaf','HEALTH · 6 MIN','换季过敏高发，呼吸道该如何科学防护','从环境控制到用药时机，给出可执行的日常清单。'],
    ['heart','CARDIO · 8 MIN','读懂体检报告里的心血管指标','把数字翻译成风险分层，而不是一堆阈值。'],
    ['brain','WELLNESS · 5 MIN','睡不好的时候，身体究竟发生了什么','睡眠节律、压力激素与可验证的改善方法。']
  ];
  var QUOTES = [
    ['预约、就诊、拿报告都在一个地方，流程比想象中顺畅。','林女士','内科随访'],
    ['医生把指标解释得很清楚，复诊时间也提前帮我排好了。','陈先生','心内科'],
    ['视频问诊后处方直接送到家，对上班族太友好。','王女士','线上问诊']
  ];

  /* ======================================================================
     渲染层
     ====================================================================== */
  function vars(c) {
    var fontMap = {
      sans: 'system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif',
      display: 'Georgia, "Songti SC", "Microsoft YaHei", serif',
      serif: 'Georgia, "Songti SC", "Microsoft YaHei", serif'
    };
    return '--dc-primary:' + c.p + ';--dc-primary-2:' + c.dark + ';--dc-accent:' + c.a +
      ';--dc-bg:' + c.bg + ';--dc-soft:' + c.soft + ';--dc-ink:' + c.ink +
      ';--dc-muted:' + c.muted + ';--dc-line:' + c.line + ';--dc-radius:' + c.radius +
      ';--d2-p:' + c.p + ';--d2-s:' + c.s + ';--d2-a:' + c.a + ';--d2-dark:' + c.dark +
      ';--d2-soft:' + c.soft + ';--d2-ink:' + c.ink + ';--d2-muted:' + c.muted +
      ';--d2-line:' + c.line + ';--d2-bg:' + c.bg + ';--d2-r:' + c.radius +
      ';--d2-font:' + (fontMap[c.font] || fontMap.sans);
  }
  function h(c, key, fallback, desc, left) {
    var title = (c.heads && c.heads[key]) || fallback;
    return '<div class="d2-head' + (left ? ' left' : '') + '"><span class="d2-kicker">' + esc(c.cn) + ' · ' + esc(key.toUpperCase()) + '</span>' +
      '<h2 class="d2-h2">' + title + '</h2><p class="d2-desc">' + (desc || '把复杂的就医流程拆成几个明确的动作，信息与费用都在明面上。') + '</p></div>';
  }
  function sec(c, key, inner, cls) {
    return '<section class="d2-sec ' + (cls || '') + '" id="sec-' + key + '" data-reveal><div class="dc-wrap">' + inner + '</div></section>';
  }
  function more(c, label, act) {
    return '<div class="d2-more"><button type="button" class="d2-btn ghost" data-act="' + (act || 'view-all') + '">' + (label || 'View All') + ' ' + ic('arrow', 14) + '</button></div>';
  }

  /* ---------- 头部 ---------- */
  function renderHeader(c) {
    var chromeCls = c.chrome === 'default' ? '' : ' d2-head-' + c.chrome;
    var darkChrome = (c.chrome === 'blue' || c.chrome === 'transparent' || c.chrome === 'dark');
    var ghost = darkChrome ? 'ghost' : 'ghost';
    var topbar = (c.hero === 1 || c.hero === 12) ?
      '<div class="d2-top"><div class="dc-wrap"><span>' + ic('phone', 12) + ' hello@example.com &nbsp;·&nbsp; +1 66589 14556</span><span>ENG &nbsp;·&nbsp; USD &nbsp;·&nbsp; Mon–Fri 08:30–18:30</span></div></div>' : '';
    var shopbar = c.chrome === 'shop' ?
      '<div class="d2-shopbar"><div class="dc-wrap"><span class="d2-logo"><b>D</b>DOCCURE</span>' +
      '<div class="d2-shop-search"><span>All Categories ▾</span><input type="search" placeholder="搜索药品、保健品、器械" aria-label="搜索商品"><button type="button" data-act="search" aria-label="搜索">' + ic('search', 15) + '</button></div>' +
      '<div class="d2-nav-icons"><button type="button" class="d2-cart-btn" data-act="cart" aria-label="购物车">' + ic('cart', 17) + '<span data-cart-count>0</span></button>' + ic('user', 17) + '</div></div></div>' : '';
    var menus = ['Home', 'Doctors', 'Patients', 'Pharmacy', 'Pages', 'Blog', 'Admin'];
    var menuHtml = menus.map(function (m) {
      return '<button type="button" data-act="nav-drop" data-menu="' + m.toLowerCase() + '">' + m + '</button>';
    }).join('');
    var login = '<button type="button" class="d2-nav-cta ' + ghost + '" data-act="login">Login</button>';
    var book = '<button type="button" class="d2-nav-cta" data-act="book">' + ic('calendar', 13) + ' ' +
      (c.no === 12 ? 'Book a Test' : c.no === 13 ? 'Shop Now' : 'Book Appointment') + '</button>';
    var icons = c.chrome === 'shop' ? '' :
      '<div class="d2-nav-icons"><button type="button" class="d2-cart-btn" data-act="cart" aria-label="购物车">' + ic('cart', 16) + '<span data-cart-count>0</span></button></div>';
    return '<div class="d2-header' + chromeCls + '" id="d2Header">' + topbar + shopbar +
      '<nav class="d2-nav"><div class="dc-wrap">' +
      '<a class="d2-logo" href="#top" data-act="scroll" data-target="top"><b>D</b><span>DOCCURE<small>' + esc(c.name.toUpperCase()) + '</small></span></a>' +
      '<div class="d2-menu">' + menuHtml + '</div>' + icons + login + book +
      '<div class="d2-drop" id="d2Drop" role="menu"></div>' +
      '</div></nav></div>';
  }

  /* ---------- 首屏 18 种构图 ---------- */
  function acts(c, o) {
    o = o || {};
    return '<div class="d2-actions">' +
      '<button type="button" class="d2-btn ' + (o.pcls || '') + '" data-act="book">' + (o.p || 'Book Appointment') + ' ' + ic('arrow', 14) + '</button>' +
      '<button type="button" class="d2-btn ' + (o.scls || 'ghost') + '" data-act="' + (o.sact || 'view-all') + '">' + (o.s || 'Learn More') + '</button>' +
      '</div>';
  }
  function copyBlock(c, o) {
    o = o || {};
    return '<div class="d2-copy">' +
      (o.noEyebrow ? '' : '<span class="d2-eyebrow">' + (o.tagPill ? '<span class="d2-tag-pill">' + o.tagPill + '</span>' : esc(c.tag)) + '</span>') +
      '<h1 class="d2-h1">' + c.h1 + '</h1>' +
      '<p class="d2-lede">' + c.lede + '</p>' + acts(c, o) + (o.extra || '') + '</div>';
  }
  function figBlock(c, floats) { return '<div class="d2-fig">' + figure(c, c.art) + (floats || '') + '</div>'; }
  function sideRail() { return '<div class="d2-side"><button type="button" data-act="live" aria-label="在线演示">↗</button><button type="button" data-act="video" aria-label="介绍视频">▶</button><button type="button" data-act="cart" aria-label="购物车">▣</button></div>'; }
  function ticker(c, cls) {
    var t = c.tick || ['Certified Professionals', 'Advanced Care', '24/7 Support', 'Easy Booking'];
    return '<div class="d2-ticker ' + (cls || '') + '">' + t.concat(t).map(function (x) { return '<span><em>✦</em> ' + esc(x) + '</span>'; }).join('') + '</div>';
  }
  function searchBar(c, btn) {
    return '<div class="d2-search"><select aria-label="选择科室"><option>Select Speciality</option><option>Cardiology</option><option>Pediatrics</option><option>Dermatology</option></select>' +
      '<input type="search" placeholder="Search for Medical Procedures, hospitals" aria-label="搜索"><button type="button" data-act="search">' + (btn || 'Search') + '</button></div>';
  }
  function quickRow(c) {
    var items = [['calendar', 'Book Appointment', 'booking'], ['user', 'Talk to Doctors', 'doctors'], ['home', 'Hospitals', 'services'],
      ['cross', 'Healthcare', 'reasons'], ['pill', 'Medicine', 'categories'], ['flask', 'Lab Testing', 'plans'], ['shield', 'Home Care', 'about']];
    return '<div class="dc-wrap d2-hero-bottom"><div class="d2-quick">' + items.map(function (it) {
      return '<button type="button" data-act="scroll" data-target="sec-' + it[2] + '"><i>' + ic(it[0], 19) + '</i>' + it[1] + '</button>';
    }).join('') + '</div></div>';
  }

  function renderHero(c) {
    var n = c.hero, dark = [1, 2, 4, 7, 9, 11, 12, 14, 15, 16, 17, 18].indexOf(n) >= 0;
    var inner = '', after = '', wrapCls = 'd2-hero h' + n + (dark ? ' is-dark' : '');
    var F = function (s) { return '<div class="dc-wrap"><div class="d2-hero-inner">' + s + '</div></div>'; };

    switch (n) {
      case 1:
        inner = copyBlock(c, { noEyebrow: true, p: 'Find a Doctor', s: 'Watch Video', sact: 'video', extra: searchBar(c) }) +
          figBlock(c, floatCard('f-rating', 'star', '5K+ Appointments', '5.0 Ratings') +
            '<div class="d2-float f-play"><span>▶</span><b>' + ic('play', 14) + '</b><span>▶</span></div>');
        after = quickRow(c) + sideRail(); break;
      case 2:
        inner = copyBlock(c, { p: 'Book Appointment', s: 'Learn More', pcls: 'white square', scls: 'ghost', extra: '<div style="margin-top:18px"><span class="d2-pill"><i></i> Trusted by 5M+ Patients</span></div>' }) +
          figBlock(c, floatCard('f-top', 'star', '4.9 / 5', 'Patient Rating') + floatCard('f-mid', 'clock', '24 / 7', 'Support Available'));
        after = '<div class="d2-bar-dark">' + ticker(c) + '</div>'; break;
      case 3:
        inner = copyBlock(c, { noEyebrow: true, p: 'Book Appointment', s: 'Our Services', sact: 'scroll', scls: 'ghost' });
        after = '<div class="d2-fig"><div class="d2-teeth">' + ['tooth', 'smile', 'tooth', 'smile', 'tooth'].map(function (k) { return '<span>' + ic(k, 38) + '</span>'; }).join('') + '</div>' +
          '<svg class="d2-wave" viewBox="0 0 1440 74" preserveAspectRatio="none"><path d="M0 40c180 46 360 46 540 14s360-40 540-8 240 30 360 12v16H0z" fill="#ffffff"/></svg></div>'; break;
      case 4:
        inner = copyBlock(c, { p: 'Book Appointment', s: 'Explore Services', pcls: 'white' }) +
          figBlock(c, '<div class="d2-float f-badge"><b>' + ic('baby', 15) + '</b><span>Child Care<small>12+ Yrs Experience</small></span></div>');
        inner = '<div class="d2-vlabel">PEDIATRIC CARE · SINCE 2009</div>' + inner; break;
      case 5:
        inner = copyBlock(c, { p: 'Book Appointment', s: 'Learn More' }) +
          figBlock(c, floatCard('f-a', 'star', '5.0 Rating', '5698+ Reviews') + floatCard('f-b', 'shield', 'Certified', 'ENT Specialists'));
        inner = inner.replace('</div></div>', '<div class="d2-ministats"><div><b>10+</b><small>Years Experience</small></div><div><b>100%</b><small>Care Quality</small></div><div><b>250+</b><small>Specialists</small></div></div></div></div>');
        break;
      case 6:
        inner = copyBlock(c, { p: 'View All Services', s: 'Our Story', sact: 'scroll', scls: 'ghost', pcls: 'accent', extra: '<div class="d2-trustline"><span class="d2-avatars"><i></i><i></i><i></i><i></i></span> Trusted by pet parents</div>' }) +
          figBlock(c, '<div class="d2-float f-badge"><b>' + ic('paw', 15) + '</b><span>Pet Care<small>Since 2009</small></span></div>');
        after = sideRail(); break;
      case 7:
        inner = copyBlock(c, { noEyebrow: true, p: 'Book Appointment', s: 'Learn More', pcls: 'white', scls: 'ghost' }) + figBlock(c, '');
        break;
      case 8:
        inner = copyBlock(c, { p: 'Book Appointment', s: 'Book a Test', sact: 'scroll' }) +
          figBlock(c, floatCard('f-badge', 'eye', 'Vision Score', '98% Satisfaction'));
        after = '<div class="d2-bar-black">' + ticker(c) + '</div>'; break;
      case 9:
        inner = copyBlock(c, { p: 'Book A Service', s: 'Know More', pcls: 'accent', scls: 'ghost', extra: '<div class="d2-trustline" style="color:#ffffff9c"><span class="d2-avatars"><i></i><i></i><i></i></span> 10+ Years of Care</div>' }) +
          figBlock(c, floatCard('f-a', 'clock', '10+', 'Years Experience', true) + floatCard('f-b', 'user', '250+', 'Caregivers', true) + floatCard('f-c', 'star', '100+', 'Happy Families', true));
        after = '<div class="d2-bar-red">' + ticker(c) + '</div>'; break;
      case 10:
        inner = copyBlock(c, { p: 'Book Appointment', s: 'Know More', scls: 'ghost', extra: '<div class="d2-trustline"><span class="d2-avatars"><i></i><i></i><i></i><i></i></span> 150k+ Families Supported</div>' }) + figBlock(c, '');
        break;
      case 11:
        inner = copyBlock(c, { p: 'Book Consultation', s: 'Our Services', sact: 'scroll', pcls: 'white', scls: 'ghost', extra: '<p style="font-size:10px;color:#ffffff8e;margin-top:18px;max-width:40ch">Our surgeons take the time to understand your goals and craft a plan that fits your life.</p>' }) +
          figBlock(c, '<div class="d2-stats-float"><b>45k+<small>Successful Surgeries</small></b><b>12k+<small>Happy Patients</small></b><b>15k+<small>Follow-up Plans</small></b></div>');
        break;
      case 12:
        inner = copyBlock(c, { tagPill: 'BOOK A HOME TEST', p: 'Book a Test', s: 'View Packages', pcls: 'white', scls: 'ghost', extra: searchBar(c, 'Search') }) +
          figBlock(c, floatCard('f-a', 'lab', 'Blood Test', '24h Report') + floatCard('f-b', 'shield', 'Certified Lab', 'NABL Accredited') + floatCard('f-c', 'user', 'Home Sample', 'Free Pickup'));
        break;
      case 13:
        inner = copyBlock(c, { p: 'Shop Now', s: 'Upload Prescription', sact: 'view-all', pcls: 'accent', scls: 'ghost' }) + figBlock(c, '');
        after = '<div class="dc-wrap"><div class="d2-cat-chips">' + ['Supplements', 'Diabetes', 'Cosmetics', 'Skin Care', 'First Aid'].map(function (x) {
          return '<button type="button" data-act="filter" data-label="' + x + '">' + x + '</button>';
        }).join('') + '</div></div>'; break;
      case 14:
        inner = copyBlock(c, { p: 'Book Appointment', s: 'Our Treatments', sact: 'scroll', pcls: 'accent', scls: 'ghost' }) +
          figBlock(c, '<div class="d2-float f-leaf"><b>' + ic('leaf', 15) + '</b><span>Natural Care<small>Dermatologist Tested</small></span></div>');
        after = '<div class="dc-wrap"><div class="d2-statbar"><div><b>95%</b><small>Satisfied Patients</small></div><div><b>8K+</b><small>Treatments Done</small></div><div><b>40+</b><small>Skin Solutions</small></div></div></div>'; break;
      case 15:
        inner = copyBlock(c, { p: 'Start Your Journey', s: 'Talk to Us', scls: 'ghost', extra: '<div class="d2-progress"><span>01</span><i></i><span>04</span></div>' }) + figBlock(c, '');
        break;
      case 16:
        inner = copyBlock(c, { p: 'Get Started', s: 'View Plans', scls: 'ghost', pcls: 'accent' }) +
          figBlock(c, '<div class="d2-float f-offer"><b>' + ic('star', 15) + '</b><span>Special Launch Offer<small>Save 30% this month</small></span></div>');
        break;
      case 17:
        inner = copyBlock(c, { p: 'Begin Your Journey', s: 'Our Programs', sact: 'scroll', pcls: 'accent', scls: 'ghost' }) +
          figBlock(c, '<div class="d2-float f-badge"><b>' + ic('yoga', 15) + '</b><span>Mind & Body<small>Holistic Programs</small></span></div>');
        break;
      case 18:
        inner = copyBlock(c, { p: 'Book Consultation', s: 'Our Services', sact: 'scroll', pcls: 'white', scls: 'ghost' }) + figBlock(c, '');
        after = '<div class="d2-tagbar dc-wrap"><span><i></i> Trusted by 500+ Patients</span><span><i></i> Certified Therapists</span><span><i></i> Modern Equipment</span><div class="d2-dots"><i></i><i></i><i></i></div></div>' + sideRail();
        break;
    }
    return '<div class="' + wrapCls + '" id="top">' + F(inner) + after + '</div>';
  }

  /* ---------- 通用区块 ---------- */
  function renderSection(c, key) {
    var v = (c.variants && c.variants[key]) || '';
    var html = '';
    switch (key) {
      case 'quicklinks': return quickRow(c);
      case 'ticker': return '<div class="d2-sec tight"><div class="d2-bar-dark">' + ticker(c) + '</div></div>';
      case 'marquee': return '<div class="d2-marq"><span>' + (c.tick || ['Free Delivery', 'Prescription Upload', 'Genuine Products', 'Pharmacist Support']).concat(c.tick || []).join(' &nbsp; ✦ &nbsp; ') + ' &nbsp; ✦ &nbsp;</span></div>';
      case 'specialities':
        html = h(c, 'spec', 'Our Specialities') + '<div class="d2-grid g4">' + SPECS.slice(0, 4).map(function (s) {
          return '<button type="button" class="d2-tile round" data-act="filter" data-label="' + s[1] + '"><span class="d2-spec-art">' + ic(s[0], 46) + '</span><b>' + s[1] + '</b><small>' + s[2] + '</small></button>';
        }).join('') + '</div>' + more(c);
        return sec(c, 'specialities', html, 'tint');
      case 'categories':
        var cats = [['heart', '心脏呵护', '#e8f5ee'], ['tooth', '口腔护理', '#eef0fd'], ['bone', '骨骼关节', '#fdf1e8'],
          ['baby', '母婴儿童', '#fdeef2'], ['eye', '眼部健康', '#e9f7fa'], ['leaf', '呼吸免疫', '#f2f7e9']];
        html = h(c, 'cat', 'Shop by Health Concerns') + '<div class="d2-grid g3">' + cats.map(function (a) {
          return '<button type="button" class="d2-tile colored" style="background:' + a[2] + '" data-act="filter" data-label="' + a[1] + '"><span style="color:' + c.p + ';display:block">' + ic(a[0], 44) + '</span><b>' + a[1] + '</b></button>';
        }).join('') + '</div>';
        return sec(c, 'categories', html);
      case 'doctors':
        html = h(c, 'doc', 'Our Highlighted Doctors') + '<div class="d2-grid g4">' + DOCS.map(function (d, i) {
          return '<article class="d2-doc"><div class="d2-doc-photo"><span class="d2-chip green">● Available</span><span class="d2-doc-rating">★ ' + d[3] + '</span>' +
            figure(c, i % 2 ? 'scrub' : 'doctor').replace('<svg ', '<svg style="height:145px" ') + '</div>' +
            '<div class="d2-doc-body"><h4>' + d[0] + '</h4><p>' + d[1] + '</p><div class="d2-doc-foot"><span><small>Consultation Fee</small><strong>' + d[2] + '</strong></span>' +
            '<button type="button" class="d2-mini" data-act="book" data-doc="' + d[0] + '">Book Now</button></div></div></article>';
        }).join('') + '</div>' + more(c);
        return sec(c, 'doctors', html);
      case 'services':
        html = h(c, 'svc', 'What We Offer') + '<div class="d2-grid g4">' + SVCS.map(function (s, i) {
          return '<article class="d2-svc"><span class="d2-ico">' + ic(s[0], 21) + '</span><h4>' + (i + 1).toString().padStart(2, '0') + ' · ' + s[1] + '</h4><p>' + s[2] + '</p>' +
            '<button type="button" class="d2-link" style="border:0;background:transparent;padding:0" data-act="view-all" data-label="' + s[1] + '">Read More →</button></article>';
        }).join('') + '</div>';
        return sec(c, 'services', html, 'tint');
      case 'reasons':
        html = '<div class="d2-about"><div class="d2-about-art">' + object(c, c.obj) + '</div><div>' +
          '<span class="d2-kicker">Why Choose Us</span><h2 class="d2-h2">' + ((c.heads && c.heads.why) || '专业之外，<em>把过程讲清楚</em>') + '</h2>' +
          '<p class="d2-desc">我们把资质、费用、流程与随访节点都放在明面上，减少信息不对称。</p>' +
          '<ul class="d2-checks"><li><i>✓</i>认证医师与可核验的执业信息</li><li><i>✓</i>明码标价，预约前即可看到费用</li><li><i>✓</i>报告与处方长期归档，随时调阅</li><li><i>✓</i>复诊提醒与随访计划自动同步</li></ul>' +
          '<div style="margin-top:20px"><button type="button" class="d2-btn" data-act="view-all">Explore Services</button></div></div></div>';
        return sec(c, 'reasons', html);
      case 'about':
        html = '<div class="d2-about"><div class="d2-about-art">' + figure(c, 'doctor') + '</div><div>' +
          '<span class="d2-kicker">About Us</span><h2 class="d2-h2">' + ((c.heads && c.heads.about) || '十余年，只做一件 <em>确定的事</em>') + '</h2>' +
          '<p class="d2-desc">从预约到随访，我们把每一个环节做成可追踪、可解释的服务，让患者与医生都能把注意力放回诊疗本身。</p>' +
          '<ul class="d2-checks"><li><i>✓</i>跨院区档案互通</li><li><i>✓</i>诊疗节点主动提醒</li><li><i>✓</i>隐私数据分级授权</li></ul></div></div>';
        return sec(c, 'about', html, 'tint');
      case 'steps':
        var steps = [['01', '选择科室', '按症状或专科定位合适的服务'], ['02', '挑选医生', '查看资质、评价与可约时段'],
          ['03', '确认时间', '选择到院或视频，完成支付'], ['04', '就诊随访', '报告、处方与复诊提醒集中管理']];
        html = h(c, 'step', 'How It Works') + '<div class="d2-grid g4">' + steps.map(function (s) {
          return '<article class="d2-step"><div class="d2-step-no">' + s[0] + '</div><h4>' + s[1] + '</h4><p>' + s[2] + '</p></article>';
        }).join('') + '</div>';
        return sec(c, 'steps', html);
      case 'stats':
        html = h(c, 'stat', 'By The Numbers') + '<div class="d2-grid g4">' + [['95%', '满意度'], ['5K+', '认证医师'], ['40+', '专科覆盖'], ['24/7', '在线支持']].map(function (x) {
          return '<div class="d2-stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>';
        }).join('') + '</div>';
        return sec(c, 'stats', html, 'tint');
      case 'plans':
        var plans = [['基础体检', '¥ 299', '/ 次', '常规项目 12 项'], ['深度筛查', '¥ 899', '/ 次', '常规 + 影像 28 项', true], ['年度管理', '¥ 2,480', '/ 年', '全年 4 次检测']];
        html = h(c, 'plan', 'Choose a Plan') + '<div class="d2-grid g3">' + plans.map(function (x) {
          return '<article class="d2-plan' + (x[4] ? ' hot' : '') + '"><small>' + x[0] + '</small><b>' + x[1] + '<span style="font-size:11px;color:var(--d2-muted)"> ' + x[2] + '</span></b>' +
            '<ul><li>✓ ' + x[3] + '</li><li>✓ 报告在线查询</li><li>✓ 医师解读</li></ul>' +
            '<button type="button" class="d2-btn" style="width:100%;justify-content:center" data-act="plan" data-plan="' + x[0] + '">Choose Plan</button></article>';
        }).join('') + '</div>';
        return sec(c, 'plans', html);
      case 'products':
        var prods = [['pill', '复合维生素', '60 片 / 瓶', '¥ 89'], ['droplet', '医用消毒液', '500 ml', '¥ 39'],
          ['shield', '一次性口罩', '50 只装', '¥ 49'], ['leaf', '益生菌粉', '30 袋', '¥ 129']];
        html = h(c, 'prod', "Today's Best Deals") + '<div class="d2-grid g4">' + prods.map(function (x) {
          return '<article class="d2-prod"><div class="d2-prod-art">' + ic(x[0], 44) + '</div><b>' + x[1] + '</b><small>' + x[2] + '</small><strong>' + x[3] + '</strong>' +
            '<button type="button" class="d2-mini" style="width:100%" data-act="cart-add" data-name="' + x[1] + '" data-price="' + x[3] + '">Add to Cart</button></article>';
        }).join('') + '</div>' + more(c);
        return sec(c, 'products', html);
      case 'deals':
        html = '<div class="d2-offer"><div><b>新客首单立减 ¥30</b><p>上传处方再享药师免费咨询 · 活动至月底</p></div>' +
          '<button type="button" class="d2-btn white" data-act="view-all" data-label="优惠活动">Claim Offer</button></div>';
        return sec(c, 'deals', '<div class="dc-wrap">' + html + '</div>', 'tight');
      case 'faq':
        html = h(c, 'faq', 'Frequently Asked Questions') + '<div class="d2-faq">' + FAQS.map(function (f, i) {
          return '<details' + (i === 0 ? ' open' : '') + '><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
        }).join('') + '</div>';
        return sec(c, 'faq', html);
      case 'testimonials':
        html = h(c, 'quote', 'Patient Stories') + '<div class="d2-grid g3" data-carousel>' + QUOTES.map(function (x, i) {
          return '<article class="d2-quote" data-slide="' + i + '"><div class="d2-stars">★★★★★</div><p>“' + x[0] + '”</p>' +
            '<div class="d2-qperson"><i></i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></div></article>';
        }).join('') + '</div><div class="d2-more"><button type="button" class="d2-btn ghost" data-act="carousel" data-dir="-1">← Prev</button> <button type="button" class="d2-btn ghost" data-act="carousel" data-dir="1">Next →</button></div>';
        return sec(c, 'testimonials', html, 'tint');
      case 'articles':
        html = h(c, 'art', 'Health Blog') + '<div class="d2-grid g3">' + ARTICLES.map(function (a) {
          return '<article class="d2-article"><div class="d2-article-art"><span class="d2-chip">' + a[1] + '</span>' + ic(a[0], 52) + '</div>' +
            '<div class="d2-article-body"><small>2026 · CLINICAL TEAM</small><h4>' + a[2] + '</h4><p style="font-size:10.5px;line-height:1.7;color:var(--d2-muted);margin:0">' + a[3] + '</p></div></article>';
        }).join('') + '</div>';
        return sec(c, 'articles', html);
      case 'app':
        html = '<div class="d2-about"><div class="d2-about-art" style="display:flex;gap:12px;justify-content:center;align-items:center">' +
          '<div style="width:110px;height:190px;border-radius:18px;background:#fff;border:7px solid ' + c.dark + ';padding:10px"><i style="display:block;height:8px;background:' + c.soft + ';margin-bottom:8px"></i><i style="display:block;height:60px;background:' + c.soft + ';margin-bottom:8px"></i><i style="display:block;height:8px;width:70%;background:' + c.soft + '"></i></div>' +
          '<div style="max-width:120px">' + object(c, 'phone') + '</div></div><div>' +
          '<span class="d2-kicker">Mobile App</span><h2 class="d2-h2">' + ((c.heads && c.heads.app) || '把健康档案 <em>装进口袋</em>') + '</h2>' +
          '<p class="d2-desc">预约、报告、用药提醒与随访计划，随时同步。</p>' +
          '<div style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap"><span class="d2-chip">App Store</span><span class="d2-chip">Google Play</span></div></div></div>';
        return sec(c, 'app', html, 'tint');
      case 'cta':
        html = '<div class="d2-cta"><div><h3>' + ((c.heads && c.heads.cta) || '现在就为健康留出时间') + '</h3><p>选择科室与时段，剩下的交给我们。</p></div>' +
          '<button type="button" class="d2-btn white" data-act="book">Book Appointment ' + ic('arrow', 14) + '</button></div>';
        return sec(c, 'cta', '<div class="dc-wrap">' + html + '</div>');
      case 'brands':
        html = '<div class="sig-logos">' + ['LifeStand', 'Airway', 'Curagia', 'CureSound', 'NutriCare', 'Apex Health'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>';
        return sec(c, 'brands', h(c, 'brand', 'Trusted & Recognized By') + html, 'tight');
      case 'timeline':
        html = h(c, 'timeline', 'Our Journey') + '<div class="d2-timeline">' +
          [['2009', '门诊成立', '从一间社区诊室开始'], ['2015', '专科扩展', '新增心内与儿科中心'],
            ['2021', '数字化', '上线预约与电子档案'], ['2026', '全程管理', '随访与慢病计划打通']].map(function (x) {
            return '<article><b>' + x[0] + '</b><h4 style="font-size:12px;margin:0 0 6px">' + x[1] + '</h4><p style="font-size:10px;color:var(--d2-muted);margin:0">' + x[2] + '</p></article>';
          }).join('') + '</div>';
        return sec(c, 'timeline', html, 'tint');
      case 'video':
        html = '<div class="d2-about"><div class="d2-about-art" style="position:relative">' + object(c, 'video') +
          '<button type="button" data-act="video" aria-label="播放介绍视频" style="position:absolute;inset:0;margin:auto;width:58px;height:58px;border:0;border-radius:50%;background:' + c.p + ';color:#fff;font-size:19px">▶</button></div>' +
          '<div><span class="d2-kicker">Inside Our Clinic</span><h2 class="d2-h2">先了解我们，<em>再做决定</em></h2>' +
          '<p class="d2-desc">3 分钟短片，介绍诊室、设备与团队的工作方式。</p><ul class="d2-checks"><li><i>✓</i>诊室环境与消毒流程</li><li><i>✓</i>检查设备与报告示例</li></ul></div></div>';
        return sec(c, 'video', html);
      case 'form':
        html = h(c, 'form', 'Book An Appointment') + '<div style="display:flex;justify-content:center"><form class="d2-form" onsubmit="return false">' +
          '<label>就诊科室</label><select><option>心内科 · Cardiology</option><option>儿科 · Pediatrics</option></select>' +
          '<label>就诊日期</label><input type="date" value="2026-11-12">' +
          '<label>可约时段</label><div class="d2-slots">' + ['09:00', '10:30', '14:00', '15:30', '17:00', '18:30', '20:00', '21:00'].map(function (t, i) {
            return '<button type="button" data-act="slot" aria-pressed="' + (i === 2) + '">' + t + '</button>';
          }).join('') + '</div>' +
          '<label>联系手机</label><input type="tel" placeholder="138 0000 0000">' +
          '<button type="button" class="d2-btn" style="width:100%;justify-content:center" data-act="book">Confirm Booking</button></form></div>';
        return sec(c, 'form', html, 'tint');
      case 'subscribe':
        html = '<div class="d2-offer"><div><b>' + ((c.heads && c.heads.sub) || 'Subscribe Newsletter') + '</b><p>每月一封，只发有用的照护知识与门诊更新。</p></div>' +
          '<button type="button" class="d2-btn white" data-act="view-all" data-label="订阅">Subscribe</button></div>';
        return sec(c, 'subscribe', '<div class="dc-wrap">' + html + '</div>', 'tight');
      case 'sig': return renderSig(c);
      default: return '';
    }
  }

  /* ---------- 每套 Demo 的专属签名区块 ---------- */
  function renderSig(c) {
    var t = (c.heads && c.heads.sig) || '';
    var inner = '';
    switch (c.no) {
      case 1:
        inner = '<div class="d2-grid g4">' + SPECS.slice(0, 4).map(function (s) {
          return '<button type="button" class="d2-tile" data-act="filter" data-label="' + s[1] + '"><span class="d2-ico">' + ic(s[0], 21) + '</span><b>' + s[1] + '</b><small>' + s[2] + '</small></button>';
        }).join('') + '</div>';
        break;
      case 2:
        inner = '<div class="sig-pastel">' + [['steth', 'Best Specialist', '#eaf2ff'], ['lab', 'Lab Testing Service', '#eafaf1'], ['pill', 'Talk to Pharmacy', '#fdeef3'],
          ['home', 'Home Care Services', '#eef4ff'], ['heart', 'Mental & Wellness', '#eaf7f6'], ['shield', 'Home Care Services', '#fdf3ec']].map(function (x) {
            return '<div style="background:' + x[2] + '">' + ic(x[0]) + '<b>' + x[1] + '</b></div>';
          }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'sig', t) + inner, 'tint');
      case 3:
        inner = '<div class="sig-wave"><div class="sig-wave-art">' + ic('tooth', 140) + '</div><div>' +
          '<span class="d2-kicker">Dental Excellence</span><h2 class="d2-h2">' + t + '</h2><p class="d2-desc">从日常洁牙到复杂修复，每一步都有清晰的方案与预期。</p>' +
          '<div class="sig-feature2" style="margin-top:20px"><div><b>Best Medical Service</b><p>认证医师团队与可核验的执业信息。</p></div><div><b>Expert Medical Team</b><p>分科协作，复杂病例联合会诊。</p></div><div><b>24/7 Instant Support</b><p>术后问题随时有人回应。</p></div><div><b>Virtual Consultation</b><p>复诊与方案沟通可在线完成。</p></div></div></div></div>';
        return sec(c, 'sig', inner);
      case 4:
        inner = '<div class="sig-counterbox">' + [['4637+', 'Happy Children'], ['9+', 'Years Experience'], ['91%', 'Recovery Rate'], ['278+', 'Expert Doctors']].map(function (x) {
          return '<div><b>' + x[0] + '</b><small>' + x[1] + '</small></div>';
        }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'stat', 'Where Heart Health Meets Advanced Care') + inner, 'tint');
      case 5:
        inner = '<div class="d2-grid g4">' + [['Trained Surgeons', 'Board-certified ENT specialists'], ['Advanced Technology', 'Endoscopy & hearing diagnostics'],
          ['Coordinated Care', 'One plan across every visit'], ['24/7 EMT Support', 'Urgent care when you need it']].map(function (x) {
            return '<div class="d2-tile"><span class="d2-ico">' + ic('ear', 21) + '</span><b>' + x[0] + '</b><small>' + x[1] + '</small></div>';
          }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'why', t) + inner, 'tint');
      case 6:
        inner = '<div class="sig-mission"><div><span class="d2-kicker">Compassionate Care</span><h2 class="d2-h2">Our Story of <em>Compassionate</em> Veterinary Care</h2>' +
          '<p class="d2-desc">我们把每一位毛孩子当作家庭成员，从预防、诊疗到康复给出连续照护。</p></div>' +
          '<div class="sig-mission-card"><h4>Our Mission</h4><p>以可负担的费用提供透明、耐心的宠物医疗，让每个家庭都能安心做决定。</p></div></div>' +
          '<div class="sig-photostrip" style="margin-top:28px">' + ['paw', 'steth', 'heart', 'shield', 'smile'].map(function (k) { return '<span>' + ic(k, 52) + '</span>'; }).join('') + '</div>';
        return sec(c, 'sig', inner);
      case 7:
        inner = '<div class="sig-counterbox">' + [['12+', 'Years of Care'], ['15,000+', 'Successful Cases'], ['98%', 'Patient Satisfaction'], ['20+', 'Specialists']].map(function (x) {
          return '<div><b>' + x[0] + '</b><small>' + x[1] + '</small></div>';
        }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'stat', 'Cardiac Care In Numbers') + inner, 'tint');
      case 8:
        inner = '<div class="d2-grid g3">' + [['Cataract Surgery', 'Laser-assisted precision'], ['LASIK & Surgery', 'Personalised vision correction'], ['Retina Care', 'Long-term follow-up']].map(function (x) {
          return '<div class="d2-tile"><span class="d2-ico">' + ic('eye', 21) + '</span><b>' + x[0] + '</b><small>' + x[1] + '</small></div>';
        }).join('') + '</div><div class="d2-grid g4" style="margin-top:22px">' +
          [['12+', 'Years'], ['25K+', 'Surgeries'], ['30K', 'Patients'], ['98%', 'Satisfaction']].map(function (x) {
            return '<div class="d2-stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>';
          }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'svc', 'Care Solutions') + inner, 'tint');
      case 9:
        inner = '<div class="sig-verticals">' + ['Skilled Nursing Care', 'Personal Care Assistance', 'Health Monitoring', 'Elderly Medical Care', 'Nutrition & Meal Planning'].map(function (x) {
          return '<div>' + x + '</div>';
        }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'svc', t) + inner, 'dark');
      case 10:
        inner = '<div class="d2-grid g2"><div class="d2-tile soft"><span class="d2-ico">' + ic('heart', 21) + '</span><b>10+ Years Fertility Journey</b><small>continuous care & support</small></div>' +
          '<div class="d2-tile soft"><span class="d2-ico">' + ic('star', 21) + '</span><b>Success Rate</b><small>evidence-based protocols</small></div></div>' +
          '<div class="d2-chiprow" style="justify-content:center;margin-top:18px"><span>● Expert Fertility Specialists</span><span>● Personalized Treatment Plans</span><span>● Continuous Care & Support</span></div>';
        return sec(c, 'sig', h(c, 'about', t) + inner, 'tint');
      case 11:
        inner = '<div class="sig-arch"><div class="sig-arch-art">' + ic('skin', 170) + '</div><div><span class="sig-badge15">15+</span>' +
          '<h2 class="d2-h2" style="margin-top:18px">Years of <em>Experience</em></h2><p class="d2-desc">把审美目标、手术方案与恢复节奏放在同一张表里讨论。</p>' +
          '<ul class="d2-checks"><li><i>✓</i>Transparent planning & pricing</li><li><i>✓</i>Certified aesthetic surgeons</li><li><i>✓</i>Structured aftercare</li></ul></div></div>';
        return sec(c, 'sig', inner);
      case 12:
        inner = '<div class="sig-testlist"><div><h4>Blood Tests</h4><p>Complete Blood Count · Lipid Profile · HbA1c · Thyroid Panel · Vitamin D · Liver Function</p></div>' +
          '<div><h4>Urine Tests</h4><p>Routine Urinalysis · Microalbumin · Culture & Sensitivity · Pregnancy Test · Electrolytes</p></div>' +
          '<div><h4>Imaging Studies</h4><p>Digital X-Ray · Ultrasound · ECG · DEXA Scan · Mammography · CT Referral</p></div></div>' +
          '<div class="d2-more"><button type="button" class="d2-btn ghost" data-act="view-all" data-label="检测目录">View All Tests ' + ic('arrow', 14) + '</button></div>';
        return sec(c, 'sig', h(c, 'cat', t) + inner);
      case 13:
        inner = '<div class="sig-pastel">' + [['Liver Care', '#e9f7ee'], ['Diabetes Care', '#fdeef1'], ['Heart Care', '#eaf1ff'],
          ['Orthopaedics', '#fdf4e7'], ['Kidney Care', '#f1edff'], ['Respiratory Care', '#e9f7f8']].map(function (x) {
            return '<div style="background:' + x[1] + '">' + ic('pill') + '<b>' + x[0] + '</b></div>';
          }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'cat', t) + inner);
      case 14:
        inner = '<div class="sig-collage"><span></span><span></span><span></span><span></span></div>';
        return sec(c, 'sig', h(c, 'about', t) + inner, 'tint');
      case 15:
        inner = '<div class="sig-logos">' + ['LifeStand', 'Airway', 'Curagia', 'CureSound', 'NutriCare', 'Curagia+'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
          '<div class="sig-ring" style="margin-top:26px">' + ic('brain', 70) + '</div>';
        return sec(c, 'sig', h(c, 'brand', t) + inner, 'tight');
      case 16:
        inner = '<div class="sig-offer-grid">' + [['Personalized nutrition plan', '基于体检与生活习惯，给出可执行的每周菜单。'],
          ['Custom meal plans updated biweekly', '每两周根据进度调整，不靠意志力硬撑。'],
          ['Progress tracking & analytics', '体重、围度与指标变化集中在一张图上。']].map(function (x) {
            return '<div><b>' + x[0] + '</b><p>' + x[1] + '</p></div>';
          }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'why', t) + inner, 'tint');
      case 17:
        return '<section class="d2-sec" id="sec-sig" data-reveal><div class="sig-quote-band">“' + t + '”<span>— WELLNESS WISDOM · HOLISTIC PRACTICE</span></div></section>';
      case 18:
        inner = '<div class="sig-icons">' + [['shield', 'Licensed Specialists', '认证治疗师，方案可核验'], ['chart', '97% Success Rate', '结构化评估与复评'],
          ['calendar', 'Flexible Scheduling', '晚间与周末时段可约'], ['check', 'Result-Driven Outcomes', '进度以数据而非感觉衡量']].map(function (x) {
            return '<div><i>' + ic(x[0], 22) + '</i><b>' + x[1] + '</b><p>' + x[2] + '</p></div>';
          }).join('') + '</div>';
        return sec(c, 'sig', h(c, 'why', t) + inner);
      default:
        inner = '<div class="d2-grid g4">' + SPECS.slice(0, 4).map(function (s) {
          return '<div class="d2-tile"><span class="d2-ico">' + ic(s[0], 21) + '</span><b>' + s[1] + '</b></div>';
        }).join('') + '</div>';
    }
    return sec(c, 'sig', inner, 'tint');
  }

  /* ---------- 页脚 ---------- */
  function renderFooter(c) {
    return '<footer class="d2-footer"><div class="dc-wrap"><div class="d2-footer-grid"><div>' +
      '<div class="d2-logo" style="color:#fff;margin-bottom:12px"><b>D</b> DOCCURE</div>' +
      '<p>把预约、诊疗与随访连成一条清晰的路。<br>本页为自主实现的设计复刻示例，非官方源码。</p></div>' +
      '<div><h5>Service</h5><ul><li>找医生</li><li>科室导航</li><li>在线问诊</li><li>检验检测</li></ul></div>' +
      '<div><h5>Company</h5><ul><li>关于我们</li><li>医师团队</li><li>加入我们</li><li>联系我们</li></ul></div>' +
      '<div><h5>Support</h5><ul><li>帮助中心</li><li>隐私政策</li><li>服务条款</li><li>常见问题</li></ul></div></div>' +
      '<div class="d2-footer-bottom"><span>© 2026 Doccure UI Study · ' + esc(c.name) + ' · 仅用于设计规范参考</span>' +
      '<span>Demo ' + String(c.no).padStart(2, '0') + ' / 18 · ' + esc(c.theme) + '</span></div></div></footer>';
  }

  function renderPage(c) {
    var body = renderHeader(c) + renderHero(c);
    c.sections.forEach(function (k) { body += renderSection(c, k); });
    body += renderFooter(c);
    return '<article class="dc-page d2" style="' + vars(c) + '" data-demo="' + c.no + '" id="d2DemoPage">' + body + '</article>';
  }

  /* ======================================================================
     UI 层：浏览 / 对比 / 组件库 / 令牌 / 源码
     ====================================================================== */
  var scope = document.getElementById('dcScope');
  if (!scope) return;
  var overlay = document.getElementById('dcOverlay');
  var stage = document.getElementById('dcStage');
  var pageHost = document.getElementById('dcPageHost');
  var rail = document.getElementById('dcRail');
  var railList = document.getElementById('dcRailList');
  var railSearch = document.getElementById('dcRailSearch');
  var railFilter = document.getElementById('dcRailFilter');
  var bodyGrid = document.body.querySelector('.dc-body');
  var current = 1, tab = 'demo', group = 'all', zoom = 1, lastFocus = null;
  var picked = [], codeTab = 'full', cart = [];

  function byNo(n) { return D.filter(function (d) { return d.no === n; })[0] || D[0]; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function toast(msg) {
    var t = document.getElementById('dcToast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }
  function copyText(text, msg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      toast(ok ? (msg || '已复制') : '复制失败，请手动选择源码');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(msg || '已复制'); }, fallback);
    } else fallback();
  }
  function swatches(c) {
    return '<span class="dc-swatches"><i style="background:' + c.p + '"></i><i style="background:' + c.s + '"></i>' +
      '<i style="background:' + c.a + '"></i><i style="background:' + c.soft + '"></i><i style="background:' + c.dark + '"></i></span>';
  }

  /* ---------- 自建外壳：新增标签页 / 视图 / Demo 工具条 / 弹层 ---------- */
  function ensureChrome() {
    var tabsEl = overlay.querySelector('.dc-tabs');
    if (tabsEl && !tabsEl.querySelector('[data-tab="compare"]')) {
      tabsEl.insertAdjacentHTML('beforeend',
        '<button type="button" class="dc-tab" data-tab="compare" aria-selected="false">对比画廊</button>' +
        '<button type="button" class="dc-tab" data-tab="code" aria-selected="false">实现源码</button>');
    }
    if (stage && !document.getElementById('dcViewCompare')) {
      stage.insertAdjacentHTML('beforeend',
        '<div class="dc-view" id="dcViewCompare" hidden></div><div class="dc-view" id="dcViewCode" hidden></div>');
    }
    var viewDemo = document.getElementById('dcViewDemo');
    if (viewDemo && !document.getElementById('dcDemoBar')) {
      viewDemo.insertAdjacentHTML('afterbegin', '<div class="dc-demo-bar" id="dcDemoBar"></div>');
    }
    if (!document.getElementById('dcVeil')) {
      document.body.insertAdjacentHTML('beforeend',
        '<div class="dc-veil" id="dcVeil" hidden><div class="dc-modal" id="dcModal" role="dialog" aria-modal="true"></div></div>' +
        '<div class="dc-drawer" id="dcDrawer" hidden></div>');
    }
  }
  function tabs() { return Array.prototype.slice.call(overlay.querySelectorAll('.dc-tab')); }
  function views() {
    return {
      demo: document.getElementById('dcViewDemo'), lib: document.getElementById('dcViewLib'),
      tokens: document.getElementById('dcViewTokens'), compare: document.getElementById('dcViewCompare'),
      code: document.getElementById('dcViewCode')
    };
  }

  /* ---------- 侧栏 ---------- */
  function buildRail() {
    if (!railFilter) return;
    railFilter.innerHTML = GROUPS.map(function (g) {
      return '<button type="button" data-group="' + g.key + '" aria-pressed="' + (g.key === group) + '">' + g.label + '</button>';
    }).join('');
  }
  function thumb(c) {
    var bg = 'background:linear-gradient(140deg,' + c.p + ',' + c.s + ')';
    if ([3, 6, 10, 13].indexOf(c.no) >= 0) bg = 'background:linear-gradient(140deg,' + c.soft + ',' + c.a + ')';
    if ([9, 14, 15, 16, 17].indexOf(c.no) >= 0) bg = 'background:linear-gradient(140deg,' + c.dark + ',' + c.p + ')';
    if (c.no === 18) bg = 'background:linear-gradient(140deg,' + c.p + ',' + c.a + ')';
    return '<span class="dc-thumb-v2"><span class="t-bg" style="' + bg + '"></span><span class="t-nav"></span>' +
      '<span class="t-title"></span><span class="t-fig" style="background:' + c.a + '"></span><span class="t-band"></span></span>';
  }
  function renderRail() {
    if (!railList) return;
    var q = (railSearch && railSearch.value || '').trim().toLowerCase();
    var list = D.filter(function (c) {
      return (group === 'all' || c.group === group) &&
        (c.name + ' ' + c.cn + ' ' + c.tag + ' ' + c.key + ' ' + c.theme).toLowerCase().indexOf(q) >= 0;
    });
    railList.innerHTML = list.map(function (c) {
      return '<button type="button" class="dc-rail-item" data-no="' + c.no + '" aria-current="' + (c.no === current) + '">' + thumb(c) +
        '<span class="dc-rail-txt"><span class="dc-rail-no">' + pad(c.no) + ' / ' + esc(c.tag) + '</span>' +
        '<span class="dc-rail-name">' + esc(c.name) + '</span><span class="dc-rail-tag">' + esc(c.theme) + ' · h' + c.hero + '</span></span></button>';
    }).join('') || '<p class="dc-empty">没有匹配的 Demo</p>';
  }

  /* ---------- 轻量预览（用于对比画廊 / 并排对比） ---------- */
  function renderPreview(c) {
    var body = renderHeader(c) + renderHero(c) + renderSection(c, c.sections[0] || 'specialities');
    return '<div class="dc-page d2" style="' + vars(c) + '" data-demo="' + c.no + '">' + body + '</div>';
  }
  function buildCompare() {
    var host = document.getElementById('dcViewCompare');
    if (!host) return;
    var sbs = picked.length >= 2 ? sideBySide() : '';
    host.innerHTML = '<div class="dc-cmp-head"><h2>18 套首页 · 对比画廊</h2>' +
      '<p>每张缩略图都是对应 Demo 的真实渲染（导航 + 首屏 + 首个区块）。点击缩略图进入完整 Demo；勾选「加入对比」可把 2–4 套并排查看；「复制整页」得到可直接粘贴使用的自包含 HTML。</p>' +
      '<div class="dc-cmp-tools"><input type="search" id="dcCmpSearch" placeholder="搜索名称 / 标签 / 主题色" aria-label="搜索 Demo">' +
      '<button type="button" data-act="cmp-all">全部 ' + D.length + ' 套</button>' +
      '<button type="button" data-act="cmp-clear">清空对比 (' + picked.length + ')</button></div></div>' +
      sbs + '<div class="dc-cmp-grid" id="dcCmpGrid">' + D.map(function (c) {
        return '<section class="dc-cmp-card' + (picked.indexOf(c.no) >= 0 ? ' picked' : '') + '" data-cmp="' + c.no + '" data-text="' + esc((c.name + ' ' + c.cn + ' ' + c.tag + ' ' + c.theme).toLowerCase()) + '">' +
          '<div class="dc-cmp-shot" data-act="demo" data-no="' + c.no + '"><div class="mini-inner">' + renderPreview(c) + '</div></div>' +
          '<div class="dc-cmp-body"><header><span class="no">' + pad(c.no) + '</span><b>' + esc(c.name) + '</b></header>' +
          '<p>' + esc(c.tag) + ' · ' + esc(c.cn) + ' · ' + esc(c.theme) + ' · Hero h' + c.hero + '</p>' + swatches(c) +
          '<span class="dc-hex">' + c.p + ' · ' + c.s + ' · ' + c.a + ' · ' + c.dark + '</span>' +
          '<div class="dc-cmp-acts"><button type="button" data-act="demo" data-no="' + c.no + '">查看 Demo</button>' +
          '<button type="button" class="pick" data-act="cmp-pick" data-no="' + c.no + '" aria-pressed="' + (picked.indexOf(c.no) >= 0) + '">' + (picked.indexOf(c.no) >= 0 ? '✓ 已加入' : '加入对比') + '</button>' +
          '<button type="button" data-act="copy-standalone" data-no="' + c.no + '">复制整页</button>' +
          '<a href="' + c.url + '" target="_blank" rel="noopener noreferrer">线上对照 ↗</a></div></div></section>';
      }).join('') + '</div>';
  }
  function sideBySide() {
    var items = picked.map(byNo);
    return '<div class="dc-sbs"><header>并排对比 · ' + items.length + ' 套 <button type="button" data-act="cmp-clear">清空</button></header>' +
      '<div class="dc-sbs-grid" style="grid-template-columns:repeat(' + items.length + ',minmax(0,1fr))">' + items.map(function (c) {
        return '<div class="dc-sbs-col"><b>' + pad(c.no) + ' · ' + esc(c.name) + ' · ' + c.p + '</b>' +
          '<div class="dc-sbs-shot"><div class="mini-inner">' + renderPreview(c) + '</div></div></div>';
      }).join('') + '</div></div>';
  }

  /* ---------- 组件库 ---------- */
  var LIB_KEYS = ['specialities', 'categories', 'doctors', 'services', 'reasons', 'about', 'steps', 'stats',
    'plans', 'products', 'deals', 'faq', 'testimonials', 'articles', 'app', 'cta', 'brands', 'timeline',
    'video', 'form', 'subscribe', 'marquee', 'ticker'];
  var LIB_NOTES = {
    specialities: '科室卡：图标位 + 名称 + 医师数，点击触发筛选。', categories: '分类色块：低饱和底色 + 器官图标，药房/牙科版常用。',
    doctors: '医生卡：照片位、评分、专科、费用与预约按钮。', services: '服务卡：编号 + 图标 + 说明 + 文字链接。',
    reasons: '左图右文 + 勾选清单，用于建立信任。', about: '图文介绍：插画 + 标题 + 段落 + 要点。',
    steps: '四步流程：编号 01–04 的线性路径。', stats: '数字统计：大号数字 + 说明。',
    plans: '套餐价格：三档套餐，中间档高亮。', products: '商品卡：图位、名称、规格与加入购物车。',
    deals: '促销横条：限时权益 + 领取按钮。', faq: '折叠问答：原生 details，单开模式。',
    testimonials: '患者评价：星级 + 引文 + 头像，可轮播。', articles: '文章卡：封面位 + 分类 + 标题 + 摘要。',
    app: 'App 下载 CTA：手机模型 + 应用商店按钮。', cta: '深色预约 CTA：标题 + 主按钮。',
    brands: '合作品牌字标横排。', timeline: '历程时间线：年份 + 事件卡。',
    video: '视频介绍：图文块 + 播放按钮。', form: '预约表单：科室、日期、时段、联系方式。',
    subscribe: '订阅条：邮件订阅入口。', marquee: '滚动公告：纯 CSS 横向标签带。', ticker: '信息跑马灯：深色细条 + 关键卖点。'
  };
  function buildLib() {
    var host = document.getElementById('dcLibGrid');
    if (!host) return;
    host.innerHTML = LIB_KEYS.map(function (key) {
      var html = renderSection(D[0], key);
      return '<section class="dc-lib-item" data-lib="' + key + '" data-text="' + esc((key + ' ' + LIB_NOTES[key]).toLowerCase()) + '">' +
        '<header><h3>' + key + '</h3><span class="dc-lib-id">d2-' + key + '</span>' +
        '<button type="button" class="dc-lib-copy" data-act="copy-text" data-copy-key="' + key + '">复制源码</button></header>' +
        '<p class="dc-lib-note">' + esc(LIB_NOTES[key] || '') + '</p>' +
        '<div class="dc-lib-demo" style="' + vars(D[0]) + '">' + html + '</div>' +
        '<details class="dc-lib-code"><summary>▸ 查看 HTML 源码</summary><pre><code>' + esc(html) + '</code></pre></details></section>';
    }).join('');
  }

  /* ---------- 令牌面板 ---------- */
  function buildTokens() {
    var host = document.getElementById('dcTokenGrid');
    if (!host) return;
    host.innerHTML = D.map(function (c) {
      return '<button type="button" class="dc-token-card" data-act="demo" data-no="' + c.no + '"><b>' + pad(c.no) + ' · ' + esc(c.name) + '</b>' +
        '<small>' + esc(c.theme) + ' / hero h' + c.hero + ' / radius ' + c.radius + ' / ' + c.font + '</small>' + swatches(c) +
        '<span class="dc-token-hex">' + c.p + ' · ' + c.s + ' · ' + c.a + ' · ' + c.soft + ' · ' + c.dark + '</span></button>';
    }).join('');
  }

  /* ---------- 源码面板 ---------- */
  function standalone(c) { return buildStandalone(c); }
  function codeText(c, which) {
    switch (which) {
      case 'full': return standalone(c);
      case 'markup': return '<article class="dc-page d2" style="' + vars(c) + '" data-demo="' + c.no + '">\n  …' + c.sections.length + ' 个区块…\n</article>\n\n<!-- 完整结构请复制「整页 HTML」 -->\n' + renderPage(c);
      case 'css': return cssText();
      case 'json': return JSON.stringify(c, null, 2);
      default: return '';
    }
  }
  function buildCode() {
    var host = document.getElementById('dcViewCode');
    if (!host) return;
    var c = byNo(current);
    var meta = { full: '自包含整页 HTML · 内联 CSS + 内联交互 JS，粘贴保存为 .html 即可直接打开', markup: '页面结构 HTML · 当前 Demo 的完整 DOM', css: '完整样式表 · d2- / dc- 作用域规则', json: '主题配置 · 配色、构图、区块序列与线上地址' };
    host.innerHTML = '<div class="dc-code-head"><h2>' + pad(c.no) + ' · ' + esc(c.name) + ' 实现源码</h2>' +
      '<p>每个 Demo 对应一份独立配置与专属首屏构图。整页 HTML 已内联全部样式与交互脚本，复制后无需任何外部资源即可运行。</p></div>' +
      '<div class="dc-code-panel"><div class="dc-code-tabs">' +
      [['full', '整页 HTML'], ['markup', '结构 HTML'], ['css', '完整 CSS'], ['json', '配置 JSON']].map(function (x) {
        return '<button type="button" data-act="code-tab" data-code="' + x[0] + '" aria-pressed="' + (codeTab === x[0]) + '">' + x[1] + '</button>';
      }).join('') + '<span class="spacer"></span>' +
      '<button type="button" class="copy" data-act="copy-code">复制当前代码</button>' +
      '<button type="button" data-act="copy-standalone" data-no="' + c.no + '">复制整页</button>' +
      '<button type="button" data-act="open-raw">新窗口预览</button></div>' +
      '<div class="dc-code-meta">' + esc(meta[codeTab]) + ' · 对应线上：' + esc(c.url) + '</div>' +
      '<pre><code id="dcCodePre">' + esc(codeText(c, codeTab)) + '</code></pre>' +
      '<div class="dc-code-tip">提示：整页 HTML 使用内联 CSS 与原生 JS，不依赖 CDN、字体或图片文件；在 file:// 下同样可用。组件库标签页可单独复制 23 个区块的源码。</div></div>';
  }

  /* ---------- Demo 工具条 ---------- */
  function buildDemoBar() {
    var el = document.getElementById('dcDemoBar');
    if (!el) return;
    var c = byNo(current);
    el.innerHTML = '<strong>' + pad(c.no) + ' / 18 · ' + esc(c.name) + '</strong>' +
      '<span class="dc-live-url">' + esc(c.url) + '</span>' +
      '<div class="dc-bar-right">' +
      '<button type="button" class="nav" data-act="demo-step" data-dir="-1" aria-label="上一套">←</button>' +
      '<button type="button" class="nav" data-act="demo-step" data-dir="1" aria-label="下一套">→</button>' +
      '<a href="' + c.url + '" target="_blank" rel="noopener noreferrer">线上对照 ↗</a>' +
      '<button type="button" data-act="tab" data-name="compare">对比画廊</button>' +
      '<button type="button" class="primary" data-act="tab" data-name="code">查看源码</button></div>';
  }

  /* ---------- 视图切换 ---------- */
  function setTab(name) {
    tab = name;
    var v = views();
    tabs().forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === name)); });
    Object.keys(v).forEach(function (k) { if (v[k]) v[k].hidden = (k !== name); });
    if (rail) rail.hidden = (name !== 'demo');
    if (bodyGrid) bodyGrid.style.gridTemplateColumns = (name === 'demo') ? '' : 'minmax(0,1fr)';
    if (stage) stage.scrollTop = 0;
    if (name === 'compare') buildCompare();
    if (name === 'code') buildCode();
    buildDemoBar();
  }
  function setZoom(z) {
    zoom = z;
    overlay.querySelectorAll('.dc-zoom button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.zoom) === z));
    });
    var w = document.getElementById('dcPageWrap');
    if (w) { w.style.zoom = z; w.style.width = (100 / z) + '%'; }
  }
  function observeReveals() {
    var els = pageHost ? pageHost.querySelectorAll('[data-reveal]') : [];
    Array.prototype.forEach.call(els, function (el) { el.classList.add('d2-reveal'); });
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { root: stage, rootMargin: '80px', threshold: .04 });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
    setTimeout(function () { Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); }); }, 900);
  }
  function selectDemo(n, skipHash) {
    current = Number(n) || 1;
    var c = byNo(current), wrap = document.getElementById('dcPageWrap');
    if (wrap) wrap.classList.add('switching');
    setTimeout(function () {
      if (pageHost) pageHost.innerHTML = renderPage(c);
      var t = document.getElementById('dcNowTitle'), m = document.getElementById('dcNowMeta');
      if (t) t.textContent = pad(c.no) + ' · ' + c.name;
      if (m) m.textContent = c.cn + ' / ' + c.theme + ' / h' + c.hero + ' 构图 / ' + c.sections.length + ' 区块';
      renderRail(); buildDemoBar();
      if (stage) stage.scrollTop = 0;
      if (wrap) wrap.classList.remove('switching');
      observeReveals();
      if (tab === 'code') buildCode();
    }, 130);
    if (!skipHash) {
      try { history.replaceState(null, '', location.pathname + location.search + '#dc-' + c.no); } catch (e) { /* file:// */ }
    }
  }
  function open(n) {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('dc-open');
    ensureChrome();
    setTab('demo'); setZoom(1); selectDemo(n || current, true);
    var btn = document.getElementById('dcClose');
    if (btn) btn.focus();
  }
  function close() {
    overlay.hidden = true;
    document.body.classList.remove('dc-open');
    closeModal(); closeDrawer();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- 弹层 ---------- */
  function openModal(title, body, wide) {
    ensureChrome();
    var veil = document.getElementById('dcVeil'), modal = document.getElementById('dcModal');
    if (!veil || !modal) return;
    modal.className = 'dc-modal' + (wide ? ' wide' : '');
    modal.innerHTML = '<header><b>' + title + '</b><button type="button" data-act="close-modal" aria-label="关闭">×</button></header><div class="dc-modal-body">' + body + '</div>';
    veil.hidden = false;
    var f = modal.querySelector('button, input, a'); if (f && f.focus) f.focus();
  }
  function closeModal() { var v = document.getElementById('dcVeil'); if (v) v.hidden = true; }
  function openDrawer(title, body, foot) {
    ensureChrome();
    var d = document.getElementById('dcDrawer'); if (!d) return;
    d.innerHTML = '<header>' + title + '<button type="button" data-act="close-drawer" aria-label="关闭">×</button></header>' +
      '<div class="dc-drawer-body">' + body + '</div><div class="dc-drawer-foot">' + (foot || '') + '</div>';
    d.hidden = false;
  }
  function closeDrawer() { var d = document.getElementById('dcDrawer'); if (d) d.hidden = true; }
  function anyLayerOpen() {
    var v = document.getElementById('dcVeil'), d = document.getElementById('dcDrawer');
    return (v && !v.hidden) || (d && !d.hidden);
  }

  var booking = { step: 1, spec: '', doc: '', date: '2026-11-20', slot: '14:00', name: '', phone: '' };
  function bookingModal(pre) {
    booking = Object.assign({ step: 1, spec: '', doc: '', date: '2026-11-20', slot: '14:00', name: '', phone: '' }, pre || {});
    renderBooking();
  }
  function renderBooking() {
    var steps = ['选择科室', '挑选医生', '确认时间', '填写信息'];
    var s = '';
    s += '<div class="dc-steps">' + steps.map(function (x, i) { return '<span class="' + (booking.step === i + 1 ? 'on' : '') + '">' + (i + 1) + '. ' + x + '</span>'; }).join('') + '</div>';
    s += '<div class="dc-booking-step' + (booking.step === 1 ? ' on' : '') + '"><p>第一步：选择就诊科室，我们会据此筛选可约医师。</p><div class="dc-choice">' +
      ['Cardiology 心内科', 'Pediatrics 儿科', 'Dermatology 皮肤科', 'ENT 耳鼻喉科', 'Dental 口腔科', 'Lab Test 检验'].map(function (x) {
        return '<button type="button" data-act="book-choice" data-field="spec" data-value="' + x + '" aria-pressed="' + (booking.spec === x) + '">' + x + '</button>';
      }).join('') + '</div></div>';
    s += '<div class="dc-booking-step' + (booking.step === 2 ? ' on' : '') + '"><p>第二步：选择医师（可稍后更换）。</p><div class="dc-choice">' +
      DOCS.map(function (d) { return '<button type="button" data-act="book-choice" data-field="doc" data-value="' + d[0] + '" aria-pressed="' + (booking.doc === d[0]) + '">' + d[0] + '<br><small>' + d[1] + ' · ' + d[2] + '</small></button>'; }).join('') + '</div></div>';
    s += '<div class="dc-booking-step' + (booking.step === 3 ? ' on' : '') + '"><p>第三步：选择日期与可约时段。</p>' +
      '<label>就诊日期</label><input type="date" data-book="date" value="' + booking.date + '">' +
      '<label>可约时段</label><div class="dc-slots">' + ['09:00', '10:30', '14:00', '15:30', '17:00', '18:30', '20:00', '21:00'].map(function (t) {
        return '<button type="button" data-act="book-slot" data-value="' + t + '" aria-pressed="' + (booking.slot === t) + '">' + t + '</button>';
      }).join('') + '</div></div>';
    s += '<div class="dc-booking-step' + (booking.step === 4 ? ' on' : '') + '"><p>第四步：留下联系方式，提交后会站内 + 短信双重提醒。</p>' +
      '<label>姓名</label><input type="text" data-book="name" placeholder="请输入姓名" value="' + esc(booking.name) + '">' +
      '<label>手机号</label><input type="tel" data-book="phone" placeholder="138 0000 0000" value="' + esc(booking.phone) + '">' +
      '<p style="font-size:10px;color:#8b959d">当前选择：' + esc(booking.spec || '未选择科室') + ' · ' + esc(booking.doc || '未选择医师') + ' · ' + booking.date + ' ' + booking.slot + '</p></div>';
    if (booking.step === 5) {
      openModal('预约已提交', '<div style="text-align:center;padding:14px 0"><div style="font-size:38px;color:#12805a">✓</div><h3 style="margin:10px 0">预约成功</h3>' +
        '<p style="text-align:center">' + esc(booking.spec) + ' · ' + esc(booking.doc) + '<br>' + booking.date + ' ' + booking.slot + '</p>' +
        '<p style="text-align:center">确认信息已发送到 ' + esc(booking.phone || '你的手机') + '。</p>' +
        '<button type="button" class="dc-modal-foot go" data-act="close-modal" style="width:100%;border:0;background:#315ce8;color:#fff;border-radius:10px;padding:11px;font-weight:700">完成</button></div>', false);
      toast('预约已提交 · ' + booking.date + ' ' + booking.slot);
      return;
    }
    s += '<div class="dc-modal-foot"><button type="button" data-act="book-prev"' + (booking.step === 1 ? ' disabled' : '') + '>上一步</button>' +
      '<button type="button" class="go" data-act="book-next">' + (booking.step === 4 ? '提交预约' : '下一步') + '</button></div>';
    openModal('在线预约 · ' + byNo(current).name, s, false);
  }

  function loginModal(mode) {
    var m = mode === 'register' ? 'register' : 'login';
    openModal(m === 'register' ? '创建账户' : '登录账户',
      '<div class="dc-steps"><span class="' + (m === 'login' ? 'on' : '') + '">登录</span><span class="' + (m === 'register' ? 'on' : '') + '">注册</span></div>' +
      '<div style="display:flex;gap:8px;margin-bottom:14px"><button type="button" class="d2-btn ' + (m === 'login' ? '' : 'ghost') + '" data-act="login-mode" data-mode="login" style="flex:1;justify-content:center">登录</button>' +
      '<button type="button" class="d2-btn ' + (m === 'register' ? '' : 'ghost') + '" data-act="login-mode" data-mode="register" style="flex:1;justify-content:center">注册</button></div>' +
      (m === 'register' ? '<label>姓名</label><input type="text" placeholder="请输入姓名">' : '') +
      '<label>邮箱</label><input type="email" placeholder="name@example.com"><label>密码</label><input type="password" placeholder="••••••••">' +
      '<button type="button" class="dc-primary" data-act="login-submit" data-mode="' + m + '">' + (m === 'register' ? '创建账户' : '登录') + '</button>');
  }
  function searchModal(q) {
    var c = byNo(current);
    var items = ['按科室找医生', '在线视频问诊', '检验检测与报告', '预约挂号与改期', '药房与处方上传', '居家护理服务'];
    var filtered = q ? items.filter(function (x) { return x.indexOf(q) >= 0; }) : items;
    if (!filtered.length) filtered = items;
    openModal('搜索结果 · ' + c.name, '<p>关键词：' + esc(q || '（全部服务）') + '。点击任一项可跳转到对应区块。</p>' +
      '<div class="dc-list-modal">' + filtered.map(function (x, i) {
        return '<button type="button" data-act="scroll" data-target="sec-' + c.sections[Math.min(i, c.sections.length - 1)] + '">' + ic('search', 14) + ' &nbsp;' + x + '</button>';
      }).join('') + '</div>');
  }
  function listDrawer(label) {
    var c = byNo(current);
    openDrawer(label || '全部内容 · ' + c.name,
      '<p style="font-size:11px;color:#65727d;line-height:1.8;margin:0 0 12px">当前 Demo 共 ' + c.sections.length + ' 个区块，点击可平滑滚动到对应位置。</p>' +
      '<div class="dc-list-modal" style="grid-template-columns:1fr">' + c.sections.map(function (k, i) {
        return '<button type="button" data-act="scroll" data-target="sec-' + k + '">' + pad(i + 1) + ' &nbsp; ' + k + '</button>';
      }).join('') + '</div>' +
      '<p style="font-size:10.5px;color:#8b959d;margin-top:16px">对应线上演示：<a href="' + c.url + '" target="_blank" rel="noopener noreferrer" style="color:#315ce8">' + esc(c.url) + '</a></p>',
      '<span>主题 ' + esc(c.theme) + '</span><button type="button" class="dc-primary" data-act="live">打开线上演示 ↗</button>');
  }
  function cartDrawer() {
    var total = cart.reduce(function (s, x) { return s + Number(String(x.price).replace(/[^\d.]/g, '')); }, 0);
    openDrawer('购物车 · ' + cart.length + ' 件',
      cart.length ? cart.map(function (x, i) {
        return '<div class="dc-cart-row"><i>' + ic('pill', 16) + '</i><b>' + esc(x.name) + '</b><span>' + esc(x.price) + '</span>' +
          '<button type="button" data-act="cart-remove" data-i="' + i + '" aria-label="移除">×</button></div>';
      }).join('') : '<p style="font-size:11.5px;color:#79858e">购物车还是空的，去商品区加几件吧。</p>',
      '合计 <b>¥ ' + total.toFixed(0) + '</b><button type="button" class="dc-primary" data-act="cart-checkout">去结算</button>');
  }
  function videoModal() {
    openModal('介绍视频 · ' + byNo(current).name,
      '<div style="background:linear-gradient(140deg,#10243d,#315ce8);border-radius:12px;height:230px;display:grid;place-items:center;color:#fff">' +
      '<button type="button" data-act="video-play" style="border:0;background:#ffffff26;color:#fff;border-radius:999px;padding:16px 24px;font-size:13px;font-weight:700">▶ 播放 3 分钟介绍</button></div>' +
      '<p style="margin-top:14px">介绍诊室、设备与团队的工作方式。此为设计复刻示例，视频内容为占位。</p>', true);
  }

  /* ======================================================================
     独立整页导出：内联 CSS + 内联交互，复制后不依赖任何外部资源
     ====================================================================== */
  function cssText() {
    if (window.DC_CSS_TEXT) return window.DC_CSS_TEXT;
    var out = [];
    try {
      Array.prototype.forEach.call(document.styleSheets, function (ss) {
        if (!ss.href || ss.href.indexOf('frontend-doccure.css') < 0) return;
        var rules = ss.cssRules;
        if (rules) Array.prototype.forEach.call(rules, function (r) { out.push(r.cssText); });
      });
    } catch (e) { /* file:// 下 cssRules 可能被 CORS 拦截，此时用内嵌副本 */ }
    if (out.length) { window.DC_CSS_TEXT = out.join('\n'); return window.DC_CSS_TEXT; }
    return '/* 若看到此行，请把同目录 css/frontend-doccure.css 内容粘贴到 <style> 中 */';
  }

  /* 独立页内的轻量交互引擎：与主浏览器覆盖同一组 data-act，行为一致但无外壳依赖 */
  var SA_JS = [
    '(function(){',
    '  var veil=document.getElementById("saVeil"), modal=document.getElementById("saModal"),',
    '      drawer=document.getElementById("saDrawer"), toastEl=document.getElementById("saToast"), timer, cart=[],',
    '      book={step:1,spec:"",doc:"",date:"",slot:"14:00",name:"",phone:""};',
    '  function toast(m){ if(!toastEl)return; toastEl.textContent=m; toastEl.classList.add("show");',
    '    clearTimeout(timer); timer=setTimeout(function(){toastEl.classList.remove("show");},2000); }',
    '  function open(t,b){ modal.innerHTML="<header><b>"+t+"</b><button type=\\"button\\" data-x=\\"close\\">×</button></header><div class=\\"dc-modal-body\\">"+b+"</div>"; veil.hidden=false; }',
    '  function close(){ veil.hidden=true; }',
    '  function openDrawer(t,b,f){ drawer.innerHTML="<header>"+t+"<button type=\\"button\\" data-x=\\"close-drawer\\">×</button></header><div class=\\"dc-drawer-body\\">"+b+"</div><div class=\\"dc-drawer-foot\\">"+(f||"")+"</div>"; drawer.hidden=false; }',
    '  function scroll(t){ var el=document.getElementById(t)||document.querySelector(".d2-sec"); if(el)el.scrollIntoView({behavior:"smooth",block:"start"}); }',
    '  function counts(){ document.querySelectorAll("[data-cart-count]").forEach(function(s){s.textContent=cart.length;}); }',
    '  var specs=["Cardiology 心内科","Pediatrics 儿科","Dermatology 皮肤科","ENT 耳鼻喉科","Dental 口腔科","Lab Test 检验"];',
    '  var docs=["Dr. Michelle Brown","Dr. Nicholas Tello","Dr. Harold Bryant","Dr. Sandra Jones"];',
    '  function booking(){',
    '    var st=["选择科室","挑选医生","确认时间","填写信息"], s="<div class=\\"dc-steps\\">"+st.map(function(x,i){return "<span class=\\""+(book.step===i+1?"on":"")+"\\">"+(i+1)+". "+x+"</span>";}).join("")+"</div>";',
    '    s+="<div class=\\"dc-booking-step"+(book.step===1?" on":"")+"\\"><p>选择就诊科室。</p><div class=\\"dc-choice\\">"+specs.map(function(x){return "<button type=\\"button\\" data-bk=\\"spec\\" data-v=\\""+x+"\\" aria-pressed=\\""+(book.spec===x)+"\\">"+x+"</button>";}).join("")+"</div></div>";',
    '    s+="<div class=\\"dc-booking-step"+(book.step===2?" on":"")+"\\"><p>选择医师。</p><div class=\\"dc-choice\\">"+docs.map(function(x){return "<button type=\\"button\\" data-bk=\\"doc\\" data-v=\\""+x+"\\" aria-pressed=\\""+(book.doc===x)+"\\">"+x+"</button>";}).join("")+"</div></div>";',
    '    s+="<div class=\\"dc-booking-step"+(book.step===3?" on":"")+"\\"><p>选择日期与时段。</p><label>就诊日期</label><input type=\\"date\\" data-bk=\\"date\\" value=\\""+(book.date||"2026-11-20")+"\\"><label>可约时段</label><div class=\\"dc-slots\\">"+["09:00","10:30","14:00","15:30","17:00","18:30"].map(function(t){return "<button type=\\"button\\" data-bk=\\"slot\\" data-v=\\""+t+"\\" aria-pressed=\\""+(book.slot===t)+"\\">"+t+"</button>";}).join("")+"</div></div>";',
    '    s+="<div class=\\"dc-booking-step"+(book.step===4?" on":"")+"\\"><p>留下联系方式。</p><label>姓名</label><input type=\\"text\\" data-bk=\\"name\\" placeholder=\\"请输入姓名\\" value=\\""+book.name+"\\"><label>手机号</label><input type=\\"tel\\" data-bk=\\"phone\\" placeholder=\\"138 0000 0000\\" value=\\""+book.phone+"\\"></div>";',
    '    if(book.step===5){ open("预约已提交","<div style=\\"text-align:center;padding:12px 0\\"><div style=\\"font-size:36px;color:#12805a\\">✓</div><h3>预约成功</h3><p style=\\"text-align:center\\">"+book.spec+" · "+book.doc+"<br>"+book.date+" "+book.slot+"</p><button type=\\"button\\" class=\\"dc-primary\\" data-x=\\"close\\">完成</button></div>"); toast("预约已提交 · "+book.date+" "+book.slot); book.step=1; return; }',
    '    s+="<div class=\\"dc-modal-foot\\"><button type=\\"button\\" data-bk=\\"prev\\""+(book.step===1?" disabled":"")+">上一步</button><button type=\\"button\\" class=\\"go\\" data-bk=\\"next\\">"+(book.step===4?"提交预约":"下一步")+"</button></div>";',
    '    open("在线预约",s);',
    '  }',
    '  function sections(){ var c=byConfig(); return c.sections; }',
    '  function byConfig(){ return window.SA_CFG || {sections:["specialities"]}; }',
    '  function listDrawer(label){',
    '    var ks=sections();',
    '    openDrawer(label||"全部区块","<p>共 "+ks.length+" 个区块，点击平滑滚动。</p><div class=\\"dc-list-modal\\" style=\\"grid-template-columns:1fr\\">"+ks.map(function(k,i){return "<button type=\\"button\\" data-x=\\"scroll\\" data-t=\\"sec-"+k+"\\">"+String(i+1).padStart(2,"0")+" &nbsp; "+k+"</button>";}).join("")+"</div>","<span>UI Study · 自主实现</span>");',
    '  }',
    '  function cartDrawer(){ var total=cart.reduce(function(s,x){return s+Number(x.price);},0);',
    '    openDrawer("购物车 · "+cart.length+" 件", cart.length?cart.map(function(x,i){return "<div class=\\"dc-cart-row\\"><i>✚</i><b>"+x.name+"</b><span>¥ "+x.price+"</span><button type=\\"button\\" data-x=\\"cart-remove\\" data-i=\\""+i+"\\">×</button></div>";}).join(""):"<p>购物车还是空的。</p>",',
    '      "合计 <b>¥ "+total.toFixed(0)+"</b><button type=\\"button\\" class=\\"dc-primary\\" data-x=\\"checkout\\">去结算</button>"); }',
    '  document.addEventListener("click",function(e){',
    '    var x=e.target.closest("[data-x]");',
    '    if(x){ var k=x.getAttribute("data-x");',
    '      if(k==="close")close(); else if(k==="close-drawer")drawer.hidden=true;',
    '      else if(k==="scroll"){drawer.hidden=true;scroll(x.getAttribute("data-t"));}',
    '      else if(k==="cart-remove"){cart.splice(Number(x.getAttribute("data-i")),1);counts();cartDrawer();}',
    '      else if(k==="checkout"){drawer.hidden=true;toast(cart.length?"已进入结算流程（设计示例）":"购物车为空");}',
    '      return; }',
    '    var b=e.target.closest("[data-bk]");',
    '    if(b){ var f=b.getAttribute("data-bk"), v=b.getAttribute("data-v");',
    '      if(f==="next")book.step=Math.min(5,book.step+1); else if(f==="prev")book.step=Math.max(1,book.step-1);',
    '      else if(f==="date"||f==="name"||f==="phone")return; else book[f]=v;',
    '      booking(); return; }',
    '    var a=e.target.closest("[data-act]"); if(!a)return;',
    '    var act=a.getAttribute("data-act");',
    '    if(act==="scroll"){ scroll(a.getAttribute("data-target")||""); }',
    '    else if(act==="book"){ book.spec=book.spec||specs[0]; booking(); }',
    '    else if(act==="search"){ var box=a.closest(".d2-search,.d2-shop-search"); var inp=box&&box.querySelector("input");',
    '      open("搜索结果","<p>关键词："+(inp&&inp.value?inp.value:"（全部服务）")+"。点击跳转到对应区块。</p><div class=\\"dc-list-modal\\" style=\\"grid-template-columns:1fr\\">"+sections().slice(0,6).map(function(k){return "<button type=\\"button\\" data-x=\\"scroll\\" data-t=\\"sec-"+k+"\\">"+k+"</button>";}).join("")+"</div>"); }',
    '    else if(act==="filter"||act==="view-all"||act==="plan"){ listDrawer(a.getAttribute("data-label")||a.getAttribute("data-plan")||"全部内容"); toast("已打开目录 · "+(a.getAttribute("data-label")||a.getAttribute("data-plan")||"全部内容")); }',
    '    else if(act==="slot"){ a.parentNode.querySelectorAll("button").forEach(function(t){t.setAttribute("aria-pressed","false");}); a.setAttribute("aria-pressed","true"); toast("已选时段 "+a.textContent.trim()); }',
    '    else if(act==="carousel"){ var g=document.querySelector("[data-carousel]"); if(!g)return; var dir=Number(a.getAttribute("data-dir"))||1;',
    '      g.appendChild(dir>0?g.firstElementChild:g.lastElementChild); toast(dir>0?"下一条评价":"上一条评价"); }',
    '    else if(act==="cart-add"){ cart.push({name:a.getAttribute("data-name"),price:Number(String(a.getAttribute("data-price")).replace(/[^\\d.]/g,""))||0}); counts(); cartDrawer(); toast("已加入购物车"); }',
    '    else if(act==="cart"){ cartDrawer(); }',
    '    else if(act==="video"||act==="video-play"){ open("介绍视频","<div style=\\"background:linear-gradient(140deg,#10243d,#315ce8);border-radius:12px;height:210px;display:grid;place-items:center;color:#fff\\">▶ &nbsp; 3 分钟介绍（设计复刻占位）</div><p>此为视觉与交互复刻示例，视频内容为占位。</p>"); }',
    '    else if(act==="login"){ open("登录账户","<label>邮箱</label><input type=\\"email\\" placeholder=\\"name@example.com\\"><label>密码</label><input type=\\"password\\" placeholder=\\"••••••••\\"><button type=\\"button\\" class=\\"dc-primary\\" data-x=\\"close\\">登录</button>"); }',
    '    else if(act==="nav-drop"){ var d=document.getElementById("d2Drop"); if(!d)return;',
    '      var open0=d.classList.contains("show"); document.querySelectorAll(".d2-drop").forEach(function(t){t.classList.remove("show");});',
    '      if(!open0){ d.innerHTML=sections().slice(0,6).map(function(k){return "<button type=\\"button\\" data-t=\\"sec-"+k+"\\">"+k+"</button>";}).join(""); d.classList.add("show"); } }',
    '    else if(act==="live"){ window.open(a.getAttribute("data-live")||"https://doccure.dreamstechnologies.com/index.html#demo-pages","_blank","noopener"); }',
    '    else { scroll(""); toast("交互已响应 · "+act); }',
    '  });',
    '  document.addEventListener("change",function(e){ var i=e.target.closest("[data-bk]"); if(i&&i.tagName==="INPUT")book[i.getAttribute("data-bk")]=i.value; });',
    '  document.addEventListener("input",function(e){ var i=e.target.closest("[data-bk]"); if(i&&i.tagName==="INPUT")book[i.getAttribute("data-bk")]=i.value; });',
    '  document.addEventListener("click",function(e){ var d=e.target.closest(".d2-drop button"); if(d){scroll(d.getAttribute("data-t"));e.target.closest(".d2-drop").classList.remove("show");} });',
    '  document.addEventListener("submit",function(e){e.preventDefault();});',
    '  document.addEventListener("toggle",function(e){ var d=e.target; if(d.tagName!=="DETAILS"||!d.open||!d.closest(".d2-faq"))return;',
    '    d.closest(".d2-faq").querySelectorAll("details").forEach(function(o){if(o!==d)o.open=false;}); },true);',
    '  document.addEventListener("keydown",function(e){ if(e.key==="Escape"){ if(!veil.hidden)close(); else if(!drawer.hidden)drawer.hidden=true;',
    '    else document.querySelectorAll(".d2-drop").forEach(function(t){t.classList.remove("show");}); } });',
    '  if(document.getElementById("saVeil"))document.getElementById("saVeil").addEventListener("click",function(e){if(e.target===this)close();});',
    '  counts();',
    '})();'
  ].join('\n');

  function buildStandalone(c) {
    var css = cssText();
    var cfg = JSON.stringify({ no: c.no, name: c.name, url: c.url, sections: c.sections });
    return '<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<title>' + esc(c.name) + ' · Doccure UI Study Demo ' + pad(c.no) + '</title>\n' +
      '<style>\n' +
      'html{scroll-behavior:smooth}\n' +
      'body{margin:0;background:#eef0ec}\n' +
      '.sa-note{max-width:1180px;margin:18px auto 0;font:10.5px Consolas,monospace;color:#79858e;line-height:1.8}\n' +
      '.sa-note a{color:#315ce8}\n' +
      '.sa-page{max-width:1180px;margin:14px auto 40px;border-radius:12px;overflow:hidden;box-shadow:0 10px 34px #17243320}\n' +
      '.dc-scope{font-family:system-ui,-apple-system,"Segoe UI","Microsoft YaHei",sans-serif}\n' +
      css + '\n' +
      '</style>\n</head>\n<body>\n<div class="dc-scope">\n' +
      '<div class="sa-note">Demo ' + pad(c.no) + ' / 18 · ' + esc(c.name) + ' · ' + esc(c.theme) +
      ' · Hero h' + c.hero + ' · ' + c.sections.length + ' 个区块 · 自包含整页，无外部资源。线上对照：' +
      '<a href="' + c.url + '" target="_blank" rel="noopener noreferrer">' + esc(c.url) + '</a></div>\n' +
      '<div class="sa-page">' + renderPage(c) + '</div>\n' +
      '<div class="dc-veil" id="saVeil" hidden><div class="dc-modal" id="saModal" role="dialog" aria-modal="true"></div></div>\n' +
      '<div class="dc-drawer" id="saDrawer" hidden></div>\n' +
      '<div class="dc-toast" id="saToast" role="status" aria-live="polite"></div>\n' +
      '</div>\n<script>window.SA_CFG=' + cfg + ';</script>\n' +
      '<script>\n' + SA_JS + '\n</' + 'script>\n</body>\n</html>\n';
  }
  function openRaw() {
    var html = standalone(byNo(current));
    var w = window.open('', '_blank');
    if (!w) { toast('新窗口被拦截，请用「复制整页源码」保存为 .html 后打开'); return; }
    w.document.open(); w.document.write(html); w.document.close();
    toast('已在新窗口打开独立页（无外部依赖）');
  }

  /* ======================================================================
     交互总线
     ====================================================================== */
  function scrollToTarget(target) {
    var el = target && pageHost ? pageHost.querySelector('#' + target.replace(/[^\w-]/g, '')) : null;
    if (!el) {
      el = pageHost ? pageHost.querySelector('.d2-sec') : null;
      if (el) toast('该 Demo 无此区块，已跳到最近的区块');
    }
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function stepDemo(dir) {
    var n = current + dir;
    if (n < 1) n = D.length;
    if (n > D.length) n = 1;
    if (tab !== 'demo') setTab('demo');
    selectDemo(n);
  }
  function updateCartCount() {
    overlay.querySelectorAll('[data-cart-count]').forEach(function (s) { s.textContent = cart.length; });
  }
  function closeAllLayers() {
    closeModal(); closeDrawer();
    var d = document.getElementById('d2Drop'); if (d) d.classList.remove('show');
  }
  function nearestInput(btn) {
    var box = btn.closest('.d2-search, .d2-shop-search');
    var inp = box ? box.querySelector('input') : null;
    return inp ? inp.value.trim() : '';
  }
  function navDrop(btn) {
    var d = document.getElementById('d2Drop');
    if (!d) return;
    var wasOpen = d.classList.contains('show') && d.dataset.menu === btn.dataset.menu;
    d.classList.remove('show');
    if (wasOpen) return;
    var c = byNo(current);
    d.dataset.menu = btn.dataset.menu;
    d.innerHTML = c.sections.slice(0, 7).map(function (k) {
      return '<button type="button" data-act="scroll" data-target="sec-' + k + '">' + k + '</button>';
    }).join('') + '<button type="button" data-act="view-all" data-label="' + esc(btn.textContent.trim()) + '">查看全部区块 →</button>';
    d.classList.add('show');
  }
  function filterDrawer(label) {
    var c = byNo(current);
    openDrawer('筛选 · ' + (label || '全部内容'),
      '<p>「' + esc(label || '全部内容') + '」在当前 Demo 中共命中 ' + c.sections.length + ' 个区块。点击跳转到对应位置。</p>' +
      '<div class="dc-list-modal" style="grid-template-columns:1fr">' + c.sections.map(function (k, i) {
        return '<button type="button" data-act="scroll" data-target="sec-' + k + '">' + pad(i + 1) + ' &nbsp; ' + k + '</button>';
      }).join('') + '</div>',
      '<span>' + esc(c.name) + '</span><button type="button" class="dc-primary" data-act="book">立即预约</button>');
  }

  function handleAct(btn) {
    var act = btn.dataset.act, c = byNo(current);
    switch (act) {
      case 'scroll': scrollToTarget(btn.dataset.target); break;
      case 'book': bookingModal(btn.dataset.doc ? { doc: btn.dataset.doc } : {}); break;
      case 'search': searchModal(nearestInput(btn)); break;
      case 'login': loginModal(); break;
      case 'login-mode': loginModal(btn.dataset.mode); break;
      case 'login-submit': closeModal(); toast(btn.dataset.mode === 'register' ? '账户已创建（交互示例）' : '登录成功（交互示例）'); break;
      case 'register': loginModal('register'); break;
      case 'nav-drop': navDrop(btn); break;
      case 'filter': filterDrawer(btn.dataset.label); break;
      case 'view-all': listDrawer(btn.dataset.label || '全部内容 · ' + c.name); break;
      case 'plan':
        openModal('套餐 · ' + btn.dataset.plan,
          '<p>已选择「' + esc(btn.dataset.plan) + '」。套餐包含检测项目、报告解读与随访提醒。</p>' +
          '<div class="dc-steps"><span class="on">选套餐</span><span>约采样</span><span>查报告</span></div>' +
          '<button type="button" class="dc-primary" data-act="book">继续预约</button>'); break;
      case 'slot':
        var slots = btn.parentNode.querySelectorAll('[data-act="slot"]');
        slots.forEach(function (s) { s.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true'); toast('已选时段 ' + btn.textContent.trim()); break;
      case 'carousel':
        var track = btn.closest('.d2-sec').querySelector('[data-carousel]');
        if (track) {
          if (Number(btn.dataset.dir) > 0) track.appendChild(track.firstElementChild);
          else track.insertBefore(track.lastElementChild, track.firstElementChild);
          toast(Number(btn.dataset.dir) > 0 ? '下一条评价' : '上一条评价');
        } break;
      case 'video': videoModal(); break;
      case 'video-play':
        toast('▶ 正在播放 3 分钟介绍（设计复刻占位）');
        var v = document.querySelector('#dcModal .dc-modal-body > div');
        if (v) v.innerHTML = '<div style="display:grid;place-items:center;height:100%;font-size:14px;letter-spacing:.08em">▶ NOW PLAYING · 00:00 / 03:00</div>';
        break;
      case 'cart': cartDrawer(); break;
      case 'cart-add':
        cart.push({ name: btn.dataset.name, price: btn.dataset.price });
        updateCartCount(); cartDrawer(); toast('已加入购物车 · ' + btn.dataset.name); break;
      case 'cart-remove': cart.splice(Number(btn.dataset.i), 1); updateCartCount(); cartDrawer(); toast('已移除'); break;
      case 'cart-checkout': closeDrawer(); toast(cart.length ? '已进入结算流程（交互示例）' : '购物车为空'); break;
      case 'live': window.open(c.url, '_blank', 'noopener,noreferrer'); toast('已打开线上演示 · ' + c.name); break;
      case 'close-modal': closeModal(); break;
      case 'close-drawer': closeDrawer(); break;
      case 'book-choice':
        booking[btn.dataset.field] = btn.dataset.value; renderBooking(); break;
      case 'book-slot': booking.slot = btn.dataset.value; renderBooking(); break;
      case 'book-prev': booking.step = Math.max(1, booking.step - 1); renderBooking(); break;
      case 'book-next':
        if (booking.step === 4 && !booking.phone) { toast('请先在第四步填写手机号'); }
        booking.step = Math.min(5, booking.step + 1); renderBooking(); break;
      case 'demo':
        setTab('demo'); selectDemo(Number(btn.dataset.no)); break;
      case 'demo-step': stepDemo(Number(btn.dataset.dir)); break;
      case 'tab': setTab(btn.dataset.name); break;
      case 'cmp-pick':
        var n = Number(btn.dataset.no), at = picked.indexOf(n);
        if (at >= 0) picked.splice(at, 1);
        else if (picked.length >= 4) { toast('最多并排对比 4 套，请先移除一套'); break; }
        else picked.push(n);
        buildCompare(); break;
      case 'cmp-clear': picked = []; buildCompare(); toast('已清空对比'); break;
      case 'cmp-all':
        var ci = document.getElementById('dcCmpSearch');
        if (ci) { ci.value = ''; filterCompare(''); } else buildCompare();
        toast('显示全部 ' + D.length + ' 套'); break;
      case 'code-tab': codeTab = btn.dataset.code; buildCode(); break;
      case 'copy-code': copyText(codeText(c, codeTab), '已复制 ' + codeTab + ' 源码'); break;
      case 'copy-standalone': copyText(standalone(byNo(Number(btn.dataset.no) || current)), '已复制整页 HTML，可直接保存为 .html'); break;
      case 'copy-text': copyText(renderSection(D[0], btn.dataset.copyKey), '已复制组件 ' + btn.dataset.copyKey + ' 的 HTML'); break;
      case 'open-raw': openRaw(); break;
      default: toast('交互已响应 · ' + act); listDrawer(act); break;
    }
  }
  function filterCompare(q) {
    q = (q || '').trim().toLowerCase();
    overlay.querySelectorAll('.dc-cmp-card').forEach(function (el) {
      el.hidden = q ? (el.dataset.text || '').indexOf(q) < 0 : false;
    });
  }

  /* ---------- 全局事件绑定 ---------- */
  document.addEventListener('click', function (e) {
    var openBtn = e.target.closest('[data-dc-open]');
    if (openBtn) { e.preventDefault(); open(Number(openBtn.dataset.dcOpen) || 1); return; }

    if (e.target.closest('#dcClose')) { close(); return; }
    if (e.target.closest('#dcOpenRaw')) { openRaw(); return; }
    if (e.target.closest('#dcCopyPage')) { copyText(standalone(byNo(current)), '已复制整页 HTML，可直接保存为 .html'); return; }

    var z = e.target.closest('.dc-zoom [data-zoom]');
    if (z) { setZoom(Number(z.dataset.zoom)); return; }

    var t = e.target.closest('.dc-tabs [data-tab]');
    if (t) { setTab(t.dataset.tab); return; }

    var g = e.target.closest('#dcRailFilter [data-group]');
    if (g) {
      group = g.dataset.group;
      overlay.querySelectorAll('#dcRailFilter button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.group === group)); });
      renderRail(); return;
    }

    var r = e.target.closest('#dcRailList [data-no]');
    if (r) { current = Number(r.dataset.no); setTab('demo'); selectDemo(current); return; }

    var veil = e.target.closest('#dcVeil');
    if (veil && e.target === veil) { closeModal(); return; }

    var a = e.target.closest('[data-act]');
    if (a) {
      if (!overlay.contains(a) && !document.getElementById('dcVeil').contains(a) && !document.getElementById('dcDrawer').contains(a)) return;
      e.preventDefault(); handleAct(a); return;
    }

    if (overlay.hidden) return;
    var d = document.getElementById('d2Drop');
    if (d && d.classList.contains('show') && !d.contains(e.target) && !e.target.closest('[data-act="nav-drop"]')) d.classList.remove('show');
  });

  document.addEventListener('input', function (e) {
    if (e.target === railSearch) { renderRail(); return; }
    if (e.target.id === 'dcLibSearch') {
      var q = e.target.value.trim().toLowerCase();
      overlay.querySelectorAll('.dc-lib-item').forEach(function (el) {
        el.hidden = q ? (el.dataset.text || '').indexOf(q) < 0 : false;
      });
      return;
    }
    if (e.target.id === 'dcCmpSearch') { filterCompare(e.target.value); return; }
    if (e.target.dataset && e.target.dataset.book) { booking[e.target.dataset.book] = e.target.value; return; }
  });
  document.addEventListener('change', function (e) {
    if (e.target.dataset && e.target.dataset.book) booking[e.target.dataset.book] = e.target.value;
  });
  document.addEventListener('submit', function (e) {
    if (e.target.closest('.dc-scope')) e.preventDefault();
  });
  document.addEventListener('toggle', function (e) {
    var d = e.target;
    if (d.tagName !== 'DETAILS' || !d.open || !d.closest('.d2-faq')) return;
    d.closest('.d2-faq').querySelectorAll('details').forEach(function (o) { if (o !== d) o.open = false; });
  }, true);

  document.addEventListener('keydown', function (e) {
    if (overlay.hidden) return;
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (e.key === 'Escape') {
      e.preventDefault();
      var veil = document.getElementById('dcVeil'), dr = document.getElementById('dcDrawer');
      if (veil && !veil.hidden) closeModal();
      else if (dr && !dr.hidden) closeDrawer();
      else { var drop = document.getElementById('d2Drop'); if (drop && drop.classList.contains('show')) drop.classList.remove('show'); else close(); }
      return;
    }
    if (typing) return;
    if (e.key === '/' && tab === 'demo' && railSearch) { e.preventDefault(); railSearch.focus(); return; }
    if (tab === 'demo' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault(); stepDemo(e.key === 'ArrowRight' ? 1 : -1); return;
    }
    if (e.key === 'Tab') {
      var tabs = overlay.querySelectorAll('.dc-tab');
      var idx = Array.prototype.indexOf.call(tabs, e.target);
      if (idx >= 0 && (e.shiftKey || e.key === 'Tab')) {
        var dir = e.shiftKey ? -1 : 1;
        if (idx + dir >= 0 && idx + dir < tabs.length) { e.preventDefault(); tabs[idx + dir].focus(); }
      }
    }
  });

  window.addEventListener('hashchange', function () {
    var m = /^#dc-(\d+)$/.exec(location.hash);
    if (m && !overlay.hidden) selectDemo(Number(m[1]), true);
  });

  /* ---------- 启动 ---------- */
  ensureChrome();
  buildRail(); renderRail(); buildLib(); buildTokens(); buildCompare();
  setTab('demo');
  setZoom(1);

  var initial = /^#dc-(\d+)$/.exec(location.hash);
  if (initial || /^#dc-browser$/.test(location.hash)) open(initial ? Number(initial[1]) : 1);

  window.DC_BROWSER = {
    data: D, open: open, close: close, select: selectDemo, tab: setTab,
    current: function () { return current; },
    config: function (n) { return byNo(n || current); },
    renderPage: function (n) { return renderPage(byNo(n || current)); },
    standalone: function (n) { return standalone(byNo(n || current)); },
    css: cssText, compare: buildCompare, openRaw: openRaw
  };
})();
