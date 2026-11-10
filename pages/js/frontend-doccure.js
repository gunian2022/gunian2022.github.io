/* ==========================================================================
   Doccure 18 Demo Browser — 自主实现的医疗站组件库
   数据驱动：18 份主题配置 + 一套组件工厂，组件同时用于 Demo 预览与组件库。
   约束：无外部依赖、无图片文件、无 CDN，file:// 直接可用。
   ========================================================================== */
(function () {
  'use strict';

  var uid = 0;
  function nextId() { uid += 1; return 'dcu' + uid; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- 线性图标（内联 SVG，不依赖字体图标） ---------- */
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
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14c1.5 1.8 5.5 1.8 7 0M9 9h.01M15 9h.01"/>'
  };
  function ic(name) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (PATHS[name] || PATHS.cross) + '</svg>'; }

  /* ---------- 插画：人物 / 物件（纯 SVG 绘制，不使用原站素材） ---------- */
  function personArt(c, kind) {
    var id = nextId();
    var coat = kind === 'scrub' ? c.p : '#ffffff';
    var inner = kind === 'scrub' ? c.p2 : '#dfe9f5';
    var skin = '#efbd98';
    var hair = kind === 'zen' ? '#2b2a31' : '#332f36';
    var body = '<path d="M46 380c0-88 44-124 114-124s114 36 114 124z" fill="' + coat + '"/>' +
      '<path d="M136 256l24 34 24-34-8-4h-32z" fill="' + inner + '"/>' +
      '<path d="M160 290v90" stroke="' + (kind === 'scrub' ? '#ffffff55' : '#e7eef6') + '" stroke-width="2"/>';
    var steth = kind === 'scrub' ? '' :
      '<path d="M126 262c-8 42 8 64 34 64s42-22 34-64" fill="none" stroke="#34495e" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="194" cy="316" r="9" fill="#34495e" stroke="#cbd5e1" stroke-width="3"/>';
    return '<svg viewBox="0 0 320 380" role="img" aria-label="医疗人物形象插画">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c.soft + '"/><stop offset="1" stop-color="' + c.p + '" stop-opacity=".26"/></linearGradient></defs>' +
      '<circle cx="160" cy="188" r="146" fill="url(#' + id + ')"/>' +
      '<circle cx="272" cy="66" r="16" fill="' + c.a + '" opacity=".55"/>' +
      '<circle cx="48" cy="112" r="9" fill="' + c.p + '" opacity=".45"/>' +
      '<path d="M44 330c40-22 76-22 116 0" fill="none" stroke="' + c.p + '" stroke-width="2" opacity=".25"/>' +
      body +
      '<rect x="146" y="222" width="28" height="42" rx="13" fill="' + skin + '"/>' +
      '<ellipse cx="160" cy="176" rx="52" ry="59" fill="' + skin + '"/>' +
      '<path d="M108 168c0-48 22-64 52-64 32 0 52 18 52 62-8-24-30-30-52-28-24 2-44 8-52 30z" fill="' + hair + '"/>' +
      '<ellipse cx="140" cy="180" rx="3.4" ry="4" fill="#2b3543"/><ellipse cx="180" cy="180" rx="3.4" ry="4" fill="#2b3543"/>' +
      '<path d="M148 202c7 6 17 6 24 0" fill="none" stroke="#b9705c" stroke-width="3" stroke-linecap="round"/>' +
      steth +
      '<circle cx="234" cy="252" r="26" fill="#fff" opacity=".92"/>' +
      '<g transform="translate(220,238)" color="' + c.p + '">' + ic(c.icon || 'cross').replace('<svg ', '<svg width="28" height="28" ') + '</g>' +
      '</svg>';
  }
  function objectArt(c, kind) {
    var id = nextId();
    return '<svg viewBox="0 0 320 380" role="img" aria-label="医疗主题插画">' +
      '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="' + c.soft + '"/></radialGradient></defs>' +
      '<circle cx="160" cy="186" r="140" fill="url(#' + id + ')"/>' +
      '<circle cx="160" cy="186" r="112" fill="none" stroke="' + c.p + '" stroke-width="1.5" opacity=".25"/>' +
      '<circle cx="160" cy="186" r="88" fill="' + c.p + '" opacity=".08"/>' +
      '<g transform="translate(96,122)" color="' + c.p + '">' + ic(kind || 'cross').replace('<svg ', '<svg width="128" height="128" stroke-width="1.1" ') + '</g>' +
      '<circle cx="262" cy="88" r="20" fill="' + c.a + '" opacity=".7"/>' +
      '<circle cx="58" cy="284" r="12" fill="' + c.p + '" opacity=".45"/>' +
      '<path d="M36 186h36M248 186h36M160 26v30M160 316v30" stroke="' + c.p + '" stroke-width="2" opacity=".28" stroke-linecap="round"/>' +
      '</svg>';
  }
  function heroArt(c) {
    if (c.object) return objectArt(c, c.object);
    return personArt(c, c.art || 'doctor');
  }

  /* ---------- 18 套 Demo 配置 ----------
     p 主色 / p2 深色 / a 点缀 / soft 浅底 / line 描边 / radius 圆角
     hero 构图 / art 人物形态 / object 物件插画 / sections 区块编排
     区块顺序参考各 demo 的真实 section 序列，配色与文案为自主实现。 */
  var D = [
    { no:1, key:'general', name:'General Home', tag:'Clean and Modern', cn:'综合医疗', group:'general',
      p:'#2c7cf6', p2:'#123b76', a:'#25c9a8', soft:'#eef6ff', line:'#e2ebf7', radius:'14px', bg:'#ffffff', ink:'#152a45', muted:'#71819a',
      hero:'split', art:'doctor', icon:'steth', search:true, quick:true,
      h1:'Discover Health: Find Your <em>Trusted Doctors</em> Today',
      lede:'按科室、地点与时间快速匹配医生，在线预约、视频问诊、报告查询一站完成。',
      sections:['specialities','doctors','services','reasons','cta','testimonials','faq','app','articles'] },

    { no:2, key:'general-2', name:'General Home 2', tag:'Premium & Polished', cn:'综合医疗 · 进阶版', group:'general',
      p:'#1554b4', p2:'#0d2d5e', a:'#f2b134', soft:'#eef4fc', line:'#dfe8f4', radius:'10px', bg:'#ffffff', ink:'#14243b', muted:'#6b7a8c',
      hero:'card', art:'scrub', icon:'cross', search:true,
      h1:'Consult the <em>Best Doctors</em> Near Your Location',
      lede:'覆盖 30+ 专科、2,000+ 认证医师，按距离与可约时段即时筛选。',
      sections:['brands','services','about','specialities','doctors','steps','testimonials','app','articles','cta'] },

    { no:3, key:'dental', name:'Dental Home', tag:'Trendy & Inspiring', cn:'牙科', group:'specialty',
      p:'#0f9c9c', p2:'#0b4f55', a:'#a8e063', soft:'#e9f8f7', line:'#d8eeec', radius:'18px', bg:'#ffffff', ink:'#123b3e', muted:'#6c8a8b',
      hero:'split', art:'doctor', object:'tooth', search:false,
      h1:'We Take Care of <em>Your Smile</em>',
      lede:'从洁牙、正畸到种植，温和而专业的全周期口腔护理。',
      sections:['categories','about','reasons','doctors','stats','testimonials','articles','faq'] },

    { no:4, key:'pediatrics', name:'Pediatrics', tag:'Premium & Powerful', cn:'儿科', group:'specialty',
      p:'#0e6f6a', p2:'#0a4847', a:'#d4ee35', soft:'#eaf6f2', line:'#d5e9e2', radius:'16px', bg:'#ffffff', ink:'#123b39', muted:'#6f8d86',
      hero:'solid', art:'scrub', icon:'baby', search:false,
      h1:'A Safe Care for your <u>Children\'s Health</u>',
      lede:'为婴幼儿、儿童与青少年提供有温度的儿科咨询与成长评估。',
      sections:['services','stats','about','specialities','doctors','testimonials','faq','articles','brands'] },

    { no:5, key:'ent', name:'ENT', tag:'Bold & Beautiful', cn:'耳鼻喉科', group:'specialty',
      p:'#3b4fb5', p2:'#1c2668', a:'#ff9f6b', soft:'#eef0fd', line:'#e0e4f5', radius:'12px', bg:'#ffffff', ink:'#1b2352', muted:'#767fa8',
      hero:'card', art:'doctor', object:'ear', search:true,
      h1:'Expert ENT Care for <em>Ear, Nose &amp; Throat</em> Health',
      lede:'听力评估、过敏诊疗、鼻窦与咽喉专科，清晰解释每一步。',
      sections:['reasons','services','about','doctors','testimonials','timeline','stats','articles','video','cta'] },

    { no:6, key:'veterinary', name:'Veterinary', tag:'Neat & Modern', cn:'宠物医疗', group:'specialty',
      p:'#4c9a58', p2:'#245632', a:'#f5c451', soft:'#f0f7ec', line:'#dfead6', radius:'18px', bg:'#ffffff', ink:'#223a26', muted:'#758b72',
      hero:'split', art:'scrub', object:'paw', search:false,
      h1:'Your Pet\'s Health, <em>Our Top Priority</em>',
      lede:'疫苗、体检、急诊与术后护理，给每一位家庭成员细致照护。',
      sections:['about','services','doctors','reasons','testimonials','faq','articles','cta'] },

    { no:7, key:'cardiology', name:'Cardiology', tag:'Stylish & Sleek', cn:'心脏中心', group:'specialty',
      p:'#2554e8', p2:'#122a86', a:'#ff5a6e', soft:'#eaf0ff', line:'#dde5fb', radius:'8px', bg:'#ffffff', ink:'#131c46', muted:'#7681a8',
      hero:'center', object:'heart', search:false,
      h1:'Redefining Modern <em>Cardiac Treatment</em>',
      lede:'专家心内科团队、先进影像与快速报告，把复杂问题讲清楚。',
      sections:['steps','services','about','doctors','testimonials','form','articles'] },

    { no:8, key:'eye-care', name:'Eye Care', tag:'Fresh & Polished', cn:'眼科', group:'specialty',
      p:'#0aa5c9', p2:'#075b75', a:'#ffc857', soft:'#eaf8fb', line:'#d8eef4', radius:'16px', bg:'#ffffff', ink:'#123845', muted:'#6e8e99',
      hero:'split', art:'doctor', object:'eye', search:true,
      h1:'See the World <em>More Clearly</em>',
      lede:'视光检查、近视防控与白内障手术，长期随访看得见的改变。',
      sections:['services','about','doctors','timeline','cta','video','faq','articles'] },

    { no:9, key:'homecare', name:'Homecare', tag:'Smooth & Stunning', cn:'居家护理', group:'specialty',
      p:'#e07a34', p2:'#8a4218', a:'#3ba58b', soft:'#fdf3e9', line:'#f0e2d2', radius:'20px', bg:'#ffffff', ink:'#3b2a20', muted:'#8d7b6c',
      hero:'card', art:'scrub', icon:'home', search:false,
      h1:'Professional Care, <em>Right at Home</em>',
      lede:'上门护理、康复陪护与慢病随访，把医院的照护带回家。',
      sections:['services','about','brands','doctors','timeline','reasons','testimonials','cta','articles'] },

    { no:10, key:'fertility', name:'Fertility', tag:'Crisp & Minimal', cn:'生殖医学', group:'specialty',
      p:'#d96f96', p2:'#7d3358', a:'#8fc7a5', soft:'#fdf0f5', line:'#f3dfe8', radius:'22px', bg:'#ffffff', ink:'#3f2233', muted:'#98788a',
      hero:'split', art:'doctor', icon:'heart', search:false,
      h1:'Your Journey to <em>Parenthood</em> Begins Here',
      lede:'以循证方案与私密陪伴，走过备孕、检查与治疗的每一步。',
      sections:['about','brands','steps','services','reasons','doctors','testimonials','articles'] },

    { no:11, key:'surgery', name:'Surgery', tag:'Clean & Captivating', cn:'外科中心', group:'specialty',
      p:'#13748c', p2:'#084658', a:'#f0a94c', soft:'#eaf5f8', line:'#d7e9ee', radius:'10px', bg:'#ffffff', ink:'#123846', muted:'#718c96',
      hero:'solid', art:'scrub', icon:'shield', search:false,
      h1:'Precision Surgery, <u>Gentle Recovery</u>',
      lede:'微创手术、日间病房与结构化康复计划，安全边界写在前头。',
      sections:['about','services','doctors','steps','testimonials','reasons','articles'] },

    { no:12, key:'laboratory', name:'Laboratory', tag:'Modern and Aesthetic', cn:'医学检验', group:'specialty',
      p:'#6b46e5', p2:'#332075', a:'#37cfb0', soft:'#f1edff', line:'#e4dcfa', radius:'12px', bg:'#ffffff', ink:'#231a4a', muted:'#7c72a0',
      hero:'split', object:'flask', search:true,
      h1:'Accurate Lab Results <em>Delivered to Your Door</em>',
      lede:'上门采样、 Certified 实验室检测，报告在线可查、可解读。',
      sections:['plans','services','steps','categories','about','doctors','cta','testimonials','articles'] },

    { no:13, key:'pharmacy', name:'Pharmacy', tag:'Trendy & Inspiring', cn:'线上药房', group:'commerce',
      p:'#2f6bff', p2:'#16307f', a:'#00bfa5', soft:'#eaf1ff', line:'#dde6fb', radius:'14px', bg:'#ffffff', ink:'#16224a', muted:'#7682a4',
      hero:'shop', art:'scrub', icon:'pill', search:false,
      h1:'Your Trusted <em>Online Pharmacy</em>',
      lede:'正品药械、处方上传、按健康关切选购，配送进度全程可追踪。',
      sections:['categories','products','deals','marquee','brands','steps','testimonials','app','articles','cta'] },

    { no:14, key:'dermatology', name:'Dermatology', tag:'Modern and Aesthetic', cn:'皮肤科', group:'specialty',
      p:'#c9736a', p2:'#6d332f', a:'#e7c98f', soft:'#fbf1ec', line:'#f0e0d8', radius:'20px', bg:'#ffffff', ink:'#3d2723', muted:'#967b73',
      hero:'split', art:'doctor', object:'skin', search:false,
      h1:'Skin that <em>Glows With Confidence</em>',
      lede:'痤疮、敏感肌、色素与抗衰，基于皮肤评估给出可执行的方案。',
      sections:['services','about','specialities','steps','deals','doctors','testimonials','faq','articles'] },

    { no:15, key:'mental-health', name:'Mental Health', tag:'Trendy & Inspiring', cn:'心理健康', group:'wellness',
      p:'#1d4d3a', p2:'#0e2a20', a:'#b6ea4b', soft:'#eef5e9', line:'#dfe9d6', radius:'18px', bg:'#ffffff', ink:'#1a3126', muted:'#718575',
      hero:'dark', art:'zen', icon:'brain', search:false,
      h1:'Your Journey to <em>Mental Wellness</em>',
      lede:'循证心理咨询与团体支持，与理解你的专业人士一起慢慢来。',
      sections:['brands','about','reasons','stats','doctors','testimonials','steps','faq','articles'] },

    { no:16, key:'nutrition', name:'Nutrition', tag:'Bold & Beautiful', cn:'营养管理', group:'wellness',
      p:'#1e5c3a', p2:'#0d3320', a:'#d8f05a', soft:'#edf6e7', line:'#dcead1', radius:'16px', bg:'#ffffff', ink:'#183524', muted:'#6f8771',
      hero:'solid', art:'zen', object:'apple', search:false,
      h1:'Nourish Your Body, <u>Transform Your Life</u>',
      lede:'营养评估、饮食计划与随访调整，让改变可以长期坚持。',
      sections:['about','reasons','services','doctors','testimonials','articles'] },

    { no:17, key:'wellness', name:'Wellness', tag:'Premium & Powerful', cn:'整体健康', group:'wellness',
      p:'#6b3df5', p2:'#341b8c', a:'#43d6c4', soft:'#f1edff', line:'#e3dbfb', radius:'20px', bg:'#ffffff', ink:'#241a4d', muted:'#7e75a3',
      hero:'center', object:'yoga', search:false,
      h1:'Discover Your Path to <em>Holistic Wellness</em>',
      lede:'睡眠、压力、运动与代谢，把分散的健康数据连成一张图。',
      sections:['about','services','stats','reasons','timeline','doctors','testimonials','faq','articles'] },

    { no:18, key:'physiotherapy', name:'Physiotherapy', tag:'Modern and Aesthetic', cn:'物理治疗', group:'wellness',
      p:'#7a3ff2', p2:'#3a1b86', a:'#25c6d8', soft:'#f0ebff', line:'#e2d9fa', radius:'18px', bg:'#ffffff', ink:'#241a4d', muted:'#7d75a2',
      hero:'split', art:'scrub', object:'bone', search:false,
      h1:'Recover Your <em>Precious Movement</em>',
      lede:'运动损伤、术后康复与姿势矫正，用可量化的进度回到日常。',
      sections:['reasons','services','about','steps','cta','doctors','testimonials','faq','articles'] }
  ];

  var GROUPS = [
    { key:'all', label:'全部 18' },
    { key:'general', label:'综合门户' },
    { key:'specialty', label:'专科诊所' },
    { key:'commerce', label:'医药电商' },
    { key:'wellness', label:'健康生活' }
  ];

  /* ---------- 组件工厂 ---------- */
  function vars(c) {
    return '--dc-primary:' + c.p + ';--dc-primary-2:' + c.p2 + ';--dc-accent:' + c.a +
      ';--dc-bg:' + c.bg + ';--dc-soft:' + c.soft + ';--dc-ink:' + c.ink +
      ';--dc-muted:' + c.muted + ';--dc-line:' + c.line + ';--dc-radius:' + c.radius;
  }
  function sec(cls, inner) { return '<section class="dc-sec ' + (cls || '') + '"><div class="dc-wrap">' + inner + '</div></section>'; }
  function head(c, kicker, title, desc) {
    return '<div class="dc-sec-head"><span class="dc-kicker">' + kicker + '</span><h2 class="dc-h2">' + title + '</h2><p class="dc-sec-desc">' + desc + '</p></div>';
  }
  function cards(list, fn) { return '<div class="dc-grid g' + (list.length > 4 ? 4 : list.length) + '">' + list.map(fn).join('') + '</div>'; }
  function more(c) { return '<div class="dc-sec-more"><button type="button" class="dc-btn outline" data-dc-toast="查看全部内容">View All ' + ic('arrow').replace('<svg ', '<svg width="14" height="14" ') + '</button></div>'; }

  var SPECS = [
    ['heart','Cardiology / 心内科','124 Doctors'], ['bone','Orthopaedics / 骨科','86 Doctors'],
    ['brain','Neurology / 神经科','73 Doctors'], ['baby','Pediatrics / 儿科','112 Doctors'],
    ['smile','Psychiatry / 心理科','64 Doctors'], ['droplet','Endocrinology / 内分泌','58 Doctors'],
    ['leaf','Pulmonology / 呼吸科','47 Doctors'], ['flask','Urology / 泌尿科','41 Doctors']
  ];
  var DOCS = [
    ['Dr. Michelle Brown','Gynaecologist · 12+ Yrs','$350','★ 4.9'],
    ['Dr. Nicholas Tello','Ophthalmologist · 9 Yrs','$400','★ 4.8'],
    ['Dr. Harold Bryant','Orthopaedic · 15 Yrs','$500','★ 5.0'],
    ['Dr. Sandra Jones','Paediatrician · 8 Yrs','$550','★ 4.9']
  ];
  var SVCS = [
    ['steth','在线问诊','随时随地与认证医生视频沟通，处方与随访在线完成。'],
    ['calendar','预约挂号','按科室、医生、时段精确筛选，改期与提醒自动同步。'],
    ['lab','检验检测','上门采样、报告在线解读，历史结果长期归档可比对。'],
    ['shield','健康管理','慢病计划、用药提醒与健康档案，数据由你掌控。']
  ];
  var STEPS = [['01','选择科室','按症状或专科定位合适的服务'],['02','挑选医生','查看资质、评价与可约时段'],['03','确认时间','选择到院或视频，完成支付'],['04','就诊随访','报告、处方与复诊提醒集中管理']];
  var FAQS = [
    ['如何修改或取消已预约的时间？','进入「我的预约」，在就诊前 4 小时可自助改期或取消，费用原路退回。'],
    ['视频问诊需要提前准备什么？','建议准备好既往病历、检查报告与正在服用的药品清单，网络环境保持畅通。'],
    ['检验报告多久可以查询？','常规项目 24 小时内出具，特殊项目以采样时提示为准，报告上线后会推送通知。'],
    ['是否支持医保或商业保险结算？','支持主流商业保险直付与自费结算，具体覆盖范围可在预约页查看。']
  ];
  var ARTICLES = [
    ['leaf','HEALTH · 6 MIN','换季过敏高发，呼吸道该如何科学防护','从环境控制到用药时机，给出可执行的日常清单。'],
    ['heart','CARDIO · 8 MIN','读懂体检报告里的心血管指标','把数字翻译成风险分层，而不是一堆阈值。'],
    ['brain','WELLNESS · 5 MIN','睡不好的时候，身体究竟发生了什么','睡眠节律、压力激素与可验证的改善方法。']
  ];

  var C = {
    topbar: { title:'顶部信息条 Topbar', note:'联系方式、营业时间、语言切换，深色细条。', render:function (c) {
      return '<div class="dc-topbar"><div class="dc-wrap"><span>' + ic('phone').replace('<svg ', '<svg width="12" height="12" ') + ' hello@clinic.example &nbsp;·&nbsp; +1 800 123 4567</span><span><i></i> Mon – Fri 08:30 – 18:30 &nbsp;|&nbsp; EN / 中文 &nbsp;|&nbsp; USD</span></div></div>';
    } },
    shopbar: { title:'电商搜索栏 Shop Bar', note:'药房类首页专用：分类下拉 + 商品搜索 + 购物车/账户。', render:function (c) {
      return '<div class="dc-shopbar"><div class="dc-wrap"><div class="dc-logo"><b>D</b>DOCCURE<small>ONLINE PHARMACY</small></div>' +
        '<div class="dc-shop-search"><span>All Categories ▾</span><input type="search" placeholder="搜索药品、保健品、器械" aria-label="搜索商品"><button type="button" aria-label="搜索">' + ic('search').replace('<svg ', '<svg width="16" height="16" ') + '</button></div>' +
        '<div class="dc-nav-icons">' + ic('pin').replace('<svg ', '<svg width="17" height="17" ') + ic('cart').replace('<svg ', '<svg width="17" height="17" ') + ic('user').replace('<svg ', '<svg width="17" height="17" ') + '</div></div></div>';
    } },
    nav: { title:'主导航 Navbar', note:'Logo + 多级菜单 + 搜索/登录/预约按钮，可切换浅色或深色外壳。', render:function (c) {
      return '<nav class="dc-nav"><div class="dc-wrap"><span class="dc-logo"><b>D</b><span>DOCCURE<small>' + esc(c.name.toUpperCase()) + '</small></span></span>' +
        '<div class="dc-menu"><span>Home</span><span>Doctors</span><span>Patients</span><span>Pharmacy</span><span>Pages</span><span>Blog</span></div>' +
        '<div class="dc-nav-icons">' + ic('search').replace('<svg ', '<svg width="17" height="17" ') + '</div>' +
        '<button type="button" class="dc-nav-cta ghost" data-dc-toast="登录面板">Login</button>' +
        '<button type="button" class="dc-nav-cta" data-dc-toast="预约流程已打开">' + ic('calendar').replace('<svg ', '<svg width="14" height="14" ') + ' Book Appointment</button></div></nav>';
    } },
    searchbar: { title:'搜索/预约条 Search Bar', note:'三段式表单：关键词、位置、类型，圆角胶囊容器。', render:function (c) {
      return '<div class="dc-searchbar"><div class="dc-field">' + ic('search') + '<label><small>关键词</small><input type="search" placeholder="医生、专科或症状"></label></div>' +
        '<div class="dc-field">' + ic('pin') + '<label><small>位置</small><select><option>深圳市 · 南山区</option><option>广州市 · 天河区</option></select></label></div>' +
        '<div class="dc-field">' + ic('steth') + '<label><small>类型</small><select><option>全部科室</option><option>心内科</option><option>儿科</option></select></label></div>' +
        '<button type="button" class="dc-search-btn" data-dc-toast="正在匹配医生…">Search</button></div>';
    } },
    hero: { title:'首屏 Hero（6 种构图）', note:'split / solid / center / dark / shop / card，由主题配置切换，插画为内联 SVG。', render:function (c) {
      var badges = '<div class="dc-hero-badge a"><b>' + ic('calendar') + '</b><span>Appointment<small>今日可约 24 位</small></span></div>' +
        '<div class="dc-hero-badge b"><b>' + ic('star') + '</b><span>4.9 / 5<small>5k+ 真实评价</small></span></div>';
      var copy = '<div class="dc-hero-copy"><p class="dc-eyebrow">' + esc(c.tag) + ' · ' + esc(c.cn) + '</p>' +
        '<h1 class="dc-h1">' + c.h1 + '</h1><p class="dc-lede">' + c.lede + '</p>' +
        '<div class="dc-hero-actions"><button type="button" class="dc-btn" data-dc-toast="预约流程已打开">Book Appointment ' + ic('arrow').replace('<svg ', '<svg width="15" height="15" ') + '</button>' +
        '<button type="button" class="dc-btn outline" data-dc-toast="了解更多">Learn More</button></div>' +
        (c.search ? C.searchbar.render(c) : '<div class="dc-hero-trust"><span class="dc-avatar-stack"><i></i><i></i><i></i><i></i></span><span class="dc-stars">★★★★★</span> 5k+ Appointments · Trusted by families</div>') +
        '</div>';
      var art = '<div class="dc-hero-art">' + heroArt(c) + (c.hero !== 'center' && c.hero !== 'shop' ? badges : '') + '</div>';
      return '<div class="dc-hero hero-' + c.hero + '"><div class="dc-wrap"><div class="dc-hero-inner">' + copy + art + '</div></div></div>';
    } },
    quicklinks: { title:'快捷入口 Quick Links', note:'七宫格图标入口，负 margin 浮出首屏，形成层叠感。', render:function (c) {
      var items = [['calendar','Book Appointment'],['user','Talk to Doctors'],['home','Hospitals'],['cross','Healthcare'],['pill','Medicine'],['flask','Lab Testing'],['shield','Home Care']];
      return '<div class="dc-wrap" style="position:relative;z-index:5"><div class="dc-quick">' + items.map(function (it) {
        return '<div class="dc-quick-item"><span class="dc-ico">' + ic(it[0]) + '</span><b>' + it[1] + '</b></div>';
      }).join('') + '</div></div>';
    } },
    specialities: { title:'科室卡 Specialities', note:'图片位 + 科室名 + 医生数，可横向轮播。', render:function (c) {
      return sec('', head(c, 'Top Specialities', 'Highlighting the <em>Care &amp; Support</em>', '覆盖常见与专科领域，按症状找到对的人。') +
        '<div class="dc-grid g4">' + SPECS.slice(0, 4).concat(SPECS.slice(4, 8)).map(function (s) {
          return '<article class="dc-card dc-spec-card"><div class="dc-spec-art">' + ic(s[0]) + '</div><b>' + s[1] + '</b><small>' + s[2] + '</small></article>';
        }).join('') + '</div>' + more(c));
    } },
    categories: { title:'分类色块 Categories', note:'低饱和底色 + 器官图标，药房与牙科版常用。', render:function (c) {
      var arr = [['heart','心脏呵护','#e8f5ee'],['tooth','口腔护理','#eef0fd'],['bone','骨骼关节','#fdf1e8'],['baby','母婴儿童','#fdeef2'],['eye','眼部健康','#e9f7fa'],['leaf','呼吸免疫','#f2f7e9']];
      return sec('tint', head(c, 'Shop by Concern', '按 <em>健康关切</em> 浏览', '从症状出发，比按药名找更省心。') +
        '<div class="dc-grid g3">' + arr.map(function (a) {
          return '<button type="button" class="dc-cat-card" style="background:' + a[2] + '" data-dc-toast="已筛选：' + a[1] + '"><span style="color:' + c.p + ';display:block">' + ic(a[0]) + '</span><b>' + a[1] + '</b></button>';
        }).join('') + '</div>');
    } },
    doctors: { title:'医生卡 Doctor Card', note:'照片位、评分、专科、咨询费与预约按钮。', render:function (c) {
      return sec('', head(c, 'Featured Doctors', 'Our <em>Highlighted Doctors</em>', '资质、评价与费用都公开，选择更踏实。') +
        '<div class="dc-grid g4">' + DOCS.map(function (d, i) {
          return '<article class="dc-card dc-doc-card"><div class="dc-doc-photo"><span class="dc-chip">● Available</span><span class="dc-doc-rating">' + d[3] + '</span>' +
            personArt(c, i % 2 ? 'scrub' : 'doctor').replace('<svg ', '<svg style="height:150px" ') + '</div>' +
            '<div class="dc-doc-body"><h4>' + d[0] + '</h4><p>' + d[1] + '</p><div class="dc-doc-foot"><span><small>Consultation Fee</small><strong>' + d[2] + '</strong></span><button type="button" class="dc-mini-btn" data-dc-toast="已选择 ' + d[0] + '">Book Now</button></div></div></article>';
        }).join('') + '</div>' + more(c));
    } },
    services: { title:'服务卡 Services', note:'图标 + 标题 + 说明 + 文字链接，四列或三列网格。', render:function (c) {
      return sec('tint', head(c, 'What We Offer', 'Care built around <em>your needs</em>', '把复杂的就医流程拆成几个明确的动作。') +
        '<div class="dc-grid g4">' + SVCS.map(function (s) {
          return '<article class="dc-svc-card"><span class="dc-ico">' + ic(s[0]) + '</span><h4>' + s[1] + '</h4><p>' + s[2] + '</p><span class="dc-link">Read More →</span></article>';
        }).join('') + '</div>');
    } },
    reasons: { title:'优势清单 Why Choose Us', note:'左图右文 + 勾选清单，用于建立信任。', render:function (c) {
      return sec('', '<div class="dc-about"><div class="dc-about-art">' + objectArt(c, c.object || 'shield') + '</div><div>' +
        '<span class="dc-kicker">Why Choose Us</span><h2 class="dc-h2">专业之外，<em>把过程讲清楚</em></h2>' +
        '<p class="dc-sec-desc">我们把资质、费用、流程与随访节点都放在明面上，减少信息不对称。</p>' +
        '<ul class="dc-list-check"><li><i>✓</i>认证医师与可核验的执业信息</li><li><i>✓</i>明码标价，预约前即可看到费用</li><li><i>✓</i>报告与处方长期归档，随时调阅</li><li><i>✓</i>复诊提醒与随访计划自动同步</li></ul>' +
        '<div style="margin-top:22px"><button type="button" class="dc-btn" data-dc-toast="了解更多">Explore Services</button></div></div></div>');
    } },
    steps: { title:'流程步骤 How It Works', note:'编号 01–04 的四步流程，卡片等宽。', render:function (c) {
      return sec('tint', head(c, 'Simple Process', 'Four steps to <em>better care</em>', '从找到医生到完成随访，路径始终是线性的。') +
        '<div class="dc-grid g4">' + STEPS.map(function (s) {
          return '<article class="dc-step"><div class="dc-step-no">' + s[0] + '</div><h4>' + s[1] + '</h4><p>' + s[2] + '</p></article>';
        }).join('') + '</div>');
    } },
    stats: { title:'数字统计 Counters', note:'大号数字 + 说明文字，四列并排。', render:function (c) {
      var s = [['95%','满意度'],['5K+','认证医师'],['40+','专科覆盖'],['24/7','在线支持']];
      return sec('', '<div class="dc-grid g4">' + s.map(function (x) { return '<div class="dc-stat"><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>');
    } },
    about: { title:'图文介绍 About', note:'左侧插画、右侧标题与段落，可加播放按钮变体。', render:function (c) {
      return sec('', '<div class="dc-about"><div class="dc-about-art">' + personArt(c, 'scrub') + '</div><div>' +
        '<span class="dc-kicker">About Us</span><h2 class="dc-h2">十余年，只做一件 <em>确定的事</em></h2>' +
        '<p class="dc-sec-desc">从预约到随访，我们把每一个环节做成可追踪、可解释的服务，让患者与医生都能把注意力放回诊疗本身。</p>' +
        '<ul class="dc-list-check"><li><i>✓</i>跨院区档案互通</li><li><i>✓</i>诊疗节点主动提醒</li><li><i>✓</i>隐私数据分级授权</li></ul></div></div>');
    } },
    testimonials: { title:'患者评价 Testimonials', note:'星级 + 引文 + 头像位，可轮播。', render:function (c) {
      var q = [['"预约、就诊、拿报告都在一个地方，流程比想象中顺畅。"','林女士','内科随访'],['"医生把指标解释得很清楚，复诊时间也提前帮我排好了。"','陈先生','心内科'],['"视频问诊后处方直接送到家，对上班族太友好。"','王女士','线上问诊']];
      return sec('tint', head(c, 'Patient Stories', 'Trusted by <em>thousands</em>', '真实反馈，来自完成就诊后的匿名评价。') +
        '<div class="dc-grid g3">' + q.map(function (x) {
          return '<article class="dc-quote-card"><div class="dc-stars">★★★★★</div><p>' + x[0] + '</p><div class="dc-quote-person"><i></i><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></div></article>';
        }).join('') + '</div>');
    } },
    faq: { title:'常见问题 FAQ', note:'原生 details/summary 折叠，无需 JS。', render:function (c) {
      return sec('', head(c, 'FAQ', 'Questions, <em>answered clearly</em>', '还有疑问？可以直接联系在线客服。') +
        '<div class="dc-faq">' + FAQS.map(function (f, i) {
          return '<details class="dc-faq-item"' + (i === 0 ? ' open' : '') + '><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>';
        }).join('') + '</div>');
    } },
    articles: { title:'文章卡 Blog / Articles', note:'封面位 + 分类标签 + 标题 + 摘要。', render:function (c) {
      return sec('tint', head(c, 'Health Blog', 'Notes for <em>better living</em>', '由临床团队审校，尽量写得能直接照着做。') +
        '<div class="dc-grid g3">' + ARTICLES.map(function (a) {
          return '<article class="dc-article-card"><div class="dc-article-art"><span class="dc-chip">' + a[1] + '</span>' + ic(a[0]) + '</div><div class="dc-article-body"><small>2026 · CLINICAL TEAM</small><h4>' + a[2] + '</h4><p style="font-size:11px;line-height:1.7;color:var(--dc-muted);margin:0">' + a[3] + '</p></div></article>';
        }).join('') + '</div>');
    } },
    app: { title:'App 下载 CTA', note:'手机模型 + 双应用商店按钮，双栏布局。', render:function (c) {
      return sec('', '<div class="dc-app-cta" style="padding:36px;border-radius:var(--dc-radius)"><div style="text-align:center"><div class="dc-app-phone"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>' +
        '<div><span class="dc-kicker">Mobile App</span><h2 class="dc-h2">把健康档案 <em>装进口袋</em></h2><p class="dc-sec-desc">预约、报告、用药提醒与随访计划，随时同步。</p>' +
        '<span class="dc-store"> App Store</span><span class="dc-store"> Google Play</span></div></div>');
    } },
    cta: { title:'深色预约 CTA', note:'深色块 + 标题 + 主按钮，通常放在页面中后段。', render:function (c) {
      return sec('', '<div class="dc-cta-dark"><div><h3>现在就为健康留出时间</h3><p>选择科室与时段，剩下的交给我们。</p></div>' +
        '<button type="button" class="dc-btn light" data-dc-toast="预约流程已打开">Book Appointment ' + ic('arrow').replace('<svg ', '<svg width="15" height="15" ') + '</button></div>');
    } },
    brands: { title:'合作品牌 Brands', note:'低透明度字标横排，用于信任背书。', render:function (c) {
      return sec('tight', '<div class="dc-brands"><span>✚ NovaCare</span><span>✚ Apex Health</span><span>✚ PrimeLife</span><span>✚ ClearSound</span><span>✚ Airway</span><span>✚ CureKey</span></div>');
    } },
    plans: { title:'套餐价格 Pricing', note:'三档套餐，中间档高亮，含功能清单。', render:function (c) {
      var p = [['基础体检','¥ 299','/ 次','常规项目 12 项','报告在线查询','—'],['深度筛查','¥ 899','/ 次','常规 + 影像 28 项','医师一对一解读','优先采样',true],['年度管理','¥ 2,480','/ 年','全年 4 次检测','专属健康顾问','随访计划']];
      return sec('tint', head(c, 'Plans', '选择一个 <em>合适的起点</em>', '所有套餐均可在预约前查看完整项目清单。') +
        '<div class="dc-grid g3">' + p.map(function (x) {
          return '<article class="dc-plan' + (x[6] ? ' hot' : '') + '"><small>' + x[0] + '</small><b>' + x[1] + '<span> ' + x[2] + '</span></b>' +
            '<ul><li>✓ ' + x[3] + '</li><li>✓ ' + x[4] + '</li><li>✓ ' + x[5] + '</li></ul>' +
            '<button type="button" class="dc-btn" style="width:100%;justify-content:center" data-dc-toast="已选择 ' + x[0] + '">Choose Plan</button></article>';
        }).join('') + '</div>');
    } },
    products: { title:'商品卡 Products', note:'药房首页的商品网格：图位、名称、规格与价格。', render:function (c) {
      var p = [['pill','复合维生素','60 片 / 瓶','¥ 89'],['droplet','医用消毒液','500 ml','¥ 39'],['shield','一次性口罩','50 只装','¥ 49'],['leaf','益生菌粉','30 袋','¥ 129']];
      return sec('', head(c, "Today's Deals", '为你挑选的 <em>常备好物</em>', '正品渠道，批次与效期均可查询。') +
        '<div class="dc-grid g4">' + p.map(function (x) {
          return '<article class="dc-product-card"><div class="dc-product-art">' + ic(x[0]) + '</div><b>' + x[1] + '</b><small>' + x[2] + '</small><strong>' + x[3] + '</strong>' +
            '<button type="button" class="dc-mini-btn" style="width:100%" data-dc-toast="已加入购物车">Add to Cart</button></article>';
        }).join('') + '</div>');
    } },
    deals: { title:'促销横条 Offers', note:'限时权益条，双色叠层 + 圆角标签。', render:function (c) {
      return sec('tight', '<div style="background:' + c.p + ';color:#fff;border-radius:var(--dc-radius);padding:20px 26px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">' +
        '<div><b style="font-size:17px">新客首单立减 ¥30</b><p style="margin:6px 0 0;font-size:11.5px;opacity:.85">上传处方再享药师免费咨询 · 活动至月底</p></div>' +
        '<button type="button" class="dc-btn light" data-dc-toast="优惠已领取">Claim Offer</button></div>');
    } },
    marquee: { title:'滚动公告 Marquee', note:'纯 CSS 横向滚动标签带，无动画依赖。', render:function (c) {
      var t = ['全场满 ¥199 包邮','处方上传免排队','慢病用药提醒','药师在线咨询','正品可追溯'];
      return '<div class="dc-marquee">' + t.concat(t).map(function (x) { return '<span>✦ ' + x + '</span>'; }).join('') + '</div>';
    } },
    timeline: { title:'历程时间线 Timeline', note:'年份 + 事件卡，四列等宽。', render:function (c) {
      var t = [['2009','门诊成立','从一间社区诊室开始'],['2015','专科扩展','新增心内与儿科中心'],['2021','数字化','上线预约与电子档案'],['2026','全程管理','随访与慢病计划打通']];
      return sec('tint', head(c, 'Our Journey', '一步一步 <em>走过来</em>', '每个节点都对应一次服务能力的升级。') +
        '<div class="dc-timeline">' + t.map(function (x) { return '<article class="dc-timeline-item"><b>' + x[0] + '</b><h4>' + x[1] + '</h4><p>' + x[2] + '</p></article>'; }).join('') + '</div>');
    } },
    video: { title:'视频介绍 Video', note:'图文块 + 播放按钮，用于机构介绍。', render:function (c) {
      return sec('', '<div class="dc-about"><div class="dc-about-art" style="position:relative">' + objectArt(c, 'video') +
        '<button type="button" aria-label="播放介绍视频" data-dc-toast="播放介绍视频" style="position:absolute;inset:0;margin:auto;width:58px;height:58px;border:0;border-radius:50%;background:' + c.p + ';color:#fff;font-size:20px">▶</button></div>' +
        '<div><span class="dc-kicker">Inside Our Clinic</span><h2 class="dc-h2">先了解我们，<em>再做决定</em></h2><p class="dc-sec-desc">3 分钟短片，介绍诊室、设备与团队的工作方式。</p>' +
        '<ul class="dc-list-check"><li><i>✓</i>诊室环境与消毒流程</li><li><i>✓</i>检查设备与报告示例</li></ul></div></div>');
    } },
    form: { title:'预约表单 Booking Form', note:'前台 Dashboard 常用：科室、日期、时段、联系方式。', render:function (c) {
      return sec('tint', head(c, 'Appointment', '三步完成 <em>在线预约</em>', '提交后会短信与站内同时提醒。') +
        '<div style="display:flex;justify-content:center"><form class="dc-form-card" onsubmit="return false"><h4>Book an Appointment</h4>' +
        '<div class="dc-form-row"><label>就诊科室</label><select><option>心内科 · Cardiology</option><option>儿科 · Pediatrics</option><option>皮肤科 · Dermatology</option></select></div>' +
        '<div class="dc-form-row"><label>就诊日期</label><input type="date" value="2026-11-12"></div>' +
        '<div class="dc-form-row"><label>可约时段</label><div class="dc-slots">' +
        ['09:00','10:30','14:00','15:30','17:00','18:30','20:00','21:00'].map(function (t, i) {
          return '<button type="button" aria-pressed="' + (i === 2) + '" data-dc-slot>' + t + '</button>';
        }).join('') + '</div></div>' +
        '<div class="dc-form-row"><label>联系手机</label><input type="tel" placeholder="138 0000 0000"></div>' +
        '<button type="button" class="dc-btn" style="width:100%;justify-content:center" data-dc-toast="预约已提交">Confirm Booking</button></form></div>');
    } },
    table: { title:'后台数据表 Data Table', note:'患者/预约列表，含状态徽章与行操作。', render:function (c) {
      var rows = [['PT-2041','林晓','心内科 · 复诊','11-12 14:00','待确认'],['PT-2042','陈默','儿科 · 首诊','11-12 15:30','已确认'],['PT-2043','王芮','检验 · 采样','11-13 09:00','已完成']];
      return sec('', head(c, 'Dashboard', '今日 <em>预约队列</em>', '前台与后台共用的列表范式。') +
        '<table class="dc-table"><thead><tr><th>编号</th><th>患者</th><th>项目</th><th>时间</th><th>状态</th></tr></thead><tbody>' +
        rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td><span class="dc-chip' + (r[4] === '已完成' ? ' green' : r[4] === '待确认' ? ' orange' : '') + '">' + r[4] + '</span></td></tr>'; }).join('') +
        '</tbody></table>');
    } },
    kpi: { title:'数据卡 KPI', note:'后台概览指标：数值、同比与趋势色。', render:function (c) {
      var k = [['今日预约','128','+12% 较昨日'],['待随访','36','-4% 较昨日'],['报告待出','17','+3 今日新增']];
      return sec('tint', '<div class="dc-grid g3">' + k.map(function (x) { return '<div class="dc-kpi"><small>' + x[0] + '</small><b>' + x[1] + '</b><em>' + x[2] + '</em></div>'; }).join('') + '</div>');
    } },
    chips: { title:'状态徽章 Chips', note:'默认 / 成功 / 警示三种语义色。', render:function (c) {
      return sec('', '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><span class="dc-chip">可预约</span><span class="dc-chip green">已完成</span><span class="dc-chip orange">待确认</span><span class="dc-chip">视频问诊</span><span class="dc-chip green">报告已出</span></div>');
    } },
    buttons: { title:'按钮 Buttons', note:'主按钮 / 描边 / 浅色 / 点缀色 + 图标组合。', render:function (c) {
      return sec('', '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center">' +
        '<button type="button" class="dc-btn" data-dc-toast="主按钮">Primary</button>' +
        '<button type="button" class="dc-btn outline" data-dc-toast="描边按钮">Outline</button>' +
        '<button type="button" class="dc-btn light" style="border:1px solid var(--dc-line)" data-dc-toast="浅色按钮">Light</button>' +
        '<button type="button" class="dc-btn accent" data-dc-toast="点缀按钮">Accent</button>' +
        '<button type="button" class="dc-mini-btn" data-dc-toast="小按钮">Book Now</button></div>');
    } },
    footer: { title:'页脚 Footer', note:'四栏：品牌简介 + 三组链接 + 版权行。', render:function (c) {
      return '<footer class="dc-footer"><div class="dc-wrap"><div class="dc-footer-grid"><div>' +
        '<div class="dc-logo" style="color:#fff;margin-bottom:12px"><b>D</b> DOCCURE</div>' +
        '<p>把预约、诊疗与随访连成一条清晰的路。<br>本页为自主实现的设计复刻示例。</p></div>' +
        '<div><h5>Service</h5><ul><li>找医生</li><li>科室导航</li><li>在线问诊</li><li>检验检测</li></ul></div>' +
        '<div><h5>Company</h5><ul><li>关于我们</li><li>医师团队</li><li>加入我们</li><li>联系我们</li></ul></div>' +
        '<div><h5>Support</h5><ul><li>帮助中心</li><li>隐私政策</li><li>服务条款</li><li>常见问题</li></ul></div></div>' +
        '<div class="dc-footer-bottom"><span>© 2026 Doccure UI Study · 仅用于设计规范参考</span><span>Privacy · Terms · Sitemap</span></div></div></footer>';
    } }
  };

  /* ---------- 整页渲染 ---------- */
  function renderPage(c) {
    var body = (c.hero === 'shop' ? C.shopbar.render(c) : C.topbar.render(c)) + C.nav.render(c) + C.hero.render(c);
    if (c.quick) body += C.quicklinks.render(c);
    c.sections.forEach(function (name) { if (C[name]) body += C[name].render(c); });
    body += C.footer.render(c);
    return '<article class="dc-page" style="' + vars(c) + '" data-demo="' + c.no + '">' + body + '</article>';
  }
  function exportDoc(c, absoluteCss) {
    // absoluteCss：独立预览用绝对 file:// 路径；复制到剪贴板用相对路径（保存到 pages/ 下即可用）。
    var href = absoluteCss ? new URL('css/frontend-doccure.css', location.href).href : 'css/frontend-doccure.css';
    return '<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n<meta charset="UTF-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
      '<title>' + esc(c.name) + ' · Doccure UI Study</title>\n' +
      '<!-- 样式来自 css/frontend-doccure.css；请把本文件放在 pages/ 下，或改成你的实际路径。 -->\n' +
      '<link rel="stylesheet" href="' + href + '">\n</head>\n<body>\n' +
      '<div class="dc-scope">\n' + renderPage(c) + '\n</div>\n</body>\n</html>';
  }

  /* ---------- UI ---------- */
  var scope = document.getElementById('dcScope');
  if (!scope) return;
  var overlay = document.getElementById('dcOverlay');
  var railList = document.getElementById('dcRailList');
  var railSearch = document.getElementById('dcRailSearch');
  var railFilter = document.getElementById('dcRailFilter');
  var pageHost = document.getElementById('dcPageHost');
  var stage = document.getElementById('dcStage');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.dc-tab'));
  var views = {
    demo: document.getElementById('dcViewDemo'),
    lib: document.getElementById('dcViewLib'),
    tokens: document.getElementById('dcViewTokens')
  };
  var current = 1, tab = 'demo', group = 'all', zoom = 1, lastFocus = null;

  function byNo(n) { return D.filter(function (d) { return d.no === n; })[0] || D[0]; }
  function toast(msg) {
    var t = document.getElementById('dcToast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }
  function copyText(text, msg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(msg); } catch (e) { toast('复制失败，请手动选择源码'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }, fallback);
    } else fallback();
  }

  function buildRail() {
    railFilter.innerHTML = GROUPS.map(function (g) {
      return '<button type="button" data-group="' + g.key + '" aria-pressed="' + (g.key === group) + '">' + g.label + '</button>';
    }).join('');
  }
  function renderRail() {
    var q = railSearch.value.trim().toLowerCase();
    var html = D.filter(function (c) {
      return (group === 'all' || c.group === group) && (c.name + ' ' + c.cn + ' ' + c.tag + ' ' + c.key).toLowerCase().indexOf(q) >= 0;
    }).map(function (c) {
      return '<button type="button" class="dc-rail-item" data-no="' + c.no + '" aria-current="' + (c.no === current) + '" style="--t-strong:' + c.p + ';--t-soft:' + c.soft + ';--t-accent:' + c.a + '">' +
        '<span class="dc-thumb"><span class="dc-thumb-bar"></span><span class="dc-thumb-line l1"></span><span class="dc-thumb-line l2"></span><span class="dc-thumb-line l3"></span><span class="dc-thumb-pic"></span></span>' +
        '<span class="dc-rail-txt"><span class="dc-rail-no">' + String(c.no).padStart(2, '0') + ' / ' + esc(c.tag) + '</span>' +
        '<span class="dc-rail-name">' + esc(c.name) + '</span><span class="dc-rail-tag">' + esc(c.cn) + ' · ' + esc(c.hero) + ' hero</span></span></button>';
    }).join('');
    railList.innerHTML = html || '<p class="dc-empty">没有匹配的 Demo</p>';
  }
  function buildLib() {
    var host = document.getElementById('dcLibGrid');
    host.innerHTML = Object.keys(C).map(function (key) {
      var c = C[key], html = c.render(D[0]);
      return '<section class="dc-lib-item" data-lib="' + key + '" data-text="' + esc((key + ' ' + c.title + ' ' + c.note).toLowerCase()) + '">' +
        '<header><h3>' + esc(c.title) + '</h3><span class="dc-lib-id">' + key + '</span>' +
        '<button type="button" class="dc-lib-copy" data-copy="' + key + '">复制源码</button></header>' +
        '<p class="dc-lib-note">' + esc(c.note) + '</p>' +
        '<div class="dc-lib-demo" style="' + vars(D[0]) + '">' + html + '</div>' +
        '<details class="dc-lib-code"><summary>▸ 查看 HTML 源码</summary><pre><code>' + esc(html) + '</code></pre></details></section>';
    }).join('');
  }
  function buildTokens() {
    document.getElementById('dcTokenGrid').innerHTML = D.map(function (c) {
      return '<button type="button" class="dc-token-card" data-go="' + c.no + '"><b>' + String(c.no).padStart(2, '0') + ' · ' + esc(c.name) + '</b>' +
        '<small>' + esc(c.cn) + ' / ' + esc(c.hero) + ' hero / radius ' + c.radius + '</small>' +
        '<span class="dc-token-row"><i style="background:' + c.p + '"></i><i style="background:' + c.p2 + '"></i><i style="background:' + c.a + '"></i><i style="background:' + c.soft + '"></i></span>' +
        '<span class="dc-token-hex">' + c.p + ' · ' + c.p2 + ' · ' + c.a + ' · ' + c.soft + '</span></button>';
    }).join('');
  }

  function setTab(name) {
    tab = name;
    tabs.forEach(function (b) { b.setAttribute('aria-selected', String(b.dataset.tab === name)); });
    Object.keys(views).forEach(function (k) { views[k].hidden = (k !== name); });
    document.getElementById('dcRail').hidden = (name === 'lib' || name === 'tokens');
    document.body.querySelector('.dc-body').style.gridTemplateColumns = (name === 'demo') ? '' : 'minmax(0,1fr)';
    stage.scrollTop = 0;
  }
  function setZoom(z) {
    zoom = z;
    document.querySelectorAll('.dc-zoom button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.zoom) === z));
    });
    var w = document.getElementById('dcPageWrap');
    w.style.zoom = z;
    w.style.width = (100 / z) + '%';
  }
  function selectDemo(n, skipHash) {
    current = Number(n) || 1;
    var c = byNo(current);
    pageHost.innerHTML = renderPage(c);
    document.getElementById('dcNowTitle').textContent = String(c.no).padStart(2, '0') + ' · ' + c.name;
    document.getElementById('dcNowMeta').textContent = c.cn + ' / ' + c.hero + ' hero / ' + c.sections.length + ' 区块';
    renderRail();
    stage.scrollTop = 0;
    if (!skipHash) {
      try { history.replaceState(null, '', location.pathname + location.search + '#dc-' + c.no); } catch (e) { /* file:// 下忽略 */ }
    }
  }
  function open(n) {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add('dc-open');
    setTab('demo');
    setZoom(1);
    selectDemo(n || current, true);
    var btn = document.getElementById('dcClose');
    if (btn) btn.focus();
  }
  function close() {
    overlay.hidden = true;
    document.body.classList.remove('dc-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* 事件绑定 */
  Array.prototype.slice.call(document.querySelectorAll('[data-dc-open]')).forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); open(Number(el.dataset.dcOpen) || 1); });
  });
  document.getElementById('dcClose').addEventListener('click', close);
  overlay.addEventListener('click', function (e) {
    var toastBtn = e.target.closest('[data-dc-toast]');
    if (toastBtn) { toast(toastBtn.getAttribute('data-dc-toast')); return; }
    var slot = e.target.closest('[data-dc-slot]');
    if (slot) {
      slot.parentNode.querySelectorAll('[data-dc-slot]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      slot.setAttribute('aria-pressed', 'true');
      toast('已选择时段 ' + slot.textContent);
      return;
    }
    var cp = e.target.closest('[data-copy]');
    if (cp) { copyText(C[cp.dataset.copy].render(D[0]), '组件源码已复制'); return; }
    var go = e.target.closest('[data-go]');
    if (go) { setTab('demo'); selectDemo(Number(go.dataset.go)); return; }
    var item = e.target.closest('[data-no]');
    if (item) { selectDemo(Number(item.dataset.no)); return; }
    var z = e.target.closest('[data-zoom]');
    if (z) { setZoom(Number(z.dataset.zoom)); return; }
    var t = e.target.closest('[data-tab]');
    if (t) { setTab(t.dataset.tab); return; }
    if (e.target.closest('#dcRailFilter [data-group]')) {
      group = e.target.closest('[data-group]').dataset.group;
      railFilter.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.group === group)); });
      renderRail();
    }
  });
  railSearch.addEventListener('input', renderRail);
  document.getElementById('dcLibSearch').addEventListener('input', function (e) {
    var q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('[data-lib]').forEach(function (el) { el.hidden = el.dataset.text.indexOf(q) < 0; });
  });
  document.getElementById('dcCopyPage').addEventListener('click', function () { copyText(exportDoc(byNo(current)), '整页 HTML 已复制（保存到 pages/ 下即可用）'); });
  document.getElementById('dcOpenRaw').addEventListener('click', function () {
    // blob: 页面无法在 file:// 下加载本地 CSS，必须写入同源新窗口。
    try {
      var w = window.open('', '_blank');
      if (!w) { toast('浏览器拦截了新窗口，请用「复制整页源码」'); return; }
      w.document.open();
      w.document.write(exportDoc(byNo(current), true));
      w.document.close();
      toast('已在新窗口打开 ' + byNo(current).name);
    } catch (err) { toast('当前环境不支持新窗口预览，请用「复制整页源码」'); }
  });
  document.addEventListener('keydown', function (e) {
    if (overlay.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === '/' && document.activeElement !== railSearch && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault(); setTab('demo'); railSearch.focus(); return;
    }
    var inField = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if (!inField && tab === 'demo' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      var n = current + (e.key === 'ArrowRight' ? 1 : -1);
      if (n < 1) n = D.length; if (n > D.length) n = 1;
      selectDemo(n);
    }
  });

  /* 初始化 + hash 直达（兼容密码门） */
  buildRail(); renderRail(); buildLib(); buildTokens();
  var m = /^#dc-(\d+)$/.exec(location.hash || '');
  var initial = m ? Number(m[1]) : 1;
  if (m) {
    var gate = document.getElementById('gate');
    if (gate) {
      var gateBtn = document.getElementById('gateBtn');
      if (gateBtn) gateBtn.addEventListener('click', function () { setTimeout(function () { if (document.getElementById('gate')) return; open(initial); }, 30); });
    } else open(initial);
  }
  window.DC_BROWSER = { open: open, close: close, select: selectDemo, demos: D, components: C, renderPage: renderPage };
})();
