class t {
  static getDefaultConfig() {
    return {
      effectDuration: 0.6,
      coverColor: '#eaeaea',
      angle: 0,
      lines: 5,
      division: 1,
      initialScale: 1.2,
      rootMargin: 80,
      delay: 0,
    };
  }
  static mergeWithDefaults(t) {
    return { ...this.getDefaultConfig(), ...t };
  }
}
class e {
  static extractInt(t, e) {
    const r = t.slice(e.length),
      n = parseInt(r, 10);
    return isNaN(n) ? null : n;
  }
  static extractFloat(t, e) {
    const r = t.slice(e.length),
      n = parent(r, 10);
    return isNaN(n) ? null : n;
  }
  static getInt(t, e) {
    return t === e ? 1 : parseInt(t.replace(e, ''));
  }
  static getFloat(t, e) {
    return t === e ? 1 : parseFloat(t.replace(e, ''));
  }
}
class r {
  constructor(t, e) {
    (this.classList = t), (this.defaultConfig = e);
  }
  extractPattern(t, e, r = '') {
    const n = this.classList.find(e => t.test(e));
    return n ? n + r : e;
  }
  extractIntNumberFromSuffix(t, r, n) {
    return t ? e.getInt(t, r) : n;
  }
  extractFloatNumberFromSuffix(t, r, n) {
    return t ? e.getFloat(t, r) : n;
  }
  extractIntNumberFromPrefix(t, r, n) {
    return e.extractInt(t, r) ?? n;
  }
  extractFloatNumberFromPrefix(t, r, n) {
    return e.extractFloat(t, r) ?? n;
  }
}
class n {
  constructor(t, e) {
    (this.parser = t), (this.config = e);
  }
  extract() {
    return {
      angle: this.extractAngle(),
      rootMargin: this.extractRootMargin(),
      delay: this.extractDelay(),
    };
  }
  extractAngle() {
    const t = this.parser.extractPattern(/deg$/, `${this.config.angle}deg`);
    return (
      this.parser.extractIntNumberFromSuffix(t, 'deg', this.config.angle) + 90
    );
  }
  extractRootMargin() {
    const t = this.parser.extractPattern(
      /root-margin/,
      `${this.config.rootMargin}root-margin`
    );
    return this.parser.extractIntNumberFromSuffix(
      t,
      'root-margin',
      this.config.rootMargin
    );
  }
  extractDelay() {
    const t = this.parser.extractPattern(/delay/, `${this.config.delay}delay`);
    return (
      this.parser.extractFloatNumberFromSuffix(t, 'delay', this.config.delay) *
        this.config.effectDuration || this.config.delay
    );
  }
}
class i {
  constructor(t, e) {
    (this.type = t), (this.params = e);
  }
  static stripe(t, e) {
    return new i({ type: 'stripe', lines: t, step: 100 / t, ...e });
  }
  static windmill(t, e) {
    return new i({ type: 'windmill', division: t, ...e });
  }
  static default(t) {
    return new i({ type: 'stripe', lines: 1, step: 100, ...t });
  }
  getConfig() {
    return this.type;
  }
}
class s {
  constructor(t) {
    (this.config = t), (this.types = this.initializeTypes());
  }
  initializeTypes() {
    return {
      stripe: {
        prefix: 'stripe',
        defaultConfig: this.config.lines,
        creator: (t, e) => i.stripe(t, e),
      },
      windmill: {
        prefix: 'windmill',
        defaultConfig: this.config.division,
        creator: (t, e) => i.windmill(t, e),
      },
    };
  }
  findMatchingType(t, r) {
    for (const n of Object.values(this.types)) {
      const i = t.find(t => new RegExp(`^${n.prefix}(\\d+)?$`).test(t));
      if (i) {
        const t = e.extractInt(i, n.prefix) ?? n.defaultConfig;
        return n.creator(t, r);
      }
    }
    return null;
  }
}
class a {
  constructor(t) {
    (this.config = t), (this.registry = new s(t));
  }
  determineAnimationType(t) {
    const e = new r(t, this.config),
      s = new n(e, this.config).extract(),
      a = this.registry.findMatchingType(t, s);
    return a?.getConfig() ?? i.default(s).getConfig();
  }
}
function o(t) {
  if (void 0 === t)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return t;
}
function u(t, e) {
  (t.prototype = Object.create(e.prototype)),
    (t.prototype.constructor = t),
    (t.__proto__ = e);
}
/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var l,
  c,
  f,
  h,
  p,
  d,
  g,
  _,
  m,
  v,
  y,
  x,
  b,
  w,
  T,
  k,
  M,
  C = {
    autoSleep: 120,
    force3D: 'auto',
    nullTargetWarn: 1,
    units: { lineHeight: '' },
  },
  O = { effectDuration: 0.5, overwrite: !1, delay: 0 },
  S = 1e8,
  A = 1e-8,
  P = 2 * Math.PI,
  E = P / 4,
  D = 0,
  R = Math.sqrt,
  z = Math.cos,
  F = Math.sin,
  I = function (t) {
    return 'string' == typeof t;
  },
  B = function (t) {
    return 'function' == typeof t;
  },
  L = function (t) {
    return 'number' == typeof t;
  },
  N = function (t) {
    return void 0 === t;
  },
  Y = function (t) {
    return 'object' == typeof t;
  },
  $ = function (t) {
    return !1 !== t;
  },
  X = function () {
    return 'undefined' != typeof window;
  },
  q = function (t) {
    return B(t) || I(t);
  },
  U =
    ('function' == typeof ArrayBuffer && ArrayBuffer.isView) || function () {},
  W = Array.isArray,
  H = /(?:-?\.?\d|\.)+/gi,
  V = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  G = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  j = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  Q = /[+-]=-?[.\d]+/,
  Z = /[^,'"\[\]\s]+/gi,
  K = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  J = {},
  tt = {},
  et = function (t) {
    return (tt = Pt(t, J)) && Er;
  },
  rt = function (t, e) {
    return console.warn(
      'Invalid property',
      t,
      'set to',
      e,
      'Missing plugin? gsap.registerPlugin()'
    );
  },
  nt = function (t, e) {
    return !e && console.warn(t);
  },
  it = function (t, e) {
    return (t && (J[t] = e) && tt && (tt[t] = e)) || J;
  },
  st = function () {
    return 0;
  },
  at = { suppressEvents: !0, isStart: !0, kill: !1 },
  ot = { suppressEvents: !0, kill: !1 },
  ut = { suppressEvents: !0 },
  lt = {},
  ct = [],
  ft = {},
  ht = {},
  pt = {},
  dt = 30,
  gt = [],
  _t = '',
  mt = function (t) {
    var e,
      r,
      n = t[0];
    if ((Y(n) || B(n) || (t = [t]), !(e = (n._gsap || {}).harness))) {
      for (r = gt.length; r-- && !gt[r].targetTest(n); );
      e = gt[r];
    }
    for (r = t.length; r--; )
      (t[r] && (t[r]._gsap || (t[r]._gsap = new We(t[r], e)))) ||
        t.splice(r, 1);
    return t;
  },
  vt = function (t) {
    return t._gsap || mt(ue(t))[0]._gsap;
  },
  yt = function (t, e, r) {
    return (r = t[e]) && B(r)
      ? t[e]()
      : (N(r) && t.getAttribute && t.getAttribute(e)) || r;
  },
  xt = function (t, e) {
    return (t = t.split(',')).forEach(e) || t;
  },
  bt = function (t) {
    return Math.round(1e5 * t) / 1e5 || 0;
  },
  wt = function (t) {
    return Math.round(1e7 * t) / 1e7 || 0;
  },
  Tt = function (t, e) {
    var r = e.charAt(0),
      n = parseFloat(e.substr(2));
    return (
      (t = parseFloat(t)),
      '+' === r ? t + n : '-' === r ? t - n : '*' === r ? t * n : t / n
    );
  },
  kt = function (t, e) {
    for (var r = e.length, n = 0; t.indexOf(e[n]) < 0 && ++n < r; );
    return n < r;
  },
  Mt = function () {
    var t,
      e,
      r = ct.length,
      n = ct.slice(0);
    for (ft = {}, ct.length = 0, t = 0; t < r; t++)
      (e = n[t]) && e._lazy && (e.render(e._lazy[0], e._lazy[1], !0)._lazy = 0);
  },
  Ct = function (t, e, r, n) {
    ct.length && !c && Mt(),
      t.render(e, r, c && e < 0 && (t._initted || t._startAt)),
      ct.length && !c && Mt();
  },
  Ot = function (t) {
    var e = parseFloat(t);
    return (e || 0 === e) && (t + '').match(Z).length < 2
      ? e
      : I(t)
      ? t.trim()
      : t;
  },
  St = function (t) {
    return t;
  },
  At = function (t, e) {
    for (var r in e) r in t || (t[r] = e[r]);
    return t;
  },
  Pt = function (t, e) {
    for (var r in e) t[r] = e[r];
    return t;
  },
  Et = function t(e, r) {
    for (var n in r)
      '__proto__' !== n &&
        'constructor' !== n &&
        'prototype' !== n &&
        (e[n] = Y(r[n]) ? t(e[n] || (e[n] = {}), r[n]) : r[n]);
    return e;
  },
  Dt = function (t, e) {
    var r,
      n = {};
    for (r in t) r in e || (n[r] = t[r]);
    return n;
  },
  Rt = function (t) {
    var e,
      r = t.parent || h,
      n = t.keyframes
        ? ((e = W(t.keyframes)),
          function (t, r) {
            for (var n in r)
              n in t ||
                ('effectDuration' === n && e) ||
                'ease' === n ||
                (t[n] = r[n]);
          })
        : At;
    if ($(t.inherit))
      for (; r; ) n(t, r.vars.defaults), (r = r.parent || r._dp);
    return t;
  },
  zt = function (t, e, r, n, i) {
    var s,
      a = t[n];
    if (i) for (s = e[i]; a && a[i] > s; ) a = a._prev;
    return (
      a ? ((e._next = a._next), (a._next = e)) : ((e._next = t[r]), (t[r] = e)),
      e._next ? (e._next._prev = e) : (t[n] = e),
      (e._prev = a),
      (e.parent = e._dp = t),
      e
    );
  },
  Ft = function (t, e, r, n) {
    void 0 === r && (r = '_first'), void 0 === n && (n = '_last');
    var i = e._prev,
      s = e._next;
    i ? (i._next = s) : t[r] === e && (t[r] = s),
      s ? (s._prev = i) : t[n] === e && (t[n] = i),
      (e._next = e._prev = e.parent = null);
  },
  It = function (t, e) {
    t.parent &&
      (!e || t.parent.autoRemoveChildren) &&
      t.parent.remove &&
      t.parent.remove(t),
      (t._act = 0);
  },
  Bt = function (t, e) {
    if (t && (!e || e._end > t._dur || e._start < 0))
      for (var r = t; r; ) (r._dirty = 1), (r = r.parent);
    return t;
  },
  Lt = function (t, e, r, n) {
    return (
      t._startAt &&
      (c
        ? t._startAt.revert(ot)
        : (t.vars.immediateRender && !t.vars.autoRevert) ||
          t._startAt.render(e, !0, n))
    );
  },
  Nt = function t(e) {
    return !e || (e._ts && t(e.parent));
  },
  Yt = function (t) {
    return t._repeat
      ? $t(t._tTime, (t = t.effectDuration() + t._rDelay)) * t
      : 0;
  },
  $t = function (t, e) {
    var r = Math.floor((t /= e));
    return t && r === t ? r - 1 : r;
  },
  Xt = function (t, e) {
    return (
      (t - e._start) * e._ts +
      (e._ts >= 0 ? 0 : e._dirty ? e.totaleffectDuration() : e._tDur)
    );
  },
  qt = function (t) {
    return (t._end = wt(
      t._start + (t._tDur / Math.abs(t._ts || t._rts || A) || 0)
    ));
  },
  Ut = function (t, e) {
    var r = t._dp;
    return (
      r &&
        r.smoothChildTiming &&
        t._ts &&
        ((t._start = wt(
          r._time -
            (t._ts > 0
              ? e / t._ts
              : ((t._dirty ? t.totaleffectDuration() : t._tDur) - e) / -t._ts)
        )),
        qt(t),
        r._dirty || Bt(r, t)),
      t
    );
  },
  Wt = function (t, e) {
    var r;
    if (
      ((e._time ||
        (!e._dur && e._initted) ||
        (e._start < t._time && (e._dur || !e.add))) &&
        ((r = Xt(t.rawTime(), e)),
        (!e._dur || ne(0, e.totaleffectDuration(), r) - e._tTime > A) &&
          e.render(r, !0)),
      Bt(t, e)._dp && t._initted && t._time >= t._dur && t._ts)
    ) {
      if (t._dur < t.effectDuration())
        for (r = t; r._dp; )
          r.rawTime() >= 0 && r.totalTime(r._tTime), (r = r._dp);
      t._zTime = -1e-8;
    }
  },
  Ht = function (t, e, r, n) {
    return (
      e.parent && It(e),
      (e._start = wt(
        (L(r) ? r : r || t !== h ? te(t, r, e) : t._time) + e._delay
      )),
      (e._end = wt(
        e._start + (e.totaleffectDuration() / Math.abs(e.timeScale()) || 0)
      )),
      zt(t, e, '_first', '_last', t._sort ? '_start' : 0),
      Qt(e) || (t._recent = e),
      n || Wt(t, e),
      t._ts < 0 && Ut(t, t._tTime),
      t
    );
  },
  Vt = function (t, e) {
    return (
      (J.ScrollTrigger || rt('scrollTrigger', e)) &&
      J.ScrollTrigger.create(e, t)
    );
  },
  Gt = function (t, e, r, n, i) {
    return (
      Je(t, e, i),
      t._initted
        ? !r &&
          t._pt &&
          !c &&
          ((t._dur && !1 !== t.vars.lazy) || (!t._dur && t.vars.lazy)) &&
          m !== De.frame
          ? (ct.push(t), (t._lazy = [i, n]), 1)
          : void 0
        : 1
    );
  },
  jt = function t(e) {
    var r = e.parent;
    return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || t(r));
  },
  Qt = function (t) {
    var e = t.data;
    return 'isFromStart' === e || 'isStart' === e;
  },
  Zt = function (t, e, r, n) {
    var i = t._repeat,
      s = wt(e) || 0,
      a = t._tTime / t._tDur;
    return (
      a && !n && (t._time *= s / t._dur),
      (t._dur = s),
      (t._tDur = i ? (i < 0 ? 1e10 : wt(s * (i + 1) + t._rDelay * i)) : s),
      a > 0 && !n && Ut(t, (t._tTime = t._tDur * a)),
      t.parent && qt(t),
      r || Bt(t.parent, t),
      t
    );
  },
  Kt = function (t) {
    return t instanceof Ve ? Bt(t) : Zt(t, t._dur);
  },
  Jt = { _start: 0, endTime: st, totaleffectDuration: st },
  te = function t(e, r, n) {
    var i,
      s,
      a,
      o = e.labels,
      u = e._recent || Jt,
      l = e.effectDuration() >= S ? u.endTime(!1) : e._dur;
    return I(r) && (isNaN(r) || r in o)
      ? ((s = r.charAt(0)),
        (a = '%' === r.substr(-1)),
        (i = r.indexOf('=')),
        '<' === s || '>' === s
          ? (i >= 0 && (r = r.replace(/=/, '')),
            ('<' === s ? u._start : u.endTime(u._repeat >= 0)) +
              (parseFloat(r.substr(1)) || 0) *
                (a ? (i < 0 ? u : n).totaleffectDuration() / 100 : 1))
          : i < 0
          ? (r in o || (o[r] = l), o[r])
          : ((s = parseFloat(r.charAt(i - 1) + r.substr(i + 1))),
            a && n && (s = (s / 100) * (W(n) ? n[0] : n).totaleffectDuration()),
            i > 1 ? t(e, r.substr(0, i - 1), n) + s : l + s))
      : null == r
      ? l
      : +r;
  },
  ee = function (t, e, r) {
    var n,
      i,
      s = L(e[1]),
      a = (s ? 2 : 1) + (t < 2 ? 0 : 1),
      o = e[a];
    if ((s && (o.effectDuration = e[1]), (o.parent = r), t)) {
      for (n = o, i = r; i && !('immediateRender' in n); )
        (n = i.vars.defaults || {}), (i = $(i.vars.inherit) && i.parent);
      (o.immediateRender = $(n.immediateRender)),
        t < 2 ? (o.runBackwards = 1) : (o.startAt = e[a - 1]);
    }
    return new ir(e[0], o, e[a + 1]);
  },
  re = function (t, e) {
    return t || 0 === t ? e(t) : e;
  },
  ne = function (t, e, r) {
    return r < t ? t : r > e ? e : r;
  },
  ie = function (t, e) {
    return I(t) && (e = K.exec(t)) ? e[1] : '';
  },
  se = [].slice,
  ae = function (t, e) {
    return (
      t &&
      Y(t) &&
      'length' in t &&
      ((!e && !t.length) || (t.length - 1 in t && Y(t[0]))) &&
      !t.nodeType &&
      t !== p
    );
  },
  oe = function (t, e, r) {
    return (
      void 0 === r && (r = []),
      t.forEach(function (t) {
        var n;
        return (I(t) && !e) || ae(t, 1)
          ? (n = r).push.apply(n, ue(t))
          : r.push(t);
      }) || r
    );
  },
  ue = function (t, e, r) {
    return f && !e && f.selector
      ? f.selector(t)
      : !I(t) || r || (!d && Re())
      ? W(t)
        ? oe(t, r)
        : ae(t)
        ? se.call(t, 0)
        : t
        ? [t]
        : []
      : se.call((e || g).querySelectorAll(t), 0);
  },
  le = function (t) {
    return (
      (t = ue(t)[0] || nt('Invalid scope') || {}),
      function (e) {
        var r = t.current || t.nativeElement || t;
        return ue(
          e,
          r.querySelectorAll
            ? r
            : r === t
            ? nt('Invalid scope') || g.createElement('div')
            : t
        );
      }
    );
  },
  ce = function (t) {
    return t.sort(function () {
      return 0.5 - Math.random();
    });
  },
  fe = function (t) {
    if (B(t)) return t;
    var e = Y(t) ? t : { each: t },
      r = Ye(e.ease),
      n = e.from || 0,
      i = parseFloat(e.base) || 0,
      s = {},
      a = n > 0 && n < 1,
      o = isNaN(n) || a,
      u = e.axis,
      l = n,
      c = n;
    return (
      I(n)
        ? (l = c = { center: 0.5, edges: 0.5, end: 1 }[n] || 0)
        : !a && o && ((l = n[0]), (c = n[1])),
      function (t, a, f) {
        var h,
          p,
          d,
          g,
          _,
          m,
          v,
          y,
          x,
          b = (f || e).length,
          w = s[b];
        if (!w) {
          if (!(x = 'auto' === e.grid ? 0 : (e.grid || [1, S])[1])) {
            for (
              v = -1e8;
              v < (v = f[x++].getBoundingClientRect().left) && x < b;

            );
            x < b && x--;
          }
          for (
            w = s[b] = [],
              h = o ? Math.min(x, b) * l - 0.5 : n % x,
              p = x === S ? 0 : o ? (b * c) / x - 0.5 : (n / x) | 0,
              v = 0,
              y = S,
              m = 0;
            m < b;
            m++
          )
            (d = (m % x) - h),
              (g = p - ((m / x) | 0)),
              (w[m] = _ = u ? Math.abs('y' === u ? g : d) : R(d * d + g * g)),
              _ > v && (v = _),
              _ < y && (y = _);
          'random' === n && ce(w),
            (w.max = v - y),
            (w.min = y),
            (w.v = b =
              (parseFloat(e.amount) ||
                parseFloat(e.each) *
                  (x > b
                    ? b - 1
                    : u
                    ? 'y' === u
                      ? b / x
                      : x
                    : Math.max(x, b / x)) ||
                0) * ('edges' === n ? -1 : 1)),
            (w.b = b < 0 ? i - b : i),
            (w.u = ie(e.amount || e.each) || 0),
            (r = r && b < 0 ? Le(r) : r);
        }
        return (
          (b = (w[t] - w.min) / w.max || 0),
          wt(w.b + (r ? r(b) : b) * w.v) + w.u
        );
      }
    );
  },
  he = function (t) {
    var e = Math.pow(10, ((t + '').split('.')[1] || '').length);
    return function (r) {
      var n = wt(Math.round(parseFloat(r) / t) * t * e);
      return (n - (n % 1)) / e + (L(r) ? 0 : ie(r));
    };
  },
  pe = function (t, e) {
    var r,
      n,
      i = W(t);
    return (
      !i &&
        Y(t) &&
        ((r = i = t.radius || S),
        t.values
          ? ((t = ue(t.values)), (n = !L(t[0])) && (r *= r))
          : (t = he(t.increment))),
      re(
        e,
        i
          ? B(t)
            ? function (e) {
                return (n = t(e)), Math.abs(n - e) <= r ? n : e;
              }
            : function (e) {
                for (
                  var i,
                    s,
                    a = parseFloat(n ? e.x : e),
                    o = parseFloat(n ? e.y : 0),
                    u = S,
                    l = 0,
                    c = t.length;
                  c--;

                )
                  (i = n
                    ? (i = t[c].x - a) * i + (s = t[c].y - o) * s
                    : Math.abs(t[c] - a)) < u && ((u = i), (l = c));
                return (
                  (l = !r || u <= r ? t[l] : e),
                  n || l === e || L(e) ? l : l + ie(e)
                );
              }
          : he(t)
      )
    );
  },
  de = function (t, e, r, n) {
    return re(W(t) ? !e : !0 === r ? !!(r = 0) : !n, function () {
      return W(t)
        ? t[~~(Math.random() * t.length)]
        : (r = r || 1e-5) &&
            (n = r < 1 ? Math.pow(10, (r + '').length - 2) : 1) &&
            Math.floor(
              Math.round((t - r / 2 + Math.random() * (e - t + 0.99 * r)) / r) *
                r *
                n
            ) / n;
    });
  },
  ge = function (t, e, r) {
    return re(r, function (r) {
      return t[~~e(r)];
    });
  },
  _e = function (t) {
    for (var e, r, n, i, s = 0, a = ''; ~(e = t.indexOf('random(', s)); )
      (n = t.indexOf(')', e)),
        (i = '[' === t.charAt(e + 7)),
        (r = t.substr(e + 7, n - e - 7).match(i ? Z : H)),
        (a +=
          t.substr(s, e - s) + de(i ? r : +r[0], i ? 0 : +r[1], +r[2] || 1e-5)),
        (s = n + 1);
    return a + t.substr(s, t.length - s);
  },
  me = function (t, e, r, n, i) {
    var s = e - t,
      a = n - r;
    return re(i, function (e) {
      return r + (((e - t) / s) * a || 0);
    });
  },
  ve = function (t, e, r) {
    var n,
      i,
      s,
      a = t.labels,
      o = S;
    for (n in a)
      (i = a[n] - e) < 0 == !!r &&
        i &&
        o > (i = Math.abs(i)) &&
        ((s = n), (o = i));
    return s;
  },
  ye = function (t, e, r) {
    var n,
      i,
      s,
      a = t.vars,
      o = a[e],
      u = f,
      l = t._ctx;
    if (o)
      return (
        (n = a[e + 'Params']),
        (i = a.callbackScope || t),
        r && ct.length && Mt(),
        l && (f = l),
        (s = n ? o.apply(i, n) : o.call(i)),
        (f = u),
        s
      );
  },
  xe = function (t) {
    return (
      It(t),
      t.scrollTrigger && t.scrollTrigger.kill(!!c),
      t.progress() < 1 && ye(t, 'onInterrupt'),
      t
    );
  },
  be = [],
  we = function (t) {
    if (t)
      if (((t = (!t.name && t.default) || t), X() || t.headless)) {
        var e = t.name,
          r = B(t),
          n =
            e && !r && t.init
              ? function () {
                  this._props = [];
                }
              : t,
          i = {
            init: st,
            render: pr,
            add: Ze,
            kill: gr,
            modifier: dr,
            rawVars: 0,
          },
          s = {
            targetTest: 0,
            get: 0,
            getSetter: lr,
            aliases: {},
            register: 0,
          };
        if ((Re(), t !== n)) {
          if (ht[e]) return;
          At(n, At(Dt(t, i), s)),
            Pt(n.prototype, Pt(i, Dt(t, s))),
            (ht[(n.prop = e)] = n),
            t.targetTest && (gt.push(n), (lt[e] = 1)),
            (e =
              ('css' === e ? 'CSS' : e.charAt(0).toUpperCase() + e.substr(1)) +
              'Plugin');
        }
        it(e, n), t.register && t.register(Er, n, vr);
      } else be.push(t);
  },
  Te = 255,
  ke = {
    aqua: [0, Te, Te],
    lime: [0, Te, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, Te],
    navy: [0, 0, 128],
    white: [Te, Te, Te],
    olive: [128, 128, 0],
    yellow: [Te, Te, 0],
    orange: [Te, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [Te, 0, 0],
    pink: [Te, 192, 203],
    cyan: [0, Te, Te],
    transparent: [Te, Te, Te, 0],
  },
  Me = function (t, e, r) {
    return (
      ((6 * (t += t < 0 ? 1 : t > 1 ? -1 : 0) < 1
        ? e + (r - e) * t * 6
        : t < 0.5
        ? r
        : 3 * t < 2
        ? e + (r - e) * (2 / 3 - t) * 6
        : e) *
        Te +
        0.5) |
      0
    );
  },
  Ce = function (t, e, r) {
    var n,
      i,
      s,
      a,
      o,
      u,
      l,
      c,
      f,
      h,
      p = t ? (L(t) ? [t >> 16, (t >> 8) & Te, t & Te] : 0) : ke.black;
    if (!p) {
      if ((',' === t.substr(-1) && (t = t.substr(0, t.length - 1)), ke[t]))
        p = ke[t];
      else if ('#' === t.charAt(0)) {
        if (
          (t.length < 6 &&
            ((n = t.charAt(1)),
            (i = t.charAt(2)),
            (s = t.charAt(3)),
            (t =
              '#' +
              n +
              n +
              i +
              i +
              s +
              s +
              (5 === t.length ? t.charAt(4) + t.charAt(4) : ''))),
          9 === t.length)
        )
          return [
            (p = parseInt(t.substr(1, 6), 16)) >> 16,
            (p >> 8) & Te,
            p & Te,
            parseInt(t.substr(7), 16) / 255,
          ];
        p = [(t = parseInt(t.substr(1), 16)) >> 16, (t >> 8) & Te, t & Te];
      } else if ('hsl' === t.substr(0, 3))
        if (((p = h = t.match(H)), e)) {
          if (~t.indexOf('='))
            return (p = t.match(V)), r && p.length < 4 && (p[3] = 1), p;
        } else
          (a = (+p[0] % 360) / 360),
            (o = +p[1] / 100),
            (n =
              2 * (u = +p[2] / 100) -
              (i = u <= 0.5 ? u * (o + 1) : u + o - u * o)),
            p.length > 3 && (p[3] *= 1),
            (p[0] = Me(a + 1 / 3, n, i)),
            (p[1] = Me(a, n, i)),
            (p[2] = Me(a - 1 / 3, n, i));
      else p = t.match(H) || ke.transparent;
      p = p.map(Number);
    }
    return (
      e &&
        !h &&
        ((n = p[0] / Te),
        (i = p[1] / Te),
        (s = p[2] / Te),
        (u = ((l = Math.max(n, i, s)) + (c = Math.min(n, i, s))) / 2),
        l === c
          ? (a = o = 0)
          : ((f = l - c),
            (o = u > 0.5 ? f / (2 - l - c) : f / (l + c)),
            (a =
              l === n
                ? (i - s) / f + (i < s ? 6 : 0)
                : l === i
                ? (s - n) / f + 2
                : (n - i) / f + 4),
            (a *= 60)),
        (p[0] = ~~(a + 0.5)),
        (p[1] = ~~(100 * o + 0.5)),
        (p[2] = ~~(100 * u + 0.5))),
      r && p.length < 4 && (p[3] = 1),
      p
    );
  },
  Oe = function (t) {
    var e = [],
      r = [],
      n = -1;
    return (
      t.split(Ae).forEach(function (t) {
        var i = t.match(G) || [];
        e.push.apply(e, i), r.push((n += i.length + 1));
      }),
      (e.c = r),
      e
    );
  },
  Se = function (t, e, r) {
    var n,
      i,
      s,
      a,
      o = '',
      u = (t + o).match(Ae),
      l = e ? 'hsla(' : 'rgba(',
      c = 0;
    if (!u) return t;
    if (
      ((u = u.map(function (t) {
        return (
          (t = Ce(t, e, 1)) &&
          l +
            (e ? t[0] + ',' + t[1] + '%,' + t[2] + '%,' + t[3] : t.join(',')) +
            ')'
        );
      })),
      r && ((s = Oe(t)), (n = r.c).join(o) !== s.c.join(o)))
    )
      for (a = (i = t.replace(Ae, '1').split(G)).length - 1; c < a; c++)
        o +=
          i[c] +
          (~n.indexOf(c)
            ? u.shift() || l + '0,0,0,0)'
            : (s.length ? s : u.length ? u : r).shift());
    if (!i) for (a = (i = t.split(Ae)).length - 1; c < a; c++) o += i[c] + u[c];
    return o + i[a];
  },
  Ae = (function () {
    var t,
      e =
        '(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b';
    for (t in ke) e += '|' + t + '\\b';
    return new RegExp(e + ')', 'gi');
  })(),
  Pe = /hsl[a]?\(/,
  Ee = function (t) {
    var e,
      r = t.join(' ');
    if (((Ae.lastIndex = 0), Ae.test(r)))
      return (
        (e = Pe.test(r)),
        (t[1] = Se(t[1], e)),
        (t[0] = Se(t[0], e, Oe(t[1]))),
        !0
      );
  },
  De = (function () {
    var t,
      e,
      r,
      n,
      i,
      s,
      a = Date.now,
      o = 500,
      u = 33,
      l = a(),
      c = l,
      f = 1e3 / 240,
      h = f,
      m = [],
      v = function r(p) {
        var d,
          g,
          _,
          v,
          y = a() - c,
          x = !0 === p;
        if (
          ((y > o || y < 0) && (l += y - u),
          ((d = (_ = (c += y) - l) - h) > 0 || x) &&
            ((v = ++n.frame),
            (i = _ - 1e3 * n.time),
            (n.time = _ /= 1e3),
            (h += d + (d >= f ? 4 : f - d)),
            (g = 1)),
          x || (t = e(r)),
          g)
        )
          for (s = 0; s < m.length; s++) m[s](_, i, v, p);
      };
    return (n = {
      time: 0,
      frame: 0,
      tick: function () {
        v(!0);
      },
      deltaRatio: function (t) {
        return i / (1e3 / (t || 60));
      },
      wake: function () {
        _ &&
          (!d &&
            X() &&
            ((p = d = window),
            (g = p.document || {}),
            (J.gsap = Er),
            (p.gsapVersions || (p.gsapVersions = [])).push(Er.version),
            et(tt || p.GreenSockGlobals || (!p.gsap && p) || {}),
            be.forEach(we)),
          (r =
            'undefined' != typeof requestAnimationFrame &&
            requestAnimationFrame),
          t && n.sleep(),
          (e =
            r ||
            function (t) {
              return setTimeout(t, (h - 1e3 * n.time + 1) | 0);
            }),
          (y = 1),
          v(2));
      },
      sleep: function () {
        (r ? cancelAnimationFrame : clearTimeout)(t), (y = 0), (e = st);
      },
      lagSmoothing: function (t, e) {
        (o = t || 1 / 0), (u = Math.min(e || 33, o));
      },
      fps: function (t) {
        (f = 1e3 / (t || 240)), (h = 1e3 * n.time + f);
      },
      add: function (t, e, r) {
        var i = e
          ? function (e, r, s, a) {
              t(e, r, s, a), n.remove(i);
            }
          : t;
        return n.remove(t), m[r ? 'unshift' : 'push'](i), Re(), i;
      },
      remove: function (t, e) {
        ~(e = m.indexOf(t)) && m.splice(e, 1) && s >= e && s--;
      },
      _listeners: m,
    });
  })(),
  Re = function () {
    return !y && De.wake();
  },
  ze = {},
  Fe = /^[\d.\-M][\d.\-,\s]/,
  Ie = /["']/g,
  Be = function (t) {
    for (
      var e,
        r,
        n,
        i = {},
        s = t.substr(1, t.length - 3).split(':'),
        a = s[0],
        o = 1,
        u = s.length;
      o < u;
      o++
    )
      (r = s[o]),
        (e = o !== u - 1 ? r.lastIndexOf(',') : r.length),
        (n = r.substr(0, e)),
        (i[a] = isNaN(n) ? n.replace(Ie, '').trim() : +n),
        (a = r.substr(e + 1).trim());
    return i;
  },
  Le = function (t) {
    return function (e) {
      return 1 - t(1 - e);
    };
  },
  Ne = function t(e, r) {
    for (var n, i = e._first; i; )
      i instanceof Ve
        ? t(i, r)
        : !i.vars.yoyoEase ||
          (i._yoyo && i._repeat) ||
          i._yoyo === r ||
          (i.timeline
            ? t(i.timeline, r)
            : ((n = i._ease),
              (i._ease = i._yEase),
              (i._yEase = n),
              (i._yoyo = r))),
        (i = i._next);
  },
  Ye = function (t, e) {
    return (
      (t &&
        (B(t)
          ? t
          : ze[t] ||
            (function (t) {
              var e,
                r,
                n,
                i,
                s = (t + '').split('('),
                a = ze[s[0]];
              return a && s.length > 1 && a.config
                ? a.config.apply(
                    null,
                    ~t.indexOf('{')
                      ? [Be(s[1])]
                      : ((e = t),
                        (r = e.indexOf('(') + 1),
                        (n = e.indexOf(')')),
                        (i = e.indexOf('(', r)),
                        e.substring(r, ~i && i < n ? e.indexOf(')', n + 1) : n))
                          .split(',')
                          .map(Ot)
                  )
                : ze._CE && Fe.test(t)
                ? ze._CE('', t)
                : a;
            })(t))) ||
      e
    );
  },
  $e = function (t, e, r, n) {
    void 0 === r &&
      (r = function (t) {
        return 1 - e(1 - t);
      }),
      void 0 === n &&
        (n = function (t) {
          return t < 0.5 ? e(2 * t) / 2 : 1 - e(2 * (1 - t)) / 2;
        });
    var i,
      s = { easeIn: e, easeOut: r, easeInOut: n };
    return (
      xt(t, function (t) {
        for (var e in ((ze[t] = J[t] = s), (ze[(i = t.toLowerCase())] = r), s))
          ze[
            i + ('easeIn' === e ? '.in' : 'easeOut' === e ? '.out' : '.inOut')
          ] = ze[t + '.' + e] = s[e];
      }),
      s
    );
  },
  Xe = function (t) {
    return function (e) {
      return e < 0.5 ? (1 - t(1 - 2 * e)) / 2 : 0.5 + t(2 * (e - 0.5)) / 2;
    };
  },
  qe = function t(e, r, n) {
    var i = r >= 1 ? r : 1,
      s = (n || (e ? 0.3 : 0.45)) / (r < 1 ? r : 1),
      a = (s / P) * (Math.asin(1 / i) || 0),
      o = function (t) {
        return 1 === t ? 1 : i * Math.pow(2, -10 * t) * F((t - a) * s) + 1;
      },
      u =
        'out' === e
          ? o
          : 'in' === e
          ? function (t) {
              return 1 - o(1 - t);
            }
          : Xe(o);
    return (
      (s = P / s),
      (u.config = function (r, n) {
        return t(e, r, n);
      }),
      u
    );
  },
  Ue = function t(e, r) {
    void 0 === r && (r = 1.70158);
    var n = function (t) {
        return t ? --t * t * ((r + 1) * t + r) + 1 : 0;
      },
      i =
        'out' === e
          ? n
          : 'in' === e
          ? function (t) {
              return 1 - n(1 - t);
            }
          : Xe(n);
    return (
      (i.config = function (r) {
        return t(e, r);
      }),
      i
    );
  };
xt('Linear,Quad,Cubic,Quart,Quint,Strong', function (t, e) {
  var r = e < 5 ? e + 1 : e;
  $e(
    t + ',Power' + (r - 1),
    e
      ? function (t) {
          return Math.pow(t, r);
        }
      : function (t) {
          return t;
        },
    function (t) {
      return 1 - Math.pow(1 - t, r);
    },
    function (t) {
      return t < 0.5
        ? Math.pow(2 * t, r) / 2
        : 1 - Math.pow(2 * (1 - t), r) / 2;
    }
  );
}),
  (ze.Linear.easeNone = ze.none = ze.Linear.easeIn),
  $e('Elastic', qe('in'), qe('out'), qe()),
  (x = 7.5625),
  (T = 2 * (w = 1 / (b = 2.75))),
  (k = 2.5 * w),
  $e(
    'Bounce',
    function (t) {
      return 1 - M(1 - t);
    },
    (M = function (t) {
      return t < w
        ? x * t * t
        : t < T
        ? x * Math.pow(t - 1.5 / b, 2) + 0.75
        : t < k
        ? x * (t -= 2.25 / b) * t + 0.9375
        : x * Math.pow(t - 2.625 / b, 2) + 0.984375;
    })
  ),
  $e('Expo', function (t) {
    return t ? Math.pow(2, 10 * (t - 1)) : 0;
  }),
  $e('Circ', function (t) {
    return -(R(1 - t * t) - 1);
  }),
  $e('Sine', function (t) {
    return 1 === t ? 1 : 1 - z(t * E);
  }),
  $e('Back', Ue('in'), Ue('out'), Ue()),
  (ze.SteppedEase =
    ze.steps =
    J.SteppedEase =
      {
        config: function (t, e) {
          void 0 === t && (t = 1);
          var r = 1 / t,
            n = t + (e ? 0 : 1),
            i = e ? 1 : 0;
          return function (t) {
            return (((n * ne(0, 0.99999999, t)) | 0) + i) * r;
          };
        },
      }),
  (O.ease = ze['quad.out']),
  xt(
    'onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt',
    function (t) {
      return (_t += t + ',' + t + 'Params,');
    }
  );
var We = function (t, e) {
    (this.id = D++),
      (t._gsap = this),
      (this.target = t),
      (this.harness = e),
      (this.get = e ? e.get : yt),
      (this.set = e ? e.getSetter : lr);
  },
  He = (function () {
    function t(t) {
      (this.vars = t),
        (this._delay = +t.delay || 0),
        (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) &&
          ((this._rDelay = t.repeatDelay || 0),
          (this._yoyo = !!t.yoyo || !!t.yoyoEase)),
        (this._ts = 1),
        Zt(this, +t.effectDuration, 1, 1),
        (this.data = t.data),
        f && ((this._ctx = f), f.data.push(this)),
        y || De.wake();
    }
    var e = t.prototype;
    return (
      (e.delay = function (t) {
        return t || 0 === t
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + t - this._delay),
            (this._delay = t),
            this)
          : this._delay;
      }),
      (e.effectDuration = function (t) {
        return arguments.length
          ? this.totaleffectDuration(
              this._repeat > 0 ? t + (t + this._rDelay) * this._repeat : t
            )
          : this.totaleffectDuration() && this._dur;
      }),
      (e.totaleffectDuration = function (t) {
        return arguments.length
          ? ((this._dirty = 0),
            Zt(
              this,
              this._repeat < 0
                ? t
                : (t - this._repeat * this._rDelay) / (this._repeat + 1)
            ))
          : this._tDur;
      }),
      (e.totalTime = function (t, e) {
        if ((Re(), !arguments.length)) return this._tTime;
        var r = this._dp;
        if (r && r.smoothChildTiming && this._ts) {
          for (Ut(this, t), !r._dp || r.parent || Wt(r, this); r && r.parent; )
            r.parent._time !==
              r._start +
                (r._ts >= 0
                  ? r._tTime / r._ts
                  : (r.totaleffectDuration() - r._tTime) / -r._ts) &&
              r.totalTime(r._tTime, !0),
              (r = r.parent);
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && t < this._tDur) ||
              (this._ts < 0 && t > 0) ||
              (!this._tDur && !t)) &&
            Ht(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== t ||
            (!this._dur && !e) ||
            (this._initted && Math.abs(this._zTime) === A) ||
            (!t && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = t), Ct(this, t, e)),
          this
        );
      }),
      (e.time = function (t, e) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totaleffectDuration(), t + Yt(this)) %
                (this._dur + this._rDelay) || (t ? this._dur : 0),
              e
            )
          : this._time;
      }),
      (e.totalProgress = function (t, e) {
        return arguments.length
          ? this.totalTime(this.totaleffectDuration() * t, e)
          : this.totaleffectDuration()
          ? Math.min(1, this._tTime / this._tDur)
          : this.rawTime() > 0
          ? 1
          : 0;
      }),
      (e.progress = function (t, e) {
        return arguments.length
          ? this.totalTime(
              this.effectDuration() *
                (!this._yoyo || 1 & this.iteration() ? t : 1 - t) +
                Yt(this),
              e
            )
          : this.effectDuration()
          ? Math.min(1, this._time / this._dur)
          : this.rawTime() > 0
          ? 1
          : 0;
      }),
      (e.iteration = function (t, e) {
        var r = this.effectDuration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (t - 1) * r, e)
          : this._repeat
          ? $t(this._tTime, r) + 1
          : 1;
      }),
      (e.timeScale = function (t, e) {
        if (!arguments.length) return -1e-8 === this._rts ? 0 : this._rts;
        if (this._rts === t) return this;
        var r =
          this.parent && this._ts ? Xt(this.parent._time, this) : this._tTime;
        return (
          (this._rts = +t || 0),
          (this._ts = this._ps || -1e-8 === t ? 0 : this._rts),
          this.totalTime(ne(-Math.abs(this._delay), this._tDur, r), !1 !== e),
          qt(this),
          (function (t) {
            for (var e = t.parent; e && e.parent; )
              (e._dirty = 1), e.totaleffectDuration(), (e = e.parent);
            return t;
          })(this)
        );
      }),
      (e.paused = function (t) {
        return arguments.length
          ? (this._ps !== t &&
              ((this._ps = t),
              t
                ? ((this._pTime =
                    this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (Re(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    1 === this.progress() &&
                      Math.abs(this._zTime) !== A &&
                      (this._tTime -= A)
                  ))),
            this)
          : this._ps;
      }),
      (e.startTime = function (t) {
        if (arguments.length) {
          this._start = t;
          var e = this.parent || this._dp;
          return (
            e && (e._sort || !this.parent) && Ht(e, this, t - this._delay), this
          );
        }
        return this._start;
      }),
      (e.endTime = function (t) {
        return (
          this._start +
          ($(t) ? this.totaleffectDuration() : this.effectDuration()) /
            Math.abs(this._ts || 1)
        );
      }),
      (e.rawTime = function (t) {
        var e = this.parent || this._dp;
        return e
          ? t &&
            (!this._ts ||
              (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
            ? Xt(e.rawTime(t), this)
            : this._tTime
          : this._tTime;
      }),
      (e.revert = function (t) {
        void 0 === t && (t = ut);
        var e = c;
        return (
          (c = t),
          (this._initted || this._startAt) &&
            (this.timeline && this.timeline.revert(t),
            this.totalTime(-0.01, t.suppressEvents)),
          'nested' !== this.data && !1 !== t.kill && this.kill(),
          (c = e),
          this
        );
      }),
      (e.globalTime = function (t) {
        for (var e = this, r = arguments.length ? t : e.rawTime(); e; )
          (r = e._start + r / (Math.abs(e._ts) || 1)), (e = e._dp);
        return !this.parent && this._sat ? this._sat.globalTime(t) : r;
      }),
      (e.repeat = function (t) {
        return arguments.length
          ? ((this._repeat = t === 1 / 0 ? -2 : t), Kt(this))
          : -2 === this._repeat
          ? 1 / 0
          : this._repeat;
      }),
      (e.repeatDelay = function (t) {
        if (arguments.length) {
          var e = this._time;
          return (this._rDelay = t), Kt(this), e ? this.time(e) : this;
        }
        return this._rDelay;
      }),
      (e.yoyo = function (t) {
        return arguments.length ? ((this._yoyo = t), this) : this._yoyo;
      }),
      (e.seek = function (t, e) {
        return this.totalTime(te(this, t), $(e));
      }),
      (e.restart = function (t, e) {
        return this.play().totalTime(t ? -this._delay : 0, $(e));
      }),
      (e.play = function (t, e) {
        return null != t && this.seek(t, e), this.reversed(!1).paused(!1);
      }),
      (e.reverse = function (t, e) {
        return (
          null != t && this.seek(t || this.totaleffectDuration(), e),
          this.reversed(!0).paused(!1)
        );
      }),
      (e.pause = function (t, e) {
        return null != t && this.seek(t, e), this.paused(!0);
      }),
      (e.resume = function () {
        return this.paused(!1);
      }),
      (e.reversed = function (t) {
        return arguments.length
          ? (!!t !== this.reversed() &&
              this.timeScale(-this._rts || (t ? -1e-8 : 0)),
            this)
          : this._rts < 0;
      }),
      (e.invalidate = function () {
        return (this._initted = this._act = 0), (this._zTime = -1e-8), this;
      }),
      (e.isActive = function () {
        var t,
          e = this.parent || this._dp,
          r = this._start;
        return !(
          e &&
          !(
            this._ts &&
            this._initted &&
            e.isActive() &&
            (t = e.rawTime(!0)) >= r &&
            t < this.endTime(!0) - A
          )
        );
      }),
      (e.eventCallback = function (t, e, r) {
        var n = this.vars;
        return arguments.length > 1
          ? (e
              ? ((n[t] = e),
                r && (n[t + 'Params'] = r),
                'onUpdate' === t && (this._onUpdate = e))
              : delete n[t],
            this)
          : n[t];
      }),
      (e.then = function (t) {
        var e = this;
        return new Promise(function (r) {
          var n = B(t) ? t : St,
            i = function () {
              var t = e.then;
              (e.then = null),
                B(n) && (n = n(e)) && (n.then || n === e) && (e.then = t),
                r(n),
                (e.then = t);
            };
          (e._initted && 1 === e.totalProgress() && e._ts >= 0) ||
          (!e._tTime && e._ts < 0)
            ? i()
            : (e._prom = i);
        });
      }),
      (e.kill = function () {
        xe(this);
      }),
      t
    );
  })();
At(He.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -1e-8,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var Ve = (function (t) {
  function e(e, r) {
    var n;
    return (
      void 0 === e && (e = {}),
      ((n = t.call(this, e) || this).labels = {}),
      (n.smoothChildTiming = !!e.smoothChildTiming),
      (n.autoRemoveChildren = !!e.autoRemoveChildren),
      (n._sort = $(e.sortChildren)),
      h && Ht(e.parent || h, o(n), r),
      e.reversed && n.reverse(),
      e.paused && n.paused(!0),
      e.scrollTrigger && Vt(o(n), e.scrollTrigger),
      n
    );
  }
  u(e, t);
  var r = e.prototype;
  return (
    (r.to = function (t, e, r) {
      return ee(0, arguments, this), this;
    }),
    (r.from = function (t, e, r) {
      return ee(1, arguments, this), this;
    }),
    (r.fromTo = function (t, e, r, n) {
      return ee(2, arguments, this), this;
    }),
    (r.set = function (t, e, r) {
      return (
        (e.effectDuration = 0),
        (e.parent = this),
        Rt(e).repeatDelay || (e.repeat = 0),
        (e.immediateRender = !!e.immediateRender),
        new ir(t, e, te(this, r), 1),
        this
      );
    }),
    (r.call = function (t, e, r) {
      return Ht(this, ir.delayedCall(0, t, e), r);
    }),
    (r.staggerTo = function (t, e, r, n, i, s, a) {
      return (
        (r.effectDuration = e),
        (r.stagger = r.stagger || n),
        (r.onComplete = s),
        (r.onCompleteParams = a),
        (r.parent = this),
        new ir(t, r, te(this, i)),
        this
      );
    }),
    (r.staggerFrom = function (t, e, r, n, i, s, a) {
      return (
        (r.runBackwards = 1),
        (Rt(r).immediateRender = $(r.immediateRender)),
        this.staggerTo(t, e, r, n, i, s, a)
      );
    }),
    (r.staggerFromTo = function (t, e, r, n, i, s, a, o) {
      return (
        (n.startAt = r),
        (Rt(n).immediateRender = $(n.immediateRender)),
        this.staggerTo(t, e, n, i, s, a, o)
      );
    }),
    (r.render = function (t, e, r) {
      var n,
        i,
        s,
        a,
        o,
        u,
        l,
        f,
        p,
        d,
        g,
        _,
        m = this._time,
        v = this._dirty ? this.totaleffectDuration() : this._tDur,
        y = this._dur,
        x = t <= 0 ? 0 : wt(t),
        b = this._zTime < 0 != t < 0 && (this._initted || !y);
      if (
        (this !== h && x > v && t >= 0 && (x = v), x !== this._tTime || r || b)
      ) {
        if (
          (m !== this._time &&
            y &&
            ((x += this._time - m), (t += this._time - m)),
          (n = x),
          (p = this._start),
          (u = !(f = this._ts)),
          b && (y || (m = this._zTime), (t || !e) && (this._zTime = t)),
          this._repeat)
        ) {
          if (
            ((g = this._yoyo),
            (o = y + this._rDelay),
            this._repeat < -1 && t < 0)
          )
            return this.totalTime(100 * o + t, e, r);
          if (
            ((n = wt(x % o)),
            x === v
              ? ((a = this._repeat), (n = y))
              : ((a = ~~(x / o)) && a === x / o && ((n = y), a--),
                n > y && (n = y)),
            (d = $t(this._tTime, o)),
            !m &&
              this._tTime &&
              d !== a &&
              this._tTime - d * o - this._dur <= 0 &&
              (d = a),
            g && 1 & a && ((n = y - n), (_ = 1)),
            a !== d && !this._lock)
          ) {
            var w = g && 1 & d,
              T = w === (g && 1 & a);
            if (
              (a < d && (w = !w),
              (m = w ? 0 : x % y ? y : x),
              (this._lock = 1),
              (this.render(m || (_ ? 0 : wt(a * o)), e, !y)._lock = 0),
              (this._tTime = x),
              !e && this.parent && ye(this, 'onRepeat'),
              this.vars.repeatRefresh && !_ && (this.invalidate()._lock = 1),
              (m && m !== this._time) ||
                u !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((y = this._dur),
              (v = this._tDur),
              T &&
                ((this._lock = 2),
                (m = w ? y : -1e-4),
                this.render(m, !0),
                this.vars.repeatRefresh && !_ && this.invalidate()),
              (this._lock = 0),
              !this._ts && !u)
            )
              return this;
            Ne(this, _);
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((l = (function (t, e, r) {
              var n;
              if (r > e)
                for (n = t._first; n && n._start <= r; ) {
                  if ('isPause' === n.data && n._start > e) return n;
                  n = n._next;
                }
              else
                for (n = t._last; n && n._start >= r; ) {
                  if ('isPause' === n.data && n._start < e) return n;
                  n = n._prev;
                }
            })(this, wt(m), wt(n))),
            l && (x -= n - (n = l._start))),
          (this._tTime = x),
          (this._time = n),
          (this._act = !f),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = t),
            (m = 0)),
          !m && n && !e && !a && (ye(this, 'onStart'), this._tTime !== x))
        )
          return this;
        if (n >= m && t >= 0)
          for (i = this._first; i; ) {
            if (
              ((s = i._next), (i._act || n >= i._start) && i._ts && l !== i)
            ) {
              if (i.parent !== this) return this.render(t, e, r);
              if (
                (i.render(
                  i._ts > 0
                    ? (n - i._start) * i._ts
                    : (i._dirty ? i.totaleffectDuration() : i._tDur) +
                        (n - i._start) * i._ts,
                  e,
                  r
                ),
                n !== this._time || (!this._ts && !u))
              ) {
                (l = 0), s && (x += this._zTime = -1e-8);
                break;
              }
            }
            i = s;
          }
        else {
          i = this._last;
          for (var k = t < 0 ? t : n; i; ) {
            if (((s = i._prev), (i._act || k <= i._end) && i._ts && l !== i)) {
              if (i.parent !== this) return this.render(t, e, r);
              if (
                (i.render(
                  i._ts > 0
                    ? (k - i._start) * i._ts
                    : (i._dirty ? i.totaleffectDuration() : i._tDur) +
                        (k - i._start) * i._ts,
                  e,
                  r || (c && (i._initted || i._startAt))
                ),
                n !== this._time || (!this._ts && !u))
              ) {
                (l = 0), s && (x += this._zTime = k ? -1e-8 : A);
                break;
              }
            }
            i = s;
          }
        }
        if (
          l &&
          !e &&
          (this.pause(),
          (l.render(n >= m ? 0 : -1e-8)._zTime = n >= m ? 1 : -1),
          this._ts)
        )
          return (this._start = p), qt(this), this.render(t, e, r);
        this._onUpdate && !e && ye(this, 'onUpdate', !0),
          ((x === v && this._tTime >= this.totaleffectDuration()) ||
            (!x && m)) &&
            ((p !== this._start && Math.abs(f) === Math.abs(this._ts)) ||
              this._lock ||
              ((t || !y) &&
                ((x === v && this._ts > 0) || (!x && this._ts < 0)) &&
                It(this, 1),
              e ||
                (t < 0 && !m) ||
                (!x && !m && v) ||
                (ye(
                  this,
                  x === v && t >= 0 ? 'onComplete' : 'onReverseComplete',
                  !0
                ),
                this._prom &&
                  !(x < v && this.timeScale() > 0) &&
                  this._prom())));
      }
      return this;
    }),
    (r.add = function (t, e) {
      var r = this;
      if ((L(e) || (e = te(this, e, t)), !(t instanceof He))) {
        if (W(t))
          return (
            t.forEach(function (t) {
              return r.add(t, e);
            }),
            this
          );
        if (I(t)) return this.addLabel(t, e);
        if (!B(t)) return this;
        t = ir.delayedCall(0, t);
      }
      return this !== t ? Ht(this, t, e) : this;
    }),
    (r.getChildren = function (t, e, r, n) {
      void 0 === t && (t = !0),
        void 0 === e && (e = !0),
        void 0 === r && (r = !0),
        void 0 === n && (n = -1e8);
      for (var i = [], s = this._first; s; )
        s._start >= n &&
          (s instanceof ir
            ? e && i.push(s)
            : (r && i.push(s), t && i.push.apply(i, s.getChildren(!0, e, r)))),
          (s = s._next);
      return i;
    }),
    (r.getById = function (t) {
      for (var e = this.getChildren(1, 1, 1), r = e.length; r--; )
        if (e[r].vars.id === t) return e[r];
    }),
    (r.remove = function (t) {
      return I(t)
        ? this.removeLabel(t)
        : B(t)
        ? this.killTweensOf(t)
        : (Ft(this, t),
          t === this._recent && (this._recent = this._last),
          Bt(this));
    }),
    (r.totalTime = function (e, r) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = wt(
              De.time -
                (this._ts > 0
                  ? e / this._ts
                  : (this.totaleffectDuration() - e) / -this._ts)
            )),
          t.prototype.totalTime.call(this, e, r),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (r.addLabel = function (t, e) {
      return (this.labels[t] = te(this, e)), this;
    }),
    (r.removeLabel = function (t) {
      return delete this.labels[t], this;
    }),
    (r.addPause = function (t, e, r) {
      var n = ir.delayedCall(0, e || st, r);
      return (
        (n.data = 'isPause'), (this._hasPause = 1), Ht(this, n, te(this, t))
      );
    }),
    (r.removePause = function (t) {
      var e = this._first;
      for (t = te(this, t); e; )
        e._start === t && 'isPause' === e.data && It(e), (e = e._next);
    }),
    (r.killTweensOf = function (t, e, r) {
      for (var n = this.getTweensOf(t, r), i = n.length; i--; )
        Ge !== n[i] && n[i].kill(t, e);
      return this;
    }),
    (r.getTweensOf = function (t, e) {
      for (var r, n = [], i = ue(t), s = this._first, a = L(e); s; )
        s instanceof ir
          ? kt(s._targets, i) &&
            (a
              ? (!Ge || (s._initted && s._ts)) &&
                s.globalTime(0) <= e &&
                s.globalTime(s.totaleffectDuration()) > e
              : !e || s.isActive()) &&
            n.push(s)
          : (r = s.getTweensOf(i, e)).length && n.push.apply(n, r),
          (s = s._next);
      return n;
    }),
    (r.tweenTo = function (t, e) {
      e = e || {};
      var r,
        n = this,
        i = te(n, t),
        s = e,
        a = s.startAt,
        o = s.onStart,
        u = s.onStartParams,
        l = s.immediateRender,
        c = ir.to(
          n,
          At(
            {
              ease: e.ease || 'none',
              lazy: !1,
              immediateRender: !1,
              time: i,
              overwrite: 'auto',
              effectDuration:
                e.effectDuration ||
                Math.abs(
                  (i - (a && 'time' in a ? a.time : n._time)) / n.timeScale()
                ) ||
                A,
              onStart: function () {
                if ((n.pause(), !r)) {
                  var t =
                    e.effectDuration ||
                    Math.abs(
                      (i - (a && 'time' in a ? a.time : n._time)) /
                        n.timeScale()
                    );
                  c._dur !== t && Zt(c, t, 0, 1).render(c._time, !0, !0),
                    (r = 1);
                }
                o && o.apply(c, u || []);
              },
            },
            e
          )
        );
      return l ? c.render(0) : c;
    }),
    (r.tweenFromTo = function (t, e, r) {
      return this.tweenTo(e, At({ startAt: { time: te(this, t) } }, r));
    }),
    (r.recent = function () {
      return this._recent;
    }),
    (r.nextLabel = function (t) {
      return void 0 === t && (t = this._time), ve(this, te(this, t));
    }),
    (r.previousLabel = function (t) {
      return void 0 === t && (t = this._time), ve(this, te(this, t), 1);
    }),
    (r.currentLabel = function (t) {
      return arguments.length
        ? this.seek(t, !0)
        : this.previousLabel(this._time + A);
    }),
    (r.shiftChildren = function (t, e, r) {
      void 0 === r && (r = 0);
      for (var n, i = this._first, s = this.labels; i; )
        i._start >= r && ((i._start += t), (i._end += t)), (i = i._next);
      if (e) for (n in s) s[n] >= r && (s[n] += t);
      return Bt(this);
    }),
    (r.invalidate = function (e) {
      var r = this._first;
      for (this._lock = 0; r; ) r.invalidate(e), (r = r._next);
      return t.prototype.invalidate.call(this, e);
    }),
    (r.clear = function (t) {
      void 0 === t && (t = !0);
      for (var e, r = this._first; r; ) (e = r._next), this.remove(r), (r = e);
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        t && (this.labels = {}),
        Bt(this)
      );
    }),
    (r.totaleffectDuration = function (t) {
      var e,
        r,
        n,
        i = 0,
        s = this,
        a = s._last,
        o = S;
      if (arguments.length)
        return s.timeScale(
          (s._repeat < 0 ? s.effectDuration() : s.totaleffectDuration()) /
            (s.reversed() ? -t : t)
        );
      if (s._dirty) {
        for (n = s.parent; a; )
          (e = a._prev),
            a._dirty && a.totaleffectDuration(),
            (r = a._start) > o && s._sort && a._ts && !s._lock
              ? ((s._lock = 1), (Ht(s, a, r - a._delay, 1)._lock = 0))
              : (o = r),
            r < 0 &&
              a._ts &&
              ((i -= r),
              ((!n && !s._dp) || (n && n.smoothChildTiming)) &&
                ((s._start += r / s._ts), (s._time -= r), (s._tTime -= r)),
              s.shiftChildren(-r, !1, -Infinity),
              (o = 0)),
            a._end > i && a._ts && (i = a._end),
            (a = e);
        Zt(s, s === h && s._time > i ? s._time : i, 1, 1), (s._dirty = 0);
      }
      return s._tDur;
    }),
    (e.updateRoot = function (t) {
      if ((h._ts && (Ct(h, Xt(t, h)), (m = De.frame)), De.frame >= dt)) {
        dt += C.autoSleep || 120;
        var e = h._first;
        if ((!e || !e._ts) && C.autoSleep && De._listeners.length < 2) {
          for (; e && !e._ts; ) e = e._next;
          e || De.sleep();
        }
      }
    }),
    e
  );
})(He);
At(Ve.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var Ge,
  je,
  Qe = function (t, e, r, n, i, s, a) {
    var o,
      u,
      l,
      c,
      f,
      h,
      p,
      d,
      g = new vr(this._pt, t, e, 0, 1, hr, null, i),
      _ = 0,
      m = 0;
    for (
      g.b = r,
        g.e = n,
        r += '',
        (p = ~(n += '').indexOf('random(')) && (n = _e(n)),
        s && (s((d = [r, n]), t, e), (r = d[0]), (n = d[1])),
        u = r.match(j) || [];
      (o = j.exec(n));

    )
      (c = o[0]),
        (f = n.substring(_, o.index)),
        l ? (l = (l + 1) % 5) : 'rgba(' === f.substr(-5) && (l = 1),
        c !== u[m++] &&
          ((h = parseFloat(u[m - 1]) || 0),
          (g._pt = {
            _next: g._pt,
            p: f || 1 === m ? f : ',',
            s: h,
            c: '=' === c.charAt(1) ? Tt(h, c) - h : parseFloat(c) - h,
            m: l && l < 4 ? Math.round : 0,
          }),
          (_ = j.lastIndex));
    return (
      (g.c = _ < n.length ? n.substring(_, n.length) : ''),
      (g.fp = a),
      (Q.test(n) || p) && (g.e = 0),
      (this._pt = g),
      g
    );
  },
  Ze = function (t, e, r, n, i, s, a, o, u, l) {
    B(n) && (n = n(i || 0, t, s));
    var c,
      f = t[e],
      h =
        'get' !== r
          ? r
          : B(f)
          ? u
            ? t[
                e.indexOf('set') || !B(t['get' + e.substr(3)])
                  ? e
                  : 'get' + e.substr(3)
              ](u)
            : t[e]()
          : f,
      p = B(f) ? (u ? or : ar) : sr;
    if (
      (I(n) &&
        (~n.indexOf('random(') && (n = _e(n)),
        '=' === n.charAt(1) &&
          ((c = Tt(h, n) + (ie(h) || 0)) || 0 === c) &&
          (n = c)),
      !l || h !== n || je)
    )
      return isNaN(h * n) || '' === n
        ? (!f && !(e in t) && rt(e, n),
          Qe.call(this, t, e, h, n, p, o || C.stringFilter, u))
        : ((c = new vr(
            this._pt,
            t,
            e,
            +h || 0,
            n - (h || 0),
            'boolean' == typeof f ? fr : cr,
            0,
            p
          )),
          u && (c.fp = u),
          a && c.modifier(a, this, t),
          (this._pt = c));
  },
  Ke = function (t, e, r, n, i, s) {
    var a, o, u, l;
    if (
      ht[t] &&
      !1 !==
        (a = new ht[t]()).init(
          i,
          a.rawVars
            ? e[t]
            : (function (t, e, r, n, i) {
                if (
                  (B(t) && (t = er(t, i, e, r, n)),
                  !Y(t) || (t.style && t.nodeType) || W(t) || U(t))
                )
                  return I(t) ? er(t, i, e, r, n) : t;
                var s,
                  a = {};
                for (s in t) a[s] = er(t[s], i, e, r, n);
                return a;
              })(e[t], n, i, s, r),
          r,
          n,
          s
        ) &&
      ((r._pt = o = new vr(r._pt, i, t, 0, 1, a.render, a, 0, a.priority)),
      r !== v)
    )
      for (u = r._ptLookup[r._targets.indexOf(i)], l = a._props.length; l--; )
        u[a._props[l]] = o;
    return a;
  },
  Je = function t(e, r, n) {
    var i,
      s,
      a,
      o,
      u,
      f,
      p,
      d,
      g,
      _,
      m,
      v,
      y,
      x = e.vars,
      b = x.ease,
      w = x.startAt,
      T = x.immediateRender,
      k = x.lazy,
      M = x.onUpdate,
      C = x.runBackwards,
      P = x.yoyoEase,
      E = x.keyframes,
      D = x.autoRevert,
      R = e._dur,
      z = e._startAt,
      F = e._targets,
      I = e.parent,
      B = I && 'nested' === I.data ? I.vars.targets : F,
      L = 'auto' === e._overwrite && !l,
      N = e.timeline;
    if (
      (N && (!E || !b) && (b = 'none'),
      (e._ease = Ye(b, O.ease)),
      (e._yEase = P ? Le(Ye(!0 === P ? b : P, O.ease)) : 0),
      P &&
        e._yoyo &&
        !e._repeat &&
        ((P = e._yEase), (e._yEase = e._ease), (e._ease = P)),
      (e._from = !N && !!x.runBackwards),
      !N || (E && !x.stagger))
    ) {
      if (
        ((v = (d = F[0] ? vt(F[0]).harness : 0) && x[d.prop]),
        (i = Dt(x, lt)),
        z &&
          (z._zTime < 0 && z.progress(1),
          r < 0 && C && T && !D ? z.render(-1, !0) : z.revert(C && R ? ot : at),
          (z._lazy = 0)),
        w)
      ) {
        if (
          (It(
            (e._startAt = ir.set(
              F,
              At(
                {
                  data: 'isStart',
                  overwrite: !1,
                  parent: I,
                  immediateRender: !0,
                  lazy: !z && $(k),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    M &&
                    function () {
                      return ye(e, 'onUpdate');
                    },
                  stagger: 0,
                },
                w
              )
            ))
          ),
          (e._startAt._dp = 0),
          (e._startAt._sat = e),
          r < 0 && (c || (!T && !D)) && e._startAt.revert(ot),
          T && R && r <= 0 && n <= 0)
        )
          return void (r && (e._zTime = r));
      } else if (C && R && !z)
        if (
          (r && (T = !1),
          (a = At(
            {
              overwrite: !1,
              data: 'isFromStart',
              lazy: T && !z && $(k),
              immediateRender: T,
              stagger: 0,
              parent: I,
            },
            i
          )),
          v && (a[d.prop] = v),
          It((e._startAt = ir.set(F, a))),
          (e._startAt._dp = 0),
          (e._startAt._sat = e),
          r < 0 && (c ? e._startAt.revert(ot) : e._startAt.render(-1, !0)),
          (e._zTime = r),
          T)
        ) {
          if (!r) return;
        } else t(e._startAt, A, A);
      for (
        e._pt = e._ptCache = 0, k = (R && $(k)) || (k && !R), s = 0;
        s < F.length;
        s++
      ) {
        if (
          ((p = (u = F[s])._gsap || mt(F)[s]._gsap),
          (e._ptLookup[s] = _ = {}),
          ft[p.id] && ct.length && Mt(),
          (m = B === F ? s : B.indexOf(u)),
          d &&
            !1 !== (g = new d()).init(u, v || i, e, m, B) &&
            ((e._pt = o =
              new vr(e._pt, u, g.name, 0, 1, g.render, g, 0, g.priority)),
            g._props.forEach(function (t) {
              _[t] = o;
            }),
            g.priority && (f = 1)),
          !d || v)
        )
          for (a in i)
            ht[a] && (g = Ke(a, i, e, m, u, B))
              ? g.priority && (f = 1)
              : (_[a] = o =
                  Ze.call(e, u, a, 'get', i[a], m, B, 0, x.stringFilter));
        e._op && e._op[s] && e.kill(u, e._op[s]),
          L &&
            e._pt &&
            ((Ge = e),
            h.killTweensOf(u, _, e.globalTime(r)),
            (y = !e.parent),
            (Ge = 0)),
          e._pt && k && (ft[p.id] = 1);
      }
      f && mr(e), e._onInit && e._onInit(e);
    }
    (e._onUpdate = M),
      (e._initted = (!e._op || e._pt) && !y),
      E && r <= 0 && N.render(S, !0, !0);
  },
  tr = function (t, e, r, n) {
    var i,
      s,
      a = e.ease || n || 'power1.inOut';
    if (W(e))
      (s = r[t] || (r[t] = [])),
        e.forEach(function (t, r) {
          return s.push({ t: (r / (e.length - 1)) * 100, v: t, e: a });
        });
    else
      for (i in e)
        (s = r[i] || (r[i] = [])),
          'ease' === i || s.push({ t: parseFloat(t), v: e[i], e: a });
  },
  er = function (t, e, r, n, i) {
    return B(t)
      ? t.call(e, r, n, i)
      : I(t) && ~t.indexOf('random(')
      ? _e(t)
      : t;
  },
  rr = _t + 'repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert',
  nr = {};
xt(rr + ',id,stagger,delay,effectDuration,paused,scrollTrigger', function (t) {
  return (nr[t] = 1);
});
var ir = (function (t) {
  function e(e, r, n, i) {
    var s;
    'number' == typeof r && ((n.effectDuration = r), (r = n), (n = null));
    var a,
      u,
      c,
      f,
      p,
      d,
      g,
      _,
      m = (s = t.call(this, i ? r : Rt(r)) || this).vars,
      v = m.effectDuration,
      y = m.delay,
      x = m.immediateRender,
      b = m.stagger,
      w = m.overwrite,
      T = m.keyframes,
      k = m.defaults,
      M = m.scrollTrigger,
      O = m.yoyoEase,
      S = r.parent || h,
      A = (W(e) || U(e) ? L(e[0]) : 'length' in r) ? [e] : ue(e);
    if (
      ((s._targets = A.length
        ? mt(A)
        : nt(
            'GSAP target ' + e + ' not found. https://gsap.com',
            !C.nullTargetWarn
          ) || []),
      (s._ptLookup = []),
      (s._overwrite = w),
      T || b || q(v) || q(y))
    ) {
      if (
        ((r = s.vars),
        (a = s.timeline =
          new Ve({
            data: 'nested',
            defaults: k || {},
            targets: S && 'nested' === S.data ? S.vars.targets : A,
          })).kill(),
        (a.parent = a._dp = o(s)),
        (a._start = 0),
        b || q(v) || q(y))
      ) {
        if (((f = A.length), (g = b && fe(b)), Y(b)))
          for (p in b) ~rr.indexOf(p) && (_ || (_ = {}), (_[p] = b[p]));
        for (u = 0; u < f; u++)
          ((c = Dt(r, nr)).stagger = 0),
            O && (c.yoyoEase = O),
            _ && Pt(c, _),
            (d = A[u]),
            (c.effectDuration = +er(v, o(s), u, d, A)),
            (c.delay = (+er(y, o(s), u, d, A) || 0) - s._delay),
            !b &&
              1 === f &&
              c.delay &&
              ((s._delay = y = c.delay), (s._start += y), (c.delay = 0)),
            a.to(d, c, g ? g(u, d, A) : 0),
            (a._ease = ze.none);
        a.effectDuration() ? (v = y = 0) : (s.timeline = 0);
      } else if (T) {
        Rt(At(a.vars.defaults, { ease: 'none' })),
          (a._ease = Ye(T.ease || r.ease || 'none'));
        var P,
          E,
          D,
          R = 0;
        if (W(T))
          T.forEach(function (t) {
            return a.to(A, t, '>');
          }),
            a.effectDuration();
        else {
          for (p in ((c = {}), T))
            'ease' === p || 'easeEach' === p || tr(p, T[p], c, T.easeEach);
          for (p in c)
            for (
              P = c[p].sort(function (t, e) {
                return t.t - e.t;
              }),
                R = 0,
                u = 0;
              u < P.length;
              u++
            )
              ((D = {
                ease: (E = P[u]).e,
                effectDuration: ((E.t - (u ? P[u - 1].t : 0)) / 100) * v,
              })[p] = E.v),
                a.to(A, D, R),
                (R += D.effectDuration);
          a.effectDuration() < v &&
            a.to({}, { effectDuration: v - a.effectDuration() });
        }
      }
      v || s.effectDuration((v = a.effectDuration()));
    } else s.timeline = 0;
    return (
      !0 !== w || l || ((Ge = o(s)), h.killTweensOf(A), (Ge = 0)),
      Ht(S, o(s), n),
      r.reversed && s.reverse(),
      r.paused && s.paused(!0),
      (x ||
        (!v &&
          !T &&
          s._start === wt(S._time) &&
          $(x) &&
          Nt(o(s)) &&
          'nested' !== S.data)) &&
        ((s._tTime = -1e-8), s.render(Math.max(0, -y) || 0)),
      M && Vt(o(s), M),
      s
    );
  }
  u(e, t);
  var r = e.prototype;
  return (
    (r.render = function (t, e, r) {
      var n,
        i,
        s,
        a,
        o,
        u,
        l,
        f,
        h,
        p = this._time,
        d = this._tDur,
        g = this._dur,
        _ = t < 0,
        m = t > d - A && !_ ? d : t < A ? 0 : t;
      if (g) {
        if (
          m !== this._tTime ||
          !t ||
          r ||
          (!this._initted && this._tTime) ||
          (this._startAt && this._zTime < 0 !== _)
        ) {
          if (((n = m), (f = this.timeline), this._repeat)) {
            if (((a = g + this._rDelay), this._repeat < -1 && _))
              return this.totalTime(100 * a + t, e, r);
            if (
              ((n = wt(m % a)),
              m === d
                ? ((s = this._repeat), (n = g))
                : ((s = ~~(m / a)) && s === wt(m / a) && ((n = g), s--),
                  n > g && (n = g)),
              (u = this._yoyo && 1 & s) && ((h = this._yEase), (n = g - n)),
              (o = $t(this._tTime, a)),
              n === p && !r && this._initted && s === o)
            )
              return (this._tTime = m), this;
            s !== o &&
              (f && this._yEase && Ne(f, u),
              this.vars.repeatRefresh &&
                !u &&
                !this._lock &&
                this._time !== a &&
                this._initted &&
                ((this._lock = r = 1),
                (this.render(wt(a * s), !0).invalidate()._lock = 0)));
          }
          if (!this._initted) {
            if (Gt(this, _ ? t : n, r, e, m)) return (this._tTime = 0), this;
            if (
              !(p === this._time || (r && this.vars.repeatRefresh && s !== o))
            )
              return this;
            if (g !== this._dur) return this.render(t, e, r);
          }
          if (
            ((this._tTime = m),
            (this._time = n),
            !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
            (this.ratio = l = (h || this._ease)(n / g)),
            this._from && (this.ratio = l = 1 - l),
            n && !p && !e && !s && (ye(this, 'onStart'), this._tTime !== m))
          )
            return this;
          for (i = this._pt; i; ) i.r(l, i.d), (i = i._next);
          (f && f.render(t < 0 ? t : f._dur * f._ease(n / this._dur), e, r)) ||
            (this._startAt && (this._zTime = t)),
            this._onUpdate &&
              !e &&
              (_ && Lt(this, t, 0, r), ye(this, 'onUpdate')),
            this._repeat &&
              s !== o &&
              this.vars.onRepeat &&
              !e &&
              this.parent &&
              ye(this, 'onRepeat'),
            (m !== this._tDur && m) ||
              this._tTime !== m ||
              (_ && !this._onUpdate && Lt(this, t, 0, !0),
              (t || !g) &&
                ((m === this._tDur && this._ts > 0) || (!m && this._ts < 0)) &&
                It(this, 1),
              e ||
                (_ && !p) ||
                !(m || p || u) ||
                (ye(this, m === d ? 'onComplete' : 'onReverseComplete', !0),
                this._prom &&
                  !(m < d && this.timeScale() > 0) &&
                  this._prom()));
        }
      } else
        !(function (t, e, r, n) {
          var i,
            s,
            a,
            o = t.ratio,
            u =
              e < 0 ||
              (!e &&
                ((!t._start && jt(t) && (t._initted || !Qt(t))) ||
                  ((t._ts < 0 || t._dp._ts < 0) && !Qt(t))))
                ? 0
                : 1,
            l = t._rDelay,
            f = 0;
          if (
            (l &&
              t._repeat &&
              ((f = ne(0, t._tDur, e)),
              (s = $t(f, l)),
              t._yoyo && 1 & s && (u = 1 - u),
              s !== $t(t._tTime, l) &&
                ((o = 1 - u),
                t.vars.repeatRefresh && t._initted && t.invalidate())),
            u !== o || c || n || t._zTime === A || (!e && t._zTime))
          ) {
            if (!t._initted && Gt(t, e, n, r, f)) return;
            for (
              a = t._zTime,
                t._zTime = e || (r ? A : 0),
                r || (r = e && !a),
                t.ratio = u,
                t._from && (u = 1 - u),
                t._time = 0,
                t._tTime = f,
                i = t._pt;
              i;

            )
              i.r(u, i.d), (i = i._next);
            e < 0 && Lt(t, e, 0, !0),
              t._onUpdate && !r && ye(t, 'onUpdate'),
              f && t._repeat && !r && t.parent && ye(t, 'onRepeat'),
              (e >= t._tDur || e < 0) &&
                t.ratio === u &&
                (u && It(t, 1),
                r ||
                  c ||
                  (ye(t, u ? 'onComplete' : 'onReverseComplete', !0),
                  t._prom && t._prom()));
          } else t._zTime || (t._zTime = e);
        })(this, t, e, r);
      return this;
    }),
    (r.targets = function () {
      return this._targets;
    }),
    (r.invalidate = function (e) {
      return (
        (!e || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(e),
        t.prototype.invalidate.call(this, e)
      );
    }),
    (r.resetTo = function (t, e, r, n, i) {
      y || De.wake(), this._ts || this.play();
      var s = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
      return (
        this._initted || Je(this, s),
        (function (t, e, r, n, i, s, a, o) {
          var u,
            l,
            c,
            f,
            h = ((t._pt && t._ptCache) || (t._ptCache = {}))[e];
          if (!h)
            for (
              h = t._ptCache[e] = [], c = t._ptLookup, f = t._targets.length;
              f--;

            ) {
              if ((u = c[f][e]) && u.d && u.d._pt)
                for (u = u.d._pt; u && u.p !== e && u.fp !== e; ) u = u._next;
              if (!u)
                return (
                  (je = 1),
                  (t.vars[e] = '+=0'),
                  Je(t, a),
                  (je = 0),
                  o ? nt(e + ' not eligible for reset') : 1
                );
              h.push(u);
            }
          for (f = h.length; f--; )
            ((u = (l = h[f])._pt || l).s =
              (!n && 0 !== n) || i ? u.s + (n || 0) + s * u.c : n),
              (u.c = r - u.s),
              l.e && (l.e = bt(r) + ie(l.e)),
              l.b && (l.b = u.s + ie(l.b));
        })(this, t, e, r, n, this._ease(s / this._dur), s, i)
          ? this.resetTo(t, e, r, n, 1)
          : (Ut(this, 0),
            this.parent ||
              zt(
                this._dp,
                this,
                '_first',
                '_last',
                this._dp._sort ? '_start' : 0
              ),
            this.render(0))
      );
    }),
    (r.kill = function (t, e) {
      if ((void 0 === e && (e = 'all'), !(t || (e && 'all' !== e))))
        return (this._lazy = this._pt = 0), this.parent ? xe(this) : this;
      if (this.timeline) {
        var r = this.timeline.totaleffectDuration();
        return (
          this.timeline.killTweensOf(t, e, Ge && !0 !== Ge.vars.overwrite)
            ._first || xe(this),
          this.parent &&
            r !== this.timeline.totaleffectDuration() &&
            Zt(this, (this._dur * this.timeline._tDur) / r, 0, 1),
          this
        );
      }
      var n,
        i,
        s,
        a,
        o,
        u,
        l,
        c = this._targets,
        f = t ? ue(t) : c,
        h = this._ptLookup,
        p = this._pt;
      if (
        (!e || 'all' === e) &&
        (function (t, e) {
          for (
            var r = t.length, n = r === e.length;
            n && r-- && t[r] === e[r];

          );
          return r < 0;
        })(c, f)
      )
        return 'all' === e && (this._pt = 0), xe(this);
      for (
        n = this._op = this._op || [],
          'all' !== e &&
            (I(e) &&
              ((o = {}),
              xt(e, function (t) {
                return (o[t] = 1);
              }),
              (e = o)),
            (e = (function (t, e) {
              var r,
                n,
                i,
                s,
                a = t[0] ? vt(t[0]).harness : 0,
                o = a && a.aliases;
              if (!o) return e;
              for (n in ((r = Pt({}, e)), o))
                if ((n in r))
                  for (i = (s = o[n].split(',')).length; i--; ) r[s[i]] = r[n];
              return r;
            })(c, e))),
          l = c.length;
        l--;

      )
        if (~f.indexOf(c[l]))
          for (o in ((i = h[l]),
          'all' === e
            ? ((n[l] = e), (a = i), (s = {}))
            : ((s = n[l] = n[l] || {}), (a = e)),
          a))
            (u = i && i[o]) &&
              (('kill' in u.d && !0 !== u.d.kill(o)) || Ft(this, u, '_pt'),
              delete i[o]),
              'all' !== s && (s[o] = 1);
      return this._initted && !this._pt && p && xe(this), this;
    }),
    (e.to = function (t, r) {
      return new e(t, r, arguments[2]);
    }),
    (e.from = function (t, e) {
      return ee(1, arguments);
    }),
    (e.delayedCall = function (t, r, n, i) {
      return new e(r, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: t,
        onComplete: r,
        onReverseComplete: r,
        onCompleteParams: n,
        onReverseCompleteParams: n,
        callbackScope: i,
      });
    }),
    (e.fromTo = function (t, e, r) {
      return ee(2, arguments);
    }),
    (e.set = function (t, r) {
      return (
        (r.effectDuration = 0), r.repeatDelay || (r.repeat = 0), new e(t, r)
      );
    }),
    (e.killTweensOf = function (t, e, r) {
      return h.killTweensOf(t, e, r);
    }),
    e
  );
})(He);
At(ir.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 }),
  xt('staggerTo,staggerFrom,staggerFromTo', function (t) {
    ir[t] = function () {
      var e = new Ve(),
        r = se.call(arguments, 0);
      return r.splice('staggerFromTo' === t ? 5 : 4, 0, 0), e[t].apply(e, r);
    };
  });
var sr = function (t, e, r) {
    return (t[e] = r);
  },
  ar = function (t, e, r) {
    return t[e](r);
  },
  or = function (t, e, r, n) {
    return t[e](n.fp, r);
  },
  ur = function (t, e, r) {
    return t.setAttribute(e, r);
  },
  lr = function (t, e) {
    return B(t[e]) ? ar : N(t[e]) && t.setAttribute ? ur : sr;
  },
  cr = function (t, e) {
    return e.set(e.t, e.p, Math.round(1e6 * (e.s + e.c * t)) / 1e6, e);
  },
  fr = function (t, e) {
    return e.set(e.t, e.p, !!(e.s + e.c * t), e);
  },
  hr = function (t, e) {
    var r = e._pt,
      n = '';
    if (!t && e.b) n = e.b;
    else if (1 === t && e.e) n = e.e;
    else {
      for (; r; )
        (n =
          r.p +
          (r.m ? r.m(r.s + r.c * t) : Math.round(1e4 * (r.s + r.c * t)) / 1e4) +
          n),
          (r = r._next);
      n += e.c;
    }
    e.set(e.t, e.p, n, e);
  },
  pr = function (t, e) {
    for (var r = e._pt; r; ) r.r(t, r.d), (r = r._next);
  },
  dr = function (t, e, r, n) {
    for (var i, s = this._pt; s; )
      (i = s._next), s.p === n && s.modifier(t, e, r), (s = i);
  },
  gr = function (t) {
    for (var e, r, n = this._pt; n; )
      (r = n._next),
        (n.p === t && !n.op) || n.op === t
          ? Ft(this, n, '_pt')
          : n.dep || (e = 1),
        (n = r);
    return !e;
  },
  _r = function (t, e, r, n) {
    n.mSet(t, e, n.m.call(n.tween, r, n.mt), n);
  },
  mr = function (t) {
    for (var e, r, n, i, s = t._pt; s; ) {
      for (e = s._next, r = n; r && r.pr > s.pr; ) r = r._next;
      (s._prev = r ? r._prev : i) ? (s._prev._next = s) : (n = s),
        (s._next = r) ? (r._prev = s) : (i = s),
        (s = e);
    }
    t._pt = n;
  },
  vr = (function () {
    function t(t, e, r, n, i, s, a, o, u) {
      (this.t = e),
        (this.s = n),
        (this.c = i),
        (this.p = r),
        (this.r = s || cr),
        (this.d = a || this),
        (this.set = o || sr),
        (this.pr = u || 0),
        (this._next = t),
        t && (t._prev = this);
    }
    return (
      (t.prototype.modifier = function (t, e, r) {
        (this.mSet = this.mSet || this.set),
          (this.set = _r),
          (this.m = t),
          (this.mt = r),
          (this.tween = e);
      }),
      t
    );
  })();
xt(
  _t +
    'parent,effectDuration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger',
  function (t) {
    return (lt[t] = 1);
  }
),
  (J.TweenMax = J.TweenLite = ir),
  (J.TimelineLite = J.TimelineMax = Ve),
  (h = new Ve({
    sortChildren: !1,
    defaults: O,
    autoRemoveChildren: !0,
    id: 'root',
    smoothChildTiming: !0,
  })),
  (C.stringFilter = Ee);
var yr = [],
  xr = {},
  br = [],
  wr = 0,
  Tr = 0,
  kr = function (t) {
    return (xr[t] || br).map(function (t) {
      return t();
    });
  },
  Mr = function () {
    var t = Date.now(),
      e = [];
    t - wr > 2 &&
      (kr('matchMediaInit'),
      yr.forEach(function (t) {
        var r,
          n,
          i,
          s,
          a = t.queries,
          o = t.conditions;
        for (n in a)
          (r = p.matchMedia(a[n]).matches) && (i = 1),
            r !== o[n] && ((o[n] = r), (s = 1));
        s && (t.revert(), i && e.push(t));
      }),
      kr('matchMediaRevert'),
      e.forEach(function (t) {
        return t.onMatch(t, function (e) {
          return t.add(null, e);
        });
      }),
      (wr = t),
      kr('matchMedia'));
  },
  Cr = (function () {
    function t(t, e) {
      (this.selector = e && le(e)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = Tr++),
        t && this.add(t);
    }
    var e = t.prototype;
    return (
      (e.add = function (t, e, r) {
        B(t) && ((r = e), (e = t), (t = B));
        var n = this,
          i = function () {
            var t,
              i = f,
              s = n.selector;
            return (
              i && i !== n && i.data.push(n),
              r && (n.selector = le(r)),
              (f = n),
              (t = e.apply(n, arguments)),
              B(t) && n._r.push(t),
              (f = i),
              (n.selector = s),
              (n.isReverted = !1),
              t
            );
          };
        return (
          (n.last = i),
          t === B
            ? i(n, function (t) {
                return n.add(null, t);
              })
            : t
            ? (n[t] = i)
            : i
        );
      }),
      (e.ignore = function (t) {
        var e = f;
        (f = null), t(this), (f = e);
      }),
      (e.getTweens = function () {
        var e = [];
        return (
          this.data.forEach(function (r) {
            return r instanceof t
              ? e.push.apply(e, r.getTweens())
              : r instanceof ir &&
                  !(r.parent && 'nested' === r.parent.data) &&
                  e.push(r);
          }),
          e
        );
      }),
      (e.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (e.kill = function (t, e) {
        var r = this;
        if (
          (t
            ? (function () {
                for (var e, n = r.getTweens(), i = r.data.length; i--; )
                  'isFlip' === (e = r.data[i]).data &&
                    (e.revert(),
                    e.getChildren(!0, !0, !1).forEach(function (t) {
                      return n.splice(n.indexOf(t), 1);
                    }));
                for (
                  n
                    .map(function (t) {
                      return {
                        g:
                          t._dur ||
                          t._delay ||
                          (t._sat && !t._sat.vars.immediateRender)
                            ? t.globalTime(0)
                            : -1 / 0,
                        t: t,
                      };
                    })
                    .sort(function (t, e) {
                      return e.g - t.g || -1 / 0;
                    })
                    .forEach(function (e) {
                      return e.t.revert(t);
                    }),
                    i = r.data.length;
                  i--;

                )
                  (e = r.data[i]) instanceof Ve
                    ? 'nested' !== e.data &&
                      (e.scrollTrigger && e.scrollTrigger.revert(), e.kill())
                    : !(e instanceof ir) && e.revert && e.revert(t);
                r._r.forEach(function (e) {
                  return e(t, r);
                }),
                  (r.isReverted = !0);
              })()
            : this.data.forEach(function (t) {
                return t.kill && t.kill();
              }),
          this.clear(),
          e)
        )
          for (var n = yr.length; n--; )
            yr[n].id === this.id && yr.splice(n, 1);
      }),
      (e.revert = function (t) {
        this.kill(t || {});
      }),
      t
    );
  })(),
  Or = (function () {
    function t(t) {
      (this.contexts = []), (this.scope = t), f && f.data.push(this);
    }
    var e = t.prototype;
    return (
      (e.add = function (t, e, r) {
        Y(t) || (t = { matches: t });
        var n,
          i,
          s,
          a = new Cr(0, r || this.scope),
          o = (a.conditions = {});
        for (i in (f && !a.selector && (a.selector = f.selector),
        this.contexts.push(a),
        (e = a.add('onMatch', e)),
        (a.queries = t),
        t))
          'all' === i
            ? (s = 1)
            : (n = p.matchMedia(t[i])) &&
              (yr.indexOf(a) < 0 && yr.push(a),
              (o[i] = n.matches) && (s = 1),
              n.addListener
                ? n.addListener(Mr)
                : n.addEventListener('change', Mr));
        return (
          s &&
            e(a, function (t) {
              return a.add(null, t);
            }),
          this
        );
      }),
      (e.revert = function (t) {
        this.kill(t || {});
      }),
      (e.kill = function (t) {
        this.contexts.forEach(function (e) {
          return e.kill(t, !0);
        });
      }),
      t
    );
  })(),
  Sr = {
    registerPlugin: function () {
      for (var t = arguments.length, e = new Array(t), r = 0; r < t; r++)
        e[r] = arguments[r];
      e.forEach(function (t) {
        return we(t);
      });
    },
    timeline: function (t) {
      return new Ve(t);
    },
    getTweensOf: function (t, e) {
      return h.getTweensOf(t, e);
    },
    getProperty: function (t, e, r, n) {
      I(t) && (t = ue(t)[0]);
      var i = vt(t || {}).get,
        s = r ? St : Ot;
      return (
        'native' === r && (r = ''),
        t
          ? e
            ? s(((ht[e] && ht[e].get) || i)(t, e, r, n))
            : function (e, r, n) {
                return s(((ht[e] && ht[e].get) || i)(t, e, r, n));
              }
          : t
      );
    },
    quickSetter: function (t, e, r) {
      if ((t = ue(t)).length > 1) {
        var n = t.map(function (t) {
            return Er.quickSetter(t, e, r);
          }),
          i = n.length;
        return function (t) {
          for (var e = i; e--; ) n[e](t);
        };
      }
      t = t[0] || {};
      var s = ht[e],
        a = vt(t),
        o = (a.harness && (a.harness.aliases || {})[e]) || e,
        u = s
          ? function (e) {
              var n = new s();
              (v._pt = 0),
                n.init(t, r ? e + r : e, v, 0, [t]),
                n.render(1, n),
                v._pt && pr(1, v);
            }
          : a.set(t, o);
      return s
        ? u
        : function (e) {
            return u(t, o, r ? e + r : e, a, 1);
          };
    },
    quickTo: function (t, e, r) {
      var n,
        i = Er.to(
          t,
          Pt((((n = {})[e] = '+=0.1'), (n.paused = !0), n), r || {})
        ),
        s = function (t, r, n) {
          return i.resetTo(e, t, r, n);
        };
      return (s.tween = i), s;
    },
    isTweening: function (t) {
      return h.getTweensOf(t, !0).length > 0;
    },
    defaults: function (t) {
      return t && t.ease && (t.ease = Ye(t.ease, O.ease)), Et(O, t || {});
    },
    config: function (t) {
      return Et(C, t || {});
    },
    registerEffect: function (t) {
      var e = t.name,
        r = t.effect,
        n = t.plugins,
        i = t.defaults,
        s = t.extendTimeline;
      (n || '').split(',').forEach(function (t) {
        return (
          t && !ht[t] && !J[t] && nt(e + ' effect requires ' + t + ' plugin.')
        );
      }),
        (pt[e] = function (t, e, n) {
          return r(ue(t), At(e || {}, i), n);
        }),
        s &&
          (Ve.prototype[e] = function (t, r, n) {
            return this.add(pt[e](t, Y(r) ? r : (n = r) && {}, this), n);
          });
    },
    registerEase: function (t, e) {
      ze[t] = Ye(e);
    },
    parseEase: function (t, e) {
      return arguments.length ? Ye(t, e) : ze;
    },
    getById: function (t) {
      return h.getById(t);
    },
    exportRoot: function (t, e) {
      void 0 === t && (t = {});
      var r,
        n,
        i = new Ve(t);
      for (
        i.smoothChildTiming = $(t.smoothChildTiming),
          h.remove(i),
          i._dp = 0,
          i._time = i._tTime = h._time,
          r = h._first;
        r;

      )
        (n = r._next),
          (!e &&
            !r._dur &&
            r instanceof ir &&
            r.vars.onComplete === r._targets[0]) ||
            Ht(i, r, r._start - r._delay),
          (r = n);
      return Ht(h, i, 0), i;
    },
    context: function (t, e) {
      return t ? new Cr(t, e) : f;
    },
    matchMedia: function (t) {
      return new Or(t);
    },
    matchMediaRefresh: function () {
      return (
        yr.forEach(function (t) {
          var e,
            r,
            n = t.conditions;
          for (r in n) n[r] && ((n[r] = !1), (e = 1));
          e && t.revert();
        }) || Mr()
      );
    },
    addEventListener: function (t, e) {
      var r = xr[t] || (xr[t] = []);
      ~r.indexOf(e) || r.push(e);
    },
    removeEventListener: function (t, e) {
      var r = xr[t],
        n = r && r.indexOf(e);
      n >= 0 && r.splice(n, 1);
    },
    utils: {
      wrap: function t(e, r, n) {
        var i = r - e;
        return W(e)
          ? ge(e, t(0, e.length), r)
          : re(n, function (t) {
              return ((i + ((t - e) % i)) % i) + e;
            });
      },
      wrapYoyo: function t(e, r, n) {
        var i = r - e,
          s = 2 * i;
        return W(e)
          ? ge(e, t(0, e.length - 1), r)
          : re(n, function (t) {
              return e + ((t = (s + ((t - e) % s)) % s || 0) > i ? s - t : t);
            });
      },
      distribute: fe,
      random: de,
      snap: pe,
      normalize: function (t, e, r) {
        return me(t, e, 0, 1, r);
      },
      getUnit: ie,
      clamp: function (t, e, r) {
        return re(r, function (r) {
          return ne(t, e, r);
        });
      },
      splitColor: Ce,
      toArray: ue,
      selector: le,
      mapRange: me,
      pipe: function () {
        for (var t = arguments.length, e = new Array(t), r = 0; r < t; r++)
          e[r] = arguments[r];
        return function (t) {
          return e.reduce(function (t, e) {
            return e(t);
          }, t);
        };
      },
      unitize: function (t, e) {
        return function (r) {
          return t(parseFloat(r)) + (e || ie(r));
        };
      },
      interpolate: function t(e, r, n, i) {
        var s = isNaN(e + r)
          ? 0
          : function (t) {
              return (1 - t) * e + t * r;
            };
        if (!s) {
          var a,
            o,
            u,
            l,
            c,
            f = I(e),
            h = {};
          if ((!0 === n && (i = 1) && (n = null), f))
            (e = { p: e }), (r = { p: r });
          else if (W(e) && !W(r)) {
            for (u = [], l = e.length, c = l - 2, o = 1; o < l; o++)
              u.push(t(e[o - 1], e[o]));
            l--,
              (s = function (t) {
                t *= l;
                var e = Math.min(c, ~~t);
                return u[e](t - e);
              }),
              (n = r);
          } else i || (e = Pt(W(e) ? [] : {}, e));
          if (!u) {
            for (a in r) Ze.call(h, e, a, 'get', r[a]);
            s = function (t) {
              return pr(t, h) || (f ? e.p : e);
            };
          }
        }
        return re(n, s);
      },
      shuffle: ce,
    },
    install: et,
    effects: pt,
    ticker: De,
    updateRoot: Ve.updateRoot,
    plugins: ht,
    globalTimeline: h,
    core: {
      PropTween: vr,
      globals: it,
      Tween: ir,
      Timeline: Ve,
      Animation: He,
      getCache: vt,
      _removeLinkedListItem: Ft,
      reverting: function () {
        return c;
      },
      context: function (t) {
        return t && f && (f.data.push(t), (t._ctx = f)), f;
      },
      suppressOverwrites: function (t) {
        return (l = t);
      },
    },
  };
xt('to,from,fromTo,delayedCall,set,killTweensOf', function (t) {
  return (Sr[t] = ir[t]);
}),
  De.add(Ve.updateRoot),
  (v = Sr.to({}, { effectDuration: 0 }));
var Ar = function (t, e) {
    for (var r = t._pt; r && r.p !== e && r.op !== e && r.fp !== e; )
      r = r._next;
    return r;
  },
  Pr = function (t, e) {
    return {
      name: t,
      rawVars: 1,
      init: function (t, r, n) {
        n._onInit = function (t) {
          var n, i;
          if (
            (I(r) &&
              ((n = {}),
              xt(r, function (t) {
                return (n[t] = 1);
              }),
              (r = n)),
            e)
          ) {
            for (i in ((n = {}), r)) n[i] = e(r[i]);
            r = n;
          }
          !(function (t, e) {
            var r,
              n,
              i,
              s = t._targets;
            for (r in e)
              for (n = s.length; n--; )
                (i = t._ptLookup[n][r]) &&
                  (i = i.d) &&
                  (i._pt && (i = Ar(i, r)),
                  i && i.modifier && i.modifier(e[r], t, s[n], r));
          })(t, r);
        };
      },
    };
  },
  Er =
    Sr.registerPlugin(
      {
        name: 'attr',
        init: function (t, e, r, n, i) {
          var s, a, o;
          for (s in ((this.tween = r), e))
            (o = t.getAttribute(s) || ''),
              ((a = this.add(
                t,
                'setAttribute',
                (o || 0) + '',
                e[s],
                n,
                i,
                0,
                0,
                s
              )).op = s),
              (a.b = o),
              this._props.push(s);
        },
        render: function (t, e) {
          for (var r = e._pt; r; )
            c ? r.set(r.t, r.p, r.b, r) : r.r(t, r.d), (r = r._next);
        },
      },
      {
        name: 'endArray',
        init: function (t, e) {
          for (var r = e.length; r--; )
            this.add(t, r, t[r] || 0, e[r], 0, 0, 0, 0, 0, 1);
        },
      },
      Pr('roundProps', he),
      Pr('modifiers'),
      Pr('snap', pe)
    ) || Sr;
(ir.version = Ve.version = Er.version = '3.12.5'),
  (_ = 1),
  X() && Re(),
  ze.Power0,
  ze.Power1,
  ze.Power2,
  ze.Power3,
  ze.Power4,
  ze.Linear,
  ze.Quad,
  ze.Cubic,
  ze.Quart,
  ze.Quint,
  ze.Strong,
  ze.Elastic,
  ze.Back,
  ze.SteppedEase,
  ze.Bounce,
  ze.Sine,
  ze.Expo,
  ze.Circ;
/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var Dr,
  Rr,
  zr,
  Fr,
  Ir,
  Br,
  Lr,
  Nr,
  Yr = {},
  $r = 180 / Math.PI,
  Xr = Math.PI / 180,
  qr = Math.atan2,
  Ur = /([A-Z])/g,
  Wr = /(left|right|width|margin|padding|x)/i,
  Hr = /[\s,\(]\S/,
  Vr = {
    autoAlpha: 'opacity,visibility',
    scale: 'scaleX,scaleY',
    alpha: 'opacity',
  },
  Gr = function (t, e) {
    return e.set(e.t, e.p, Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u, e);
  },
  jr = function (t, e) {
    return e.set(
      e.t,
      e.p,
      1 === t ? e.e : Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u,
      e
    );
  },
  Qr = function (t, e) {
    return e.set(
      e.t,
      e.p,
      t ? Math.round(1e4 * (e.s + e.c * t)) / 1e4 + e.u : e.b,
      e
    );
  },
  Zr = function (t, e) {
    var r = e.s + e.c * t;
    e.set(e.t, e.p, ~~(r + (r < 0 ? -0.5 : 0.5)) + e.u, e);
  },
  Kr = function (t, e) {
    return e.set(e.t, e.p, t ? e.e : e.b, e);
  },
  Jr = function (t, e) {
    return e.set(e.t, e.p, 1 !== t ? e.b : e.e, e);
  },
  tn = function (t, e, r) {
    return (t.style[e] = r);
  },
  en = function (t, e, r) {
    return t.style.setProperty(e, r);
  },
  rn = function (t, e, r) {
    return (t._gsap[e] = r);
  },
  nn = function (t, e, r) {
    return (t._gsap.scaleX = t._gsap.scaleY = r);
  },
  sn = function (t, e, r, n, i) {
    var s = t._gsap;
    (s.scaleX = s.scaleY = r), s.renderTransform(i, s);
  },
  an = function (t, e, r, n, i) {
    var s = t._gsap;
    (s[e] = r), s.renderTransform(i, s);
  },
  on = 'transform',
  un = on + 'Origin',
  ln = function t(e, r) {
    var n = this,
      i = this.target,
      s = i.style,
      a = i._gsap;
    if (e in Yr && s) {
      if (((this.tfm = this.tfm || {}), 'transform' === e))
        return Vr.transform.split(',').forEach(function (e) {
          return t.call(n, e, r);
        });
      if (
        (~(e = Vr[e] || e).indexOf(',')
          ? e.split(',').forEach(function (t) {
              return (n.tfm[t] = On(i, t));
            })
          : (this.tfm[e] = a.x ? a[e] : On(i, e)),
        e === un && (this.tfm.zOrigin = a.zOrigin),
        this.props.indexOf(on) >= 0)
      )
        return;
      a.svg &&
        ((this.svgo = i.getAttribute('data-svg-origin')),
        this.props.push(un, r, '')),
        (e = on);
    }
    (s || r) && this.props.push(e, r, s[e]);
  },
  cn = function (t) {
    t.translate &&
      (t.removeProperty('translate'),
      t.removeProperty('scale'),
      t.removeProperty('rotate'));
  },
  fn = function () {
    var t,
      e,
      r = this.props,
      n = this.target,
      i = n.style,
      s = n._gsap;
    for (t = 0; t < r.length; t += 3)
      r[t + 1]
        ? (n[r[t]] = r[t + 2])
        : r[t + 2]
        ? (i[r[t]] = r[t + 2])
        : i.removeProperty(
            '--' === r[t].substr(0, 2)
              ? r[t]
              : r[t].replace(Ur, '-$1').toLowerCase()
          );
    if (this.tfm) {
      for (e in this.tfm) s[e] = this.tfm[e];
      s.svg &&
        (s.renderTransform(),
        n.setAttribute('data-svg-origin', this.svgo || '')),
        ((t = Lr()) && t.isStart) ||
          i[on] ||
          (cn(i),
          s.zOrigin &&
            i[un] &&
            ((i[un] += ' ' + s.zOrigin + 'px'),
            (s.zOrigin = 0),
            s.renderTransform()),
          (s.uncache = 1));
    }
  },
  hn = function (t, e) {
    var r = { target: t, props: [], revert: fn, save: ln };
    return (
      t._gsap || Er.core.getCache(t),
      e &&
        e.split(',').forEach(function (t) {
          return r.save(t);
        }),
      r
    );
  },
  pn = function (t, e) {
    var r = Rr.createElementNS
      ? Rr.createElementNS(
          (e || 'http://www.w3.org/1999/xhtml').replace(/^https/, 'http'),
          t
        )
      : Rr.createElement(t);
    return r && r.style ? r : Rr.createElement(t);
  },
  dn = function t(e, r, n) {
    var i = getComputedStyle(e);
    return (
      i[r] ||
      i.getPropertyValue(r.replace(Ur, '-$1').toLowerCase()) ||
      i.getPropertyValue(r) ||
      (!n && t(e, _n(r) || r, 1)) ||
      ''
    );
  },
  gn = 'O,Moz,ms,Ms,Webkit'.split(','),
  _n = function (t, e, r) {
    var n = (e || Ir).style,
      i = 5;
    if (t in n && !r) return t;
    for (
      t = t.charAt(0).toUpperCase() + t.substr(1);
      i-- && !(gn[i] + t in n);

    );
    return i < 0 ? null : (3 === i ? 'ms' : i >= 0 ? gn[i] : '') + t;
  },
  mn = function () {
    'undefined' != typeof window &&
      window.document &&
      ((Dr = window),
      (Rr = Dr.document),
      (zr = Rr.documentElement),
      (Ir = pn('div') || { style: {} }),
      pn('div'),
      (on = _n(on)),
      (un = on + 'Origin'),
      (Ir.style.cssText =
        'border-width:0;line-height:0;position:absolute;padding:0'),
      (Nr = !!_n('perspective')),
      (Lr = Er.core.reverting),
      (Fr = 1));
  },
  vn = function t(e) {
    var r,
      n = pn(
        'svg',
        (this.ownerSVGElement && this.ownerSVGElement.getAttribute('xmlns')) ||
          'http://www.w3.org/2000/svg'
      ),
      i = this.parentNode,
      s = this.nextSibling,
      a = this.style.cssText;
    if (
      (zr.appendChild(n),
      n.appendChild(this),
      (this.style.display = 'block'),
      e)
    )
      try {
        (r = this.getBBox()),
          (this._gsapBBox = this.getBBox),
          (this.getBBox = t);
      } catch (t) {}
    else this._gsapBBox && (r = this._gsapBBox());
    return (
      i && (s ? i.insertBefore(this, s) : i.appendChild(this)),
      zr.removeChild(n),
      (this.style.cssText = a),
      r
    );
  },
  yn = function (t, e) {
    for (var r = e.length; r--; )
      if (t.hasAttribute(e[r])) return t.getAttribute(e[r]);
  },
  xn = function (t) {
    var e;
    try {
      e = t.getBBox();
    } catch (r) {
      e = vn.call(t, !0);
    }
    return (
      (e && (e.width || e.height)) || t.getBBox === vn || (e = vn.call(t, !0)),
      !e || e.width || e.x || e.y
        ? e
        : {
            x: +yn(t, ['x', 'cx', 'x1']) || 0,
            y: +yn(t, ['y', 'cy', 'y1']) || 0,
            width: 0,
            height: 0,
          }
    );
  },
  bn = function (t) {
    return !(!t.getCTM || (t.parentNode && !t.ownerSVGElement) || !xn(t));
  },
  wn = function (t, e) {
    if (e) {
      var r,
        n = t.style;
      e in Yr && e !== un && (e = on),
        n.removeProperty
          ? (('ms' !== (r = e.substr(0, 2)) && 'webkit' !== e.substr(0, 6)) ||
              (e = '-' + e),
            n.removeProperty(
              '--' === r ? e : e.replace(Ur, '-$1').toLowerCase()
            ))
          : n.removeAttribute(e);
    }
  },
  Tn = function (t, e, r, n, i, s) {
    var a = new vr(t._pt, e, r, 0, 1, s ? Jr : Kr);
    return (t._pt = a), (a.b = n), (a.e = i), t._props.push(r), a;
  },
  kn = { deg: 1, rad: 1, turn: 1 },
  Mn = { grid: 1, flex: 1 },
  Cn = function t(e, r, n, i) {
    var s,
      a,
      o,
      u,
      l = parseFloat(n) || 0,
      c = (n + '').trim().substr((l + '').length) || 'px',
      f = Ir.style,
      h = Wr.test(r),
      p = 'svg' === e.tagName.toLowerCase(),
      d = (p ? 'client' : 'offset') + (h ? 'Width' : 'Height'),
      g = 100,
      _ = 'px' === i,
      m = '%' === i;
    if (i === c || !l || kn[i] || kn[c]) return l;
    if (
      ('px' !== c && !_ && (l = t(e, r, n, 'px')),
      (u = e.getCTM && bn(e)),
      (m || '%' === c) && (Yr[r] || ~r.indexOf('adius')))
    )
      return (
        (s = u ? e.getBBox()[h ? 'width' : 'height'] : e[d]),
        bt(m ? (l / s) * g : (l / 100) * s)
      );
    if (
      ((f[h ? 'width' : 'height'] = g + (_ ? c : i)),
      (a =
        ~r.indexOf('adius') || ('em' === i && e.appendChild && !p)
          ? e
          : e.parentNode),
      u && (a = (e.ownerSVGElement || {}).parentNode),
      (a && a !== Rr && a.appendChild) || (a = Rr.body),
      (o = a._gsap) && m && o.width && h && o.time === De.time && !o.uncache)
    )
      return bt((l / o.width) * g);
    if (!m || ('height' !== r && 'width' !== r))
      (m || '%' === c) &&
        !Mn[dn(a, 'display')] &&
        (f.position = dn(e, 'position')),
        a === e && (f.position = 'static'),
        a.appendChild(Ir),
        (s = Ir[d]),
        a.removeChild(Ir),
        (f.position = 'absolute');
    else {
      var v = e.style[r];
      (e.style[r] = g + i), (s = e[d]), v ? (e.style[r] = v) : wn(e, r);
    }
    return (
      h && m && (((o = vt(a)).time = De.time), (o.width = a[d])),
      bt(_ ? (s * l) / g : s && l ? (g / s) * l : 0)
    );
  },
  On = function (t, e, r, n) {
    var i;
    return (
      Fr || mn(),
      e in Vr &&
        'transform' !== e &&
        ~(e = Vr[e]).indexOf(',') &&
        (e = e.split(',')[0]),
      Yr[e] && 'transform' !== e
        ? ((i = Ln(t, n)),
          (i =
            'transformOrigin' !== e
              ? i[e]
              : i.svg
              ? i.origin
              : Nn(dn(t, un)) + ' ' + i.zOrigin + 'px'))
        : (!(i = t.style[e]) ||
            'auto' === i ||
            n ||
            ~(i + '').indexOf('calc(')) &&
          (i =
            (En[e] && En[e](t, e, r)) ||
            dn(t, e) ||
            yt(t, e) ||
            ('opacity' === e ? 1 : 0)),
      r && !~(i + '').trim().indexOf(' ') ? Cn(t, e, i, r) + r : i
    );
  },
  Sn = function (t, e, r, n) {
    if (!r || 'none' === r) {
      var i = _n(e, t, 1),
        s = i && dn(t, i, 1);
      s && s !== r
        ? ((e = i), (r = s))
        : 'borderColor' === e && (r = dn(t, 'borderTopColor'));
    }
    var a,
      o,
      u,
      l,
      c,
      f,
      h,
      p,
      d,
      g,
      _,
      m = new vr(this._pt, t.style, e, 0, 1, hr),
      v = 0,
      y = 0;
    if (
      ((m.b = r),
      (m.e = n),
      (r += ''),
      'auto' === (n += '') &&
        ((f = t.style[e]),
        (t.style[e] = n),
        (n = dn(t, e) || n),
        f ? (t.style[e] = f) : wn(t, e)),
      Ee((a = [r, n])),
      (n = a[1]),
      (u = (r = a[0]).match(G) || []),
      (n.match(G) || []).length)
    ) {
      for (; (o = G.exec(n)); )
        (h = o[0]),
          (d = n.substring(v, o.index)),
          c
            ? (c = (c + 1) % 5)
            : ('rgba(' !== d.substr(-5) && 'hsla(' !== d.substr(-5)) || (c = 1),
          h !== (f = u[y++] || '') &&
            ((l = parseFloat(f) || 0),
            (_ = f.substr((l + '').length)),
            '=' === h.charAt(1) && (h = Tt(l, h) + _),
            (p = parseFloat(h)),
            (g = h.substr((p + '').length)),
            (v = G.lastIndex - g.length),
            g ||
              ((g = g || C.units[e] || _),
              v === n.length && ((n += g), (m.e += g))),
            _ !== g && (l = Cn(t, e, f, g) || 0),
            (m._pt = {
              _next: m._pt,
              p: d || 1 === y ? d : ',',
              s: l,
              c: p - l,
              m: (c && c < 4) || 'zIndex' === e ? Math.round : 0,
            }));
      m.c = v < n.length ? n.substring(v, n.length) : '';
    } else m.r = 'display' === e && 'none' === n ? Jr : Kr;
    return Q.test(n) && (m.e = 0), (this._pt = m), m;
  },
  An = { top: '0%', bottom: '100%', left: '0%', right: '100%', center: '50%' },
  Pn = function (t, e) {
    if (e.tween && e.tween._time === e.tween._dur) {
      var r,
        n,
        i,
        s = e.t,
        a = s.style,
        o = e.u,
        u = s._gsap;
      if ('all' === o || !0 === o) (a.cssText = ''), (n = 1);
      else
        for (i = (o = o.split(',')).length; --i > -1; )
          (r = o[i]),
            Yr[r] && ((n = 1), (r = 'transformOrigin' === r ? un : on)),
            wn(s, r);
      n &&
        (wn(s, on),
        u &&
          (u.svg && s.removeAttribute('transform'),
          Ln(s, 1),
          (u.uncache = 1),
          cn(a)));
    }
  },
  En = {
    clearProps: function (t, e, r, n, i) {
      if ('isFromStart' !== i.data) {
        var s = (t._pt = new vr(t._pt, e, r, 0, 0, Pn));
        return (s.u = n), (s.pr = -10), (s.tween = i), t._props.push(r), 1;
      }
    },
  },
  Dn = [1, 0, 0, 1, 0, 0],
  Rn = {},
  zn = function (t) {
    return 'matrix(1, 0, 0, 1, 0, 0)' === t || 'none' === t || !t;
  },
  Fn = function (t) {
    var e = dn(t, on);
    return zn(e) ? Dn : e.substr(7).match(V).map(bt);
  },
  In = function (t, e) {
    var r,
      n,
      i,
      s,
      a = t._gsap || vt(t),
      o = t.style,
      u = Fn(t);
    return a.svg && t.getAttribute('transform')
      ? '1,0,0,1,0,0' ===
        (u = [
          (i = t.transform.baseVal.consolidate().matrix).a,
          i.b,
          i.c,
          i.d,
          i.e,
          i.f,
        ]).join(',')
        ? Dn
        : u
      : (u !== Dn ||
          t.offsetParent ||
          t === zr ||
          a.svg ||
          ((i = o.display),
          (o.display = 'block'),
          ((r = t.parentNode) && t.offsetParent) ||
            ((s = 1), (n = t.nextElementSibling), zr.appendChild(t)),
          (u = Fn(t)),
          i ? (o.display = i) : wn(t, 'display'),
          s &&
            (n
              ? r.insertBefore(t, n)
              : r
              ? r.appendChild(t)
              : zr.removeChild(t))),
        e && u.length > 6 ? [u[0], u[1], u[4], u[5], u[12], u[13]] : u);
  },
  Bn = function (t, e, r, n, i, s) {
    var a,
      o,
      u,
      l = t._gsap,
      c = i || In(t, !0),
      f = l.xOrigin || 0,
      h = l.yOrigin || 0,
      p = l.xOffset || 0,
      d = l.yOffset || 0,
      g = c[0],
      _ = c[1],
      m = c[2],
      v = c[3],
      y = c[4],
      x = c[5],
      b = e.split(' '),
      w = parseFloat(b[0]) || 0,
      T = parseFloat(b[1]) || 0;
    r
      ? c !== Dn &&
        (o = g * v - _ * m) &&
        ((u = w * (-_ / o) + T * (g / o) - (g * x - _ * y) / o),
        (w = w * (v / o) + T * (-m / o) + (m * x - v * y) / o),
        (T = u))
      : ((w = (a = xn(t)).x + (~b[0].indexOf('%') ? (w / 100) * a.width : w)),
        (T = a.y + (~(b[1] || b[0]).indexOf('%') ? (T / 100) * a.height : T))),
      n || (!1 !== n && l.smooth)
        ? ((y = w - f),
          (x = T - h),
          (l.xOffset = p + (y * g + x * m) - y),
          (l.yOffset = d + (y * _ + x * v) - x))
        : (l.xOffset = l.yOffset = 0),
      (l.xOrigin = w),
      (l.yOrigin = T),
      (l.smooth = !!n),
      (l.origin = e),
      (l.originIsAbsolute = !!r),
      (t.style[un] = '0px 0px'),
      s &&
        (Tn(s, l, 'xOrigin', f, w),
        Tn(s, l, 'yOrigin', h, T),
        Tn(s, l, 'xOffset', p, l.xOffset),
        Tn(s, l, 'yOffset', d, l.yOffset)),
      t.setAttribute('data-svg-origin', w + ' ' + T);
  },
  Ln = function (t, e) {
    var r = t._gsap || new We(t);
    if ('x' in r && !e && !r.uncache) return r;
    var n,
      i,
      s,
      a,
      o,
      u,
      l,
      c,
      f,
      h,
      p,
      d,
      g,
      _,
      m,
      v,
      y,
      x,
      b,
      w,
      T,
      k,
      M,
      O,
      S,
      A,
      P,
      E,
      D,
      R,
      z,
      F,
      I = t.style,
      B = r.scaleX < 0,
      L = 'px',
      N = 'deg',
      Y = getComputedStyle(t),
      $ = dn(t, un) || '0';
    return (
      (n = i = s = u = l = c = f = h = p = 0),
      (a = o = 1),
      (r.svg = !(!t.getCTM || !bn(t))),
      Y.translate &&
        (('none' === Y.translate &&
          'none' === Y.scale &&
          'none' === Y.rotate) ||
          (I[on] =
            ('none' !== Y.translate
              ? 'translate3d(' +
                (Y.translate + ' 0 0').split(' ').slice(0, 3).join(', ') +
                ') '
              : '') +
            ('none' !== Y.rotate ? 'rotate(' + Y.rotate + ') ' : '') +
            ('none' !== Y.scale
              ? 'scale(' + Y.scale.split(' ').join(',') + ') '
              : '') +
            ('none' !== Y[on] ? Y[on] : '')),
        (I.scale = I.rotate = I.translate = 'none')),
      (_ = In(t, r.svg)),
      r.svg &&
        (r.uncache
          ? ((S = t.getBBox()),
            ($ = r.xOrigin - S.x + 'px ' + (r.yOrigin - S.y) + 'px'),
            (O = ''))
          : (O = !e && t.getAttribute('data-svg-origin')),
        Bn(t, O || $, !!O || r.originIsAbsolute, !1 !== r.smooth, _)),
      (d = r.xOrigin || 0),
      (g = r.yOrigin || 0),
      _ !== Dn &&
        ((x = _[0]),
        (b = _[1]),
        (w = _[2]),
        (T = _[3]),
        (n = k = _[4]),
        (i = M = _[5]),
        6 === _.length
          ? ((a = Math.sqrt(x * x + b * b)),
            (o = Math.sqrt(T * T + w * w)),
            (u = x || b ? qr(b, x) * $r : 0),
            (f = w || T ? qr(w, T) * $r + u : 0) &&
              (o *= Math.abs(Math.cos(f * Xr))),
            r.svg && ((n -= d - (d * x + g * w)), (i -= g - (d * b + g * T))))
          : ((F = _[6]),
            (R = _[7]),
            (P = _[8]),
            (E = _[9]),
            (D = _[10]),
            (z = _[11]),
            (n = _[12]),
            (i = _[13]),
            (s = _[14]),
            (l = (m = qr(F, D)) * $r),
            m &&
              ((O = k * (v = Math.cos(-m)) + P * (y = Math.sin(-m))),
              (S = M * v + E * y),
              (A = F * v + D * y),
              (P = k * -y + P * v),
              (E = M * -y + E * v),
              (D = F * -y + D * v),
              (z = R * -y + z * v),
              (k = O),
              (M = S),
              (F = A)),
            (c = (m = qr(-w, D)) * $r),
            m &&
              ((v = Math.cos(-m)),
              (z = T * (y = Math.sin(-m)) + z * v),
              (x = O = x * v - P * y),
              (b = S = b * v - E * y),
              (w = A = w * v - D * y)),
            (u = (m = qr(b, x)) * $r),
            m &&
              ((O = x * (v = Math.cos(m)) + b * (y = Math.sin(m))),
              (S = k * v + M * y),
              (b = b * v - x * y),
              (M = M * v - k * y),
              (x = O),
              (k = S)),
            l &&
              Math.abs(l) + Math.abs(u) > 359.9 &&
              ((l = u = 0), (c = 180 - c)),
            (a = bt(Math.sqrt(x * x + b * b + w * w))),
            (o = bt(Math.sqrt(M * M + F * F))),
            (m = qr(k, M)),
            (f = Math.abs(m) > 2e-4 ? m * $r : 0),
            (p = z ? 1 / (z < 0 ? -z : z) : 0)),
        r.svg &&
          ((O = t.getAttribute('transform')),
          (r.forceCSS = t.setAttribute('transform', '') || !zn(dn(t, on))),
          O && t.setAttribute('transform', O))),
      Math.abs(f) > 90 &&
        Math.abs(f) < 270 &&
        (B
          ? ((a *= -1), (f += u <= 0 ? 180 : -180), (u += u <= 0 ? 180 : -180))
          : ((o *= -1), (f += f <= 0 ? 180 : -180))),
      (e = e || r.uncache),
      (r.x =
        n -
        ((r.xPercent =
          n &&
          ((!e && r.xPercent) ||
            (Math.round(t.offsetWidth / 2) === Math.round(-n) ? -50 : 0)))
          ? (t.offsetWidth * r.xPercent) / 100
          : 0) +
        L),
      (r.y =
        i -
        ((r.yPercent =
          i &&
          ((!e && r.yPercent) ||
            (Math.round(t.offsetHeight / 2) === Math.round(-i) ? -50 : 0)))
          ? (t.offsetHeight * r.yPercent) / 100
          : 0) +
        L),
      (r.z = s + L),
      (r.scaleX = bt(a)),
      (r.scaleY = bt(o)),
      (r.rotation = bt(u) + N),
      (r.rotationX = bt(l) + N),
      (r.rotationY = bt(c) + N),
      (r.skewX = f + N),
      (r.skewY = h + N),
      (r.transformPerspective = p + L),
      (r.zOrigin = parseFloat($.split(' ')[2]) || (!e && r.zOrigin) || 0) &&
        (I[un] = Nn($)),
      (r.xOffset = r.yOffset = 0),
      (r.force3D = C.force3D),
      (r.renderTransform = r.svg ? Hn : Nr ? Wn : $n),
      (r.uncache = 0),
      r
    );
  },
  Nn = function (t) {
    return (t = t.split(' '))[0] + ' ' + t[1];
  },
  Yn = function (t, e, r) {
    var n = ie(e);
    return bt(parseFloat(e) + parseFloat(Cn(t, 'x', r + 'px', n))) + n;
  },
  $n = function (t, e) {
    (e.z = '0px'),
      (e.rotationY = e.rotationX = '0deg'),
      (e.force3D = 0),
      Wn(t, e);
  },
  Xn = '0deg',
  qn = '0px',
  Un = ') ',
  Wn = function (t, e) {
    var r = e || this,
      n = r.xPercent,
      i = r.yPercent,
      s = r.x,
      a = r.y,
      o = r.z,
      u = r.rotation,
      l = r.rotationY,
      c = r.rotationX,
      f = r.skewX,
      h = r.skewY,
      p = r.scaleX,
      d = r.scaleY,
      g = r.transformPerspective,
      _ = r.force3D,
      m = r.target,
      v = r.zOrigin,
      y = '',
      x = ('auto' === _ && t && 1 !== t) || !0 === _;
    if (v && (c !== Xn || l !== Xn)) {
      var b,
        w = parseFloat(l) * Xr,
        T = Math.sin(w),
        k = Math.cos(w);
      (w = parseFloat(c) * Xr),
        (b = Math.cos(w)),
        (s = Yn(m, s, T * b * -v)),
        (a = Yn(m, a, -Math.sin(w) * -v)),
        (o = Yn(m, o, k * b * -v + v));
    }
    g !== qn && (y += 'perspective(' + g + Un),
      (n || i) && (y += 'translate(' + n + '%, ' + i + '%) '),
      (x || s !== qn || a !== qn || o !== qn) &&
        (y +=
          o !== qn || x
            ? 'translate3d(' + s + ', ' + a + ', ' + o + ') '
            : 'translate(' + s + ', ' + a + Un),
      u !== Xn && (y += 'rotate(' + u + Un),
      l !== Xn && (y += 'rotateY(' + l + Un),
      c !== Xn && (y += 'rotateX(' + c + Un),
      (f === Xn && h === Xn) || (y += 'skew(' + f + ', ' + h + Un),
      (1 === p && 1 === d) || (y += 'scale(' + p + ', ' + d + Un),
      (m.style[on] = y || 'translate(0, 0)');
  },
  Hn = function (t, e) {
    var r,
      n,
      i,
      s,
      a,
      o = e || this,
      u = o.xPercent,
      l = o.yPercent,
      c = o.x,
      f = o.y,
      h = o.rotation,
      p = o.skewX,
      d = o.skewY,
      g = o.scaleX,
      _ = o.scaleY,
      m = o.target,
      v = o.xOrigin,
      y = o.yOrigin,
      x = o.xOffset,
      b = o.yOffset,
      w = o.forceCSS,
      T = parseFloat(c),
      k = parseFloat(f);
    (h = parseFloat(h)),
      (p = parseFloat(p)),
      (d = parseFloat(d)) && ((p += d = parseFloat(d)), (h += d)),
      h || p
        ? ((h *= Xr),
          (p *= Xr),
          (r = Math.cos(h) * g),
          (n = Math.sin(h) * g),
          (i = Math.sin(h - p) * -_),
          (s = Math.cos(h - p) * _),
          p &&
            ((d *= Xr),
            (a = Math.tan(p - d)),
            (i *= a = Math.sqrt(1 + a * a)),
            (s *= a),
            d &&
              ((a = Math.tan(d)), (r *= a = Math.sqrt(1 + a * a)), (n *= a))),
          (r = bt(r)),
          (n = bt(n)),
          (i = bt(i)),
          (s = bt(s)))
        : ((r = g), (s = _), (n = i = 0)),
      ((T && !~(c + '').indexOf('px')) || (k && !~(f + '').indexOf('px'))) &&
        ((T = Cn(m, 'x', c, 'px')), (k = Cn(m, 'y', f, 'px'))),
      (v || y || x || b) &&
        ((T = bt(T + v - (v * r + y * i) + x)),
        (k = bt(k + y - (v * n + y * s) + b))),
      (u || l) &&
        ((a = m.getBBox()),
        (T = bt(T + (u / 100) * a.width)),
        (k = bt(k + (l / 100) * a.height))),
      (a =
        'matrix(' + r + ',' + n + ',' + i + ',' + s + ',' + T + ',' + k + ')'),
      m.setAttribute('transform', a),
      w && (m.style[on] = a);
  },
  Vn = function (t, e, r, n, i) {
    var s,
      a,
      o = 360,
      u = I(i),
      l = parseFloat(i) * (u && ~i.indexOf('rad') ? $r : 1) - n,
      c = n + l + 'deg';
    return (
      u &&
        ('short' === (s = i.split('_')[1]) &&
          (l %= o) !== l % 180 &&
          (l += l < 0 ? o : -360),
        'cw' === s && l < 0
          ? (l = ((l + 36e9) % o) - ~~(l / o) * o)
          : 'ccw' === s && l > 0 && (l = ((l - 36e9) % o) - ~~(l / o) * o)),
      (t._pt = a = new vr(t._pt, e, r, n, l, jr)),
      (a.e = c),
      (a.u = 'deg'),
      t._props.push(r),
      a
    );
  },
  Gn = function (t, e) {
    for (var r in e) t[r] = e[r];
    return t;
  },
  jn = function (t, e, r) {
    var n,
      i,
      s,
      a,
      o,
      u,
      l,
      c = Gn({}, r._gsap),
      f = r.style;
    for (i in (c.svg
      ? ((s = r.getAttribute('transform')),
        r.setAttribute('transform', ''),
        (f[on] = e),
        (n = Ln(r, 1)),
        wn(r, on),
        r.setAttribute('transform', s))
      : ((s = getComputedStyle(r)[on]),
        (f[on] = e),
        (n = Ln(r, 1)),
        (f[on] = s)),
    Yr))
      (s = c[i]) !== (a = n[i]) &&
        'perspective,force3D,transformOrigin,svgOrigin'.indexOf(i) < 0 &&
        ((o = ie(s) !== (l = ie(a)) ? Cn(r, i, s, l) : parseFloat(s)),
        (u = parseFloat(a)),
        (t._pt = new vr(t._pt, n, i, o, u - o, Gr)),
        (t._pt.u = l || 0),
        t._props.push(i));
    Gn(n, c);
  };
xt('padding,margin,Width,Radius', function (t, e) {
  var r = 'Top',
    n = 'Right',
    i = 'Bottom',
    s = 'Left',
    a = (e < 3 ? [r, n, i, s] : [r + s, r + n, i + n, i + s]).map(function (r) {
      return e < 2 ? t + r : 'border' + r + t;
    });
  En[e > 1 ? 'border' + t : t] = function (t, e, r, n, i) {
    var s, o;
    if (arguments.length < 4)
      return (
        (s = a.map(function (e) {
          return On(t, e, r);
        })),
        5 === (o = s.join(' ')).split(s[0]).length ? s[0] : o
      );
    (s = (n + '').split(' ')),
      (o = {}),
      a.forEach(function (t, e) {
        return (o[t] = s[e] = s[e] || s[((e - 1) / 2) | 0]);
      }),
      t.init(e, o, i);
  };
});
var Qn,
  Zn,
  Kn,
  Jn = {
    name: 'css',
    register: mn,
    targetTest: function (t) {
      return t.style && t.nodeType;
    },
    init: function (t, e, r, n, i) {
      var s,
        a,
        o,
        u,
        l,
        c,
        f,
        h,
        p,
        d,
        g,
        _,
        m,
        v,
        y,
        x,
        b,
        w,
        T,
        k,
        M = this._props,
        O = t.style,
        S = r.vars.startAt;
      for (f in (Fr || mn(),
      (this.styles = this.styles || hn(t)),
      (x = this.styles.props),
      (this.tween = r),
      e))
        if ('autoRound' !== f && ((a = e[f]), !ht[f] || !Ke(f, e, r, n, t, i)))
          if (
            ((l = typeof a),
            (c = En[f]),
            'function' === l && (l = typeof (a = a.call(r, n, t, i))),
            'string' === l && ~a.indexOf('random(') && (a = _e(a)),
            c)
          )
            c(this, t, f, a, r) && (y = 1);
          else if ('--' === f.substr(0, 2))
            (s = (getComputedStyle(t).getPropertyValue(f) + '').trim()),
              (a += ''),
              (Ae.lastIndex = 0),
              Ae.test(s) || ((h = ie(s)), (p = ie(a))),
              p ? h !== p && (s = Cn(t, f, s, p) + p) : h && (a += h),
              this.add(O, 'setProperty', s, a, n, i, 0, 0, f),
              M.push(f),
              x.push(f, 0, O[f]);
          else if ('undefined' !== l) {
            if (
              (S && f in S
                ? ((s =
                    'function' == typeof S[f] ? S[f].call(r, n, t, i) : S[f]),
                  I(s) && ~s.indexOf('random(') && (s = _e(s)),
                  ie(s + '') ||
                    'auto' === s ||
                    (s += C.units[f] || ie(On(t, f)) || ''),
                  '=' === (s + '').charAt(1) && (s = On(t, f)))
                : (s = On(t, f)),
              (u = parseFloat(s)),
              (d = 'string' === l && '=' === a.charAt(1) && a.substr(0, 2)) &&
                (a = a.substr(2)),
              (o = parseFloat(a)),
              f in Vr &&
                ('autoAlpha' === f &&
                  (1 === u && 'hidden' === On(t, 'visibility') && o && (u = 0),
                  x.push('visibility', 0, O.visibility),
                  Tn(
                    this,
                    O,
                    'visibility',
                    u ? 'inherit' : 'hidden',
                    o ? 'inherit' : 'hidden',
                    !o
                  )),
                'scale' !== f &&
                  'transform' !== f &&
                  ~(f = Vr[f]).indexOf(',') &&
                  (f = f.split(',')[0])),
              (g = f in Yr))
            )
              if (
                (this.styles.save(f),
                _ ||
                  (((m = t._gsap).renderTransform && !e.parseTransform) ||
                    Ln(t, e.parseTransform),
                  (v = !1 !== e.smoothOrigin && m.smooth),
                  ((_ = this._pt =
                    new vr(
                      this._pt,
                      O,
                      on,
                      0,
                      1,
                      m.renderTransform,
                      m,
                      0,
                      -1
                    )).dep = 1)),
                'scale' === f)
              )
                (this._pt = new vr(
                  this._pt,
                  m,
                  'scaleY',
                  m.scaleY,
                  (d ? Tt(m.scaleY, d + o) : o) - m.scaleY || 0,
                  Gr
                )),
                  (this._pt.u = 0),
                  M.push('scaleY', f),
                  (f += 'X');
              else {
                if ('transformOrigin' === f) {
                  x.push(un, 0, O[un]),
                    (w = void 0),
                    (T = void 0),
                    (k = void 0),
                    (w = (b = a).split(' ')),
                    (T = w[0]),
                    (k = w[1] || '50%'),
                    ('top' !== T &&
                      'bottom' !== T &&
                      'left' !== k &&
                      'right' !== k) ||
                      ((b = T), (T = k), (k = b)),
                    (w[0] = An[T] || T),
                    (w[1] = An[k] || k),
                    (a = w.join(' ')),
                    m.svg
                      ? Bn(t, a, 0, v, 0, this)
                      : ((p = parseFloat(a.split(' ')[2]) || 0) !== m.zOrigin &&
                          Tn(this, m, 'zOrigin', m.zOrigin, p),
                        Tn(this, O, f, Nn(s), Nn(a)));
                  continue;
                }
                if ('svgOrigin' === f) {
                  Bn(t, a, 1, v, 0, this);
                  continue;
                }
                if (f in Rn) {
                  Vn(this, m, f, u, d ? Tt(u, d + a) : a);
                  continue;
                }
                if ('smoothOrigin' === f) {
                  Tn(this, m, 'smooth', m.smooth, a);
                  continue;
                }
                if ('force3D' === f) {
                  m[f] = a;
                  continue;
                }
                if ('transform' === f) {
                  jn(this, a, t);
                  continue;
                }
              }
            else f in O || (f = _n(f) || f);
            if (
              g ||
              ((o || 0 === o) && (u || 0 === u) && !Hr.test(a) && f in O)
            )
              o || (o = 0),
                (h = (s + '').substr((u + '').length)) !==
                  (p = ie(a) || (f in C.units ? C.units[f] : h)) &&
                  (u = Cn(t, f, s, p)),
                (this._pt = new vr(
                  this._pt,
                  g ? m : O,
                  f,
                  u,
                  (d ? Tt(u, d + o) : o) - u,
                  g || ('px' !== p && 'zIndex' !== f) || !1 === e.autoRound
                    ? Gr
                    : Zr
                )),
                (this._pt.u = p || 0),
                h !== p && '%' !== p && ((this._pt.b = s), (this._pt.r = Qr));
            else if (f in O) Sn.call(this, t, f, s, d ? d + a : a);
            else if (f in t) this.add(t, f, s || t[f], d ? d + a : a, n, i);
            else if ('parseTransform' !== f) {
              rt(f, a);
              continue;
            }
            g || (f in O ? x.push(f, 0, O[f]) : x.push(f, 1, s || t[f])),
              M.push(f);
          }
      y && mr(this);
    },
    render: function (t, e) {
      if (e.tween._time || !Lr())
        for (var r = e._pt; r; ) r.r(t, r.d), (r = r._next);
      else e.styles.revert();
    },
    get: On,
    aliases: Vr,
    getSetter: function (t, e, r) {
      var n = Vr[e];
      return (
        n && n.indexOf(',') < 0 && (e = n),
        e in Yr && e !== un && (t._gsap.x || On(t, 'x'))
          ? r && Br === r
            ? 'scale' === e
              ? nn
              : rn
            : (Br = r || {}) && ('scale' === e ? sn : an)
          : t.style && !N(t.style[e])
          ? tn
          : ~e.indexOf('-')
          ? en
          : lr(t, e)
      );
    },
    core: { _removeProperty: wn, _getMatrix: In },
  };
(Er.utils.checkPrefix = _n),
  (Er.core.getStyleSaver = hn),
  (Kn = xt(
    (Qn = 'x,y,z,scale,scaleX,scaleY,xPercent,yPercent') +
      ',' +
      (Zn = 'rotation,rotationX,rotationY,skewX,skewY') +
      ',transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective',
    function (t) {
      Yr[t] = 1;
    }
  )),
  xt(Zn, function (t) {
    (C.units[t] = 'deg'), (Rn[t] = 1);
  }),
  (Vr[Kn[13]] = Qn + ',' + Zn),
  xt(
    '0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY',
    function (t) {
      var e = t.split(':');
      Vr[e[1]] = Kn[e[0]];
    }
  ),
  xt(
    'x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective',
    function (t) {
      C.units[t] = 'px';
    }
  ),
  Er.registerPlugin(Jn);
var ti = Er.registerPlugin(Jn) || Er;
function ei(t, e, r) {
  return (
    (function (t, e) {
      for (var r = 0; r < e.length; r++) {
        var n = e[r];
        (n.enumerable = n.enumerable || !1),
          (n.configurable = !0),
          'value' in n && (n.writable = !0),
          Object.defineProperty(t, n.key, n);
      }
    })(t.prototype, e),
    t
  );
}
/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ ti.core.Tween;
var ri,
  ni,
  ii,
  si,
  ai,
  oi,
  ui,
  li,
  ci,
  fi,
  hi,
  pi,
  di,
  gi = function () {
    return (
      ri ||
      ('undefined' != typeof window &&
        (ri = window.gsap) &&
        ri.registerPlugin &&
        ri)
    );
  },
  _i = 1,
  mi = [],
  vi = [],
  yi = [],
  xi = Date.now,
  bi = function (t, e) {
    return e;
  },
  wi = function (t, e) {
    return ~yi.indexOf(t) && yi[yi.indexOf(t) + 1][e];
  },
  Ti = function (t) {
    return !!~fi.indexOf(t);
  },
  ki = function (t, e, r, n, i) {
    return t.addEventListener(e, r, { passive: !1 !== n, capture: !!i });
  },
  Mi = function (t, e, r, n) {
    return t.removeEventListener(e, r, !!n);
  },
  Ci = 'scrollLeft',
  Oi = 'scrollTop',
  Si = function () {
    return (hi && hi.isPressed) || vi.cache++;
  },
  Ai = function (t, e) {
    var r = function r(n) {
      if (n || 0 === n) {
        _i && (ii.history.scrollRestoration = 'manual');
        var i = hi && hi.isPressed;
        (n = r.v = Math.round(n) || (hi && hi.iOS ? 1 : 0)),
          t(n),
          (r.cacheID = vi.cache),
          i && bi('ss', n);
      } else
        (e || vi.cache !== r.cacheID || bi('ref')) &&
          ((r.cacheID = vi.cache), (r.v = t()));
      return r.v + r.offset;
    };
    return (r.offset = 0), t && r;
  },
  Pi = {
    s: Ci,
    p: 'left',
    p2: 'Left',
    os: 'right',
    os2: 'Right',
    d: 'width',
    d2: 'Width',
    a: 'x',
    sc: Ai(function (t) {
      return arguments.length
        ? ii.scrollTo(t, Ei.sc())
        : ii.pageXOffset || si[Ci] || ai[Ci] || oi[Ci] || 0;
    }),
  },
  Ei = {
    s: Oi,
    p: 'top',
    p2: 'Top',
    os: 'bottom',
    os2: 'Bottom',
    d: 'height',
    d2: 'Height',
    a: 'y',
    op: Pi,
    sc: Ai(function (t) {
      return arguments.length
        ? ii.scrollTo(Pi.sc(), t)
        : ii.pageYOffset || si[Oi] || ai[Oi] || oi[Oi] || 0;
    }),
  },
  Di = function (t, e) {
    return (
      ((e && e._ctx && e._ctx.selector) || ri.utils.toArray)(t)[0] ||
      ('string' == typeof t && !1 !== ri.config().nullTargetWarn
        ? console.warn('Element not found:', t)
        : null)
    );
  },
  Ri = function (t, e) {
    var r = e.s,
      n = e.sc;
    Ti(t) && (t = si.scrollingElement || ai);
    var i = vi.indexOf(t),
      s = n === Ei.sc ? 1 : 2;
    !~i && (i = vi.push(t) - 1), vi[i + s] || ki(t, 'scroll', Si);
    var a = vi[i + s],
      o =
        a ||
        (vi[i + s] =
          Ai(wi(t, r), !0) ||
          (Ti(t)
            ? n
            : Ai(function (e) {
                return arguments.length ? (t[r] = e) : t[r];
              })));
    return (
      (o.target = t),
      a || (o.smooth = 'smooth' === ri.getProperty(t, 'scrollBehavior')),
      o
    );
  },
  zi = function (t, e, r) {
    var n = t,
      i = t,
      s = xi(),
      a = s,
      o = e || 50,
      u = Math.max(500, 3 * o),
      l = function (t, e) {
        var u = xi();
        e || u - s > o
          ? ((i = n), (n = t), (a = s), (s = u))
          : r
          ? (n += t)
          : (n = i + ((t - i) / (u - a)) * (s - a));
      };
    return {
      update: l,
      reset: function () {
        (i = n = r ? 0 : n), (a = s = 0);
      },
      getVelocity: function (t) {
        var e = a,
          o = i,
          c = xi();
        return (
          (t || 0 === t) && t !== n && l(t),
          s === a || c - a > u
            ? 0
            : ((n + (r ? o : -o)) / ((r ? c : s) - e)) * 1e3
        );
      },
    };
  },
  Fi = function (t, e) {
    return (
      e && !t._gsapAllow && t.preventDefault(),
      t.changedTouches ? t.changedTouches[0] : t
    );
  },
  Ii = function (t) {
    var e = Math.max.apply(Math, t),
      r = Math.min.apply(Math, t);
    return Math.abs(e) >= Math.abs(r) ? e : r;
  },
  Bi = function () {
    var t, e, r, n;
    (ci = ri.core.globals().ScrollTrigger) &&
      ci.core &&
      ((t = ci.core),
      (e = t.bridge || {}),
      (r = t._scrollers),
      (n = t._proxies),
      r.push.apply(r, vi),
      n.push.apply(n, yi),
      (vi = r),
      (yi = n),
      (bi = function (t, r) {
        return e[t](r);
      }));
  },
  Li = function (t) {
    return (
      (ri = t || gi()),
      !ni &&
        ri &&
        'undefined' != typeof document &&
        document.body &&
        ((ii = window),
        (si = document),
        (ai = si.documentElement),
        (oi = si.body),
        (fi = [ii, si, ai, oi]),
        ri.utils.clamp,
        (di = ri.core.context || function () {}),
        (li = 'onpointerenter' in oi ? 'pointer' : 'mouse'),
        (ui = Ni.isTouch =
          ii.matchMedia &&
          ii.matchMedia('(hover: none), (pointer: coarse)').matches
            ? 1
            : 'ontouchstart' in ii ||
              navigator.maxTouchPoints > 0 ||
              navigator.msMaxTouchPoints > 0
            ? 2
            : 0),
        (pi = Ni.eventTypes =
          (
            'ontouchstart' in ai
              ? 'touchstart,touchmove,touchcancel,touchend'
              : 'onpointerdown' in ai
              ? 'pointerdown,pointermove,pointercancel,pointerup'
              : 'mousedown,mousemove,mouseup,mouseup'
          ).split(',')),
        setTimeout(function () {
          return (_i = 0);
        }, 500),
        Bi(),
        (ni = 1)),
      ni
    );
  };
(Pi.op = Ei), (vi.cache = 0);
var Ni = (function () {
  function t(t) {
    this.init(t);
  }
  return (
    (t.prototype.init = function (t) {
      ni || Li(ri) || console.warn('Please gsap.registerPlugin(Observer)'),
        ci || Bi();
      var e = t.tolerance,
        r = t.dragMinimum,
        n = t.type,
        i = t.target,
        s = t.lineHeight,
        a = t.debounce,
        o = t.preventDefault,
        u = t.onStop,
        l = t.onStopDelay,
        c = t.ignore,
        f = t.wheelSpeed,
        h = t.event,
        p = t.onDragStart,
        d = t.onDragEnd,
        g = t.onDrag,
        _ = t.onPress,
        m = t.onRelease,
        v = t.onRight,
        y = t.onLeft,
        x = t.onUp,
        b = t.onDown,
        w = t.onChangeX,
        T = t.onChangeY,
        k = t.onChange,
        M = t.onToggleX,
        C = t.onToggleY,
        O = t.onHover,
        S = t.onHoverEnd,
        A = t.onMove,
        P = t.ignoreCheck,
        E = t.isNormalizer,
        D = t.onGestureStart,
        R = t.onGestureEnd,
        z = t.onWheel,
        F = t.onEnable,
        I = t.onDisable,
        B = t.onClick,
        L = t.scrollSpeed,
        N = t.capture,
        Y = t.allowClicks,
        $ = t.lockAxis,
        X = t.onLockAxis;
      (this.target = i = Di(i) || ai),
        (this.vars = t),
        c && (c = ri.utils.toArray(c)),
        (e = e || 1e-9),
        (r = r || 0),
        (f = f || 1),
        (L = L || 1),
        (n = n || 'wheel,touch,pointer'),
        (a = !1 !== a),
        s || (s = parseFloat(ii.getComputedStyle(oi).lineHeight) || 22);
      var q,
        U,
        W,
        H,
        V,
        G,
        j,
        Q = this,
        Z = 0,
        K = 0,
        J = t.passive || !o,
        tt = Ri(i, Pi),
        et = Ri(i, Ei),
        rt = tt(),
        nt = et(),
        it =
          ~n.indexOf('touch') &&
          !~n.indexOf('pointer') &&
          'pointerdown' === pi[0],
        st = Ti(i),
        at = i.ownerDocument || si,
        ot = [0, 0, 0],
        ut = [0, 0, 0],
        lt = 0,
        ct = function () {
          return (lt = xi());
        },
        ft = function (t, e) {
          return (
            ((Q.event = t) && c && ~c.indexOf(t.target)) ||
            (e && it && 'touch' !== t.pointerType) ||
            (P && P(t, e))
          );
        },
        ht = function () {
          var t = (Q.deltaX = Ii(ot)),
            r = (Q.deltaY = Ii(ut)),
            n = Math.abs(t) >= e,
            i = Math.abs(r) >= e;
          k && (n || i) && k(Q, t, r, ot, ut),
            n &&
              (v && Q.deltaX > 0 && v(Q),
              y && Q.deltaX < 0 && y(Q),
              w && w(Q),
              M && Q.deltaX < 0 != Z < 0 && M(Q),
              (Z = Q.deltaX),
              (ot[0] = ot[1] = ot[2] = 0)),
            i &&
              (b && Q.deltaY > 0 && b(Q),
              x && Q.deltaY < 0 && x(Q),
              T && T(Q),
              C && Q.deltaY < 0 != K < 0 && C(Q),
              (K = Q.deltaY),
              (ut[0] = ut[1] = ut[2] = 0)),
            (H || W) && (A && A(Q), W && (g(Q), (W = !1)), (H = !1)),
            G && !(G = !1) && X && X(Q),
            V && (z(Q), (V = !1)),
            (q = 0);
        },
        pt = function (t, e, r) {
          (ot[r] += t),
            (ut[r] += e),
            Q._vx.update(t),
            Q._vy.update(e),
            a ? q || (q = requestAnimationFrame(ht)) : ht();
        },
        dt = function (t, e) {
          $ &&
            !j &&
            ((Q.axis = j = Math.abs(t) > Math.abs(e) ? 'x' : 'y'), (G = !0)),
            'y' !== j && ((ot[2] += t), Q._vx.update(t, !0)),
            'x' !== j && ((ut[2] += e), Q._vy.update(e, !0)),
            a ? q || (q = requestAnimationFrame(ht)) : ht();
        },
        gt = function (t) {
          if (!ft(t, 1)) {
            var e = (t = Fi(t, o)).clientX,
              n = t.clientY,
              i = e - Q.x,
              s = n - Q.y,
              a = Q.isDragging;
            (Q.x = e),
              (Q.y = n),
              (a ||
                Math.abs(Q.startX - e) >= r ||
                Math.abs(Q.startY - n) >= r) &&
                (g && (W = !0),
                a || (Q.isDragging = !0),
                dt(i, s),
                a || (p && p(Q)));
          }
        },
        _t = (Q.onPress = function (t) {
          ft(t, 1) ||
            (t && t.button) ||
            ((Q.axis = j = null),
            U.pause(),
            (Q.isPressed = !0),
            (t = Fi(t)),
            (Z = K = 0),
            (Q.startX = Q.x = t.clientX),
            (Q.startY = Q.y = t.clientY),
            Q._vx.reset(),
            Q._vy.reset(),
            ki(E ? i : at, pi[1], gt, J, !0),
            (Q.deltaX = Q.deltaY = 0),
            _ && _(Q));
        }),
        mt = (Q.onRelease = function (t) {
          if (!ft(t, 1)) {
            Mi(E ? i : at, pi[1], gt, !0);
            var e = !isNaN(Q.y - Q.startY),
              r = Q.isDragging,
              n =
                r &&
                (Math.abs(Q.x - Q.startX) > 3 || Math.abs(Q.y - Q.startY) > 3),
              s = Fi(t);
            !n &&
              e &&
              (Q._vx.reset(),
              Q._vy.reset(),
              o &&
                Y &&
                ri.delayedCall(0.08, function () {
                  if (xi() - lt > 300 && !t.defaultPrevented)
                    if (t.target.click) t.target.click();
                    else if (at.createEvent) {
                      var e = at.createEvent('MouseEvents');
                      e.initMouseEvent(
                        'click',
                        !0,
                        !0,
                        ii,
                        1,
                        s.screenX,
                        s.screenY,
                        s.clientX,
                        s.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null
                      ),
                        t.target.dispatchEvent(e);
                    }
                })),
              (Q.isDragging = Q.isGesturing = Q.isPressed = !1),
              u && r && !E && U.restart(!0),
              d && r && d(Q),
              m && m(Q, n);
          }
        }),
        vt = function (t) {
          return (
            t.touches &&
            t.touches.length > 1 &&
            (Q.isGesturing = !0) &&
            D(t, Q.isDragging)
          );
        },
        yt = function () {
          return (Q.isGesturing = !1) || R(Q);
        },
        xt = function (t) {
          if (!ft(t)) {
            var e = tt(),
              r = et();
            pt((e - rt) * L, (r - nt) * L, 1),
              (rt = e),
              (nt = r),
              u && U.restart(!0);
          }
        },
        bt = function (t) {
          if (!ft(t)) {
            (t = Fi(t, o)), z && (V = !0);
            var e =
              (1 === t.deltaMode ? s : 2 === t.deltaMode ? ii.innerHeight : 1) *
              f;
            pt(t.deltaX * e, t.deltaY * e, 0), u && !E && U.restart(!0);
          }
        },
        wt = function (t) {
          if (!ft(t)) {
            var e = t.clientX,
              r = t.clientY,
              n = e - Q.x,
              i = r - Q.y;
            (Q.x = e),
              (Q.y = r),
              (H = !0),
              u && U.restart(!0),
              (n || i) && dt(n, i);
          }
        },
        Tt = function (t) {
          (Q.event = t), O(Q);
        },
        kt = function (t) {
          (Q.event = t), S(Q);
        },
        Mt = function (t) {
          return ft(t) || (Fi(t, o) && B(Q));
        };
      (U = Q._dc =
        ri
          .delayedCall(l || 0.25, function () {
            Q._vx.reset(), Q._vy.reset(), U.pause(), u && u(Q);
          })
          .pause()),
        (Q.deltaX = Q.deltaY = 0),
        (Q._vx = zi(0, 50, !0)),
        (Q._vy = zi(0, 50, !0)),
        (Q.scrollX = tt),
        (Q.scrollY = et),
        (Q.isDragging = Q.isGesturing = Q.isPressed = !1),
        di(this),
        (Q.enable = function (t) {
          return (
            Q.isEnabled ||
              (ki(st ? at : i, 'scroll', Si),
              n.indexOf('scroll') >= 0 && ki(st ? at : i, 'scroll', xt, J, N),
              n.indexOf('wheel') >= 0 && ki(i, 'wheel', bt, J, N),
              ((n.indexOf('touch') >= 0 && ui) || n.indexOf('pointer') >= 0) &&
                (ki(i, pi[0], _t, J, N),
                ki(at, pi[2], mt),
                ki(at, pi[3], mt),
                Y && ki(i, 'click', ct, !0, !0),
                B && ki(i, 'click', Mt),
                D && ki(at, 'gesturestart', vt),
                R && ki(at, 'gestureend', yt),
                O && ki(i, li + 'enter', Tt),
                S && ki(i, li + 'leave', kt),
                A && ki(i, li + 'move', wt)),
              (Q.isEnabled = !0),
              t && t.type && _t(t),
              F && F(Q)),
            Q
          );
        }),
        (Q.disable = function () {
          Q.isEnabled &&
            (mi.filter(function (t) {
              return t !== Q && Ti(t.target);
            }).length || Mi(st ? at : i, 'scroll', Si),
            Q.isPressed &&
              (Q._vx.reset(), Q._vy.reset(), Mi(E ? i : at, pi[1], gt, !0)),
            Mi(st ? at : i, 'scroll', xt, N),
            Mi(i, 'wheel', bt, N),
            Mi(i, pi[0], _t, N),
            Mi(at, pi[2], mt),
            Mi(at, pi[3], mt),
            Mi(i, 'click', ct, !0),
            Mi(i, 'click', Mt),
            Mi(at, 'gesturestart', vt),
            Mi(at, 'gestureend', yt),
            Mi(i, li + 'enter', Tt),
            Mi(i, li + 'leave', kt),
            Mi(i, li + 'move', wt),
            (Q.isEnabled = Q.isPressed = Q.isDragging = !1),
            I && I(Q));
        }),
        (Q.kill = Q.revert =
          function () {
            Q.disable();
            var t = mi.indexOf(Q);
            t >= 0 && mi.splice(t, 1), hi === Q && (hi = 0);
          }),
        mi.push(Q),
        E && Ti(i) && (hi = Q),
        Q.enable(h);
    }),
    ei(t, [
      {
        key: 'velocityX',
        get: function () {
          return this._vx.getVelocity();
        },
      },
      {
        key: 'velocityY',
        get: function () {
          return this._vy.getVelocity();
        },
      },
    ]),
    t
  );
})();
(Ni.version = '3.12.5'),
  (Ni.create = function (t) {
    return new Ni(t);
  }),
  (Ni.register = Li),
  (Ni.getAll = function () {
    return mi.slice();
  }),
  (Ni.getById = function (t) {
    return mi.filter(function (e) {
      return e.vars.id === t;
    })[0];
  }),
  gi() && ri.registerPlugin(Ni);
/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */
var Yi,
  $i,
  Xi,
  qi,
  Ui,
  Wi,
  Hi,
  Vi,
  Gi,
  ji,
  Qi,
  Zi,
  Ki,
  Ji,
  ts,
  es,
  rs,
  ns,
  is,
  ss,
  as,
  os,
  us,
  ls,
  cs,
  fs,
  hs,
  ps,
  ds,
  gs,
  _s,
  ms,
  vs,
  ys,
  xs,
  bs,
  ws,
  Ts,
  ks = 1,
  Ms = Date.now,
  Cs = Ms(),
  Os = 0,
  Ss = 0,
  As = function (t, e, r) {
    var n = qs(t) && ('clamp(' === t.substr(0, 6) || t.indexOf('max') > -1);
    return (r['_' + e + 'Clamp'] = n), n ? t.substr(6, t.length - 7) : t;
  },
  Ps = function (t, e) {
    return !e || (qs(t) && 'clamp(' === t.substr(0, 6))
      ? t
      : 'clamp(' + t + ')';
  },
  Es = function t() {
    return Ss && requestAnimationFrame(t);
  },
  Ds = function () {
    return (Ji = 1);
  },
  Rs = function () {
    return (Ji = 0);
  },
  zs = function (t) {
    return t;
  },
  Fs = function (t) {
    return Math.round(1e5 * t) / 1e5 || 0;
  },
  Is = function () {
    return 'undefined' != typeof window;
  },
  Bs = function () {
    return Yi || (Is() && (Yi = window.gsap) && Yi.registerPlugin && Yi);
  },
  Ls = function (t) {
    return !!~Hi.indexOf(t);
  },
  Ns = function (t) {
    return (
      ('Height' === t ? _s : Xi['inner' + t]) ||
      Ui['client' + t] ||
      Wi['client' + t]
    );
  },
  Ys = function (t) {
    return (
      wi(t, 'getBoundingClientRect') ||
      (Ls(t)
        ? function () {
            return (Ja.width = Xi.innerWidth), (Ja.height = _s), Ja;
          }
        : function () {
            return ha(t);
          })
    );
  },
  $s = function (t, e) {
    var r = e.s,
      n = e.d2,
      i = e.d,
      s = e.a;
    return Math.max(
      0,
      (r = 'scroll' + n) && (s = wi(t, r))
        ? s() - Ys(t)()[i]
        : Ls(t)
        ? (Ui[r] || Wi[r]) - Ns(n)
        : t[r] - t['offset' + n]
    );
  },
  Xs = function (t, e) {
    for (var r = 0; r < is.length; r += 3)
      (!e || ~e.indexOf(is[r + 1])) && t(is[r], is[r + 1], is[r + 2]);
  },
  qs = function (t) {
    return 'string' == typeof t;
  },
  Us = function (t) {
    return 'function' == typeof t;
  },
  Ws = function (t) {
    return 'number' == typeof t;
  },
  Hs = function (t) {
    return 'object' == typeof t;
  },
  Vs = function (t, e, r) {
    return t && t.progress(e ? 0 : 1) && r && t.pause();
  },
  Gs = function (t, e) {
    if (t.enabled) {
      var r = t._ctx
        ? t._ctx.add(function () {
            return e(t);
          })
        : e(t);
      r && r.totalTime && (t.callbackAnimation = r);
    }
  },
  js = Math.abs,
  Qs = 'left',
  Zs = 'right',
  Ks = 'bottom',
  Js = 'width',
  ta = 'height',
  ea = 'Right',
  ra = 'Left',
  na = 'Top',
  ia = 'Bottom',
  sa = 'padding',
  aa = 'margin',
  oa = 'Width',
  ua = 'Height',
  la = 'px',
  ca = function (t) {
    return Xi.getComputedStyle(t);
  },
  fa = function (t, e) {
    for (var r in e) r in t || (t[r] = e[r]);
    return t;
  },
  ha = function (t, e) {
    var r =
        e &&
        'matrix(1, 0, 0, 1, 0, 0)' !== ca(t)[ts] &&
        Yi.to(t, {
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
        }).progress(1),
      n = t.getBoundingClientRect();
    return r && r.progress(0).kill(), n;
  },
  pa = function (t, e) {
    var r = e.d2;
    return t['offset' + r] || t['client' + r] || 0;
  },
  da = function (t) {
    var e,
      r = [],
      n = t.labels,
      i = t.effectDuration();
    for (e in n) r.push(n[e] / i);
    return r;
  },
  ga = function (t) {
    var e = Yi.utils.snap(t),
      r =
        Array.isArray(t) &&
        t.slice(0).sort(function (t, e) {
          return t - e;
        });
    return r
      ? function (t, n, i) {
          var s;
          if ((void 0 === i && (i = 0.001), !n)) return e(t);
          if (n > 0) {
            for (t -= i, s = 0; s < r.length; s++) if (r[s] >= t) return r[s];
            return r[s - 1];
          }
          for (s = r.length, t += i; s--; ) if (r[s] <= t) return r[s];
          return r[0];
        }
      : function (r, n, i) {
          void 0 === i && (i = 0.001);
          var s = e(r);
          return !n || Math.abs(s - r) < i || s - r < 0 == n < 0
            ? s
            : e(n < 0 ? r - t : r + t);
        };
  },
  _a = function (t, e, r, n) {
    return r.split(',').forEach(function (r) {
      return t(e, r, n);
    });
  },
  ma = function (t, e, r, n, i) {
    return t.addEventListener(e, r, { passive: !n, capture: !!i });
  },
  va = function (t, e, r, n) {
    return t.removeEventListener(e, r, !!n);
  },
  ya = function (t, e, r) {
    (r = r && r.wheelHandler) && (t(e, 'wheel', r), t(e, 'touchmove', r));
  },
  xa = {
    startColor: 'green',
    endColor: 'red',
    indent: 0,
    fontSize: '16px',
    fontWeight: 'normal',
  },
  ba = { toggleActions: 'play', anticipatePin: 0 },
  wa = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  Ta = function (t, e) {
    if (qs(t)) {
      var r = t.indexOf('='),
        n = ~r ? +(t.charAt(r - 1) + 1) * parseFloat(t.substr(r + 1)) : 0;
      ~r && (t.indexOf('%') > r && (n *= e / 100), (t = t.substr(0, r - 1))),
        (t =
          n +
          (t in wa
            ? wa[t] * e
            : ~t.indexOf('%')
            ? (parseFloat(t) * e) / 100
            : parseFloat(t) || 0));
    }
    return t;
  },
  ka = function (t, e, r, n, i, s, a, o) {
    var u = i.startColor,
      l = i.endColor,
      c = i.fontSize,
      f = i.indent,
      h = i.fontWeight,
      p = qi.createElement('div'),
      d = Ls(r) || 'fixed' === wi(r, 'pinType'),
      g = -1 !== t.indexOf('scroller'),
      _ = d ? Wi : r,
      m = -1 !== t.indexOf('start'),
      v = m ? u : l,
      y =
        'border-color:' +
        v +
        ';font-size:' +
        c +
        ';color:' +
        v +
        ';font-weight:' +
        h +
        ';pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;';
    return (
      (y += 'position:' + ((g || o) && d ? 'fixed;' : 'absolute;')),
      (g || o || !d) &&
        (y += (n === Ei ? Zs : Ks) + ':' + (s + parseFloat(f)) + 'px;'),
      a &&
        (y +=
          'box-sizing:border-box;text-align:left;width:' +
          a.offsetWidth +
          'px;'),
      (p._isStart = m),
      p.setAttribute('class', 'gsap-marker-' + t + (e ? ' marker-' + e : '')),
      (p.style.cssText = y),
      (p.innerText = e || 0 === e ? t + '-' + e : t),
      _.children[0] ? _.insertBefore(p, _.children[0]) : _.appendChild(p),
      (p._offset = p['offset' + n.op.d2]),
      Ma(p, 0, n, m),
      p
    );
  },
  Ma = function (t, e, r, n) {
    var i = { display: 'block' },
      s = r[n ? 'os2' : 'p2'],
      a = r[n ? 'p2' : 'os2'];
    (t._isFlipped = n),
      (i[r.a + 'Percent'] = n ? -100 : 0),
      (i[r.a] = n ? '1px' : 0),
      (i['border' + s + oa] = 1),
      (i['border' + a + oa] = 0),
      (i[r.p] = e + 'px'),
      Yi.set(t, i);
  },
  Ca = [],
  Oa = {},
  Sa = function () {
    return Ms() - Os > 34 && (xs || (xs = requestAnimationFrame(Ha)));
  },
  Aa = function () {
    (!us || !us.isPressed || us.startX > Wi.clientWidth) &&
      (vi.cache++,
      us ? xs || (xs = requestAnimationFrame(Ha)) : Ha(),
      Os || Fa('scrollStart'),
      (Os = Ms()));
  },
  Pa = function () {
    (fs = Xi.innerWidth), (cs = Xi.innerHeight);
  },
  Ea = function () {
    vi.cache++,
      !Ki &&
        !os &&
        !qi.fullscreenElement &&
        !qi.webkitFullscreenElement &&
        (!ls ||
          fs !== Xi.innerWidth ||
          Math.abs(Xi.innerHeight - cs) > 0.25 * Xi.innerHeight) &&
        Vi.restart(!0);
  },
  Da = {},
  Ra = [],
  za = function t() {
    return va(ao, 'scrollEnd', t) || qa(!0);
  },
  Fa = function (t) {
    return (
      (Da[t] &&
        Da[t].map(function (t) {
          return t();
        })) ||
      Ra
    );
  },
  Ia = [],
  Ba = function (t) {
    for (var e = 0; e < Ia.length; e += 5)
      (!t || (Ia[e + 4] && Ia[e + 4].query === t)) &&
        ((Ia[e].style.cssText = Ia[e + 1]),
        Ia[e].getBBox && Ia[e].setAttribute('transform', Ia[e + 2] || ''),
        (Ia[e + 3].uncache = 1));
  },
  La = function (t, e) {
    var r;
    for (es = 0; es < Ca.length; es++)
      !(r = Ca[es]) ||
        (e && r._ctx !== e) ||
        (t ? r.kill(1) : r.revert(!0, !0));
    (ms = !0), e && Ba(e), e || Fa('revert');
  },
  Na = function (t, e) {
    vi.cache++,
      (e || !bs) &&
        vi.forEach(function (t) {
          return Us(t) && t.cacheID++ && (t.rec = 0);
        }),
      qs(t) && (Xi.history.scrollRestoration = ds = t);
  },
  Ya = 0,
  $a = function () {
    Wi.appendChild(gs),
      (_s = (!us && gs.offsetHeight) || Xi.innerHeight),
      Wi.removeChild(gs);
  },
  Xa = function (t) {
    return Gi(
      '.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end'
    ).forEach(function (e) {
      return (e.style.display = t ? 'none' : 'block');
    });
  },
  qa = function (t, e) {
    if (!Os || t || ms) {
      $a(),
        (bs = ao.isRefreshing = !0),
        vi.forEach(function (t) {
          return Us(t) && ++t.cacheID && (t.rec = t());
        });
      var r = Fa('refreshInit');
      ss && ao.sort(),
        e || La(),
        vi.forEach(function (t) {
          Us(t) && (t.smooth && (t.target.style.scrollBehavior = 'auto'), t(0));
        }),
        Ca.slice(0).forEach(function (t) {
          return t.refresh();
        }),
        (ms = !1),
        Ca.forEach(function (t) {
          if (t._subPinOffset && t.pin) {
            var e = t.vars.horizontal ? 'offsetWidth' : 'offsetHeight',
              r = t.pin[e];
            t.revert(!0, 1), t.adjustPinSpacing(t.pin[e] - r), t.refresh();
          }
        }),
        (vs = 1),
        Xa(!0),
        Ca.forEach(function (t) {
          var e = $s(t.scroller, t._dir),
            r = 'max' === t.vars.end || (t._endClamp && t.end > e),
            n = t._startClamp && t.start >= e;
          (r || n) &&
            t.setPositions(
              n ? e - 1 : t.start,
              r ? Math.max(n ? e : t.start + 1, e) : t.end,
              !0
            );
        }),
        Xa(!1),
        (vs = 0),
        r.forEach(function (t) {
          return t && t.render && t.render(-1);
        }),
        vi.forEach(function (t) {
          Us(t) &&
            (t.smooth &&
              requestAnimationFrame(function () {
                return (t.target.style.scrollBehavior = 'smooth');
              }),
            t.rec && t(t.rec));
        }),
        Na(ds, 1),
        Vi.pause(),
        Ya++,
        (bs = 2),
        Ha(2),
        Ca.forEach(function (t) {
          return Us(t.vars.onRefresh) && t.vars.onRefresh(t);
        }),
        (bs = ao.isRefreshing = !1),
        Fa('refresh');
    } else ma(ao, 'scrollEnd', za);
  },
  Ua = 0,
  Wa = 1,
  Ha = function (t) {
    if (2 === t || (!bs && !ms)) {
      (ao.isUpdating = !0), Ts && Ts.update(0);
      var e = Ca.length,
        r = Ms(),
        n = r - Cs >= 50,
        i = e && Ca[0].scroll();
      if (
        ((Wa = Ua > i ? -1 : 1),
        bs || (Ua = i),
        n &&
          (Os && !Ji && r - Os > 200 && ((Os = 0), Fa('scrollEnd')),
          (Qi = Cs),
          (Cs = r)),
        Wa < 0)
      ) {
        for (es = e; es-- > 0; ) Ca[es] && Ca[es].update(0, n);
        Wa = 1;
      } else for (es = 0; es < e; es++) Ca[es] && Ca[es].update(0, n);
      ao.isUpdating = !1;
    }
    xs = 0;
  },
  Va = [
    Qs,
    'top',
    Ks,
    Zs,
    aa + ia,
    aa + ea,
    aa + na,
    aa + ra,
    'display',
    'flexShrink',
    'float',
    'zIndex',
    'gridColumnStart',
    'gridColumnEnd',
    'gridRowStart',
    'gridRowEnd',
    'gridArea',
    'justifySelf',
    'alignSelf',
    'placeSelf',
    'order',
  ],
  Ga = Va.concat([
    Js,
    ta,
    'boxSizing',
    'max' + oa,
    'max' + ua,
    'position',
    aa,
    sa,
    sa + na,
    sa + ea,
    sa + ia,
    sa + ra,
  ]),
  ja = function (t, e, r, n) {
    if (!t._gsap.swappedIn) {
      for (var i, s = Va.length, a = e.style, o = t.style; s--; )
        a[(i = Va[s])] = r[i];
      (a.position = 'absolute' === r.position ? 'absolute' : 'relative'),
        'inline' === r.display && (a.display = 'inline-block'),
        (o[Ks] = o[Zs] = 'auto'),
        (a.flexBasis = r.flexBasis || 'auto'),
        (a.overflow = 'visible'),
        (a.boxSizing = 'border-box'),
        (a[Js] = pa(t, Pi) + la),
        (a[ta] = pa(t, Ei) + la),
        (a[sa] = o[aa] = o.top = o[Qs] = '0'),
        Za(n),
        (o[Js] = o['max' + oa] = r[Js]),
        (o[ta] = o['max' + ua] = r[ta]),
        (o[sa] = r[sa]),
        t.parentNode !== e &&
          (t.parentNode.insertBefore(e, t), e.appendChild(t)),
        (t._gsap.swappedIn = !0);
    }
  },
  Qa = /([A-Z])/g,
  Za = function (t) {
    if (t) {
      var e,
        r,
        n = t.t.style,
        i = t.length,
        s = 0;
      for ((t.t._gsap || Yi.core.getCache(t.t)).uncache = 1; s < i; s += 2)
        (r = t[s + 1]),
          (e = t[s]),
          r
            ? (n[e] = r)
            : n[e] && n.removeProperty(e.replace(Qa, '-$1').toLowerCase());
    }
  },
  Ka = function (t) {
    for (var e = Ga.length, r = t.style, n = [], i = 0; i < e; i++)
      n.push(Ga[i], r[Ga[i]]);
    return (n.t = t), n;
  },
  Ja = { left: 0, top: 0 },
  to = function (t, e, r, n, i, s, a, o, u, l, c, f, h, p) {
    Us(t) && (t = t(o)),
      qs(t) &&
        'max' === t.substr(0, 3) &&
        (t = f + ('=' === t.charAt(4) ? Ta('0' + t.substr(3), r) : 0));
    var d,
      g,
      _,
      m = h ? h.time() : 0;
    if ((h && h.seek(0), isNaN(t) || (t = +t), Ws(t)))
      h &&
        (t = Yi.utils.mapRange(
          h.scrollTrigger.start,
          h.scrollTrigger.end,
          0,
          f,
          t
        )),
        a && Ma(a, r, n, !0);
    else {
      Us(e) && (e = e(o));
      var v,
        y,
        x,
        b,
        w = (t || '0').split(' ');
      (_ = Di(e, o) || Wi),
        ((v = ha(_) || {}) && (v.left || v.top)) ||
          'none' !== ca(_).display ||
          ((b = _.style.display),
          (_.style.display = 'block'),
          (v = ha(_)),
          b ? (_.style.display = b) : _.style.removeProperty('display')),
        (y = Ta(w[0], v[n.d])),
        (x = Ta(w[1] || '0', r)),
        (t = v[n.p] - u[n.p] - l + y + i - x),
        a && Ma(a, x, n, r - x < 20 || (a._isStart && x > 20)),
        (r -= r - x);
    }
    if ((p && ((o[p] = t || -0.001), t < 0 && (t = 0)), s)) {
      var T = t + r,
        k = s._isStart;
      (d = 'scroll' + n.d2),
        Ma(
          s,
          T,
          n,
          (k && T > 20) ||
            (!k && (c ? Math.max(Wi[d], Ui[d]) : s.parentNode[d]) <= T + 1)
        ),
        c &&
          ((u = ha(a)),
          c && (s.style[n.op.p] = u[n.op.p] - n.op.m - s._offset + la));
    }
    return (
      h &&
        _ &&
        ((d = ha(_)),
        h.seek(f),
        (g = ha(_)),
        (h._caScrollDist = d[n.p] - g[n.p]),
        (t = (t / h._caScrollDist) * f)),
      h && h.seek(m),
      h ? t : Math.round(t)
    );
  },
  eo = /(webkit|moz|length|cssText|inset)/i,
  ro = function (t, e, r, n) {
    if (t.parentNode !== e) {
      var i,
        s,
        a = t.style;
      if (e === Wi) {
        for (i in ((t._stOrig = a.cssText), (s = ca(t))))
          +i ||
            eo.test(i) ||
            !s[i] ||
            'string' != typeof a[i] ||
            '0' === i ||
            (a[i] = s[i]);
        (a.top = r), (a.left = n);
      } else a.cssText = t._stOrig;
      (Yi.core.getCache(t).uncache = 1), e.appendChild(t);
    }
  },
  no = function (t, e, r) {
    var n = e,
      i = n;
    return function (e) {
      var s = Math.round(t());
      return (
        s !== n &&
          s !== i &&
          Math.abs(s - n) > 3 &&
          Math.abs(s - i) > 3 &&
          ((e = s), r && r()),
        (i = n),
        (n = e),
        e
      );
    };
  },
  io = function (t, e, r) {
    var n = {};
    (n[e.p] = '+=' + r), Yi.set(t, n);
  },
  so = function (t, e) {
    var r = Ri(t, e),
      n = '_scroll' + e.p2,
      i = function e(i, s, a, o, u) {
        var l = e.tween,
          c = s.onComplete,
          f = {};
        a = a || r();
        var h = no(r, a, function () {
          l.kill(), (e.tween = 0);
        });
        return (
          (u = (o && u) || 0),
          (o = o || i - a),
          l && l.kill(),
          (s[n] = i),
          (s.inherit = !1),
          (s.modifiers = f),
          (f[n] = function () {
            return h(a + o * l.ratio + u * l.ratio * l.ratio);
          }),
          (s.onUpdate = function () {
            vi.cache++, e.tween && Ha();
          }),
          (s.onComplete = function () {
            (e.tween = 0), c && c.call(l);
          }),
          (l = e.tween = Yi.to(t, s))
        );
      };
    return (
      (t[n] = r),
      (r.wheelHandler = function () {
        return i.tween && i.tween.kill() && (i.tween = 0);
      }),
      ma(t, 'wheel', r.wheelHandler),
      ao.isTouch && ma(t, 'touchmove', r.wheelHandler),
      i
    );
  },
  ao = (function () {
    function t(e, r) {
      $i ||
        t.register(Yi) ||
        console.warn('Please gsap.registerPlugin(ScrollTrigger)'),
        ps(this),
        this.init(e, r);
    }
    return (
      (t.prototype.init = function (e, r) {
        if (
          ((this.progress = this.start = 0), this.vars && this.kill(!0, !0), Ss)
        ) {
          var n,
            i,
            s,
            a,
            o,
            u,
            l,
            c,
            f,
            h,
            p,
            d,
            g,
            _,
            m,
            v,
            y,
            x,
            b,
            w,
            T,
            k,
            M,
            C,
            O,
            S,
            A,
            P,
            E,
            D,
            R,
            z,
            F,
            I,
            B,
            L,
            N,
            Y,
            $,
            X,
            q,
            U,
            W = (e = fa(qs(e) || Ws(e) || e.nodeType ? { trigger: e } : e, ba)),
            H = W.onUpdate,
            V = W.toggleClass,
            G = W.id,
            j = W.onToggle,
            Q = W.onRefresh,
            Z = W.scrub,
            K = W.trigger,
            J = W.pin,
            tt = W.pinSpacing,
            et = W.invalidateOnRefresh,
            rt = W.anticipatePin,
            nt = W.onScrubComplete,
            it = W.onSnapComplete,
            st = W.once,
            at = W.snap,
            ot = W.pinReparent,
            ut = W.pinSpacer,
            lt = W.containerAnimation,
            ct = W.fastScrollEnd,
            ft = W.preventOverlaps,
            ht =
              e.horizontal || (e.containerAnimation && !1 !== e.horizontal)
                ? Pi
                : Ei,
            pt = !Z && 0 !== Z,
            dt = Di(e.scroller || Xi),
            gt = Yi.core.getCache(dt),
            _t = Ls(dt),
            mt =
              'fixed' ===
              ('pinType' in e
                ? e.pinType
                : wi(dt, 'pinType') || (_t && 'fixed')),
            vt = [e.onEnter, e.onLeave, e.onEnterBack, e.onLeaveBack],
            yt = pt && e.toggleActions.split(' '),
            xt = 'markers' in e ? e.markers : ba.markers,
            bt = _t ? 0 : parseFloat(ca(dt)['border' + ht.p2 + oa]) || 0,
            wt = this,
            Tt =
              e.onRefreshInit &&
              function () {
                return e.onRefreshInit(wt);
              },
            kt = (function (t, e, r) {
              var n = r.d,
                i = r.d2,
                s = r.a;
              return (s = wi(t, 'getBoundingClientRect'))
                ? function () {
                    return s()[n];
                  }
                : function () {
                    return (e ? Ns(i) : t['client' + i]) || 0;
                  };
            })(dt, _t, ht),
            Mt = (function (t, e) {
              return !e || ~yi.indexOf(t)
                ? Ys(t)
                : function () {
                    return Ja;
                  };
            })(dt, _t),
            Ct = 0,
            Ot = 0,
            St = 0,
            At = Ri(dt, ht);
          if (
            ((wt._startClamp = wt._endClamp = !1),
            (wt._dir = ht),
            (rt *= 45),
            (wt.scroller = dt),
            (wt.scroll = lt ? lt.time.bind(lt) : At),
            (a = At()),
            (wt.vars = e),
            (r = r || e.animation),
            'refreshPriority' in e &&
              ((ss = 1), -9999 === e.refreshPriority && (Ts = wt)),
            (gt.tweenScroll = gt.tweenScroll || {
              top: so(dt, Ei),
              left: so(dt, Pi),
            }),
            (wt.tweenTo = n = gt.tweenScroll[ht.p]),
            (wt.scrubeffectDuration = function (t) {
              (F = Ws(t) && t)
                ? z
                  ? z.effectDuration(t)
                  : (z = Yi.to(r, {
                      ease: 'expo',
                      totalProgress: '+=0',
                      inherit: !1,
                      effectDuration: F,
                      paused: !0,
                      onComplete: function () {
                        return nt && nt(wt);
                      },
                    }))
                : (z && z.progress(1).kill(), (z = 0));
            }),
            r &&
              ((r.vars.lazy = !1),
              (r._initted && !wt.isReverted) ||
                (!1 !== r.vars.immediateRender &&
                  !1 !== e.immediateRender &&
                  r.effectDuration() &&
                  r.render(0, !0, !0)),
              (wt.animation = r.pause()),
              (r.scrollTrigger = wt),
              wt.scrubeffectDuration(Z),
              (D = 0),
              G || (G = r.vars.id)),
            at &&
              ((Hs(at) && !at.push) || (at = { snapTo: at }),
              'scrollBehavior' in Wi.style &&
                Yi.set(_t ? [Wi, Ui] : dt, { scrollBehavior: 'auto' }),
              vi.forEach(function (t) {
                return (
                  Us(t) &&
                  t.target === (_t ? qi.scrollingElement || Ui : dt) &&
                  (t.smooth = !1)
                );
              }),
              (s = Us(at.snapTo)
                ? at.snapTo
                : 'labels' === at.snapTo
                ? (function (t) {
                    return function (e) {
                      return Yi.utils.snap(da(t), e);
                    };
                  })(r)
                : 'labelsDirectional' === at.snapTo
                ? ((X = r),
                  function (t, e) {
                    return ga(da(X))(t, e.direction);
                  })
                : !1 !== at.directional
                ? function (t, e) {
                    return ga(at.snapTo)(t, Ms() - Ot < 500 ? 0 : e.direction);
                  }
                : Yi.utils.snap(at.snapTo)),
              (I = at.effectDuration || { min: 0.1, max: 2 }),
              (I = Hs(I) ? ji(I.min, I.max) : ji(I, I)),
              (B = Yi.delayedCall(at.delay || F / 2 || 0.1, function () {
                var t = At(),
                  e = Ms() - Ot < 500,
                  i = n.tween;
                if (
                  !(e || Math.abs(wt.getVelocity()) < 10) ||
                  i ||
                  Ji ||
                  Ct === t
                )
                  wt.isActive && Ct !== t && B.restart(!0);
                else {
                  var a,
                    o,
                    c = (t - u) / _,
                    f = r && !pt ? r.totalProgress() : c,
                    h = e ? 0 : ((f - R) / (Ms() - Qi)) * 1e3 || 0,
                    p = Yi.utils.clamp(-c, 1 - c, (js(h / 2) * h) / 0.185),
                    d = c + (!1 === at.inertia ? 0 : p),
                    g = at,
                    m = g.onStart,
                    v = g.onInterrupt,
                    y = g.onComplete;
                  if (
                    ((a = s(d, wt)),
                    Ws(a) || (a = d),
                    (o = Math.round(u + a * _)),
                    t <= l && t >= u && o !== t)
                  ) {
                    if (i && !i._initted && i.data <= js(o - t)) return;
                    !1 === at.inertia && (p = a - c),
                      n(
                        o,
                        {
                          effectDuration: I(
                            js(
                              (0.185 * Math.max(js(d - f), js(a - f))) /
                                h /
                                0.05 || 0
                            )
                          ),
                          ease: at.ease || 'power3',
                          data: js(o - t),
                          onInterrupt: function () {
                            return B.restart(!0) && v && v(wt);
                          },
                          onComplete: function () {
                            wt.update(),
                              (Ct = At()),
                              r &&
                                (z
                                  ? z.resetTo(
                                      'totalProgress',
                                      a,
                                      r._tTime / r._tDur
                                    )
                                  : r.progress(a)),
                              (D = R =
                                r && !pt ? r.totalProgress() : wt.progress),
                              it && it(wt),
                              y && y(wt);
                          },
                        },
                        t,
                        p * _,
                        o - t - p * _
                      ),
                      m && m(wt, n.tween);
                  }
                }
              }).pause())),
            G && (Oa[G] = wt),
            ($ =
              (K = wt.trigger = Di(K || (!0 !== J && J))) &&
              K._gsap &&
              K._gsap.stRevert) && ($ = $(wt)),
            (J = !0 === J ? K : Di(J)),
            qs(V) && (V = { targets: K, className: V }),
            J &&
              (!1 === tt ||
                tt === aa ||
                (tt =
                  !(
                    !tt &&
                    J.parentNode &&
                    J.parentNode.style &&
                    'flex' === ca(J.parentNode).display
                  ) && sa),
              (wt.pin = J),
              (i = Yi.core.getCache(J)).spacer
                ? (m = i.pinState)
                : (ut &&
                    ((ut = Di(ut)) &&
                      !ut.nodeType &&
                      (ut = ut.current || ut.nativeElement),
                    (i.spacerIsNative = !!ut),
                    ut && (i.spacerState = Ka(ut))),
                  (i.spacer = x = ut || qi.createElement('div')),
                  x.classList.add('pin-spacer'),
                  G && x.classList.add('pin-spacer-' + G),
                  (i.pinState = m = Ka(J))),
              !1 !== e.force3D && Yi.set(J, { force3D: !0 }),
              (wt.spacer = x = i.spacer),
              (E = ca(J)),
              (C = E[tt + ht.os2]),
              (w = Yi.getProperty(J)),
              (T = Yi.quickSetter(J, ht.a, la)),
              ja(J, x, E),
              (y = Ka(J))),
            xt)
          ) {
            (d = Hs(xt) ? fa(xt, xa) : xa),
              (h = ka('scroller-start', G, dt, ht, d, 0)),
              (p = ka('scroller-end', G, dt, ht, d, 0, h)),
              (b = h['offset' + ht.op.d2]);
            var Pt = Di(wi(dt, 'content') || dt);
            (c = this.markerStart = ka('start', G, Pt, ht, d, b, 0, lt)),
              (f = this.markerEnd = ka('end', G, Pt, ht, d, b, 0, lt)),
              lt && (Y = Yi.quickSetter([c, f], ht.a, la)),
              mt ||
                (yi.length && !0 === wi(dt, 'fixedMarkers')) ||
                ((U = ca((q = _t ? Wi : dt)).position),
                (q.style.position =
                  'absolute' === U || 'fixed' === U ? U : 'relative'),
                Yi.set([h, p], { force3D: !0 }),
                (S = Yi.quickSetter(h, ht.a, la)),
                (P = Yi.quickSetter(p, ht.a, la)));
          }
          if (lt) {
            var Et = lt.vars.onUpdate,
              Dt = lt.vars.onUpdateParams;
            lt.eventCallback('onUpdate', function () {
              wt.update(0, 0, 1), Et && Et.apply(lt, Dt || []);
            });
          }
          if (
            ((wt.previous = function () {
              return Ca[Ca.indexOf(wt) - 1];
            }),
            (wt.next = function () {
              return Ca[Ca.indexOf(wt) + 1];
            }),
            (wt.revert = function (t, e) {
              if (!e) return wt.kill(!0);
              var n = !1 !== t || !wt.enabled,
                i = Ki;
              n !== wt.isReverted &&
                (n &&
                  ((L = Math.max(At(), wt.scroll.rec || 0)),
                  (St = wt.progress),
                  (N = r && r.progress())),
                c &&
                  [c, f, h, p].forEach(function (t) {
                    return (t.style.display = n ? 'none' : 'block');
                  }),
                n && ((Ki = wt), wt.update(n)),
                !J ||
                  (ot && wt.isActive) ||
                  (n
                    ? (function (t, e, r) {
                        Za(r);
                        var n = t._gsap;
                        if (n.spacerIsNative) Za(n.spacerState);
                        else if (t._gsap.swappedIn) {
                          var i = e.parentNode;
                          i && (i.insertBefore(t, e), i.removeChild(e));
                        }
                        t._gsap.swappedIn = !1;
                      })(J, x, m)
                    : ja(J, x, ca(J), O)),
                n || wt.update(n),
                (Ki = i),
                (wt.isReverted = n));
            }),
            (wt.refresh = function (i, s, d, b) {
              if ((!Ki && wt.enabled) || s)
                if (J && i && Os) ma(t, 'scrollEnd', za);
                else {
                  !bs && Tt && Tt(wt),
                    (Ki = wt),
                    n.tween && !d && (n.tween.kill(), (n.tween = 0)),
                    z && z.pause(),
                    et && r && r.revert({ kill: !1 }).invalidate(),
                    wt.isReverted || wt.revert(!0, !0),
                    (wt._subPinOffset = !1);
                  var T,
                    C,
                    S,
                    P,
                    E,
                    D,
                    R,
                    F,
                    I,
                    Y,
                    $,
                    X,
                    q,
                    U = kt(),
                    W = Mt(),
                    H = lt ? lt.effectDuration() : $s(dt, ht),
                    V = _ <= 0.01,
                    G = 0,
                    j = b || 0,
                    Z = Hs(d) ? d.end : e.end,
                    rt = e.endTrigger || K,
                    nt = Hs(d)
                      ? d.start
                      : e.start ||
                        (0 !== e.start && K ? (J ? '0 0' : '0 100%') : 0),
                    it = (wt.pinnedContainer =
                      e.pinnedContainer && Di(e.pinnedContainer, wt)),
                    st = (K && Math.max(0, Ca.indexOf(wt))) || 0,
                    at = st;
                  for (
                    xt &&
                    Hs(d) &&
                    ((X = Yi.getProperty(h, ht.p)),
                    (q = Yi.getProperty(p, ht.p)));
                    at--;

                  )
                    (D = Ca[at]).end || D.refresh(0, 1) || (Ki = wt),
                      !(R = D.pin) ||
                        (R !== K && R !== J && R !== it) ||
                        D.isReverted ||
                        (Y || (Y = []), Y.unshift(D), D.revert(!0, !0)),
                      D !== Ca[at] && (st--, at--);
                  for (
                    Us(nt) && (nt = nt(wt)),
                      nt = As(nt, 'start', wt),
                      u =
                        to(
                          nt,
                          K,
                          U,
                          ht,
                          At(),
                          c,
                          h,
                          wt,
                          W,
                          bt,
                          mt,
                          H,
                          lt,
                          wt._startClamp && '_startClamp'
                        ) || (J ? -0.001 : 0),
                      Us(Z) && (Z = Z(wt)),
                      qs(Z) &&
                        !Z.indexOf('+=') &&
                        (~Z.indexOf(' ')
                          ? (Z = (qs(nt) ? nt.split(' ')[0] : '') + Z)
                          : ((G = Ta(Z.substr(2), U)),
                            (Z = qs(nt)
                              ? nt
                              : (lt
                                  ? Yi.utils.mapRange(
                                      0,
                                      lt.effectDuration(),
                                      lt.scrollTrigger.start,
                                      lt.scrollTrigger.end,
                                      u
                                    )
                                  : u) + G),
                            (rt = K))),
                      Z = As(Z, 'end', wt),
                      l =
                        Math.max(
                          u,
                          to(
                            Z || (rt ? '100% 0' : H),
                            rt,
                            U,
                            ht,
                            At() + G,
                            f,
                            p,
                            wt,
                            W,
                            bt,
                            mt,
                            H,
                            lt,
                            wt._endClamp && '_endClamp'
                          )
                        ) || -0.001,
                      G = 0,
                      at = st;
                    at--;

                  )
                    (R = (D = Ca[at]).pin) &&
                      D.start - D._pinPush <= u &&
                      !lt &&
                      D.end > 0 &&
                      ((T =
                        D.end -
                        (wt._startClamp ? Math.max(0, D.start) : D.start)),
                      ((R === K && D.start - D._pinPush < u) || R === it) &&
                        isNaN(nt) &&
                        (G += T * (1 - D.progress)),
                      R === J && (j += T));
                  if (
                    ((u += G),
                    (l += G),
                    wt._startClamp && (wt._startClamp += G),
                    wt._endClamp &&
                      !bs &&
                      ((wt._endClamp = l || -0.001),
                      (l = Math.min(l, $s(dt, ht)))),
                    (_ = l - u || ((u -= 0.01) && 0.001)),
                    V &&
                      (St = Yi.utils.clamp(0, 1, Yi.utils.normalize(u, l, L))),
                    (wt._pinPush = j),
                    c &&
                      G &&
                      (((T = {})[ht.a] = '+=' + G),
                      it && (T[ht.p] = '-=' + At()),
                      Yi.set([c, f], T)),
                    !J || (vs && wt.end >= $s(dt, ht)))
                  ) {
                    if (K && At() && !lt)
                      for (C = K.parentNode; C && C !== Wi; )
                        C._pinOffset &&
                          ((u -= C._pinOffset), (l -= C._pinOffset)),
                          (C = C.parentNode);
                  } else
                    (T = ca(J)),
                      (P = ht === Ei),
                      (S = At()),
                      (k = parseFloat(w(ht.a)) + j),
                      !H &&
                        l > 1 &&
                        (($ = {
                          style: ($ = (_t ? qi.scrollingElement || Ui : dt)
                            .style),
                          value: $['overflow' + ht.a.toUpperCase()],
                        }),
                        _t &&
                          'scroll' !==
                            ca(Wi)['overflow' + ht.a.toUpperCase()] &&
                          ($.style['overflow' + ht.a.toUpperCase()] =
                            'scroll')),
                      ja(J, x, T),
                      (y = Ka(J)),
                      (C = ha(J, !0)),
                      (F = mt && Ri(dt, P ? Pi : Ei)()),
                      tt
                        ? (((O = [tt + ht.os2, _ + j + la]).t = x),
                          (at = tt === sa ? pa(J, ht) + _ + j : 0) &&
                            (O.push(ht.d, at + la),
                            'auto' !== x.style.flexBasis &&
                              (x.style.flexBasis = at + la)),
                          Za(O),
                          it &&
                            Ca.forEach(function (t) {
                              t.pin === it &&
                                !1 !== t.vars.pinSpacing &&
                                (t._subPinOffset = !0);
                            }),
                          mt && At(L))
                        : (at = pa(J, ht)) &&
                          'auto' !== x.style.flexBasis &&
                          (x.style.flexBasis = at + la),
                      mt &&
                        (((E = {
                          top: C.top + (P ? S - u : F) + la,
                          left: C.left + (P ? F : S - u) + la,
                          boxSizing: 'border-box',
                          position: 'fixed',
                        })[Js] = E['max' + oa] =
                          Math.ceil(C.width) + la),
                        (E[ta] = E['max' + ua] = Math.ceil(C.height) + la),
                        (E[aa] =
                          E[aa + na] =
                          E[aa + ea] =
                          E[aa + ia] =
                          E[aa + ra] =
                            '0'),
                        (E[sa] = T[sa]),
                        (E[sa + na] = T[sa + na]),
                        (E[sa + ea] = T[sa + ea]),
                        (E[sa + ia] = T[sa + ia]),
                        (E[sa + ra] = T[sa + ra]),
                        (v = (function (t, e, r) {
                          for (
                            var n, i = [], s = t.length, a = r ? 8 : 0;
                            a < s;
                            a += 2
                          )
                            (n = t[a]), i.push(n, n in e ? e[n] : t[a + 1]);
                          return (i.t = t.t), i;
                        })(m, E, ot)),
                        bs && At(0)),
                      r
                        ? ((I = r._initted),
                          as(1),
                          r.render(r.effectDuration(), !0, !0),
                          (M = w(ht.a) - k + _ + j),
                          (A = Math.abs(_ - M) > 1),
                          mt && A && v.splice(v.length - 2, 2),
                          r.render(0, !0, !0),
                          I || r.invalidate(!0),
                          r.parent || r.totalTime(r.totalTime()),
                          as(0))
                        : (M = _),
                      $ &&
                        ($.value
                          ? ($.style['overflow' + ht.a.toUpperCase()] = $.value)
                          : $.style.removeProperty('overflow-' + ht.a));
                  Y &&
                    Y.forEach(function (t) {
                      return t.revert(!1, !0);
                    }),
                    (wt.start = u),
                    (wt.end = l),
                    (a = o = bs ? L : At()),
                    lt || bs || (a < L && At(L), (wt.scroll.rec = 0)),
                    wt.revert(!1, !0),
                    (Ot = Ms()),
                    B && ((Ct = -1), B.restart(!0)),
                    (Ki = 0),
                    r &&
                      pt &&
                      (r._initted || N) &&
                      r.progress() !== N &&
                      r.progress(N || 0, !0).render(r.time(), !0, !0),
                    (V || St !== wt.progress || lt || et) &&
                      (r &&
                        !pt &&
                        r.totalProgress(
                          lt && u < -0.001 && !St
                            ? Yi.utils.normalize(u, l, 0)
                            : St,
                          !0
                        ),
                      (wt.progress = V || (a - u) / _ === St ? 0 : St)),
                    J && tt && (x._pinOffset = Math.round(wt.progress * M)),
                    z && z.invalidate(),
                    isNaN(X) ||
                      ((X -= Yi.getProperty(h, ht.p)),
                      (q -= Yi.getProperty(p, ht.p)),
                      io(h, ht, X),
                      io(c, ht, X - (b || 0)),
                      io(p, ht, q),
                      io(f, ht, q - (b || 0))),
                    V && !bs && wt.update(),
                    !Q || bs || g || ((g = !0), Q(wt), (g = !1));
                }
            }),
            (wt.getVelocity = function () {
              return ((At() - o) / (Ms() - Qi)) * 1e3 || 0;
            }),
            (wt.endAnimation = function () {
              Vs(wt.callbackAnimation),
                r &&
                  (z
                    ? z.progress(1)
                    : r.paused()
                    ? pt || Vs(r, wt.direction < 0, 1)
                    : Vs(r, r.reversed()));
            }),
            (wt.labelToScroll = function (t) {
              return (
                (r &&
                  r.labels &&
                  (u || wt.refresh() || u) +
                    (r.labels[t] / r.effectDuration()) * _) ||
                0
              );
            }),
            (wt.getTrailing = function (t) {
              var e = Ca.indexOf(wt),
                r =
                  wt.direction > 0 ? Ca.slice(0, e).reverse() : Ca.slice(e + 1);
              return (
                qs(t)
                  ? r.filter(function (e) {
                      return e.vars.preventOverlaps === t;
                    })
                  : r
              ).filter(function (t) {
                return wt.direction > 0 ? t.end <= u : t.start >= l;
              });
            }),
            (wt.update = function (t, e, i) {
              if (!lt || i || t) {
                var s,
                  c,
                  f,
                  p,
                  d,
                  g,
                  m,
                  b = !0 === bs ? L : wt.scroll(),
                  w = t ? 0 : (b - u) / _,
                  O = w < 0 ? 0 : w > 1 ? 1 : w || 0,
                  E = wt.progress;
                if (
                  (e &&
                    ((o = a),
                    (a = lt ? At() : b),
                    at && ((R = D), (D = r && !pt ? r.totalProgress() : O))),
                  rt &&
                    J &&
                    !Ki &&
                    !ks &&
                    Os &&
                    (!O && u < b + ((b - o) / (Ms() - Qi)) * rt
                      ? (O = 1e-4)
                      : 1 === O &&
                        l > b + ((b - o) / (Ms() - Qi)) * rt &&
                        (O = 0.9999)),
                  O !== E && wt.enabled)
                ) {
                  if (
                    ((p =
                      (d =
                        (s = wt.isActive = !!O && O < 1) !== (!!E && E < 1)) ||
                      !!O != !!E),
                    (wt.direction = O > E ? 1 : -1),
                    (wt.progress = O),
                    p &&
                      !Ki &&
                      ((c = O && !E ? 0 : 1 === O ? 1 : 1 === E ? 2 : 3),
                      pt &&
                        ((f =
                          (!d && 'none' !== yt[c + 1] && yt[c + 1]) || yt[c]),
                        (m =
                          r && ('complete' === f || 'reset' === f || f in r)))),
                    ft &&
                      (d || m) &&
                      (m || Z || !r) &&
                      (Us(ft)
                        ? ft(wt)
                        : wt.getTrailing(ft).forEach(function (t) {
                            return t.endAnimation();
                          })),
                    pt ||
                      (!z || Ki || ks
                        ? r && r.totalProgress(O, !(!Ki || (!Ot && !t)))
                        : (z._dp._time - z._start !== z._time &&
                            z.render(z._dp._time - z._start),
                          z.resetTo
                            ? z.resetTo('totalProgress', O, r._tTime / r._tDur)
                            : ((z.vars.totalProgress = O),
                              z.invalidate().restart()))),
                    J)
                  )
                    if ((t && tt && (x.style[tt + ht.os2] = C), mt)) {
                      if (p) {
                        if (
                          ((g =
                            !t && O > E && l + 1 > b && b + 1 >= $s(dt, ht)),
                          ot)
                        )
                          if (t || (!s && !g)) ro(J, x);
                          else {
                            var F = ha(J, !0),
                              I = b - u;
                            ro(
                              J,
                              Wi,
                              F.top + (ht === Ei ? I : 0) + la,
                              F.left + (ht === Ei ? 0 : I) + la
                            );
                          }
                        Za(s || g ? v : y),
                          (A && O < 1 && s) || T(k + (1 !== O || g ? 0 : M));
                      }
                    } else T(Fs(k + M * O));
                  at && !n.tween && !Ki && !ks && B.restart(!0),
                    V &&
                      (d || (st && O && (O < 1 || !ys))) &&
                      Gi(V.targets).forEach(function (t) {
                        return t.classList[s || st ? 'add' : 'remove'](
                          V.className
                        );
                      }),
                    H && !pt && !t && H(wt),
                    p && !Ki
                      ? (pt &&
                          (m &&
                            ('complete' === f
                              ? r.pause().totalProgress(1)
                              : 'reset' === f
                              ? r.restart(!0).pause()
                              : 'restart' === f
                              ? r.restart(!0)
                              : r[f]()),
                          H && H(wt)),
                        (!d && ys) ||
                          (j && d && Gs(wt, j),
                          vt[c] && Gs(wt, vt[c]),
                          st && (1 === O ? wt.kill(!1, 1) : (vt[c] = 0)),
                          d || (vt[(c = 1 === O ? 1 : 3)] && Gs(wt, vt[c]))),
                        ct &&
                          !s &&
                          Math.abs(wt.getVelocity()) > (Ws(ct) ? ct : 2500) &&
                          (Vs(wt.callbackAnimation),
                          z
                            ? z.progress(1)
                            : Vs(r, 'reverse' === f ? 1 : !O, 1)))
                      : pt && H && !Ki && H(wt);
                }
                if (P) {
                  var N = lt
                    ? (b / lt.effectDuration()) * (lt._caScrollDist || 0)
                    : b;
                  S(N + (h._isFlipped ? 1 : 0)), P(N);
                }
                Y && Y((-b / lt.effectDuration()) * (lt._caScrollDist || 0));
              }
            }),
            (wt.enable = function (e, r) {
              wt.enabled ||
                ((wt.enabled = !0),
                ma(dt, 'resize', Ea),
                _t || ma(dt, 'scroll', Aa),
                Tt && ma(t, 'refreshInit', Tt),
                !1 !== e && ((wt.progress = St = 0), (a = o = Ct = At())),
                !1 !== r && wt.refresh());
            }),
            (wt.getTween = function (t) {
              return t && n ? n.tween : z;
            }),
            (wt.setPositions = function (t, e, r, n) {
              if (lt) {
                var i = lt.scrollTrigger,
                  s = lt.effectDuration(),
                  a = i.end - i.start;
                (t = i.start + (a * t) / s), (e = i.start + (a * e) / s);
              }
              wt.refresh(
                !1,
                !1,
                {
                  start: Ps(t, r && !!wt._startClamp),
                  end: Ps(e, r && !!wt._endClamp),
                },
                n
              ),
                wt.update();
            }),
            (wt.adjustPinSpacing = function (t) {
              if (O && t) {
                var e = O.indexOf(ht.d) + 1;
                (O[e] = parseFloat(O[e]) + t + la),
                  (O[1] = parseFloat(O[1]) + t + la),
                  Za(O);
              }
            }),
            (wt.disable = function (e, r) {
              if (
                wt.enabled &&
                (!1 !== e && wt.revert(!0, !0),
                (wt.enabled = wt.isActive = !1),
                r || (z && z.pause()),
                (L = 0),
                i && (i.uncache = 1),
                Tt && va(t, 'refreshInit', Tt),
                B && (B.pause(), n.tween && n.tween.kill() && (n.tween = 0)),
                !_t)
              ) {
                for (var s = Ca.length; s--; )
                  if (Ca[s].scroller === dt && Ca[s] !== wt) return;
                va(dt, 'resize', Ea), _t || va(dt, 'scroll', Aa);
              }
            }),
            (wt.kill = function (t, n) {
              wt.disable(t, n), z && !n && z.kill(), G && delete Oa[G];
              var s = Ca.indexOf(wt);
              s >= 0 && Ca.splice(s, 1),
                s === es && Wa > 0 && es--,
                (s = 0),
                Ca.forEach(function (t) {
                  return t.scroller === wt.scroller && (s = 1);
                }),
                s || bs || (wt.scroll.rec = 0),
                r &&
                  ((r.scrollTrigger = null),
                  t && r.revert({ kill: !1 }),
                  n || r.kill()),
                c &&
                  [c, f, h, p].forEach(function (t) {
                    return t.parentNode && t.parentNode.removeChild(t);
                  }),
                Ts === wt && (Ts = 0),
                J &&
                  (i && (i.uncache = 1),
                  (s = 0),
                  Ca.forEach(function (t) {
                    return t.pin === J && s++;
                  }),
                  s || (i.spacer = 0)),
                e.onKill && e.onKill(wt);
            }),
            Ca.push(wt),
            wt.enable(!1, !1),
            $ && $(wt),
            r && r.add && !_)
          ) {
            var Rt = wt.update;
            (wt.update = function () {
              (wt.update = Rt), u || l || wt.refresh();
            }),
              Yi.delayedCall(0.01, wt.update),
              (_ = 0.01),
              (u = l = 0);
          } else wt.refresh();
          J &&
            (function () {
              if (ws !== Ya) {
                var t = (ws = Ya);
                requestAnimationFrame(function () {
                  return t === Ya && qa(!0);
                });
              }
            })();
        } else this.update = this.refresh = this.kill = zs;
      }),
      (t.register = function (e) {
        return (
          $i ||
            ((Yi = e || Bs()),
            Is() && window.document && t.enable(),
            ($i = Ss)),
          $i
        );
      }),
      (t.defaults = function (t) {
        if (t) for (var e in t) ba[e] = t[e];
        return ba;
      }),
      (t.disable = function (t, e) {
        (Ss = 0),
          Ca.forEach(function (r) {
            return r[e ? 'kill' : 'disable'](t);
          }),
          va(Xi, 'wheel', Aa),
          va(qi, 'scroll', Aa),
          clearInterval(Zi),
          va(qi, 'touchcancel', zs),
          va(Wi, 'touchstart', zs),
          _a(va, qi, 'pointerdown,touchstart,mousedown', Ds),
          _a(va, qi, 'pointerup,touchend,mouseup', Rs),
          Vi.kill(),
          Xs(va);
        for (var r = 0; r < vi.length; r += 3)
          ya(va, vi[r], vi[r + 1]), ya(va, vi[r], vi[r + 2]);
      }),
      (t.enable = function () {
        if (
          ((Xi = window),
          (qi = document),
          (Ui = qi.documentElement),
          (Wi = qi.body),
          Yi &&
            ((Gi = Yi.utils.toArray),
            (ji = Yi.utils.clamp),
            (ps = Yi.core.context || zs),
            (as = Yi.core.suppressOverwrites || zs),
            (ds = Xi.history.scrollRestoration || 'auto'),
            (Ua = Xi.pageYOffset),
            Yi.core.globals('ScrollTrigger', t),
            Wi))
        ) {
          (Ss = 1),
            ((gs = document.createElement('div')).style.height = '100vh'),
            (gs.style.position = 'absolute'),
            $a(),
            Es(),
            Ni.register(Yi),
            (t.isTouch = Ni.isTouch),
            (hs =
              Ni.isTouch &&
              /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
            (ls = 1 === Ni.isTouch),
            ma(Xi, 'wheel', Aa),
            (Hi = [Xi, qi, Ui, Wi]),
            Yi.matchMedia
              ? ((t.matchMedia = function (t) {
                  var e,
                    r = Yi.matchMedia();
                  for (e in t) r.add(e, t[e]);
                  return r;
                }),
                Yi.addEventListener('matchMediaInit', function () {
                  return La();
                }),
                Yi.addEventListener('matchMediaRevert', function () {
                  return Ba();
                }),
                Yi.addEventListener('matchMedia', function () {
                  qa(0, 1), Fa('matchMedia');
                }),
                Yi.matchMedia('(orientation: portrait)', function () {
                  return Pa(), Pa;
                }))
              : console.warn('Requires GSAP 3.11.0 or later'),
            Pa(),
            ma(qi, 'scroll', Aa);
          var e,
            r,
            n = Wi.style,
            i = n.borderTopStyle,
            s = Yi.core.Animation.prototype;
          for (
            s.revert ||
              Object.defineProperty(s, 'revert', {
                value: function () {
                  return this.time(-0.01, !0);
                },
              }),
              n.borderTopStyle = 'solid',
              e = ha(Wi),
              Ei.m = Math.round(e.top + Ei.sc()) || 0,
              Pi.m = Math.round(e.left + Pi.sc()) || 0,
              i ? (n.borderTopStyle = i) : n.removeProperty('border-top-style'),
              Zi = setInterval(Sa, 250),
              Yi.delayedCall(0.5, function () {
                return (ks = 0);
              }),
              ma(qi, 'touchcancel', zs),
              ma(Wi, 'touchstart', zs),
              _a(ma, qi, 'pointerdown,touchstart,mousedown', Ds),
              _a(ma, qi, 'pointerup,touchend,mouseup', Rs),
              ts = Yi.utils.checkPrefix('transform'),
              Ga.push(ts),
              $i = Ms(),
              Vi = Yi.delayedCall(0.2, qa).pause(),
              is = [
                qi,
                'visibilitychange',
                function () {
                  var t = Xi.innerWidth,
                    e = Xi.innerHeight;
                  qi.hidden
                    ? ((rs = t), (ns = e))
                    : (rs === t && ns === e) || Ea();
                },
                qi,
                'DOMContentLoaded',
                qa,
                Xi,
                'load',
                qa,
                Xi,
                'resize',
                Ea,
              ],
              Xs(ma),
              Ca.forEach(function (t) {
                return t.enable(0, 1);
              }),
              r = 0;
            r < vi.length;
            r += 3
          )
            ya(va, vi[r], vi[r + 1]), ya(va, vi[r], vi[r + 2]);
        }
      }),
      (t.config = function (e) {
        'limitCallbacks' in e && (ys = !!e.limitCallbacks);
        var r = e.syncInterval;
        (r && clearInterval(Zi)) || ((Zi = r) && setInterval(Sa, r)),
          'ignoreMobileResize' in e &&
            (ls = 1 === t.isTouch && e.ignoreMobileResize),
          'autoRefreshEvents' in e &&
            (Xs(va) || Xs(ma, e.autoRefreshEvents || 'none'),
            (os = -1 === (e.autoRefreshEvents + '').indexOf('resize')));
      }),
      (t.scrollerProxy = function (t, e) {
        var r = Di(t),
          n = vi.indexOf(r),
          i = Ls(r);
        ~n && vi.splice(n, i ? 6 : 2),
          e && (i ? yi.unshift(Xi, e, Wi, e, Ui, e) : yi.unshift(r, e));
      }),
      (t.clearMatchMedia = function (t) {
        Ca.forEach(function (e) {
          return e._ctx && e._ctx.query === t && e._ctx.kill(!0, !0);
        });
      }),
      (t.isInViewport = function (t, e, r) {
        var n = (qs(t) ? Di(t) : t).getBoundingClientRect(),
          i = n[r ? Js : ta] * e || 0;
        return r
          ? n.right - i > 0 && n.left + i < Xi.innerWidth
          : n.bottom - i > 0 && n.top + i < Xi.innerHeight;
      }),
      (t.positionInViewport = function (t, e, r) {
        qs(t) && (t = Di(t));
        var n = t.getBoundingClientRect(),
          i = n[r ? Js : ta],
          s =
            null == e
              ? i / 2
              : e in wa
              ? wa[e] * i
              : ~e.indexOf('%')
              ? (parseFloat(e) * i) / 100
              : parseFloat(e) || 0;
        return r ? (n.left + s) / Xi.innerWidth : (n.top + s) / Xi.innerHeight;
      }),
      (t.killAll = function (t) {
        if (
          (Ca.slice(0).forEach(function (t) {
            return 'ScrollSmoother' !== t.vars.id && t.kill();
          }),
          !0 !== t)
        ) {
          var e = Da.killAll || [];
          (Da = {}),
            e.forEach(function (t) {
              return t();
            });
        }
      }),
      t
    );
  })();
(ao.version = '3.12.5'),
  (ao.saveStyles = function (t) {
    return t
      ? Gi(t).forEach(function (t) {
          if (t && t.style) {
            var e = Ia.indexOf(t);
            e >= 0 && Ia.splice(e, 5),
              Ia.push(
                t,
                t.style.cssText,
                t.getBBox && t.getAttribute('transform'),
                Yi.core.getCache(t),
                ps()
              );
          }
        })
      : Ia;
  }),
  (ao.revert = function (t, e) {
    return La(!t, e);
  }),
  (ao.create = function (t, e) {
    return new ao(t, e);
  }),
  (ao.refresh = function (t) {
    return t ? Ea() : ($i || ao.register()) && qa(!0);
  }),
  (ao.update = function (t) {
    return ++vi.cache && Ha(!0 === t ? 2 : 0);
  }),
  (ao.clearScrollMemory = Na),
  (ao.maxScroll = function (t, e) {
    return $s(t, e ? Pi : Ei);
  }),
  (ao.getScrollFunc = function (t, e) {
    return Ri(Di(t), e ? Pi : Ei);
  }),
  (ao.getById = function (t) {
    return Oa[t];
  }),
  (ao.getAll = function () {
    return Ca.filter(function (t) {
      return 'ScrollSmoother' !== t.vars.id;
    });
  }),
  (ao.isScrolling = function () {
    return !!Os;
  }),
  (ao.snapDirectional = ga),
  (ao.addEventListener = function (t, e) {
    var r = Da[t] || (Da[t] = []);
    ~r.indexOf(e) || r.push(e);
  }),
  (ao.removeEventListener = function (t, e) {
    var r = Da[t],
      n = r && r.indexOf(e);
    n >= 0 && r.splice(n, 1);
  }),
  (ao.batch = function (t, e) {
    var r,
      n = [],
      i = {},
      s = e.interval || 0.016,
      a = e.batchMax || 1e9,
      o = function (t, e) {
        var r = [],
          n = [],
          i = Yi.delayedCall(s, function () {
            e(r, n), (r = []), (n = []);
          }).pause();
        return function (t) {
          r.length || i.restart(!0),
            r.push(t.trigger),
            n.push(t),
            a <= r.length && i.progress(1);
        };
      };
    for (r in e)
      i[r] =
        'on' === r.substr(0, 2) && Us(e[r]) && 'onRefreshInit' !== r
          ? o(0, e[r])
          : e[r];
    return (
      Us(a) &&
        ((a = a()),
        ma(ao, 'refresh', function () {
          return (a = e.batchMax());
        })),
      Gi(t).forEach(function (t) {
        var e = {};
        for (r in i) e[r] = i[r];
        (e.trigger = t), n.push(ao.create(e));
      }),
      n
    );
  });
var oo,
  uo = function (t, e, r, n) {
    return (
      e > n ? t(n) : e < 0 && t(0),
      r > n ? (n - e) / (r - e) : r < 0 ? e / (e - r) : 1
    );
  },
  lo = function t(e, r) {
    !0 === r
      ? e.style.removeProperty('touch-action')
      : (e.style.touchAction =
          !0 === r
            ? 'auto'
            : r
            ? 'pan-' + r + (Ni.isTouch ? ' pinch-zoom' : '')
            : 'none'),
      e === Ui && t(Wi, r);
  },
  co = { auto: 1, scroll: 1 },
  fo = function (t) {
    var e,
      r = t.event,
      n = t.target,
      i = t.axis,
      s = (r.changedTouches ? r.changedTouches[0] : r).target,
      a = s._gsap || Yi.core.getCache(s),
      o = Ms();
    if (!a._isScrollT || o - a._isScrollT > 2e3) {
      for (
        ;
        s &&
        s !== Wi &&
        ((s.scrollHeight <= s.clientHeight && s.scrollWidth <= s.clientWidth) ||
          (!co[(e = ca(s)).overflowY] && !co[e.overflowX]));

      )
        s = s.parentNode;
      (a._isScroll =
        s &&
        s !== n &&
        !Ls(s) &&
        (co[(e = ca(s)).overflowY] || co[e.overflowX])),
        (a._isScrollT = o);
    }
    (a._isScroll || 'x' === i) && (r.stopPropagation(), (r._gsapAllow = !0));
  },
  ho = function (t, e, r, n) {
    return Ni.create({
      target: t,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: e,
      onWheel: (n = n && fo),
      onPress: n,
      onDrag: n,
      onScroll: n,
      onEnable: function () {
        return r && ma(qi, Ni.eventTypes[0], go, !1, !0);
      },
      onDisable: function () {
        return va(qi, Ni.eventTypes[0], go, !0);
      },
    });
  },
  po = /(input|label|select|textarea)/i,
  go = function (t) {
    var e = po.test(t.target.tagName);
    (e || oo) && ((t._gsapAllow = !0), (oo = e));
  },
  _o = function (t) {
    Hs(t) || (t = {}),
      (t.preventDefault = t.isNormalizer = t.allowClicks = !0),
      t.type || (t.type = 'wheel,touch'),
      (t.debounce = !!t.debounce),
      (t.id = t.id || 'normalizer');
    var e,
      r,
      n,
      i,
      s,
      a,
      o,
      u,
      l = t,
      c = l.normalizeScrollX,
      f = l.momentum,
      h = l.allowNestedScroll,
      p = l.onRelease,
      d = Di(t.target) || Ui,
      g = Yi.core.globals().ScrollSmoother,
      _ = g && g.get(),
      m =
        hs &&
        ((t.content && Di(t.content)) ||
          (_ && !1 !== t.content && !_.smooth() && _.content())),
      v = Ri(d, Ei),
      y = Ri(d, Pi),
      x = 1,
      b =
        (Ni.isTouch && Xi.visualViewport
          ? Xi.visualViewport.scale * Xi.visualViewport.width
          : Xi.outerWidth) / Xi.innerWidth,
      w = 0,
      T = Us(f)
        ? function () {
            return f(e);
          }
        : function () {
            return f || 2.8;
          },
      k = ho(d, t.type, !0, h),
      M = function () {
        return (i = !1);
      },
      C = zs,
      O = zs,
      S = function () {
        (r = $s(d, Ei)),
          (O = ji(hs ? 1 : 0, r)),
          c && (C = ji(0, $s(d, Pi))),
          (n = Ya);
      },
      A = function () {
        (m._gsap.y = Fs(parseFloat(m._gsap.y) + v.offset) + 'px'),
          (m.style.transform =
            'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' +
            parseFloat(m._gsap.y) +
            ', 0, 1)'),
          (v.offset = v.cacheID = 0);
      },
      P = function () {
        S(),
          s.isActive() &&
            s.vars.scrollY > r &&
            (v() > r ? s.progress(1) && v(r) : s.resetTo('scrollY', r));
      };
    return (
      m && Yi.set(m, { y: '+=0' }),
      (t.ignoreCheck = function (t) {
        return (
          (hs &&
            'touchmove' === t.type &&
            (function () {
              if (i) {
                requestAnimationFrame(M);
                var t = Fs(e.deltaY / 2),
                  r = O(v.v - t);
                if (m && r !== v.v + v.offset) {
                  v.offset = r - v.v;
                  var n = Fs((parseFloat(m && m._gsap.y) || 0) - v.offset);
                  (m.style.transform =
                    'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, ' +
                    n +
                    ', 0, 1)'),
                    (m._gsap.y = n + 'px'),
                    (v.cacheID = vi.cache),
                    Ha();
                }
                return !0;
              }
              v.offset && A(), (i = !0);
            })()) ||
          (x > 1.05 && 'touchstart' !== t.type) ||
          e.isGesturing ||
          (t.touches && t.touches.length > 1)
        );
      }),
      (t.onPress = function () {
        i = !1;
        var t = x;
        (x = Fs(((Xi.visualViewport && Xi.visualViewport.scale) || 1) / b)),
          s.pause(),
          t !== x && lo(d, x > 1.01 || (!c && 'x')),
          (a = y()),
          (o = v()),
          S(),
          (n = Ya);
      }),
      (t.onRelease = t.onGestureStart =
        function (t, e) {
          if ((v.offset && A(), e)) {
            vi.cache++;
            var n,
              i,
              a = T();
            c &&
              ((i = (n = y()) + (0.05 * a * -t.velocityX) / 0.227),
              (a *= uo(y, n, i, $s(d, Pi))),
              (s.vars.scrollX = C(i))),
              (i = (n = v()) + (0.05 * a * -t.velocityY) / 0.227),
              (a *= uo(v, n, i, $s(d, Ei))),
              (s.vars.scrollY = O(i)),
              s.invalidate().effectDuration(a).play(0.01),
              ((hs && s.vars.scrollY >= r) || n >= r - 1) &&
                Yi.to({}, { onUpdate: P, effectDuration: a });
          } else u.restart(!0);
          p && p(t);
        }),
      (t.onWheel = function () {
        s._ts && s.pause(), Ms() - w > 1e3 && ((n = 0), (w = Ms()));
      }),
      (t.onChange = function (t, e, r, i, s) {
        if (
          (Ya !== n && S(),
          e && c && y(C(i[2] === e ? a + (t.startX - t.x) : y() + e - i[1])),
          r)
        ) {
          v.offset && A();
          var u = s[2] === r,
            l = u ? o + t.startY - t.y : v() + r - s[1],
            f = O(l);
          u && l !== f && (o += f - l), v(f);
        }
        (r || e) && Ha();
      }),
      (t.onEnable = function () {
        lo(d, !c && 'x'),
          ao.addEventListener('refresh', P),
          ma(Xi, 'resize', P),
          v.smooth &&
            ((v.target.style.scrollBehavior = 'auto'),
            (v.smooth = y.smooth = !1)),
          k.enable();
      }),
      (t.onDisable = function () {
        lo(d, !0),
          va(Xi, 'resize', P),
          ao.removeEventListener('refresh', P),
          k.kill();
      }),
      (t.lockAxis = !1 !== t.lockAxis),
      ((e = new Ni(t)).iOS = hs),
      hs && !v() && v(1),
      hs && Yi.ticker.add(zs),
      (u = e._dc),
      (s = Yi.to(e, {
        ease: 'power4',
        paused: !0,
        inherit: !1,
        scrollX: c ? '+=0.1' : '+=0',
        scrollY: '+=0.1',
        modifiers: {
          scrollY: no(v, v(), function () {
            return s.pause();
          }),
        },
        onUpdate: Ha,
        onComplete: u.vars.onComplete,
      })),
      e
    );
  };
(ao.sort = function (t) {
  return Ca.sort(
    t ||
      function (t, e) {
        return (
          -1e6 * (t.vars.refreshPriority || 0) +
          t.start -
          (e.start + -1e6 * (e.vars.refreshPriority || 0))
        );
      }
  );
}),
  (ao.observe = function (t) {
    return new Ni(t);
  }),
  (ao.normalizeScroll = function (t) {
    if (void 0 === t) return us;
    if (!0 === t && us) return us.enable();
    if (!1 === t) return us && us.kill(), void (us = t);
    var e = t instanceof Ni ? t : _o(t);
    return (
      us && us.target === e.target && us.kill(), Ls(e.target) && (us = e), e
    );
  }),
  (ao.core = {
    _getVelocityProp: zi,
    _inputObserver: ho,
    _scrollers: vi,
    _proxies: yi,
    bridge: {
      ss: function () {
        Os || Fa('scrollStart'), (Os = Ms());
      },
      ref: function () {
        return Ki;
      },
    },
  }),
  Bs() && Yi.registerPlugin(ao);
class mo {
  constructor(t) {
    this.config = t;
  }
  generateGradient(t) {
    return 'stripe' === t.type
      ? new yo(this.config).generate(t)
      : new xo(this.config).generate(t);
  }
  getGradientType(t) {
    return 'stripe' === t ? 'linear-gradient' : 'conic-gradient';
  }
}
class vo {
  constructor(t) {
    this.config = t;
  }
  createInitialProps() {
    return { initial: '', reveal: '', hide: '' };
  }
  generate() {
    throw new Error('Method must be implemented');
  }
  formatGradient(t) {
    return t.trim();
  }
}
class yo extends vo {
  generate(t) {
    const e = this.createInitialProps();
    (e.initial = `${t.angle}deg, transparent 0%, transparent 0%`),
      (e.reveal = `${t.angle}deg, transparent 0%, transparent 0%`),
      (e.hide = `${t.angle}deg,`);
    for (let r = 0; r < t.lines; r++) {
      const n = this.generateSegments(t.step, r);
      (e.initial += n.initial), (e.reveal += n.reveal), (e.hide += n.hide);
    }
    return e;
  }
  generateSegments(t, e) {
    const r = t * e,
      n = t * (e + 1),
      { coverColor: i } = this.config;
    return {
      initial: `, ${i} ${r}%, ${i} ${r}%, transparent ${r}%, transparent ${n}%`,
      reveal: `, ${i} ${r}%, ${i} ${n}%, transparent ${n}%, transparent ${n}%`,
      hide: ` transparent ${r}%, transparent ${n}%, ${i} ${n}%, ${i} ${n}%,`,
    };
  }
}
class xo extends vo {
  generate(t) {
    const e = 360 / t.division,
      r = this.createInitialProps();
    (r.initial = 'transparent 0deg, transparent 0deg'),
      (r.reveal = 'transparent 0deg, transparent 0deg'),
      (r.hide = '');
    for (let n = 0; n < t.division; n++) {
      const t = this.generateSegments(e, n);
      (r.initial += t.initial), (r.reveal += t.reveal), (r.hide += t.hide);
    }
    return r;
  }
  generateSegments(t, e) {
    const r = t * e,
      n = t * (e + 1),
      { coverColor: i } = this.config;
    return {
      initial: `, ${i} ${r}deg, ${i} ${r}deg, transparent ${r}deg, transparent ${n}deg`,
      reveal: `, ${i} ${r}deg, ${i} ${n}deg, transparent ${n}deg, transparent ${n}deg`,
      hide: ` transparent ${r}deg, transparent ${n}deg, ${i} ${n}deg, ${i} ${n}deg,`,
    };
  }
}
class bo {
  constructor(t) {
    (this.config = t),
      ti.registerPlugin(ao),
      (this.gradientGenerator = new mo(t));
  }
  create(t, e) {
    const r = this.createTimeline(t, e),
      n = this.gradientGenerator.generateGradient(e),
      i = this.gradientGenerator.getGradientType(e.type);
    return () => {
      this.addInitialScale(r, t.item)
        .addInitialGradient(r, t.cover, i, n)
        .addRevealAnimation(r, t.cover, i, n)
        .addItemReveal(r, t.item)
        .addHideAnimation(r, t.cover, i, n)
        .addScaleAnimation(r, t.item)
        .addFinalHide(r, t.cover);
    };
  }
  createTimeline(t, e) {
    return ti.timeline({
      delay: e.delay,
      scrollTrigger: { trigger: t.wipe, start: `top ${e.rootMargin}%` },
    });
  }
  addInitialScale(t, e) {
    return (
      t.to(e, { scale: this.config.initialScale, effectDuration: 0 }), this
    );
  }
  addInitialGradient(t, e, r, n) {
    return (
      t.to(e, { background: `${r}(${n.initial})`, effectDuration: 0 }), this
    );
  }
  addRevealAnimation(t, e, r, n) {
    return (
      t.to(e, {
        background: `${r}(${n.reveal})`,
        effectDuration: this.config.effectDuration / 2,
        ease: 'linear',
      }),
      this
    );
  }
  addItemReveal(t, e) {
    return t.to(e, { opacity: 1, effectDuration: 0 }), this;
  }
  addHideAnimation(t, e, r, n) {
    return (
      t.to(e, {
        background: `${r}(${n.hide} transparent 100%, transparent 100%)`,
        effectDuration: this.config.effectDuration / 2,
        ease: 'linear',
      }),
      this
    );
  }
  addScaleAnimation(t, e) {
    return (
      t.to(
        e,
        {
          scale: 1,
          effectDuration: this.config.effectDuration / 2,
          ease: 'power1.out',
        },
        '<'
      ),
      this
    );
  }
  addFinalHide(t, e) {
    return t.to(e, { display: 'none' }), this;
  }
}
class Wipes {
  constructor(e = {}) {
    (this.config = t.mergeWithDefaults(e)),
      (this.animationTypeParser = new a(this.config)),
      (this.animationSequence = new bo(this.config)),
      (this.wipes = document.querySelectorAll('.wipe')),
      this._initializeWipes(this.wipes),
      this.init();
  }
  _initializeWipes(t) {
    t.forEach(t => {
      const e = `\n      <div class="wipe-item">${t.innerHTML}</div>\n      <div class="cover"></div>\n      `;
      t.innerHTML = e;
    });
  }
  _determineAnimationType(t) {
    return this.animationTypeParser.determineAnimationType(t);
  }
  _createAnimation(t, e) {
    return this.animationSequence.create(t, e);
  }
  init() {
    this.wipes.forEach((t, e) => {
      const r = t.querySelector('.cover'),
        n = t.querySelector('.wipe-item'),
        i = Array.from(t.classList),
        s = this._determineAnimationType(i),
        a = { wipe: t, cover: r, item: n };
      this._createAnimation(a, s)();
    });
  }
}
export { Wipes };
