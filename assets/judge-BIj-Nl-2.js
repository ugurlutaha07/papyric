const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./wght-QOFdDw2P.css","./wght-cORus4qp.css","./wght-BqyTzpw6.css"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=function(e,t){return S(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function pe(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ae());else{var t=n(l);t!==null&&ce(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,re=-1;function S(){return g?!0:!(e.unstable_now()-re<x)}function ie(){if(g=!1,te){var t=e.unstable_now();re=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&S());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ce(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ae():te=!1}}}var ae;if(typeof y==`function`)ae=function(){y(ie)};else if(typeof MessageChannel<`u`){var oe=new MessageChannel,se=oe.port2;oe.port1.onmessage=ie,ae=function(){se.postMessage(null)}}else ae=function(){_(ie,0)};function ce(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,ce(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ae()))),r},e.unstable_shouldYield=S,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function u(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=u(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function m(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=m(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,ee=null;function te(e,t,n){return e===n||e===t&&(b=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(b=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),se=Symbol.for(`react.fragment`),ce=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),C=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:typeof(e=xe&&e[xe]||e[`@@iterator`])==`function`?e:null}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case se:return`Fragment`;case le:return`Profiler`;case ce:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case C:return(t=e.displayName||null)===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},et=[],tt=-1;function nt(e){return{current:e}}function rt(e){0>tt||(e.current=et[tt],et[tt]=null,tt--)}function E(e,t){tt++,et[tt]=e.current,e.current=t}var it=nt(null),at=nt(null),ot=nt(null),st=nt(null);function ct(e,t){switch(E(ot,t),E(at,e),E(it,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}rt(it),E(it,e)}function lt(){rt(it),rt(at),rt(ot)}function ut(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,E(st,e)),t=it.current;var n=ab(t,e.type);t!==n&&(E(at,e),E(it,n))}function dt(e){at.current===e&&(rt(it),rt(at)),st.current===e&&(rt(st),_5._currentValue=Ee)}var ft,pt;function mt(e){if(ft===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ft=t&&t[1]||``,pt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ft+e+pt}var ht=!1;function gt(e,t){if(!e||ht)return``;ht=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{ht=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?mt(n):``}function _t(e,t){switch(e.tag){case 26:case 27:case 5:return mt(e.type);case 16:return mt(`Lazy`);case 13:return e.child!==t&&t!==null?mt(`Suspense Fallback`):mt(`Suspense`);case 19:return mt(`SuspenseList`);case 0:case 15:return gt(e.type,!1);case 11:return gt(e.type.render,!1);case 1:return gt(e.type,!0);case 31:return mt(`Activity`);case 30:return mt(`ViewTransition`);default:return``}}function vt(e){try{var t=``,n=null;do t+=_t(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var yt=Object.prototype.hasOwnProperty,bt=t.unstable_scheduleCallback,xt=t.unstable_cancelCallback,St=t.unstable_shouldYield,Ct=t.unstable_requestPaint,wt=t.unstable_now,Tt=t.unstable_getCurrentPriorityLevel,Et=t.unstable_ImmediatePriority,en=t.unstable_UserBlockingPriority,tn=t.unstable_NormalPriority,nn=t.unstable_LowPriority,rn=t.unstable_IdlePriority,an=t.log,on=t.unstable_setDisableYieldValue,sn=null,cn=null;function ln(e){if(typeof an==`function`&&on(e),cn&&typeof cn.setStrictMode==`function`)try{cn.setStrictMode(sn,e)}catch{}}var un=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(dn(e)/fn|0)|0},dn=Math.log,fn=Math.LN2,pn=256,mn=262144,hn=4194304;function gn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function _n(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=gn(n)):i=gn(o):i=gn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=gn(n)):i=gn(o):i=gn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function vn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-un(n),i=1<<r;t|=e[r],n&=~i}return t}function bn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function xn(){var e=hn;return!((hn<<=1)&62914560)&&(hn=4194304),e}function Sn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-un(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Tn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Tn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-un(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function En(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-un(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function er(e,t){var n=t&-t;return((n=n&42?1:tr(n))&(e.suspendedLanes|t))===0?n:0}function tr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function nr(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function rr(){var e=T.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function ir(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var ar=Math.random().toString(36).slice(2),or=`__reactFiber$`+ar,sr=`__reactProps$`+ar,cr=`__reactContainer$`+ar,lr=`__reactEvents$`+ar,ur=`__reactListeners$`+ar,dr=`__reactHandles$`+ar,fr=`__reactResources$`+ar,pr=`__reactMarker$`+ar,mr=`__reactLoad$`+ar;function hr(e){delete e[or],delete e[sr],delete e[ur],delete e[dr]}function gr(e){var t;if(t=e[or])return t;for(var n=e.parentNode;n;){if(t=n[cr]||n[or]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[or])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function _r(e){if(e=e[or]||e[cr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function vr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function yr(e){var t=e[fr];return t||=e[fr]={hoistableStyles:new Map,hoistableScripts:new Map}}function br(e){e[pr]=!0}function xr(e){e[mr]=void 0}var Sr=new Set,Cr={};function wr(e,t){Tr(e,t),Tr(e+`Capture`,t)}function Tr(e,t){for(Cr[e]=t,e=0;e<t.length;e++)Sr.add(t[e])}var Er=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),ei={},ti={};function ni(e){return yt.call(ti,e)?!0:yt.call(ei,e)?!1:Er.test(e)?ti[e]=!0:(ei[e]=!0,!1)}var D=!1;function ri(){var e=D;return D=!1,e}function ii(e,t,n){if(ni(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ai(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function oi(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function si(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ci(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function li(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ui(e){if(!e._valueTracker){var t=ci(e)?`checked`:`value`;e._valueTracker=li(e,t,``+e[t])}}function di(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ci(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var fi=/[\n"\\]/g;function pi(e){return e.replace(fi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function mi(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+si(t)):e.value!==``+si(t)&&(e.value=``+si(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):gi(e,si(n)):o===`number`&&e.value==t?gi(e,si(e.value)):gi(e,si(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+si(s):e.removeAttribute(`name`)}function hi(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ui(e);return}n=n==null?``:``+si(n),t=t==null?n:``+si(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ui(e)}function gi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function O(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+si(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function _i(e,t,n){t!=null&&((t=``+si(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+si(n)}function vi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Te(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=si(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ui(e)}function yi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var bi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function xi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||bi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Si(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,D=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(xi(e,a,r),D=!0)}else for(var o in t)t.hasOwnProperty(o)&&xi(e,o,t[o])}function Ci(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var wi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Ti=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ei(e){return Ti.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ea(){}var ta=null;function na(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ra=null,ia=null;function aa(e){var t=_r(e);if(t&&(e=t.stateNode)){var n=e[sr]||null;switch(e=t.stateNode,t.type){case`input`:if(mi(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+pi(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[sr]||null;if(!a)throw Error(i(90));mi(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&di(r)}break;case`textarea`:_i(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&O(e,!!n.multiple,t,!1)}}}var oa=!1;function sa(e,t,n){if(oa)return e(t,n);oa=!0;try{return e(t)}finally{if(oa=!1,(ra!==null||ia!==null)&&(l4(),ra&&(t=ra,e=ia,ia=ra=null,aa(t),e)))for(t=0;t<e.length;t++)aa(e[t])}}function ca(e,t){var n=e.stateNode;if(n===null)return null;var r=n[sr]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var la=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ua=!1;if(la)try{var da={};Object.defineProperty(da,"passive",{get:function(){ua=!0}}),window.addEventListener(`test`,da,da),window.removeEventListener(`test`,da,da)}catch{ua=!1}var fa=null,pa=null,ma=null;function ha(){if(ma)return ma;var e,t=pa,n=t.length,r,i=`value`in fa?fa.value:fa.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ma=i.slice(e,1<r?1-r:void 0)}function ga(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function _a(){return!0}function va(){return!1}function ya(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?_a:va,this.isPropagationStopped=va,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=_a)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=_a)},persist:function(){},isPersistent:_a}),t}var ba={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xa=ya(ba),Sa=S({},ba,{view:0,detail:0}),Ca=ya(Sa),wa,Ta,Ea,eo=S({},Sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Ea&&(Ea&&e.type===`mousemove`?(wa=e.screenX-Ea.screenX,Ta=e.screenY-Ea.screenY):Ta=wa=0,Ea=e),wa)},movementY:function(e){return`movementY`in e?e.movementY:Ta}}),to=ya(eo),no=ya(S({},eo,{dataTransfer:0})),ro=ya(S({},Sa,{relatedTarget:0})),io=ya(S({},ba,{animationName:0,elapsedTime:0,pseudoElement:0})),ao=ya(S({},ba,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),oo=ya(S({},ba,{data:0})),so={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},co={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},lo={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function uo(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=lo[e])?!!t[e]:!1}function fo(){return uo}var po=ya(S({},Sa,{key:function(e){if(e.key){var t=so[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ga(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?co[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fo,charCode:function(e){return e.type===`keypress`?ga(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ga(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),mo=ya(S({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ho=ya(S({},ba,{submitter:0})),go=ya(S({},Sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fo})),_o=ya(S({},ba,{propertyName:0,elapsedTime:0,pseudoElement:0})),vo=ya(S({},eo,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),yo=ya(S({},ba,{newState:0,oldState:0,source:0})),bo=[9,13,27,32],xo=la&&`CompositionEvent`in window,So=null;la&&`documentMode`in document&&(So=document.documentMode);var Co=la&&`TextEvent`in window&&!So,wo=la&&(!xo||So&&8<So&&11>=So),To=` `,Eo=!1;function es(e,t){switch(e){case`keyup`:return bo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ts(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var ns=!1;function rs(e,t){switch(e){case`compositionend`:return ts(t);case`keypress`:return t.which===32?(Eo=!0,To):null;case`textInput`:return(e=t.data)===To&&Eo?null:e;default:return null}}function is(e,t){if(ns)return e===`compositionend`||!xo&&es(e,t)?(e=ha(),ma=pa=fa=null,ns=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return wo&&t.locale!==`ko`?null:t.data;default:return null}}var as={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function os(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!as[e.type]:t===`textarea`}function ss(e,t,n,r){ra?ia?ia.push(r):ia=[r]:ra=r,t=h6(t,`onChange`),0<t.length&&(n=new xa(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var cs=null,ls=null;function us(e){c6(e,0)}function ds(e){if(di(vr(e)))return e}function k(e,t){if(e===`change`)return t}var fs=!1;if(la){var ps;if(la){var ms=`oninput`in document;if(!ms){var hs=document.createElement(`div`);hs.setAttribute(`oninput`,`return;`),ms=typeof hs.oninput==`function`}ps=ms}else ps=!1;fs=ps&&(!document.documentMode||9<document.documentMode)}function gs(){cs&&(cs.detachEvent(`onpropertychange`,_s),ls=cs=null)}function _s(e){if(e.propertyName===`value`&&ds(ls)){var t=[];ss(t,ls,e,na(e)),sa(us,t)}}function vs(e,t,n){e===`focusin`?(gs(),cs=t,ls=n,cs.attachEvent(`onpropertychange`,_s)):e===`focusout`&&gs()}function ys(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ds(ls)}function bs(e,t){if(e===`click`)return ds(t)}function xs(e,t){if(e===`input`||e===`change`)return ds(t)}var Ss=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function Cs(e,t){if(Ss(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!yt.call(t,i)||!Ss(e[i],t[i]))return!1}return!0}function ws(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ts(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Es(e,t){var n=Ts(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ts(n)}}function ec(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ec(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function tc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ws(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ws(e.document)}return t}function nc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var rc=la&&`documentMode`in document&&11>=document.documentMode,ic=null,ac=null,oc=null,sc=!1;function cc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;sc||ic==null||ic!==ws(r)||(r=ic,`selectionStart`in r&&nc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),oc&&Cs(oc,r)||(oc=r,r=h6(ac,`onSelect`),0<r.length&&(t=new xa(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ic)))}function lc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var uc={animationend:lc(`Animation`,`AnimationEnd`),animationiteration:lc(`Animation`,`AnimationIteration`),animationstart:lc(`Animation`,`AnimationStart`),transitionrun:lc(`Transition`,`TransitionRun`),transitionstart:lc(`Transition`,`TransitionStart`),transitioncancel:lc(`Transition`,`TransitionCancel`),transitionend:lc(`Transition`,`TransitionEnd`)},dc={},fc={};la&&(fc=document.createElement(`div`).style,`AnimationEvent`in window||(delete uc.animationend.animation,delete uc.animationiteration.animation,delete uc.animationstart.animation),`TransitionEvent`in window||delete uc.transitionend.transition);function pc(e){if(dc[e])return dc[e];if(!uc[e])return e;var t=uc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fc)return dc[e]=t[n];return e}var mc=pc(`animationend`),hc=pc(`animationiteration`),gc=pc(`animationstart`),_c=pc(`transitionrun`),vc=pc(`transitionstart`),yc=pc(`transitioncancel`),bc=pc(`transitionend`),xc=new Map,Sc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Sc.push(`scrollEnd`);function Cc(e,t){xc.set(e,t),wr(t,[e])}var wc=0;function Tc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=wc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Ec(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function el(e,t){return e=Ec(e),(t=Ec(t))==null?e===`auto`?null:e:t===`auto`?null:t}var tl=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},nl=[],rl=0,il=0;function al(){for(var e=rl,t=il=rl=0;t<e;){var n=nl[t];nl[t++]=null;var r=nl[t];nl[t++]=null;var i=nl[t];nl[t++]=null;var a=nl[t];if(nl[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ll(n,i,a)}}function ol(e,t,n,r){nl[rl++]=e,nl[rl++]=t,nl[rl++]=n,nl[rl++]=r,il|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function sl(e,t,n,r){return ol(e,t,n,r),A(e)}function cl(e,t){return ol(e,null,null,t),A(e)}function ll(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-un(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function A(e){if(50<E2)throw E2=0,e4=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ul={};function dl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function j(e,t,n,r){return new dl(e,t,n,r)}function fl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function M(e,t){var n=e.alternate;return n===null?(n=j(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function pl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ml(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)fl(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,it.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=j(31,n,t,a),e.elementType=ge,e.lanes=o,e;case se:return hl(n.children,a,o,t);case ce:s=8,a|=24;break;case le:return e=j(12,n,t,a|2),e.elementType=le,e.lanes=o,e;case pe:return e=j(13,n,t,a),e.elementType=pe,e.lanes=o,e;case me:return e=j(19,n,t,a),e.elementType=me,e.lanes=o,e;case _e:case ye:return e=a|32,e=j(30,n,t,e),e.elementType=ye,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:s=10;break e;case ue:s=9;break e;case fe:s=11;break e;case C:s=14;break e;case he:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=j(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function hl(e,t,n,r){return e=j(7,e,r,t),e.lanes=n,e}function gl(e,t,n){return e=j(6,e,null,t),e.lanes=n,e}function _l(e){var t=j(18,null,null,0);return t.stateNode=e,t}function vl(e,t,n){return t=j(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var yl=new WeakMap;function bl(e,t){if(typeof e==`object`&&e){var n=yl.get(e);return n===void 0?(t={value:e,source:t,stack:vt(t)},yl.set(e,t),t):n}return{value:e,source:t,stack:vt(t)}}var xl=[],Sl=0,Cl=null,wl=0,Tl=[],El=0,eu=null,tu=1,nu=``;function ru(e,t){xl[Sl++]=wl,xl[Sl++]=Cl,Cl=e,wl=t}function iu(e,t,n){Tl[El++]=tu,Tl[El++]=nu,Tl[El++]=eu,eu=e;var r=tu;e=nu;var i=32-un(r)-1;r&=~(1<<i),n+=1;var a=32-un(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,tu=1<<32-un(t)+i|n<<i|r,nu=a+e}else tu=1<<a|n<<i|r,nu=e}function au(e){e.return!==null&&(ru(e,1),iu(e,1,0))}function ou(e){for(;e===Cl;)Cl=xl[--Sl],xl[Sl]=null,wl=xl[--Sl],xl[Sl]=null;for(;e===eu;)eu=Tl[--El],Tl[El]=null,nu=Tl[--El],Tl[El]=null,tu=Tl[--El],Tl[El]=null}function su(e,t){Tl[El++]=tu,Tl[El++]=nu,Tl[El++]=eu,tu=t.id,nu=t.overflow,eu=e}var N=null,P=null,F=!1,cu=null,lu=!1,uu=Error(i(519));function du(e){throw _u(bl(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),uu}function fu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[or]=e,t[sr]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),hi(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),vi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ea),t=!0):t=!1,t||du(e,!0)}function pu(e){for(N=e.return;N;)switch(N.tag){case 5:case 31:case 13:lu=!1;return;case 27:case 3:lu=!0;return;default:N=N.return}}function mu(e){if(e!==N)return!1;if(!F)return pu(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&P&&du(e),pu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));P=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));P=ix(e)}else t===27?(t=P,hb(e.type)?(e=rx,rx=null,P=e):P=t):P=N?nx(e.stateNode.nextSibling):null;return!0}function hu(){P=N=null,F=!1}function gu(){var e=cu;return e!==null&&(l2===null?l2=e:l2.push.apply(l2,e),cu=null),e}function _u(e){cu===null?cu=[e]:cu.push(e)}var vu=nt(null),yu=null,bu=null;function xu(e,t,n){E(vu,t._currentValue),t._currentValue=n}function Su(e){e._currentValue=vu.current,rt(vu)}function Cu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function wu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),Cu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),Cu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),Cu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Tu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;Ss(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===st.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&wu(t,e,n,r),t.flags|=262144,e!==null}function Eu(e){for(e=e.firstContext;e!==null;){if(!Ss(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ed(e){yu=e,bu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function td(e){return rd(yu,e)}function nd(e,t){return yu===null&&ed(e),rd(e,t)}function rd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},bu===null){if(e===null)throw Error(i(308));bu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else bu=bu.next=t;return n}var id=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ad=t.unstable_scheduleCallback,od=t.unstable_NormalPriority,sd={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cd(){return{controller:new id,data:new Map,refCount:0}}function ld(e){e.refCount--,e.refCount===0&&ad(od,function(){e.controller.abort()})}function ud(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var dd=null,fd=null,pd=0,md=0,hd=null;function gd(e,t){if(fd===null){var n=fd=[];pd=0,md=t6(),hd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pd++,t.then(_d,_d),t}function _d(){if(--pd===0&&(dd=null,fd!==null)){hd!==null&&(hd.status=`fulfilled`);var e=fd;fd=null,md=0,hd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function vd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var yd=w.S;w.S=function(e,t){if(f2=wt(),typeof t==`object`&&t&&typeof t.then==`function`&&gd(e,t),dd!==null)for(var n=h3;n!==null;)ud(n,dd),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)ud(r,n),r=r.next;if(md!==0){(r=dd)===null&&(r=dd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}yd!==null&&yd(e,t)};var bd=nt(null);function xd(){var e=bd.current;return e===null?q.pooledCache:e}function Sd(e,t){t===null?E(bd,bd.current):E(bd,t.pool)}function Cd(){var e=xd();return e===null?null:{parent:sd._currentValue,pool:e}}var wd=Error(i(460)),Td=Error(i(474)),I=Error(i(542)),Ed={then:function(){}};function ef(e){return(e=e.status)===`fulfilled`||e===`rejected`}function tf(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ea,ea),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,of(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(ea,ea);else{if((e=q)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,of(e),e}throw rf=t,wd}}function nf(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(rf=e,wd):e}}var rf=null;function af(){if(rf===null)throw Error(i(459));var e=rf;return rf=null,e}function of(e){if(e===wd||e===I)throw Error(i(483))}var sf=null,cf=0;function lf(e){var t=cf;return cf+=1,sf===null&&(sf=[]),tf(sf,e,t)}function uf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function df(e,t){throw t.$$typeof===ie?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function ff(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=M(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=gl(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===se?(e=d(e,t,n.props.children,r,n.key),uf(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===he&&nf(i)===t.type)?(t=a(t,n.props),uf(t,n),t.return=e,t):(t=ml(n.type,n.key,n.props,null,e.mode,r),uf(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=vl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=hl(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=gl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=ml(t.type,t.key,t.props,null,e.mode,n),uf(n,t),n.return=e,n;case oe:return t=vl(t,e.mode,n),t.return=e,t;case he:return t=nf(t),f(e,t,n)}if(Te(t)||Se(t))return t=hl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,lf(t),n);if(t.$$typeof===de)return f(e,nd(e,t),n);df(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case he:return n=nf(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,lf(n),r);if(n.$$typeof===de)return p(e,t,nd(e,n),r);df(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=nf(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,lf(r),i);if(r.$$typeof===de)return m(e,t,n,nd(t,r),i);df(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&ru(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return F&&ru(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&ru(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),F&&ru(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return F&&ru(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),F&&ru(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===se&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ae:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===se){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),uf(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&nf(l)===r.type){n(e,r.sibling),c=a(r,o.props),uf(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===se?(c=hl(o.props.children,e.mode,c,o.key),uf(c,o),c.return=e,e=c):(c=ml(o.type,o.key,o.props,null,e.mode,c),uf(c,o),c.return=e,e=c)}return s(e);case oe:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=vl(o,e.mode,c),c.return=e,e=c}return s(e);case he:return o=nf(o),_(e,r,o,c)}if(Te(o))return h(e,r,o,c);if(Se(o)){if(typeof(l=Se(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,lf(o),c);if(o.$$typeof===de)return _(e,r,nd(e,o),c);df(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=gl(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{cf=0;var i=_(e,t,n,r);return sf=null,i}catch(t){if(t===wd||t===I)throw t;var a=j(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var pf=ff(!0),mf=ff(!1),L=!1;function hf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _f(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=A(e),ll(e,null,n),t}return ol(e,r,t,n),A(e)}function yf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,En(e,n)}}function bf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xf=!1;function Sf(){if(xf){var e=hd;if(e!==null)throw e}}function Cf(e,t,n,r){xf=!1;var i=e.updateQueue;L=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===md&&(xf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:L=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),r2|=o,e.lanes=o,e.memoizedState=d}}function wf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Tf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)wf(n[e],t)}var Ef=nt(null),ep=nt(0);function tp(e,t){e=t2,E(ep,e),E(Ef,t),t2=e|t.baseLanes}function np(){E(ep,t2),E(Ef,Ef.current)}function rp(){t2=ep.current,rt(Ef),rt(ep)}var ip=nt(null),ap=null;function op(e){var t=e.alternate;E(dp,dp.current&1),E(ip,e),ap===null&&(t===null||Ef.current!==null||t.memoizedState!==null)&&(ap=e)}function sp(e){E(dp,dp.current),E(ip,e),ap===null&&(ap=e)}function cp(e){e.tag===22?(E(dp,dp.current),E(ip,e),ap===null&&(ap=e)):lp()}function lp(){E(dp,dp.current),E(ip,ip.current)}function up(e){rt(ip),ap===e&&(ap=null),rt(dp)}var dp=nt(0);function fp(e,t){E(ip,ip.current),E(dp,t)}function pp(e){rt(dp),rt(ip),ap===e&&(ap=null)}function mp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var R=0,z=null,B=null,hp=null,gp=!1,_p=!1,vp=!1,yp=0,bp=0,xp=null,Sp=0;function Cp(){throw Error(i(321))}function wp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ss(e[n],t[n]))return!1;return!0}function Tp(e,t,n,r,i,a){return R=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?mg:hg,vp=!1,a=n(r,i),vp=!1,_p&&(a=em(t,n,r,i)),Ep(e),a}function Ep(e){w.H=pg;var t=B!==null&&B.next!==null;if(R=0,hp=B=z=null,gp=!1,bp=0,xp=null,t)throw Error(i(300));e===null||U||(e=e.dependencies)!==null&&Eu(e)&&(U=!0)}function em(e,t,n,r){z=e;var a=0;do{if(_p&&(xp=null),bp=0,_p=!1,25<=a)throw Error(i(301));if(a+=1,hp=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=gg,o=t(n,r)}while(_p);return o}function tm(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?cm(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function nm(){var e=yp!==0;return yp=0,e}function rm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function im(e){if(gp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}gp=!1}R=0,hp=B=z=null,_p=!1,bp=yp=0,xp=null}function am(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hp===null?z.memoizedState=hp=e:hp=hp.next=e,hp}function om(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=hp===null?z.memoizedState:hp.next;if(t!==null)hp=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},hp===null?z.memoizedState=hp=e:hp=hp.next=e}return hp}function sm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cm(e){var t=bp;return bp+=1,xp===null&&(xp=[]),e=tf(xp,e,t),t=z,(hp===null?t.memoizedState:hp.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?mg:hg),e}function lm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return cm(e);if(e.$$typeof===be)return;if(e.$$typeof===de)return td(e)}throw Error(i(438,String(e)))}function um(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=sm(),z.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function dm(e,t){return typeof t==`function`?t(e):t}function fm(e){return pm(om(),B,e)}function pm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(R&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===md&&(d=!0);else if((R&p)===p){u=u.next,p===md&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,r2|=p;f=u.action,vp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,r2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Ss(o,e.memoizedState)&&(U=!0,d&&(n=hd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function mm(e){var t=om(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Ss(o,t.memoizedState)||(U=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function hm(e,t,n){var r=z,a=om(),o=F;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Ss((B||a).memoizedState,n);if(s&&(a.memoizedState=n,U=!0),a=a.queue,fh(vm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||hp!==null&&!!(hp.memoizedState.tag&1),sh(e?9:8,{destroy:void 0},_m.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||R&127||gm(r,t,n)}return n}function gm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=z.updateQueue)===null?(t=sm(),z.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function _m(e,t,n,r){t.value=n,t.getSnapshot=r,ym(t)&&bm(e)}function vm(e,t,n){return n(function(){ym(t)&&bm(e)})}function ym(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ss(e,n)}catch{return!0}}function bm(e){var t=cl(e,2);t!==null&&i4(t,e,2)}function xm(e){var t=am();if(typeof e==`function`){var n=e;if(e=n(),vp){ln(!0);try{n()}finally{ln(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:e},t}function Sm(e,t,n,r){return e.baseState=n,pm(e,B,typeof r==`function`?r:dm)}function Cm(e,t,n,r,a){if(ug(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,wm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function wm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Tm(e,t,s)}catch(n){eh(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Tm(e,t,a)}catch(n){eh(e,t,n)}}function Tm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Em(e,t,n)},function(n){return eh(e,t,n)}):Em(e,t,n)}function Em(e,t,n){t.status=`fulfilled`,t.value=n,th(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,wm(e,n)))}function eh(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,th(t),t=t.next;while(t!==r)}e.action=null}function th(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function nh(e,t){return t}function rh(e,t){if(F){var n=q.formState;if(n!==null){e:{var r=z;if(F){if(P){t:{for(var i=P,a=lu;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=nx(i.nextSibling),r=i.data===`F!`;break e}}du(r)}r=!1}r&&(t=n[0])}}return n=am(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nh,lastRenderedState:t},n.queue=r,n=sg.bind(null,z,r),r.dispatch=n,r=xm(!1),a=lg.bind(null,z,!1,r.queue),r=am(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Cm.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function V(e){return ih(om(),B,e)}function ih(e,t,n){if(t=pm(e,t,nh)[0],e=fm(dm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=cm(t)}catch(e){throw e===wd?I:e}else r=t;t=om();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,sh(9,{destroy:void 0},ah.bind(null,i,n),null)),[r,a,e]}function ah(e,t){e.action=t}function oh(e){var t=om(),n=B;if(n!==null)return ih(t,n,e);om(),t=t.memoizedState,n=om();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function sh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=z.updateQueue)===null&&(t=sm(),z.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ch(){return om().memoizedState}function lh(e,t,n,r){var i=am();z.flags|=e,i.memoizedState=sh(1|t,{destroy:void 0},n,r===void 0?null:r)}function uh(e,t,n,r){var i=om();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&wp(r,B.memoizedState.deps)?i.memoizedState=sh(t,a,n,r):(z.flags|=e,i.memoizedState=sh(1|t,a,n,r))}function dh(e,t){lh(8390656,8,e,t)}function fh(e,t){uh(2048,8,e,t)}function ph(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=sm(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function mh(e){var t=om().memoizedState;return ph({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function hh(e,t){return uh(4,2,e,t)}function gh(e,t){return uh(4,4,e,t)}function _h(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vh(e,t,n){n=n==null?null:n.concat([e]),uh(4,4,_h.bind(null,t,e),n)}function yh(){}function bh(e,t){var n=om();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&wp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function xh(e,t){var n=om();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&wp(t,r[1]))return r[0];if(r=e(),vp){ln(!0);try{e()}finally{ln(!1)}}return n.memoizedState=[r,t],r}function Sh(e,t,n){return n===void 0||R&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),z.lanes|=e,r2|=e,n)}function Ch(e,t,n,r){return Ss(n,t)?n:Ef.current===null?!(R&106)||R&0x40000000&&!(Y&261930)?(U=!0,e.memoizedState=n):(e=n4(),z.lanes|=e,r2|=e,t):(e=Sh(e,n,r),Ss(e,t)||(U=!0),e)}function wh(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,lg(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?cg(e,t,vd(c,r),t4(e)):cg(e,t,r,t4(e))}catch(n){cg(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function Th(){}function Eh(e,t,n,r){if(e.tag!==5)throw Error(i(476));wh(e,eg(e).queue,t,Ee,n===null?Th:function(){return tg(e),n(r)})}function eg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function tg(e){var t=eg(e);t.next===null&&(t=e.alternate.memoizedState),cg(e,t.next.queue,{},t4())}function ng(){return td(_5)}function rg(){return om().memoizedState}function ig(){return om().memoizedState}function ag(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=_f(n);var r=vf(t,e,n);r!==null&&(i4(r,t,n),yf(r,t,n)),t={cache:cd()},e.payload=t;return}t=t.return}}function og(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ug(e)?dg(t,n):(n=sl(e,t,n,r))!==null&&(i4(n,e,r),fg(n,t,r))}function sg(e,t,n){cg(e,t,n,t4())}function cg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ug(e))dg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Ss(s,o))return ol(e,t,i,0),q===null&&al(),!1}catch{}if((n=sl(e,t,i,r))!==null)return i4(n,e,r),fg(n,t,r),!0}return!1}function lg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ug(e)){if(t)throw Error(i(479))}else(t=sl(e,n,r,2))!==null&&i4(t,e,2)}function ug(e){var t=e.alternate;return e===z||t!==null&&t===z}function dg(e,t){_p=gp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function fg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,En(e,n)}}var pg={readContext:td,use:lm,useCallback:Cp,useContext:Cp,useEffect:Cp,useImperativeHandle:Cp,useLayoutEffect:Cp,useInsertionEffect:Cp,useMemo:Cp,useReducer:Cp,useRef:Cp,useState:Cp,useDebugValue:Cp,useDeferredValue:Cp,useTransition:Cp,useSyncExternalStore:Cp,useId:Cp,useHostTransitionStatus:Cp,useFormState:Cp,useActionState:Cp,useOptimistic:Cp,useMemoCache:Cp,useCacheRefresh:Cp,useEffectEvent:Cp},mg={readContext:td,use:lm,useCallback:function(e,t){return am().memoizedState=[e,t===void 0?null:t],e},useContext:td,useEffect:dh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),lh(4194308,4,_h.bind(null,t,e),n)},useLayoutEffect:function(e,t){return lh(4194308,4,e,t)},useInsertionEffect:function(e,t){lh(4,2,e,t)},useMemo:function(e,t){var n=am();t=t===void 0?null:t;var r=e();if(vp){ln(!0);try{e()}finally{ln(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=am();if(n!==void 0){var i=n(t);if(vp){ln(!0);try{n(t)}finally{ln(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=og.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=am();return e={current:e},t.memoizedState=e},useState:function(e){e=xm(e);var t=e.queue,n=sg.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yh,useDeferredValue:function(e,t){return Sh(am(),e,t)},useTransition:function(){var e=xm(!1);return e=wh.bind(null,z,e.queue,!0,!1),am().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=am();if(F){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||gm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,dh(vm.bind(null,r,o,e),[e]),r.flags|=2048,sh(9,{destroy:void 0},_m.bind(null,r,o,n,t),null),n},useId:function(){var e=am(),t=q.identifierPrefix;if(F){var n=nu,r=tu;n=(r&~(1<<32-un(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Sp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ng,useFormState:rh,useActionState:rh,useOptimistic:function(e){var t=am();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=lg.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:um,useCacheRefresh:function(){return am().memoizedState=ag.bind(null,z)},useEffectEvent:function(e){var t=am(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},hg={readContext:td,use:lm,useCallback:bh,useContext:td,useEffect:fh,useImperativeHandle:vh,useInsertionEffect:hh,useLayoutEffect:gh,useMemo:xh,useReducer:fm,useRef:ch,useState:function(){return fm(dm)},useDebugValue:yh,useDeferredValue:function(e,t){return Ch(om(),B.memoizedState,e,t)},useTransition:function(){var e=fm(dm)[0],t=om().memoizedState;return[typeof e==`boolean`?e:cm(e),t]},useSyncExternalStore:hm,useId:rg,useHostTransitionStatus:ng,useFormState:V,useActionState:V,useOptimistic:function(e,t){return Sm(om(),B,e,t)},useMemoCache:um,useCacheRefresh:ig,useEffectEvent:mh},gg={readContext:td,use:lm,useCallback:bh,useContext:td,useEffect:fh,useImperativeHandle:vh,useInsertionEffect:hh,useLayoutEffect:gh,useMemo:xh,useReducer:mm,useRef:ch,useState:function(){return mm(dm)},useDebugValue:yh,useDeferredValue:function(e,t){var n=om();return B===null?Sh(n,e,t):Ch(n,B.memoizedState,e,t)},useTransition:function(){var e=mm(dm)[0],t=om().memoizedState;return[typeof e==`boolean`?e:cm(e),t]},useSyncExternalStore:hm,useId:rg,useHostTransitionStatus:ng,useFormState:oh,useActionState:oh,useOptimistic:function(e,t){var n=om();return B===null?(n.baseState=e,[e,n.queue.dispatch]):Sm(n,B,e,t)},useMemoCache:um,useCacheRefresh:ig,useEffectEvent:mh};function _g(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var H={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=_f(r);i.payload=t,n!=null&&(i.callback=n),(t=vf(e,i,r))!==null&&(i4(t,e,r),yf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=_f(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=vf(e,i,r))!==null&&(i4(t,e,r),yf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=_f(n);r.tag=2,t!=null&&(r.callback=t),(t=vf(e,r,n))!==null&&(i4(t,e,n),yf(t,e,n))}};function vg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Cs(n,r)||!Cs(i,a):!0}function yg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&H.enqueueReplaceState(t,t.state,null)}function bg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function xg(e){tl(e)}function Sg(e){console.error(e)}function Cg(e){tl(e)}function wg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Tg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Eg(e,t,n){return n=_f(n),n.tag=3,n.payload={element:null},n.callback=function(){wg(e,t)},n}function e_(e){return e=_f(e),e.tag=3,e}function t_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Tg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Tg(t,n,r),typeof i!=`function`&&(h2===null?h2=new Set([this]):h2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function n_(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&Tu(t,n,a,!0),(n=ip.current)!==null){switch(n.tag){case 31:case 13:case 19:return ap===null?g4():n.alternate===null&&n2===0&&(n2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ed?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,a)),!1;case 22:return n.flags|=65536,r===Ed?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,a)),!1}throw Error(i(435,n.tag))}return u3(e,r,a),g4(),!1}if(F)return(t=ip.current)===null?(r!==uu&&(t=Error(i(423),{cause:r}),_u(bl(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=bl(r,n),a=Eg(e.stateNode,r,a),bf(e,a),n2!==4&&(n2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==uu&&(e=Error(i(422),{cause:r}),_u(bl(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=bl(o,n),c2===null?c2=[o]:c2.push(o),n2!==4&&(n2=2),t===null)return!0;r=bl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Eg(n.stateNode,r,e),bf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(h2===null||!h2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=e_(a),t_(a,e,n,r),bf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var r_=Error(i(461)),U=!1;function i_(e,t,n,r){t.child=e===null?mf(t,null,n,r):pf(t,e.child,n,r)}function a_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ed(t),r=Tp(e,t,n,o,a,i),s=nm(),e!==null&&!U?(rm(e,t,i),o1(e,t,i)):(F&&s&&au(t),t.flags|=1,i_(e,t,r,i),t.child)}function o_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!fl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,s_(e,t,a,r,i)):(e=ml(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!s1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Cs:n,n(o,r)&&e.ref===t.ref)return o1(e,t,i)}return t.flags|=1,e=M(a,r),e.ref=t.ref,e.return=t,t.child=e}function s_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Cs(a,r)&&e.ref===t.ref){if(U=!1,t.pendingProps=r=a,s1(e,i))e.flags&131072&&(U=!0);else return t.lanes=e.lanes,o1(e,t,i)}}return h_(e,t,n,r,i)}function c_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return u_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sd(t,a===null?null:a.cachePool),a===null?np():tp(t,a),cp(t);else return r=t.lanes=536870912,u_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Sd(t,null),np(),lp()):(Sd(t,a.cachePool),tp(t,a),lp(),t.memoizedState=null);return i_(e,t,i,n),t.child}function l_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function u_(e,t,n,r,i){var a=xd();return a=a===null?null:{parent:sd._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sd(t,null),np(),cp(t),e!==null&&Tu(e,t,r,!0),t.childLanes=i,null}function d_(e,t){return t=w_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function f_(e,t,n){return pf(t,e.child,null,n),e=d_(t,t.pendingProps),e.flags|=2,up(t),t.memoizedState=null,e}function p_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=d_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},l_(null,e);if(sp(t),(e=P)?(e=T8(e,lu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:eu===null?null:{id:tu,overflow:nu},retryLane:536870912,hydrationErrors:null},n=_l(e),n.return=t,t.child=n,N=t,P=null)):e=null,e===null)throw du(t);return t.lanes=536870912,null}return d_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(sp(t),a){if(t.flags&256)t.flags&=-257,t=f_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(U||Tu(e,t,n,!1),a=(n&e.childLanes)!==0,U||a){if(Ef.current===null){if((r=q)!==null&&(s=er(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,cl(e,s),i4(r,e,s),r_;g4()}t=f_(e,t,n)}else e=o.treeContext,P=nx(s.nextSibling),N=t,F=!0,cu=null,lu=!1,e!==null&&su(t,e),t=d_(t,r),t.flags|=0x8001000;return t}return e=M(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function m_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function h_(e,t,n,r,i){return ed(t),n=Tp(e,t,n,r,void 0,i),r=nm(),e!==null&&!U?(rm(e,t,i),o1(e,t,i)):(F&&r&&au(t),t.flags|=1,i_(e,t,n,i),t.child)}function g_(e,t,n,r,i,a){return ed(t),t.updateQueue=null,n=em(t,r,n,i),Ep(e),r=nm(),e!==null&&!U?(rm(e,t,a),o1(e,t,a)):(F&&r&&au(t),t.flags|=1,i_(e,t,n,a),t.child)}function __(e,t,n,r,i){if(ed(t),t.stateNode===null){var a=ul,o=n.contextType;typeof o==`object`&&o&&(a=td(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=H,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},hf(t),o=n.contextType,a.context=typeof o==`object`&&o?td(o):ul,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(_g(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&H.enqueueReplaceState(a,a.state,null),Cf(t,r,a,i),Sf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=bg(n,s);a.props=c;var l=a.context,u=n.contextType;o=ul,typeof u==`object`&&u&&(o=td(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&yg(t,a,r,o),L=!1;var f=t.memoizedState;a.state=f,Cf(t,r,a,i),Sf(),l=t.memoizedState,s||f!==l||L?(typeof d==`function`&&(_g(t,n,d,r),l=t.memoizedState),(c=L||vg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,gf(e,t),o=t.memoizedProps,u=bg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ul,typeof l==`object`&&l&&(c=td(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&yg(t,a,r,c),L=!1,f=t.memoizedState,a.state=f,Cf(t,r,a,i),Sf();var p=t.memoizedState;o!==d||f!==p||L||e!==null&&e.dependencies!==null&&Eu(e.dependencies)?(typeof s==`function`&&(_g(t,n,s,r),p=t.memoizedState),(u=L||vg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Eu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,m_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=pf(t,e.child,null,i),t.child=pf(t,null,n,i)):i_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=o1(e,t,i),e}function v_(e,t,n,r){return hu(),t.flags|=256,i_(e,t,n,r),t.child}var y_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function b_(e){return{baseLanes:e,cachePool:Cd()}}function x_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=o2),e}function S_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(dp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(i?op(t):lp(),(e=P)?(e=T8(e,lu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:eu===null?null:{id:tu,overflow:nu},retryLane:536870912,hydrationErrors:null},n=_l(e),n.return=t,t.child=n,N=t,P=null)):e=null,e===null)throw du(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(lp(),i=t.mode,a=w_({mode:`hidden`,children:a},i),r=hl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=b_(n),r.childLanes=x_(e,o,n),t.memoizedState=y_,l_(null,r)):(op(t),C_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return E_(e,t,a,o,r,c,s,n)}return i?(lp(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=M(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=hl(i,a,n,null),i.flags|=2):i=M(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,l_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=b_(n):((a=i.cachePool)===null?a=Cd():(s=sd._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=x_(e,o,n),t.memoizedState=y_,l_(e.child,r)):(op(t),n=e.child,e=n.sibling,n=M(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function C_(e,t){return t=w_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function w_(e,t){return e=j(22,e,null,t),e.lanes=0,e}function T_(e,t,n){return pf(t,e.child,null,n),e=C_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function E_(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(op(t),t.flags&=-257,T_(e,t,c)):t.memoizedState===null?(lp(),o=a.fallback,s=t.mode,a=w_({mode:`visible`,children:a.children},s),o=hl(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,pf(t,e.child,null,c),a=t.child,a.memoizedState=b_(c),a.childLanes=x_(e,r,c),t.memoizedState=y_,l_(null,a)):(lp(),t.child=e.child,t.flags|=128,null);if(op(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,_u({value:a,source:null,stack:null})),T_(e,t,c)}if(U||Tu(e,t,c,!1),r=(c&e.childLanes)!==0,U||r){if(Ef.current!==null)return T_(e,t,c);if((r=q)!==null&&(a=er(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,cl(e,a),i4(r,e,a),r_;return E8(o)||g4(),T_(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,P=nx(o.nextSibling),N=t,F=!0,cu=null,lu=!1,e!==null&&su(t,e),t=C_(t,a.children),t.flags|=0x8001000,t)}function e1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Cu(e.return,t,n)}function t1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&mp(n)===null&&(t=e),e=e.sibling}return t}function n1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function r1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function i1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=dp.current;if(t.flags&128)return fp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,fp(t,o),i===`backwards`&&e!==null?(r1(e),i_(e,t,r,n),r1(e)):i_(e,t,r,n),r=F?wl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&e1(e,n,t);else if(e.tag===19)e1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=t1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,r1(t)),n1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&mp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}n1(t,!0,n,null,a,r);break;case`together`:n1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=t1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),n1(t,!1,i,n,a,r)}return t.child}function a1(e,t,n){var r=t.pendingProps;return xu(t,t.type,r.value),i_(e,t,r.children,n),t.child}function o1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),r2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Tu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=M(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=M(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function s1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&Eu(e))}function c1(e,t,n){switch(t.tag){case 3:ct(t,t.stateNode.containerInfo),xu(t,sd,e.memoizedState.cache),hu();break;case 27:case 5:ut(t);break;case 4:ct(t,t.stateNode.containerInfo);break;case 10:xu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,sp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return op(t),t.flags|=128,null;r=Tu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?S_(e,t,n):(op(t),(e=o1(e,t,n))===null?null:e.sibling)}op(t);break;case 19:if(t.flags&128)return i1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Tu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return i1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),fp(t,dp.current),r)break;return null;case 22:return t.lanes=0,c_(e,t,n,t.pendingProps);case 24:xu(t,sd,e.memoizedState.cache)}return o1(e,t,n)}function l1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)U=!0;else{if(!s1(e,n)&&!(t.flags&128))return U=!1,c1(e,t,n);U=!!(e.flags&131072)}}else U=!1,F&&t.flags&1048576&&iu(t,wl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=nf(t.elementType),t.type=e,typeof e==`function`)fl(e)?(r=bg(e,r),t.tag=1,t=__(null,t,e,r,n)):(t.tag=0,t=h_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===fe){t.tag=11,t=a_(null,t,e,r,n);break e}if(a===C){t.tag=14,t=o_(null,t,e,r,n);break e}if(a===de){t.tag=10,t.type=e,t=a1(null,t,n);break e}}throw t=we(e)||e,Error(i(306,t,``))}}return t;case 0:return h_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=bg(r,t.pendingProps),__(e,t,r,a,n);case 3:e:{if(ct(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,gf(e,t),Cf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,xu(t,sd,r),r!==o.cache&&wu(t,[sd],n,!0),Sf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=v_(e,t,r,n);break e}if(r!==a){a=bl(Error(i(424)),t),_u(a),t=v_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,P=nx(e.firstChild),N=t,F=!0,cu=null,lu=!0,n=mf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(hu(),r===a){t=o1(e,t,n);break e}i_(e,t,r,n)}t=t.child}return t;case 26:return m_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(t.stateNode=ob(t.type,t.pendingProps,ot.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ut(t),e===null&&F&&(r=t.stateNode=sx(t.type,t.pendingProps,ot.current),N=t,lu=!0,a=P,hb(t.type)?(rx=a,P=nx(r.firstChild)):P=a),i_(e,t,t.pendingProps.children,n),m_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((a=r=P)&&((r=C8(r,t.type,t.pendingProps,lu))===null?a=!1:(t.stateNode=r,N=t,P=nx(r.firstChild),lu=!1,a=!0)),a||du(t)),ut(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Tp(e,t,tm,null,null,n),_5._currentValue=a),m_(e,t),i_(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&((n=w8(n,t.pendingProps,lu))===null?e=!1:(t.stateNode=n,N=t,P=null,e=!0)),e||du(t)),null;case 13:return S_(e,t,n);case 4:return ct(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=pf(t,null,r,n):i_(e,t,r,n),t.child;case 11:return a_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,m_(e,t),i_(e,t,r,n),t.child;case 8:case 12:return i_(e,t,t.pendingProps.children,n),t.child;case 10:return a1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ed(t),a=td(a),r=r(a),t.flags|=1,i_(e,t,r,n),t.child;case 14:return o_(e,t,t.type,t.pendingProps,n);case 15:return s_(e,t,t.type,t.pendingProps,n);case 19:return i1(e,t,n);case 31:return p_(e,t,n);case 22:return c_(e,t,n,t.pendingProps);case 24:return ed(t),r=td(sd),e===null?((a=xd())===null&&(a=q,o=cd(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},hf(t),xu(t,sd,a)):((e.lanes&n)!==0&&(gf(e,t),Cf(t,null,null,n),Sf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,xu(t,sd,r),r!==a.cache&&wu(t,[sd],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),xu(t,sd,r))),i_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:F&&au(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:m_(e,t),i_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function u1(e){e.flags|=4}function d1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw rf=Ed,Td}}else e.flags&=-16777217}function f1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw rf=Ed,Td}}function p1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:xn(),e.lanes|=t,s2|=t)}function m1(e,t){if(!F)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function W(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function h1(e,t,n){var r=t.pendingProps;switch(ou(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return W(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Su(sd),lt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(mu(t)?u1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,gu())),W(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(u1(t),o===null?(W(t),d1(t,a,null,r,n)):(W(t),f1(t,o))):o?o===e.memoizedState?(W(t),t.flags&=-16777217):(u1(t),W(t),f1(t,o)):((e=e.memoizedProps)!==r&&u1(t),W(t),d1(t,a,e,r,n)),null;case 27:if(dt(t),n=ot.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&u1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),t.subtreeFlags&=-33554433,null}e=it.current,mu(t)?fu(t,e):(e=sx(a,r,n),t.stateNode=e,u1(t))}return W(t),t.subtreeFlags&=-33554433,null;case 5:if(dt(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&u1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return W(t),t.subtreeFlags&=-33554433,null}if(o=it.current,mu(t))fu(t,o);else{var s=rb(ot.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[or]=t,o[sr]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&u1(t)}}return W(t),t.subtreeFlags&=-33554433,d1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&u1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ot.current,mu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=N)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[or]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||du(t,!0)}else e=rb(e).createTextNode(r),e[or]=t,t.stateNode=e}return W(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=mu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[or]=t}else hu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),e=!1}else n=gu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(up(t),t):(up(t),null);if(t.flags&128)throw Error(i(558))}return W(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=mu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[or]=t}else hu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;W(t),a=!1}else a=gu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(up(t),t):(up(t),null)}return up(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),p1(t,t.updateQueue),W(t),null);case 4:return lt(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,W(t),null;case 10:return Su(t.type),W(t),null;case 19:if(pp(t),(r=t.memoizedState)===null)return W(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)m1(r,!1);else{if(n2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=mp(e))!==null){for(t.flags|=128,m1(r,!1),e=o.updateQueue,t.updateQueue=e,p1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)pl(n,e),n=n.sibling;return fp(t,dp.current&1|2),F&&ru(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&wt()>p2&&(t.flags|=128,a=!0,m1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=mp(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,p1(t,e),m1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!F)return W(t),null}else 2*wt()-r.renderingStartTime>p2&&n!==536870912&&(t.flags|=128,a=!0,m1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=wt(),e.sibling=null,o=dp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||F?fp(t,o):(n=o,E(ip,t),E(dp,n),ap===null&&(ap=t)),F&&ru(t,r.treeForkCount),e}return W(t),null;case 22:case 23:return up(t),rp(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(W(t),t.subtreeFlags&6&&(t.flags|=8192)):W(t),(n=t.updateQueue)!==null&&p1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&rt(bd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Su(sd),W(t),null;case 25:return null;case 30:return t.flags|=33554432,W(t),null}throw Error(i(156,t.tag))}function g1(e,t){switch(ou(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return Su(sd),lt(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return dt(t),null;case 31:if(t.memoizedState!==null){if(up(t),t.alternate===null)throw Error(i(340));hu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(up(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));hu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return pp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return lt(),null;case 10:return Su(t.type),null;case 22:case 23:return up(t),rp(),e!==null&&rt(bd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return Su(sd),null;default:return null}}function _1(e,t){switch(ou(t),t.tag){case 3:Su(sd),lt();break;case 26:case 27:case 5:dt(t);break;case 4:lt();break;case 31:t.memoizedState!==null&&up(t);break;case 13:up(t);break;case 19:pp(t);break;case 10:Su(t.type);break;case 22:case 23:up(t),rp(),e!==null&&rt(bd);break;case 24:Su(sd)}}function v1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function y1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function b1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Tf(t,n)}catch(t){Z(e,e.return,t)}}}function x1(e,t,n){n.props=bg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function S1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Tc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);f(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function C1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function w1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function T1(e){for(var t=e.return;t!==null&&(t0(t)&&b8(e.stateNode,t.stateNode),!e0(t));)t=t.return}function E1(e){for(var t=e.return;t!==null&&(t0(t)&&x8(e.stateNode,t.stateNode),!e0(t));)t=t.return}function e0(e){return e.tag===5||e.tag===3||e.tag===27}function t0(e){return e&&e.tag===7&&e.stateNode!==null}function n0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function r0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[sr]=t}catch(t){Z(e,e.return,t)}}function i0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function a0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||i0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function o0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ea)),w1(e,r),D=!0;else if(i!==4&&(i===27&&(w1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(o0(e,t,n,r),e=e.sibling;e!==null;)o0(e,t,n,r),e=e.sibling}function s0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),w1(e,r),D=!0;else if(i!==4&&(i===27&&(w1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(s0(e,t,n,r),e=e.sibling;e!==null;)s0(e,t,n,r),e=e.sibling}function c0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[or]=e,t[sr]=n}catch(t){Z(e,e.return,t)}}var l0=!1,u0=null;function d0(e){(e.tag===30||e.subtreeFlags&33554432)&&(l0=!0)}var f0=null;function p0(){var e=f0;return f0=null,e}var m0=0;function h0(e,t,n,r,i){return m0=0,g0(e.child,t,n,r,i)}function g0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);l0=!0,vb(o,m0===0?t:t+`_`+m0,n),m0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||g0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function _0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||_0(e.child,t),e=e.sibling}function v0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(v0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=el(t.default,t.share))!==`none`&&(h0(e,n,t,null,!1)||_0(e.child,!1))}e=e.sibling}}function y0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Tc(r,n),a=el(r.default,n.paired?r.share:r.enter);a===`none`?v0(e):h0(e,i,a,null,!1)?(v0(e),n.paired||t||r4(e,r.onEnter)):_0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)y0(e,t),e=e.sibling;else v0(e)}function b0(e){if(u0!==null&&u0.size!==0){var t=u0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=el(n.default,n.share);if(a!==`none`&&(h0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):_0(e.child,!1)),t.delete(r),t.size===0)break}}}b0(e)}e=e.sibling}}}function x0(e){if(e.tag===30){var t=e.memoizedProps,n=Tc(t,e.stateNode),r=u0===null?void 0:u0.get(n),i=el(t.default,r===void 0?t.exit:t.share);i!==`none`&&(h0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,u0.delete(n),r4(e,t.onShare)):_0(e.child,!1)),u0!==null&&b0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)x0(e),e=e.sibling;else u0!==null&&b0(e)}function S0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Tc(t,e.stateNode);t=el(t.default,t.update),e.flags&=-5,t!==`none`&&h0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&S0(e);e=e.sibling}}function C0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,_0(e.child,!1))}C0(e)}e=e.sibling}}function w0(e){if(e.tag===30)e.stateNode.paired=null,_0(e.child,!1),C0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e),e=e.sibling;else C0(e)}function T0(e){for(e=e.child;e!==null;)e.tag===30?_0(e.child,!1):e.subtreeFlags&33554432&&T0(e),e=e.sibling}function E0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&m0<a.length){var l=a[m0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,m0===0?n:n+`_`+m0,i),s&&e.flags&4||(f0===null&&(f0=[]),f0.push(c,m0===0?r:r+`_`+m0,t.memoizedProps)),m0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:E0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ev(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Tc(n,r),a=el(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;m0=0,i=E0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&ev(e,t);e=e.sibling}}var tv=!1,G=!1,nv=!1,rv=!1,iv=typeof WeakSet==`function`?WeakSet:Set,av=null,ov=!1,sv=!1,cv=!1,lv=!1;function uv(e,t,n){if(e=e.containerInfo,tb=T5,e=tc(e),nc(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,av=t,t=n?9270:1024;av!==null;){if(e=av,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&x0(r[a]);if(e.alternate===null&&e.flags&2)n&&d0(e),dv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&x0(r),dv(n);continue}if(r!==null&&r.memoizedState!==null){n&&d0(e),dv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,av=r):(n&&S0(e),dv(n))}}u0=null}function dv(e){for(;av!==null;){var t=av,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=bg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Tc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=el(a.default,a.update))!==`none`&&h0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,av=r;break}av=t.return}}function fv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ay(e,n),r&4&&v1(5,n);break;case 1:if(ay(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=bg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&b1(n),r&512&&S1(n,n.return);break;case 3:if(ay(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Tf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&c0(n);case 26:case 5:ay(e,n),t===null&&r&4&&n0(n),r&512&&S1(n,n.return);break;case 12:ay(e,n);break;case 31:ay(e,n),r&4&&xv(e,n);break;case 13:ay(e,n),r&4&&Sv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||tv)){var a=t!==null&&t.memoizedState!==null||G;t=tv,i=G,tv=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),sy(e,n,r)):ay(e,n),tv=t,G=i}break;case 30:ay(e,n),r&512&&S1(n,n.return);break;case 7:r&512&&S1(n,n.return);default:ay(e,n)}}function pv(e,t){for(e=e.child;e!==null;)mv(e,t),e=e.sibling}function mv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}hv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,D=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&pv(e,t);break;default:pv(e,t)}}function hv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:mv(n,r);break e;case 22:n.memoizedState===null&&hv(n,r);break e;default:hv(n,r)}}e=e.sibling}}function gv(e){var t=e.alternate;t!==null&&(e.alternate=null,gv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&hr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var _v=null,vv=!1;function yv(e,t,n){for(n=n.child;n!==null;)bv(e,t,n),n=n.sibling}function bv(e,t,n){if(cn&&typeof cn.onCommitFiberUnmount==`function`)try{cn.onCommitFiberUnmount(sn,n)}catch{}switch(n.tag){case 26:G||C1(n,t),yv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:G||C1(n,t),E1(n);var r=_v,i=vv;hb(n.type)&&(_v=n.stateNode,vv=!1),yv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),_v=r,vv=i;break;case 5:G||C1(n,t),E1(n);case 6:if(n.tag===6&&E1(n),r=_v,i=vv,_v=null,yv(e,t,n),_v=r,vv=i,_v!==null){if(vv)try{(_v.nodeType===9?_v.body:_v.nodeName===`HTML`?_v.ownerDocument.body:_v).removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}else try{_v.removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}}break;case 18:_v!==null&&(vv?(e=_v,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(_v,n.stateNode));break;case 4:r=_v,i=vv,_v=n.stateNode.containerInfo,vv=!0,yv(e,t,n),_v=r,vv=i;break;case 0:case 11:case 14:case 15:y1(2,n,t),G||y1(4,n,t),yv(e,t,n);break;case 1:G||(C1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&x1(n,t,r)),yv(e,t,n);break;case 21:yv(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,yv(e,t,n),G=r;break;case 30:C1(n,t),yv(e,t,n);break;case 7:G||C1(n,t),yv(e,t,n);break;default:yv(e,t,n)}}function xv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function Sv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Cv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new iv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new iv),t;default:throw Error(i(435,e.tag))}}function wv(e,t){var n=Cv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function Tv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){_v=l.stateNode,vv=!1;break e}break;case 5:_v=l.stateNode,vv=!1;break e;case 3:case 4:_v=l.stateNode.containerInfo,vv=!0;break e}l=l.return}if(_v===null)throw Error(i(160));bv(s,c,o),_v=null,vv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ey(t,e,n),t=t.sibling}var Ev=null;function ey(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Tv(t,e,n),ty(e),a&4&&(y1(3,e,e.return),v1(3,e),y1(5,e,e.return));break;case 1:Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),a&64&&tv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=Ev,Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(tv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[pr]||r[or]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[or]=e,br(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[or]=e,br(r),t=r}e.stateNode=t}}else tv||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&r0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||G||t.parentNode.removeChild(t):a.count--,n===null?tv||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:Tv(t,e,n),ty(e),a&512&&(G||r===null||C1(r,r.return)),r!==null&&a&4&&r0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=nv,nv=!1,Tv(t,e,n),nv=o,ty(e),a&512&&(G||r===null||C1(r,r.return)),e.flags&32){t=e.stateNode;try{yi(t,``),D=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,r0(e,t,r===null?t:r.memoizedProps)),a&1024&&(rv=!0);break;case 6:if(Tv(t,e,n),ty(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,D=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(D=!1,e5=null,o=Ev,Ev=fx(t.containerInfo),Tv(t,e,n),Ev=o,ty(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}rv&&(rv=!1,ny(e)),D=!1;break;case 4:a=nv,nv=tv,r=ri(),o=Ev,Ev=fx(e.stateNode.containerInfo),Tv(t,e,n),ty(e),Ev=o,D&&sv&&(cv=!0),D=r,nv=a;break;case 12:Tv(t,e,n),ty(e);break;case 31:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 13:Tv(t,e,n),ty(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(d2=wt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=tv,l=G,u=nv;tv=c||o,nv=u||o,G=l||s,Tv(t,e,n),G=l,nv=u,tv=c,ty(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||tv||G||(t=s||G,n=tv,r=G,tv=o||tv,G=t,oy(e,2),tv=n,G=r),!o&&nv||pv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,wv(e,n));break;case 19:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 30:a&512&&(G||r===null||C1(r,r.return)),a=ri(),o=sv,s=(n&335544064)===n,c=e.memoizedProps,sv=s&&el(c.default,c.update)!==`none`,Tv(t,e,n),ty(e),s&&r!==null&&D&&(e.flags|=4),sv=o,D=a;break;case 21:break;case 7:a&512&&(G||r===null||C1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Tv(t,e,n),ty(e)}}function ty(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(i0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(t0(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(e0(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;s0(e,a0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(yi(l,``),n.flags&=-33),s0(e,a0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;o0(e,a0(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ny(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ny(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ry(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)iy(t,e),t=t.sibling;else ev(t,!1)}function iy(e,t){var n=e.alternate;if(n===null)y0(e,!1);else switch(e.tag){case 3:if(lv=ov=!1,p0(),ry(t,e),!ov&&!cv){if((e=f0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),lv=!0}f0=null;break;case 5:ry(t,e);break;case 4:r=ov,ov=!1,ry(t,e),ov&&(cv=!0),ov=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ry(t,e):y0(e,!1));break;case 30:r=ov,i=p0(),ov=!1,ry(t,e),ov&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Tc(a,o),o=Tc(n.memoizedProps,o);var s=el(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,m0=0,t=E0(e,n,t,o,s,a,!0),m0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),f0=i):i!==null&&(i.push.apply(i,f0),f0=i),ov=e.flags&32?!0:r;break;default:ry(t,e)}}function ay(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fv(e,t.alternate,t),t=t.sibling}function oy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:y1(4,n,n.return),oy(n,r);break;case 1:C1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&x1(n,n.return,i),oy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:C1(n,n.return),n.tag!==5&&n.tag!==27||E1(n),oy(n,r);break;case 6:E1(n);break;case 26:C1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),oy(n,r);break;case 22:n.memoizedState===null&&oy(n,r);break;case 30:C1(n,n.return),oy(n,r);break;case 7:C1(n,n.return);default:oy(n,r)}e=e.sibling}}function sy(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:sy(i,a,n),v1(4,a);break;case 1:if(sy(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)wf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&b1(a),S1(a,a.return);break;case 27:n&2&&c0(a);case 5:a.tag!==5&&a.tag!==27||T1(a),sy(i,a,n),s&&r===null&&o&4&&n0(a),S1(a,a.return);break;case 6:T1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||tv||n5(fx(c.ownerDocument),a.type,c),sy(i,a,n),s&&r===null&&o&4&&n0(a),S1(a,a.return);break;case 12:sy(i,a,n);break;case 31:sy(i,a,n),s&&o&4&&xv(i,a);break;case 13:sy(i,a,n),s&&o&4&&Sv(i,a);break;case 22:a.memoizedState===null&&sy(i,a,n),S1(a,a.return);break;case 30:sy(i,a,n),S1(a,a.return);break;case 7:S1(a,a.return);default:sy(i,a,n)}t=t.sibling}}function cy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ld(n))}function ly(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ld(e))}function uy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)dy(e,t,n,r),t=t.sibling;else i&&T0(t)}function dy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&w0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:uy(e,t,n,r),a&2048&&v1(9,t);break;case 1:uy(e,t,n,r);break;case 3:uy(e,t,n,r),i&&lv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ld(a)));break;case 12:if(a&2048){uy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else uy(e,t,n,r);break;case 31:case 13:uy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&w0(t),o._visibility&2?uy(e,t,n,r):(o._visibility|=2,fy(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&w0(s),o._visibility&2?uy(e,t,n,r):py(e,t)),a&2048&&cy(s,t);break;case 24:uy(e,t,n,r),a&2048&&ly(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(_0(a.child,!0),_0(t.child,!0)),uy(e,t,n,r);break;default:uy(e,t,n,r)}}function fy(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:fy(a,o,s,c,i),v1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,fy(a,o,s,c,i)):u._visibility&2?fy(a,o,s,c,i):py(a,o),i&&l&2048&&cy(o.alternate,o);break;case 24:fy(a,o,s,c,i),i&&l&2048&&ly(o.alternate,o);break;default:fy(a,o,s,c,i)}t=t.sibling}}function py(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:py(n,r),i&2048&&cy(r.alternate,r);break;case 24:py(n,r),i&2048&&ly(r.alternate,r);break;default:py(n,r)}t=t.sibling}}var my=8192;function hy(e,t,n){if(e.subtreeFlags&my)for(e=e.child;e!==null;)gy(e,t,n),e=e.sibling}function gy(e,t,n){switch(e.tag){case 26:hy(e,t,n),e.flags&my&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,Ev,e.memoizedState,e.memoizedProps));break;case 5:hy(e,t,n),e.flags&my&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=Ev;Ev=fx(e.stateNode.containerInfo),hy(e,t,n),Ev=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=my,my=16777216,hy(e,t,n),my=r):hy(e,t,n));break;case 30:if((e.flags&my)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,u0===null&&(u0=new Map),u0.set(r,i)}hy(e,t,n);break;default:hy(e,t,n)}}function _y(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function vy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];av=r,xy(r,e)}_y(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yy(e),e=e.sibling}function yy(e){switch(e.tag){case 0:case 11:case 15:vy(e),e.flags&2048&&y1(9,e,e.return);break;case 3:case 12:vy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,by(e)):vy(e);break;default:vy(e)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];av=r,xy(r,e)}_y(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:y1(8,t,t.return),by(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,by(t));break;default:by(t)}e=e.sibling}}function xy(e,t){for(;av!==null;){var n=av;switch(n.tag){case 0:case 11:case 15:y1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ld(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,av=r;else for(n=e;av!==null;){r=av;var i=r.sibling,a=r.return;if(gv(r),r===n){av=null;break}if(i!==null){i.return=a,av=i;break}av=a}}}var Sy={getCacheForType:function(e){var t=td(sd),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return td(sd).controller.signal}},Cy=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,wy=null,Ty=!1,Ey=!1,e2=!1,t2=0,n2=0,r2=0,i2=0,a2=0,o2=0,s2=0,c2=null,l2=null,u2=!1,d2=0,f2=0,p2=1/0,m2=null,h2=null,g2=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return K&2&&Y!==0?Y&-Y:w.T===null?rr():t6()}function n4(){if(o2===0){if(!(Y&536870912)||F){var e=mn;!((mn<<=1)&3932160)&&(mn=262144),o2=e}else o2=536870912}return(e=ip.current)!==null&&(e.flags|=32),o2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(Tc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,Y,o2,!1)),Cn(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(i2|=n),n2===4&&c4(e,Y,o2,!1)),x3(e))}function a4(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||vn(e,t),a=r?y4(e,t):_4(e,t,!0),o=r;do{if(a===0){Ey&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))a=_4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=c2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(e2&&!l){c.errorRecoveryDisabledLanes|=o,i2|=o,a=4;break e}o=l2,l2=a,o!==null&&(l2===null?l2=o:l2.push.apply(l2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,o2,!Ty);break e;case 2:l2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=d2+300-wt(),10<a)){if(c4(r,t,o2,!Ty),_n(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,`Throttled`,-0,0),a);break e}o4(r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},u0=null,gy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?d2-wt():(a&4194048)===a?f2-wt():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Ss(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=yn(e,t),t&=~a2,t&=~i2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-un(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Tn(e,n,t)}function l4(){return K&6?!0:(S3(0,!1),!1)}function u4(){if(J!==null){if(X===0)var e=J.return;else e=J,bu=yu=null,im(e),sf=null,cf=0,e=J;for(;e!==null;)_1(e.alternate,e),e=e.return;J=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),q=e,J=n=M(e.current,null),Y=t,X=0,wy=null,Ty=!1,Ey=vn(e,t),e2=!1,s2=o2=a2=i2=r2=n2=0,l2=c2=null,u2=!1,t2=yn(e,t),al(),n}function f4(e,t){z=null,w.H=pg,t===wd||t===I?(t=af(),X=3):t===Td?(t=af(),X=4):X=t===r_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,wy=t,J===null&&(n2=1,wg(e,bl(t,e.current)))}function p4(){var e=ip.current;return e===null?!0:(Y&4194048)===Y?ap===null:(Y&62914560)===Y||Y&536870912?e===ap:!1}function m4(){var e=w.H;return w.H=pg,e===null?pg:e}function h4(){var e=w.A;return w.A=Sy,e}function g4(){n2=4,Ty||(Y&4194048)!==Y&&ip.current!==null||(Ey=!0),!(r2&0x7ffffff)&&!(i2&0x7ffffff)||q===null||c4(q,Y,o2,!1)}function _4(e,t,n){var r=K;K|=2;var i=m4(),a=h4();(q!==e||Y!==t)&&(m2=null,d4(e,t)),t=!1;var o=n2;e:do try{if(X!==0&&J!==null){var s=J,c=wy;switch(X){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:ip.current===null&&(t=!0);var l=X;if(X=0,wy=null,C4(e,s,c,l),n&&Ey){o=0;break e}break;default:l=X,X=0,wy=null,C4(e,s,c,l)}}v4(),o=n2;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,bu=yu=null,K=r,w.H=i,w.A=a,J===null&&(q=null,Y=0,al()),o}function v4(){for(;J!==null;)x4(J)}function y4(e,t){var n=K;K|=2;var r=m4(),a=h4();q!==e||Y!==t?(m2=null,p2=wt()+500,d4(e,t)):Ey=vn(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=wy;t:switch(X){case 1:X=0,wy=null,C4(e,t,o,1);break;case 2:case 9:if(ef(o)){X=0,wy=null,S4(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),x3(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:ef(o)?(X=0,wy=null,S4(t)):(X=0,wy=null,C4(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?a5(s):c.stateNode.complete){X=0,wy=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,w4(u))}break t}}X=0,wy=null,C4(e,t,o,5);break;case 6:X=0,wy=null,C4(e,t,o,6);break;case 8:u4(),n2=6;break e;default:throw Error(i(462))}}b4();break}catch(t){f4(e,t)}while(1);return bu=yu=null,w.H=r,w.A=a,K=n,J===null?(q=null,Y=0,al(),n2):0}function b4(){for(;J!==null&&!St();)x4(J)}function x4(e){var t=l1(e.alternate,e,t2);e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=g_(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=g_(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:im(t);var r=t;r===N&&(F?(pu(r),r.tag===5&&r.stateNode!=null&&(P=r.stateNode)):(pu(r),F=!0));default:_1(n,t),t=J=pl(t,t2),t=l1(n,t,t2)}e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function C4(e,t,n,r){bu=yu=null,im(t),sf=null,cf=0;var i=t.return;try{if(n_(e,i,t,n,Y)){n2=1,wg(e,bl(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;n2=1,wg(e,bl(n,e.current)),J=null;return}t.flags&32768?(F||r===1?e=!0:Ey||Y&536870912?e=!1:(Ty=e=!0,(r===2||r===9||r===3||r===6)&&(r=ip.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,Ty);return}e=t.return;var n=h1(t.alternate,t,t2);if(n!==null){J=n;return}if((t=t.sibling)!==null){J=t;return}J=t=e}while(t!==null);n2===0&&(n2=5)}function T4(e,t){do{var n=g1(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){J=e;return}J=e=n}while(e!==null);n2=6,J=null}function E4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(g2!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),v2=t,_2=e,y2=n,x2=a,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=il,wn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return bt(e,t)}(tn,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),l0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=K,K|=4;try{uv(e,t,n)}finally{K=a,T.p=i,w.T=r}}g2=1,l0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){g2!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){g2===3&&(g2=0,iy(v2,_2),g2=4)}function r3(){if(g2===1){g2=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=K;K|=4;try{sv=cv=!1,ey(t,e,n),n=nb;var o=tc(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ec(s.ownerDocument.documentElement,s)){if(c!==null&&nc(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Es(s,h),v=Es(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{K=a,T.p=i,w.T=r}}e.current=t,g2=2}}function i3(){if(g2===2){g2=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=K;K|=4;try{fv(e,t.alternate,t)}finally{K=i,T.p=r,w.T=n}}g2=3}}function a3(){if(g2===4||g2===3){g2=0;var e=C2;C2=null,Ct();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?g2=5:(g2=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(h2=null),nr(r),n=n.stateNode,cn&&typeof cn.onCommitFiberRoot==`function`)try{cn.onCommitFiberRoot(sn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ld(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(g2!==5)return!1;var e=_2,t=b2;b2=0;var n=nr(y2),r=w.T,a=T.p;try{T.p=32>n?32:n,w.T=null,n=x2,x2=null;var o=_2,s=y2;if(g2=0,v2=_2=null,y2=0,K&6)throw Error(i(331));var c=K;if(K|=4,yy(o.current),dy(o,o.current,s,n),K=c,S3(0,!1),cn&&typeof cn.onPostCommitFiberRoot==`function`)try{cn.onPostCommitFiberRoot(sn,o)}catch{}return!0}finally{T.p=a,w.T=r,o3(e,t)}}function l3(e,t,n){t=bl(n,t),t=Eg(e.stateNode,t,2),(e=vf(e,t,2))!==null&&(Cn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(h2===null||!h2.has(r))){e=bl(n,e),n=e_(2),(r=vf(t,n,2))!==null&&(t_(n,r,t,e),Cn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Cy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(e2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(n2===4||n2===3&&(Y&62914560)===Y&&300>wt()-d2?K&2?a2|=n:d4(e,0):a2|=n,s2===Y&&(s2=0)),x3(e)}function f3(e,t){t===0&&(t=xn()),(e=cl(e,t))!==null&&(Cn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){K&6?bt(Et,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-un(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=Y,!((a=_n(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||vn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=wt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}g2!==0&&g2!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-un(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=bn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=_n(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&xt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||vn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&xt(r),nr(n)){case 2:case 8:n=en;break;case 32:n=tn;break;case 268435456:n=rn;break;default:n=tn}return r=E3.bind(null,e),n=bt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&xt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(g2!==0&&g2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=Y;return(r=_n(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,wt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=md;e===0&&(e=pn,!((pn<<=1)&261888)&&(pn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Ei(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[sr]||null).action),o=r.submitter;o&&(t=(t=o[sr]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new xa(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);Eh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Eh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<Sc.length;i6++){var a6=Sc[i6];Cc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}Cc(mc,`onAnimationEnd`),Cc(hc,`onAnimationIteration`),Cc(gc,`onAnimationStart`),Cc(`dblclick`,`onDoubleClick`),Cc(`focusin`,`onFocus`),Cc(`focusout`,`onBlur`),Cc(_c,`onTransitionRun`),Cc(vc,`onTransitionStart`),Cc(yc,`onTransitionCancel`),Cc(bc,`onTransitionEnd`),Tr(`onMouseEnter`,[`mouseout`,`mouseover`]),Tr(`onMouseLeave`,[`mouseout`,`mouseover`]),Tr(`onPointerEnter`,[`pointerout`,`pointerover`]),Tr(`onPointerLeave`,[`pointerout`,`pointerover`]),wr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),wr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),wr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),wr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),wr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){tl(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){tl(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[lr];n===void 0&&(n=t[lr]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,Sr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!ua||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=gr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}sa(function(){var r=o,i=na(n),s=[];e:{var c=xc.get(e);if(c!==void 0){var l=xa,u=e;switch(e){case`keypress`:if(ga(n)===0)break e;case`keydown`:case`keyup`:l=po;break;case`focusin`:u=`focus`,l=ro;break;case`focusout`:u=`blur`,l=ro;break;case`beforeblur`:case`afterblur`:l=ro;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=to;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=no;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=go;break;case mc:case hc:case gc:l=io;break;case bc:l=_o;break;case`scroll`:case`scrollend`:l=Ca;break;case`wheel`:l=vo;break;case`copy`:case`cut`:case`paste`:l=ao;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=mo;break;case`submit`:l=ho;break;case`toggle`:case`beforetoggle`:l=yo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=ca(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==ta&&(u=n.relatedTarget||n.fromElement)&&(gr(u)||u[cr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?gr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=to,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=mo,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:vr(c),h=l==null?u:vr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,gr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?vr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=k;else if(os(c)){if(fs)_=xs;else{_=ys;var v=vs}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Ci(r.elementType)&&(_=k):_=bs;if(_&&=_(e,r)){ss(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?vr(r):window,e){case`focusin`:(os(v)||v.contentEditable===`true`)&&(ic=v,ac=r,oc=null);break;case`focusout`:oc=ac=ic=null;break;case`mousedown`:sc=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:sc=!1,cc(s,n,i);break;case`selectionchange`:if(rc)break;case`keydown`:case`keyup`:cc(s,n,i)}var y;if(xo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else ns?es(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(wo&&n.locale!==`ko`&&(ns||b!==`onCompositionStart`?b===`onCompositionEnd`&&ns&&(y=ha()):(fa=i,pa=`value`in fa?fa.value:fa.textContent,ns=!0)),v=h6(r,b),0<v.length&&(b=new oo(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=ts(n))!==null)&&(b.data=y))),(y=Co?rs(e,n):is(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new oo(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=ca(e,n))!=null&&r.unshift(m6(e,i,a)),(i=ca(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ca(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=ca(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||yi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&yi(e,``+r);else return;break;case`className`:ai(e,`class`,r);break;case`tabIndex`:ai(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ai(e,n,r);break;case`style`:Si(e,r,o);return;case`data`:if(t!==`object`){ai(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Ei(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Ei(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ea);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Ei(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ii(e,`popover`,r);break;case`xlinkActuate`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:oi(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:oi(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ii(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=wi.get(n)||n,ii(e,n,r);else return}D=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:Si(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)yi(e,r);else if(typeof r==`number`||typeof r==`bigint`)yi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ea);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Cr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[sr]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}D=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ii(e,n,r)}return}D=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}hi(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&O(e,!!r,n,!0):O(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}vi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(Ci(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(D=!0),o=m;break;case`name`:m!==f&&(D=!0),a=m;break;case`checked`:m!==f&&(D=!0),u=m;break;case`defaultChecked`:m!==f&&(D=!0),d=m;break;case`value`:m!==f&&(D=!0),s=m;break;case`defaultValue`:m!==f&&(D=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}mi(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(D=!0),p=o;break;case`defaultValue`:o!==l&&(D=!0),c=o;break;case`multiple`:o!==l&&(D=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?O(e,!!n,n?[]:``,!1):O(e,!!n,t,!0)):O(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(D=!0),p=a;break;case`defaultValue`:a!==o&&(D=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}_i(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(D=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(Ci(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[or]=r,n[sr]=t,C6(n,e,t),br(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[pr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=m(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){f(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=m(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=m(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=m(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=gr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=m(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=re(n,a,x))===null?t=!1:(f(t,!0,te,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=re(r,a,x))===null?t=!1:(f(t,!0,ne,a,r),a=b,ee=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];f(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||m(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),_8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),hr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[pr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ea&&(e.onclick=null),hr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);hr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=T.d;T.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=_r(e);t!==null&&t.tag===5&&t.type===`form`?tg(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+pi(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+pi(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+pi(n.imageSizes)+`"]`)):i+=`[href="`+pi(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[mr]=!0,o.onload=o.onerror=function(){xr(o)}),br(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+pi(r)+`"][href="`+pi(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=S({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),br(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=yr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),br(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=yr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);br(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=yr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),br(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=pi(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),br(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=ot.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=yr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=yr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=yr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+pi(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[mr]){r.loading=1;return}}else t=e.createElement(`link`),t[mr]=!0,t.onload=t.onerror=xr.bind(null,t),C6(t,`link`,n),br(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+pi(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+pi(n.href)+`"]`);if(r)return t.instance=r,br(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),br(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,br(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),br(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,br(a),a):(r=n,(a=ux.get(o))&&(r=S({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),br(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[pr]||a[or]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,br(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),br(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:de,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sn(0),this.hiddenUpdates=Sn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=j(3,null,null,t),e.current=a,a.stateNode=e,t=cd(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},hf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=ul:ul}(i),r.context===null?r.context=i:r.pendingContext=i,r=_f(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=vf(e,r,t))!==null&&(i4(n,e,t),yf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=cl(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=tr(t);var n=cl(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,t7(e,t,n,r)}finally{T.p=a,w.T=i}}function e7(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,t7(e,t,n,r)}finally{T.p=a,w.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=_r(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=gn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-un(o);s.entanglements[1]|=c,o&=~c}x3(a),!(K&6)&&(p2=wt()+500,S3(0,!1))}}break;case 31:case 13:(s=cl(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=na(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=gr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Tt()){case Et:return 2;case en:return 8;case tn:case nn:return 32;case rn:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=_r(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=gr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,ir(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,ir(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);ta=r,n.target.dispatchEvent(r),ta=null}else return(t=_r(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=_r(n);a!==null&&(e.splice(t,3),t-=3,Eh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[sr]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[sr]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[cr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=rr();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:u(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{sn=r9.inject(n9),cn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=xg,o=Sg,s=Cg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[cr]=t.current,d6(e),new E7(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=l(d(),1),y=new Map([[`bold`,v.createElement(v.Fragment,null,v.createElement(`path`,{d:`M252,92.68a19.86,19.86,0,0,0-5.86-14.14L177.46,9.85a20,20,0,0,0-28.29,0L121.35,37.67,64.11,59.14A20,20,0,0,0,51.4,74.58L28.16,214A12,12,0,0,0,40,228a11.9,11.9,0,0,0,2-.16l139.45-23.25a20.07,20.07,0,0,0,15.44-12.7l21.46-57.25,27.82-27.82A19.85,19.85,0,0,0,252,92.68ZM175.2,181.3,75,198l33-33a34,34,0,1,0-17-17L58,181,74.7,80.8,125,61.94,194.05,131ZM112,134a10,10,0,1,1,10,10A10,10,0,0,1,112,134Zm96-23L145,48l18.34-18.34,63,63Z`}))],[`duotone`,v.createElement(v.Fragment,null,v.createElement(`path`,{d:`M128,48,68.32,70.38a8,8,0,0,0-5.08,6.17L40,216l139.45-23.24a8,8,0,0,0,6.17-5.08L208,128Zm-4,104a20,20,0,1,1,20-20A20,20,0,0,1,124,152Z`,opacity:`0.2`}),v.createElement(`path`,{d:`M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z`}))],[`fill`,v.createElement(v.Fragment,null,v.createElement(`path`,{d:`M243.31,81.36,174.63,12.68a16,16,0,0,0-22.63,0L123.56,41.12l-58,21.76A16,16,0,0,0,55.36,75.23L34.59,199.83a4,4,0,0,0,6.77,3.49l57-57a23.85,23.85,0,0,1-2.29-12.08,24,24,0,1,1,13.6,23.4l-57,57a4,4,0,0,0,3.49,6.77l124.61-20.77a16,16,0,0,0,12.35-10.16l21.77-58.07L243.31,104a16,16,0,0,0,0-22.63ZM208,116.68,139.32,48l24-24L232,92.68Z`}))],[`light`,v.createElement(v.Fragment,null,v.createElement(`path`,{d:`M246,92.68a13.94,13.94,0,0,0-4.1-9.9L173.21,14.1a14,14,0,0,0-19.8,0L124.68,42.83,66.22,64.76a14,14,0,0,0-8.9,10.8L34.08,215A6,6,0,0,0,40,222a6.61,6.61,0,0,0,1-.08l139.44-23.24a14,14,0,0,0,10.81-8.9l21.92-58.46,28.74-28.74A13.92,13.92,0,0,0,246,92.68Zm-66,92.89a2,2,0,0,1-1.54,1.27L57.49,207l52.87-52.88a26,26,0,1,0-8.48-8.48L49,198.53l20.17-121A2,2,0,0,1,70.43,76l56.06-21L201,129.51ZM110,132a14,14,0,1,1,14,14A14,14,0,0,1,110,132ZM233.41,94.1,208,119.51,136.48,48,161.9,22.58a2,2,0,0,1,2.83,0l68.68,68.69a2,2,0,0,1,0,2.83Z`}))],[`regular`,v.createElement(v.Fragment,null,v.createElement(`path`,{d:`M248,92.68a15.86,15.86,0,0,0-4.69-11.31L174.63,12.68a16,16,0,0,0-22.63,0L123.57,41.11l-58,21.77A16.06,16.06,0,0,0,55.35,75.23L32.11,214.68A8,8,0,0,0,40,224a8.4,8.4,0,0,0,1.32-.11l139.44-23.24a16,16,0,0,0,12.35-10.17l21.77-58L243.31,104A15.87,15.87,0,0,0,248,92.68Zm-69.87,92.19L63.32,204l47.37-47.37a28,28,0,1,0-11.32-11.32L52,192.7,71.13,77.86,126,57.29,198.7,130ZM112,132a12,12,0,1,1,12,12A12,12,0,0,1,112,132Zm96-15.32L139.31,48l24-24L232,92.68Z`}))],[`thin`,v.createElement(v.Fragment,null,v.createElement(`path`,{d:`M244,92.68a11.93,11.93,0,0,0-3.51-8.48L171.8,15.51a12,12,0,0,0-17,0L125.78,44.56,66.92,66.63a12.06,12.06,0,0,0-7.63,9.26L36.05,215.34A4,4,0,0,0,40,220a4.89,4.89,0,0,0,.66-.05L180.1,196.7a12,12,0,0,0,9.27-7.62l22.07-58.86,29-29A11.92,11.92,0,0,0,244,92.68Zm-62.12,93.59a4,4,0,0,1-3.09,2.54L51.66,210l58.45-58.45a24,24,0,1,0-5.66-5.66L46,204.35,67.19,77.21a4,4,0,0,1,2.54-3.09L127,52.64,203.35,129ZM108,132a16,16,0,1,1,16,16A16,16,0,0,1,108,132ZM234.83,95.51,208,122.34,133.66,48l26.82-26.82a4,4,0,0,1,5.66,0l68.69,68.69a4,4,0,0,1,0,5.65Z`}))]]),b=v.createContext({color:`currentColor`,size:`1em`,weight:`regular`,mirrored:!1}),ee=v.forwardRef((e,t)=>{let{alt:n,color:r,size:i,weight:a,mirrored:o,children:s,weights:c,...l}=e,{color:u=`currentColor`,size:d,weight:f=`regular`,mirrored:p=!1,...m}=v.useContext(b);return v.createElement(`svg`,{ref:t,xmlns:`http://www.w3.org/2000/svg`,width:i??d,height:i??d,fill:r??u,viewBox:`0 0 256 256`,transform:o||p?`scale(-1, 1)`:void 0,...m,...l},!!n&&v.createElement(`title`,null,n),s,c.get(a??f))});ee.displayName=`IconBase`;var te=v.forwardRef((e,t)=>v.createElement(ee,{ref:t,...e,weights:y}));te.displayName=`PenNibIcon`;var ne=te,x=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},re=(e=>e?x(e):x),S=e=>e;function ie(e,t=S){let n=v.useSyncExternalStore(e.subscribe,v.useCallback(()=>t(e.getState()),[e,t]),()=>t(e.getInitialState()));return v.useDebugValue(n),n}var ae=e=>{let t=re(e),n=e=>ie(t,e);return Object.assign(n,t),n},oe=(e=>e?ae(e):ae);h();var se=s({default:()=>ce}),ce=`Find or add an option
Edit option
Create
Type to add an option
Rename
Save
Counts as
To do
In progress
Done
Color
Delete
Start
End
Include time
Reminder
None
On time
{n} minutes before
1 hour before
1 day before
Repeat
Does not repeat
Every day
Every weekday
Every week
Every month
Every year
When you mark it done, the next one opens by itself.
Clear
Search
No results
Open
Add a file
Number
With separators
Percent
Bar
Stars
Add a relation first
A rollup reads values through a relation to another database.
OK
Formula
Use property names as they are, for example: {x}
Price
The formula has a problem
Sort ascending
Sort descending
Type
Format
Edit formula
Property
Name
Calculate
Filter by this
Hide in this view
Delete property
Delete “{x}”?
Its values will be removed from every row.
Part of {x}
Subtasks
Add a subtask, press Enter
Add a subtask
Empty
Add a property
Duplicate
Move to trash
New
This page is gone
Add a view
Filter
Sort
Clear sorting
View options
Row templates
Empty row
Add a row from this
Edit the template
New row template
Row template
Group by
Split into groups
Date property
Show covers
Chart type
Bars
Line
Donut
Measure
Count
Sum
Average
Properties
Import CSV
Export CSV
Match
Match all
Match any
Condition
Value
Add a filter
Collapse
Expand
Untitled
Add a status or select property to use the board.
Add a date property to use the calendar.
Previous month
Today
Next month
Add a date property to use the timeline.
Week
Month
Quarter
No date
Add a status, select or date property to draw a chart.
Nothing to draw yet.
Total
Saved. Thank you.
Fill in another
Title
Tell people what this form is for
Description
Submit
Choose questions
This address does not look right.
Click to load from {x}
This button has nothing to do yet.
When pressed
Add a row to a database
Make a page from a template
You have no templates yet.
Open a page
Open today
Open a website
Text on the button
Button
Button settings
This synced block was deleted.
Synced block
Stop syncing here
Synced
Text
Rich content
Media
Pages
Files can only be added by the owner of this page.
Plain text
Heading 1
Heading 2
Heading 3
To-do list
Bulleted list
Numbered list
Toggle list
Quote
Page
Table
Database
Board
Calendar
New synced block
Show one you already have
Callout
Two columns
Three columns
Divider
Table of contents
Equation
Write it in LaTeX.
Add
Code
Image
Video
Audio
File
Embed
YouTube, Vimeo, Spotify, Figma, Google Docs, Maps or another site that allows it.
Web bookmark
Keep writing
Assistant
Write something for me
Summarize this page
Ask the assistant
Add row
Add column
Delete last row
Delete last column
Turn into
Default
Background
Rewrite
Keep in sync elsewhere
Add it to other pages with /synced block
Add a margin note
Copy link to block
Link copied
Add a block below
Drag to move, click for options
Margin note
Write a note
Bold
Italic
Underline
Strikethrough
Link
Highlight
Remove link
Upload
Paste a link
This file is in the owner’s own Drive.
Write, or press / for blocks
Page text
Date
In a week
Improve the writing
Fix spelling and grammar
Make it shorter
Add detail
Use simpler words
Summarize
Turn into a to-do list
Turn into a table
The assistant works in the app on your computer.
Set up the assistant first.
Settings
There is no text here yet.
What should it write?
What should it do with this text?
Write
A short invitation for a birthday dinner
Make it friendlier
Ask for something else…
Translate
Your commands
Save a command of your own
Name of the command
Next
Polite email
Write what it should do with the text you select.
Rewrite this as a short, polite email.
Saved
The text you picked is gone. Copy the result instead.
Stop
Writing
Written by the small model on this computer. Read it before you use it.
Replace
Add it
Add below
Try again
Discard
Headings on this page appear here.
Change icon
Edit equation
A connected app
{app} changed your notes.
{app} wants to change your notes. Open Papyric to approve.
There are no notes in this file. Export from Notion as “Markdown and CSV” and choose the zip.
Could not read this file.
Journal
New page
Today’s page
Templates
Show or hide the sidebar
Focus
Present this page
Find in Page
Back
Forward
Light or dark
I shared “{x}” with you
I shared a page with you in Papyric: “{x}”. Sign in to Papyric with this email address and you will find it under Shared with me.
Select
Multi-select
Status
Checkbox
Files
Email
Phone
Relation
Rollup
Created
Last edited
ID
List
Gallery
Timeline
Chart
Form
Untitled database
Show values
Smallest
Largest
Percent done
There is no property called “{x}”.
“{x}” is not a known function.
The formula is not finished yet.
Unexpected “{x}”.
Expected “{x}”.
“{x}” is not a known unit.
contains
does not contain
is
is not
is empty
is not empty
before
after
today
this week
this month
in the past
in the future
checked
not checked
Not done
No {x}
Filled
Unique
Median
Checked
Percent checked
Your day
Open tasks: {a}, events today: {b}
This person already has access.
You cannot share a page with yourself.
Sharing is not set up on the server yet.
Could not share. Check your connection and try again.
Could not publish. Check your connection and try again.
This link is closed. Ask for a new one.
Could not open the link. Check your connection and try again.
Meeting notes
Agenda, what was said, what was decided, who does what.
People
Agenda
Papyric
Decisions
Write each decision as one sentence.
Next steps
Who, what, by when
Project plan
Tasks with owner, dates and priority. Board, table and timeline.
Owner
Priority
High
Medium
Low
Write down the goal
Agree on the date
First version
Show it to someone
Customers
Everyone you talk to, where the conversation stands and when to call next.
Stage
Talking
Offer sent
Agreed
Next call
Example customer
One-page brief
The problem, the idea, the plan and the risks on a single page.
Say what this is about in one sentence.
Problem
Idea
In scope
Out of scope
Plan
What could go wrong
Lesson notes
Questions on the left, notes on the right, a summary at the end.
Questions
Summary
Close the page and write what you remember in three sentences.
Reading list
What to read, what you are reading, what you thought of it.
To read
Reading
Finished
Author
Rating
Kind
Novel
Essay
Article
A book you want to read
The one on your table
Budget
Money in and out, totals and a chart by category.
Amount
Category
Home
Food
Transport
Fun
Income
Paid
By category
Rent
Habits
One row a day, one box per habit, percentages at the bottom.
Walk
Read
Water
Sleep early
Weekly plan
Seven days side by side, with the one thing that matters most.
What would make this a good week?
Leave for later
Trip plan
Days, bookings, packing list and costs in one page.
Day
Travel
Stay
See
Cost
Flight
Hotel
Packing
Passport
Charger
Medicine
Clothes
Toothbrush
Good to know
Recipe
Ingredients on one side, steps on the other.
Ingredients
Steps
What would you change next time?
Create a page called “{x}”?
Inside
Top level
Add to “{x}”?
Rewrite “{x}”?
Add a row to {x}?
Change “{x}”?
Untick this task?
Tick this task off?
Task
Change words in “{x}”?
Now
After
Icon
Pinned
Move into
Copy “{x}”?
{x} (copy)
Move “{x}” to the trash?
Pages inside
Bring back “{x}”?
Permanently delete “{x}”?
Careful
This cannot be undone.
Create a database called “{x}”?
Columns
Add a column to {x}?
Remove the column “{x}”?
Add {n} rows to {x}?
Change {n} rows?
Rows
Comment on “{x}”?
Bring back an earlier version of “{x}”?
Share “{x}” with {who}?
They can
Can edit
View only
Remove access?
Change how Papyric looks?
You are signed in
Going back to Papyric.
Made with Papyric
This page is not on the web any more
The page could not be loaded
Its owner took it down, or the address is wrong.
Check your connection and try again.
Say hello
On this page
What it does
Your notes
Connections
Sign in
Download the app
A blank page that stays out of the way. Press / when you want a list, a table, a picture or a file.
One list of work, seen as a board, a table, a calendar or a timeline. Drag a card and every view follows.
Keep things together
Bookings, packing list and costs on the same page, instead of four different apps.
Carry it with you
Sign in from your phone or tablet browser and the same pages are there.
The list, the plan and the page are the same notebook.
Papyric on screen: {x}
We don’t keep your notes. Your Drive does.
Papyric offers no storage of its own. Your pages go straight from your device to a folder in your Google Drive, so every device you sign in on finds them there.
Your devices write to your own Google Drive. Papyric only sees your account.
Your devices
Your Google Drive
Us
What stays with you
Every page, table, file and comment you don’t share
Your conversations with the assistant
Your settings
What we keep
Your name, your email, when you joined and last signed in
Whether you have paid
The text of a page, only while you share or publish it
If you run your own Supabase, you can use that instead of Drive.
Tomatoes and peppers
Village cheese
Fresh bread
An assistant that asks before it touches anything.
It is a small model you download once. It runs on your own computer, works without internet, and needs no key or subscription.
Sunday breakfast
Strawberry jam
Add jam to Sunday breakfast
Needs your approval
Decline
Approve
Added. You can undo it any time.
Fine, I left it as it was.
Already talk to Claude or ChatGPT? Let them read your notes.
You explain the same project again in every new chat, because the assistant has never seen your notes. Connect them once and you can say “what did we decide on Tuesday?”
Use Papyric in other apps
Open settings in Papyric
The apps on your computer are already listed.
Turn on the one you use
Papyric writes the setting for you and keeps a copy of the old one.
What did we decide on Tuesday?
Ask in your own app
Reading is instant. Every change waits for your approval in Papyric.
It works the other way too: add a tool like web search, Todoist or your own MCP server to the assistant in Papyric. The connection stays on your computer, so there is no server of ours in between.
Pick your paper. This page changes with it.
White screens tire the eyes, so the default is a soft gray. The app has all of these, plus inks, textures, line patterns and typefaces.
to download, without the model
{n} s
from click to your notes
of memory with a page open
Written in Rust to use little memory and power.
Many desktop apps carry a whole browser inside them. Papyric uses the one your system already has and does the heavy work in Rust. It opens fast, leaves memory for your other apps, and the parts that hold your keys run outside the page.
Why we made it
We liked having everything in one notebook. We did not like that it sat on someone else’s server, opened slowly, and asked for one more subscription to put an assistant next to it.
So we made the notebook we wanted: calm to look at, quick to open, kept in a place that is yours, and friendly with the AI you already pay for.
The first 1000 people never pay.
Each square is one place. {n} taken, {m} left.
All 1000 places are taken. The 14-day trial is open to everyone.
Each square is one place.
{n} of {m} places taken
First 1000
Free for life
Every feature, no limit on pages, and it stays that way.
Create account
After that
Paid once, after 14 days of trying everything. No subscription.
Put it on your computer.
Create your account here, open the app, press “Sign in” and you are in. The browser brings you back by itself.
Download
Coming soon
In the browser
The browser version has the same pages, tables, sharing and Drive. The assistant, calendar connections and links to other AI apps need the computer app, because they run on the computer itself.
What happens without internet?
You keep working. Everything is on your device first, and goes to your Drive when the connection returns.
Can Papyric see the rest of my Drive?
No. Google only lets the app reach files it created itself.
What if I stop using Papyric?
Your pages stay in your Drive. You can also export everything as Markdown, web pages or spreadsheets.
Can I use it with my team?
Yes. Make a workspace, invite people by email and choose who can view, comment or edit. You see who is on a page.
Can I bring my old notes?
Yes. Papyric opens Markdown and CSV files and the zip file other note apps export.
Privacy
Last changed on {d}.
Notes are saved on your device and, if you choose it, in your own Google Drive or your own Supabase project. They do not pass through our server. We cannot read them.
What we store
Your place among the first 1000, or your trial and payment status
Who you share a page with
The text of a page and its comments, only while you share or publish it. When you stop, they are erased.
This is kept in a Supabase database in Frankfurt, Germany.
Google
Signing in gives us your name, email and picture. If you connect Drive, the app can only reach the files it created itself. The Drive permission stays on your device and is never sent to us. You can remove it any time in your Google account.
The assistant
The built-in model runs on your computer. If you connect another AI app or an extension, what you send there is covered by its own rules.
What we don’t do
No ads, no tracking, no selling of data. This site uses no tracking cookies.
Leaving
Delete your account in Settings, Account. Your record and anything you shared are erased from our server. The notes on your device and in your Drive stay with you.
One notebook, kept in your own Drive.
Pages, to-do lists, tables and a calendar in one quiet place, with an assistant that runs on your own computer.
{n} of the first {m} free places taken
The first 1000 places are taken
Free for the first 1000 people
The home page of Papyric with recent pages and unfinished tasks
Open in the browser
Language
You can only read in this workspace.
About Papyric
Settings…
Hide Papyric
Hide Others
Show All
Quit Papyric
New Page
Close Window
Edit
Undo
Redo
Cut
Copy
Paste
Paste as Plain Text
Select All
View
Toggle Sidebar
Today’s Page
Present
Toggle Dark Mode
Actual Size
Zoom In
Zoom Out
Window
{who} shared “{page}” with you
This change was not allowed in the shared page.
Your comment could not be sent. Check your connection.
{app} is asking
Let it use {x}?
Yes, do it
Approve and stop asking for this tool until I close Papyric
Waiting after this one: {n}
Choose a model in settings first.
The model could not start. Close a few heavy apps and try again.
This conversation got too long for the model. Start a new one.
The model is not answering. Check that its app is open.
Looked at
The answer was cut short.
On this computer
Assistant settings
Searched your pages
Read a page
Looked at your calendar
Looked at your pages
Looked at your tasks
Created a page
Added to a page
Rewrote a page
Changed some words
Added a row
Added rows
Changed a row
Changed rows
Updated a task
Changed a page
Moved a page to the trash
Created a database
Shared a page
Opened a page
Changed the look
Choose a model
Earlier chats
New chat
Close
What do you need?
What did I write this week?
Turn this into a to-do list
Plan my day from my open tasks
Find where I mentioned a topic
It lives on your computer
Download it once. After that it works without internet and nothing you write leaves this computer.
Already using ChatGPT or Claude?
Open your notes to them
The assistant works in the app on your computer
It runs on the computer itself, so your notes are never sent anywhere. Everything else works here.
declined
Remove
Ask something, or have it done
Send
Sign-in was stopped.
Email or password is wrong.
There is already an account with this email. Try signing in.
Choose a longer password, at least 8 characters.
This email address does not look right.
Confirm your email first. We sent you a code.
Too many tries. Wait a minute, then try again.
The code is wrong or has expired.
No connection. Check your internet and try again.
Something went wrong. Try again.
You are signing in to Papyric on this computer.
Your notebook is where you left it.
Create your account
Then we take you straight back to the app.
Papyric is free for life for the first 1,000 people.
Check your inbox
Type the code we sent to {email}.
Confirm
Reset your password
We will email you a code.
Send code
Choose a new password
At least 8 characters.
The server address is missing. Fill in the .env.local file first.
Continue with Google
Google sign-in is not connected yet.
or
Your name
New password
Password
Signing in with an email and password opens soon.
New here?
Forgot your password?
Already have an account?
Sent again.
Send the code again
Find in page
Previous match
Next match
Sign-in did not finish. Try again.
Continue in your browser
Sign in on the page that opened. This window continues automatically when you finish.
Open the page again
Cancel
Open your notebook
You sign in on our website, then come straight back here.
We keep your email and your place in line. Never your notes.
{n} row|{n} rows
Good night
Good morning
Good afternoon
Good evening
Quick notes
Added to {x}
Show sidebar
What this page shows
Show on this page
Quick note
Where you left off
Unfinished
Coming up
{x}, {name}
{n} task is waiting for you.|{n} tasks are waiting for you.
Nothing is waiting for you.
{n} member|{n} members
Invite people
Write what is on your mind, press Enter
This workspace is empty.
Write the first page
New comments
all day
This file is larger than 25 MB.
New pattern
First color
Second color
Upload a photo
Remove cover
Gray
Red
Orange
Yellow
Green
Teal
Blue
Purple
Pink
Open as full page
Here now: {x}
Template
Share
Comments
More
Font
Sans
Serif
Mono
Small text
Full width
Unlock page
Lock page
Page history
Send by email
Export
{a} words, {b} characters
It may have been deleted on another device.
Change cover
Add icon
Add cover
Edited {x}
Links here: {n}
{n} word|{n} words
{n} min read
Linked from
Comment
Write a comment
You
Only you see this
Resolved
Nothing resolved yet.
No comments yet.
Select text and add a note, or write one about the whole page below.
Reopen
Resolve
Reply
You can read the comments here. Ask the owner if you want to write one.
Write a comment, @ to mention someone
Before a restore
Kept from another device
Earlier versions appear here as you write.
Empty page
Restored
Restore this version
Soft gray
Notebook
Night paper
Cream
Kraft
Sketchbook
Rice paper
Blueprint
Blackboard
Squared
Dotted
Rose
Lilac
White
Presentation
Previous
Create “{x}”
Search your pages
No pages yet
From the paper
Petrol
Ultramarine
Forest
Oxblood
Plum
Tobacco
Graphite
Account
Change photo
Remove photo
Sign-in
Signed out of your account
Your notes still open. Sharing waits until you sign in.
Could not sign in. Try again.
Change email
We will send a confirmation to the new address.
Check your new inbox to confirm.
Change
Other devices
Signs you out everywhere except here.
Other devices are signed out.
Sign out others
Sign out
Your notes stay where you keep them.
Delete account
Closes the account and removes shared pages. Files in your Drive stay yours.
Delete your account?
Your membership and shared pages are erased, and this device forgets your notes. What is in your own Drive stays there. Type your email to confirm.
Delete permanently
The email does not match.
Could not delete the account. Check your connection and try again.
Password changed.
Plain
Ruled
Fine grid
Smooth
Drawing paper
Fibers
From the paper ({x})
Look
Pick a paper, the whole app follows. Then change any part of it.
System
Light
Dark
Ink
Your own
Your own ink
If the color is hard to read on this paper, Papyric darkens or lightens it a little.
Paper and type
Lines
Texture
Typeface
Book
Round
Handwriting
Text size
Small
Normal
Large
Line spacing
Tight
Page width
How long a line of text gets.
Narrow
Wide
Compact lists
Fits more rows in the sidebar, menus and tables.
Movement
Animations
Paper folds, ripples and small movements.
Unfold when Papyric opens
Show
Dot
The Papyric character. It shows what the assistant is doing.
Writing and pages
When Papyric opens
Last page
Open rows
Where a row of a database opens.
Beside
Full page
Give new pages a cover
Each page gets its own engraved pattern.
Typeface of new pages
New pages use the full width
Check spelling
Uses the dictionaries of your computer.
Show the word count
Under the title of the page.
One page for each day, kept together under Journal.
Start each day with
Any template you saved.
An empty list
Sidebar
Shared with me
Language and region
Dates and numbers follow the language.
Clock
Week starts on
Add {x} to the key.
This one is used while writing or by your computer.
Already used by “{x}”.
Shortcuts
Click a shortcut and press the keys you want. Backspace removes it.
Anywhere
Reset
Change the shortcut for {x}
Press the keys
While writing
Add a block
Mention a page or a date
Heading
# and a space
- and a space
To-do
[] and a space
Notifications
Papyric sends these while the app is open.
Reminders
For dates where you set a reminder.
Open tasks and events, once a day.
Time
Shared pages
When someone shares a page with you.
When someone mentions you, replies to you or writes on your page.
Notifications are working.
Send a test
Mail
Send a page or an invitation as an email. Papyric prepares the draft, you press send in your own mail app.
Write emails with
Mail app
Signature
Add a calendar
Paste the iCal address (.ics) of the calendar.
The address must start with https://
Name this calendar
Personal
Your Google, Apple or Outlook events appear on the home page and in calendar views. Papyric only reads them.
Calendars are connected in the app on your computer.
Could not load. Check the address.
Events: {n}
Where to find the address
Calendar settings, your calendar, “Secret address in iCal format”.
Calendar app, share the calendar, turn on “Public Calendar”, copy the link.
Settings, Shared calendars, publish the calendar, copy the ICS link.
Addresses are stored encrypted on this computer and are not synced.
Member no. {n}
You are one of the first 1,000 members. Every feature is free for life.
Paid once. Papyric is yours.
Trial, days left: {n}
The trial has ended.
Your own Supabase
Only this device
In a hidden folder only Papyric can see
In the folder named Notes, with a readable copy of every page
In the project you connected
Nothing is copied anywhere. If this device is lost, so are the notes.
Storage
We do not store your notes. They are on your devices and in the place you chose.
Open the folder
Change place
The connection needs your permission again
Last synced {x}
Not synced yet
Changes waiting: {n}
Offline, saved on this device
Could not connect. Try again.
Connect again
Sync now
Code for your other devices
Paste it during setup there. Treat it like a password.
Copied
Databases
In the trash
The text of pages you share is kept on our server while they are shared, so others can open them. Stop sharing and it is erased.
Used by shared pages
{a} of {b}
A single file can be up to {x}.
People and sharing
Open a page and press the share button to invite someone. They sign in to Papyric with the email you invited.
Shared by you
You have not shared anything yet.
Leave
Nothing has been shared with you yet.
Backup saved.
Pages restored: {n}. The ones you already have were left as they are.
This file is not a Papyric backup.
Pages: {a}, files: {b}. Could not read: {c}
Pages: {a}, files: {b}. Everything came in.
Import and export
Your notes are yours. Take them out or bring them in at any time.
Bring in
From Notion or a Markdown folder
In Notion choose Export, “Markdown and CSV”, include subpages. Pages, databases, images and links come along. Obsidian and Bear folders work too, as a zip.
Choose the zip
A single page
Choose a file
Becomes a database
Papyric backup
Adds pages that are missing here
Take out
Back up everything
One file with every page, comment and setting. Attached files are not included.
Automatic backup
Once a day, on this computer
Runs in the background. Copies from the last 14 days are kept, so you can restore earlier pages.
Bring back a day
Choose a day
Theme
Paper
Ask me before
Let it use my notes
Always keep in mind
Web search
Files on this computer
Change my notes
Assistant and connections
Extensions
Search settings
Nothing found.
There is not enough free space on this computer.
The download was damaged. Try again.
The download stopped. Try again, it continues from where it left off.
The assistant is ready. It works without internet.
Quick questions, summaries and simple changes.
Better at longer jobs.
The most capable, needs a strong computer.
This version was built without the built-in model.
{x} GB
Fits this computer
Too heavy for this computer.
{n}%
In use
Use
Remove this model?
You can download it again later.
Behavior
Deleting, sharing and changes to many pages always ask. Smaller changes can be undone.
Every change
Big changes
It can search and read pages when you ask something.
For example: keep answers short, I am a film student.
{x} is not running. Open it and try again.
There is no model in {x} yet.
It runs on this computer. What you ask and what you wrote never leave it.
The assistant works in the app on your computer. Everything else is here.
Models you already have
Runs on this computer
Another model server
One on this computer or in your home network
No answer from this address.
Server address
Connect
Reads and tidies a folder you choose
Finds and reads pages on the internet
A browser of its own
Opens sites and clicks for you, in a separate window
Tasks and projects
Find and create designs
Boards and diagrams
Tables and records
Issues and projects
Issues and team pages
Boards and tasks
Mail, calendars and thousands of other apps
Errors in your own software
Models, datasets and papers
Explains public code projects
Your computer
Stays on this computer.
The internet
Lets the assistant search the web or open other sites.
Work and planning
Brings in the tasks you keep elsewhere. You sign in on their own page.
Design
Find a design or a board and put its link in your notes.
Software
For developers.
Node.js is needed for this one. Install it and try again.
This program is not on this computer.
Sign in again.
No answer in time.
Finish signing in to {x} in your browser.
Fill in the name and the address.
Tools the assistant can use besides your notes. It asks before an extension changes anything.
Extensions are added in the app on your computer.
Tools: {n}
Connecting
Off
Remove “{x}”?
Add an extension
Find
Web address
Command
Environment variables, one per line
Only add commands you trust. They run on this computer with your permissions.
Address
It gave me a token
Token
If it needs an account, your browser opens and asks you to sign in.
Add your own MCP server
A program on this computer or a web address
The settings file of {x} could not be read, so it was left as it is.
Removed from {x}.
Added. Close {x} completely and open it again.
Talk to your notes from the assistant you already use. Your own subscription is enough.
This is set up in the app on your computer.
Can use your notes while Papyric is open
Adds one entry to its settings and keeps a copy of the old file
No supported app was found.
Also works with: {x}
What they may do
Read my notes
Only apps on this computer
Each change waits for your approval in Papyric, by the same rule as the assistant
Set up another app by hand
Add this to the MCP settings of the other app.
What is MCP?
The project did not accept this key. Check it and run the text from step 2 again.
The project is reachable, but step 2 has not been run yet.
Google Drive is not connected to this version of Papyric yet.
The box was left empty on Google’s page. Try again and tick it.
Google did not get your permission. You can try again.
Could not connect. Check the address and your internet.
This code is not complete. Copy it again from the other device.
Fill in the project address and the key.
This is the secret key. Use the publishable one, it starts with sb_publishable_.
Where should your notes live?
Not with us. Your pages go to a place that is yours, and every device you sign in on reads them from there.
My Google Drive
Two clicks, free, nothing to install. The right choice for most people.
My own Supabase
For people who manage their own project. Takes about five minutes.
Keep them on this device only
You can connect a place later in settings.
How should your notes be kept in Google Drive?
Papyric can only see the files it creates itself. The rest of your Drive stays closed to it.
Hidden folder
The files do not appear in your Drive, so they cannot be deleted by accident.
Visible folder
A folder named Notes appears, with a readable copy of every page.
Connect Google Drive
Google asks one question
In the page that opened, pick your account, tick the box and press Continue.
Opening your Drive
This takes a few seconds the first time.
Use your own Supabase
Three steps. Your notes never pass through our server.
Open a project
A free one is enough. If you already have one, use that.
Open Supabase
Paste this text into SQL Editor and press Run
It makes one table for Papyric and locks it with a key only your devices know.
Copy the text
Tell Papyric where it is
Both are on the project’s Connect page.
Project address
Publishable key
I already did this on another device
Paste the code from Settings, Storage on that device
Pick your paper
The whole app takes its colors and lines. Change it any time in settings.
Start writing
Can comment
Remove access
{x} will no longer see this page.
Share “{x}”
Pages inside it are shared too.
Email address
Invite
{x} will see this page in Papyric after signing in with this email.
Write them an email
Invite link
Anyone with the link can join after signing in.
Off. Only people you invite can join.
Web page
Anyone with the address can read it, without an account.
Off. Put it on the web as a page anyone can read.
Put “{x}” on the web?
Everyone who has the address can read this page and the pages inside it. Comments are not shown.
Publish
Take it down
Address of the web page
While a page is shared, its text is kept on our server so others can open it. Stop sharing and it is erased.
Copy link for my devices
Save as a web page
“{x}” moved to trash
Add a page inside
Save as a template
Added to your templates
Move to…
Copy link
On this device
Syncing
Storage is full
Could not sync
Sign in again to sync
Some notes have not synced yet
If you sign out now, changes on this device that have not reached the server will be lost.
Sign out anyway
Sign out?
Hide sidebar
New database
Trash
Open an invite link
Paste the link someone sent you.
Workspaces
Members and settings
New workspace
Leave workspace
Leave “{x}”?
Its pages disappear from your devices. You need a new invite to come back.
Members lose access and its pages go to the trash. You can restore them from there.
A separate notebook for a company, a team or a class.
Workspace name
Everyone you invite sees every page in it.
You choose who can edit and who can only read.
Your personal pages stay out of it.
Members see every page in this workspace.
Delete workspace
Work
Learning
Everyday
Start with something that already works. Everything can be changed later.
Yours
Saved by you
Pages stay here until you delete them permanently.
Nothing here.
Empty the trash?
Pages to delete permanently: {n}. This cannot be undone.
Empty trash
Restore
Delete “{x}” permanently?
Unpin
Pin
Search or paste an emoji
Remove icon
Tags
Projects
Area
Drag this card to another column
Click a card to open it beside the board
Start here
This page is yours. Change anything, or delete it when you are done.
Try these
Tick this box
Press / on an empty line and pick a block
Select a word and leave a margin note
Pull the ribbon at the top right to unpin this page
Press ⌘K anywhere to find a page, ⌘J to ask the assistant.
Household
Hello, night owl
Still awake?
What is on your mind?
Where shall we start?
One sentence is enough to begin.
Write it badly first, fix it later.
What would you like to remember from today?
Nothing is too small to write down.
Tell me the messy version.
The page is yours.
Coffee first, or the list?
What is the one thing for today?
A clean page, a new day.
You are up. The hardest part is done.
Did you dream something worth keeping?
Three things for today. Which three?
How is the day going?
A small step is enough. Which one?
Time for a short break?
Half the day is still yours.
Which one shall we tick off first?
Did you drink some water?
How did today go?
Leave tomorrow here and rest tonight.
What went well today?
Tea is ready. What are we writing?
Is there anything left to tick off?
The day is slowing down. So can you.
Get it out of your head, then sleep well.
Everyone is asleep. Your notes are listening.
Night ideas run away by morning. Catch it.
Just this note, then bed. Deal?
The moon is up, and so are you.
Quiet hours are good for thinking.
An assistant whose changes you can undo.
New drawing
Each page gets its own drawing. It draws itself the first time you open it.
Move around
Note
Box
Oval
Arrow
Pen
Pictures cannot be added to a page shared with you.
Size
Shape
Label
Edit text
Align
Left edges
Centers
Top edges
In a grid
By the arrows
Order
Bring to front
Send to back
Add a note here
Show everything
Drag to connect
An empty board
Double-click anywhere to drop a note. Press Tab on it to grow the next one.
Draw a diagram on this board about 
Have the assistant draw
Make a map from a page
Thin
Thick
Tools
Add a page
Add a picture
Tidy up
Arrange the selection
Arrange everything
Left to right
Top to bottom
From the middle out
Add to this board: 
{app} wants to read your notes. Open Papyric to approve.
{x} (from the folder)
“{x}” changed in two places. The one from the folder is a separate page now.
New tab
Close tab
Open this page beside
Map
New board
Quick note from anywhere
Write a quick note
Where should it go?
Another app already uses this shortcut. Pick a different one.
Draw on “{x}”?
Draw a new board called “{x}”?
Untitled board
Change the board “{x}”?
Changes
New arrows
New Tab
Close Tab
New Board
Open Beside
Next Tab
Previous Tab
Quick Note
Approve, and always allow this from now on
Drew on a board
Changed a board
Add what is missing to this board
Draw this page as a mind map
Around “{x}”
Map of your pages. Pages: {a}, links: {b}
Find on the map
Pages: {a}, links: {b}
Nothing is linked yet
Type [[ in a page to link another one. Every link draws a line here.
Show all pages
Pages inside pages
Unlinked pages
Open in a new tab
Open beside
Picture
Mentioned without a link
Linked in “{x}”
Link it
Show all {n}
This part stopped working
Your notes are safe. Try again, and if it happens once more, reload Papyric.
Reload
Close in meaning
Search by meaning too
The folder is not there. If it is on another disk, connect it, or choose again.
Many pages left Papyric at once, so their files were not moved. Continue if this was you.
Could not write to the folder. Trying again soon.
Writing files: {n} left
Up to date, {x}
Preparing…
Keep every page as a plain Markdown file
Any editor can open them, and what you change there comes back to Papyric.
Continue
Choose a folder
Turn off
Deleting a file does not delete its page. Pages you move to the trash go to the hidden .trash folder. Tables and boards are written for reading only.
Search by meaning
Downloading once. After that it works without internet.
Reading your pages: {n} left
Finds pages that say the same thing in other words.
Finds pages that say the same thing in other words. It runs on this computer.
On
Ask before changes
Always allow
Always allowed
Asks first
Read and search
Pages, tasks, calendar, comments
Add new items
Pages, rows, databases, comments
Edit pages
Add text, change words, tick tasks, rename
Draw on boards
Notes, boxes and arrows
Rewrite a whole page or many rows at once
Move to the trash
Pages can be brought back from the trash
Share with people
Gives someone access or takes it away
Erase permanently
Cannot be undone
Let apps share pages without asking?
Let apps erase pages without asking?
Any app connected here could give other people access to a page.
Erased pages cannot be brought back.
Let apps use my notes
Work without asking
Ask for every change
Only read
Ask
Tabs
Close the others
Connected apps
Hello
Welcome back
What would you like to work on?
Start with a note or pick up a page.
Your pages are up to date.
Write a note, add a task or plan a date.
Everything is where you left it.
Add a line and it will be filed for you.
Your notebook is ready.
Capture an idea before it slips away.
Here is your day.
Set your priorities for today.
Review your tasks and start with one.
Plan the day before it begins.
Today is open for new plans.
Which task comes first today?
Here is where the day stands.
Check what is left for today.
Continue where you left off.
There is still time to plan the afternoon.
Which task is next?
Update your list as you go.
Review what you finished today.
Prepare tomorrow’s list.
Note what matters from today.
Check for anything left open.
Close the day with a short note.
Move unfinished tasks to tomorrow.
Save your thoughts for tomorrow.
Your notes are ready when you need them.
A good time to write.
Leave a note for the morning.
Tomorrow’s plan can start here.
Pick up where you stopped.
{x} ideas
Ideas
Notes are saved on your device and, if you choose it, in your own Google Drive or your own Supabase project. They do not pass through our server and we cannot read them. The one exception is a page you choose to share.
Write a note, a task or a date and press Enter
Show less
Count its tasks
Turn on sync
These notes are only on this device.
Hide
Suggested plan for today
Tasks are placed in your free hours. Untick what you want to leave out.
Add to calendar
Last edited {n} day ago.|Last edited {n} days ago.
Do not show again
Notes to revisit
{n} day until {x}.|{n} days until {x}.
{x} is today.
Plan the day
Automatic
Weekly summary
Your weekly summary is ready
{n} task completed|{n} tasks completed
Previous week
Next week
No activity was recorded this week.
{n} more than the previous week.
{n} fewer than the previous week.
The same as the previous week.
Most active page
{n} new note|{n} new notes
Completed tasks are counted on this device only.
Cards to review
Study
of this topic learned
Review cards
{n} card is due today.|{n} cards are due today.
Nothing is due today. You can still review all cards.
Take a test
{n} multiple choice question|{n} multiple choice questions
A test needs at least four cards with different answers.
Review mistakes
{n} card needs more work.|{n} cards need more work.
Focus timer
25 minutes of work, 5 minutes of rest.
No cards were found on this page. Cards are created from your notes when they are written in one of these forms:
Term: its definition
A heading that ends with a question mark, with the answer below it
A toggle with the answer inside
A table with the term in the first column and the meaning in the second
Write 8 question and answer lines from this page in the form “Question? Answer” and add them to the end of the page.
Prepare questions with the assistant
Did not know
Difficult
Knew it
Show the answer
Correct.
Incorrect. The right answer is marked.
Next question
See the result
{a} of {b} correct
Nothing is due today.
Cards you missed will come back sooner.
The next review has been scheduled.
Back to the topic
Focus session complete. Time for a break.
Break is over.
Break
Resume
Pause
{n} unchanged line|{n} unchanged lines
Deleted
Added
Changed
Bring back
Version
{n} version|{n} versions
Changes made since this version:
The page is the same as this version.
Add a note at {x}
Prompter
This page has no text to read.
Slower
{n} words per minute
Faster
Smaller text
Larger text
Mirror
Start again
Start reading
School
Team
Content creation
Money
Health
Home life
Books and films
Notes
Topic cards
Questions and answers you can review as cards and turn into a test.
Open the page menu and choose Study to review these cards.
What is photosynthesis?
Plants making food from light, water and carbon dioxide.
What is osmosis?
Water passing through a membrane toward the denser side.
Terms
Mitochondrion: the part of the cell that produces energy
Ribosome: the part of the cell that makes protein
Enzyme: a protein that speeds up reactions
Exam calendar
Exams with dates, topics and how ready you are.
Preparation
Not started
Studying
Ready
Exam date
Course
Mathematics
Physics
Literature
Grade
Mathematics exam
Physics exam
Literature exam
Homework tracker
What is due, for which course and by when.
Due date
Problem set, chapter 4
Lab report
Essay outline
Study schedule
A week divided into subjects, with room for review.
Subject and topic
Review yesterday
Study for 25 minutes, rest for 5.
Practice test
Plan the next week
Thesis plan
Chapters, deadlines, sources and notes from your advisor.
Research question
Chapters
Outline
Draft
In review
Introduction
Literature review
Method
Results
Sources
Advisor meetings
Aim, method, data and conclusion in the expected order.
Aim
Materials
Data
Conclusion
Sources of error
Vocabulary list
New words with meanings, examples and how well you know them.
Meaning
Example sentence
Known
Noun
Verb
Adjective
A happy discovery by chance
To stay longer than needed
Hard but easily broken
Grade tracker
Grades by course, with averages at the bottom.
Weight
Midterm
Quiz
Project
School applications
Deadlines, documents and results for every application.
Researching
Preparing
Submitted
Accepted
Deadline
Letter ready
Documents ready
First choice
Second choice
Second example
Weekly report
What was finished, what is next and what is blocked.
Finished this week
Blocked
Numbers
Freelance jobs
Clients, delivery dates and payments in one table.
Delivered
Client
Fee
Delivery
Logo design
Website text
Product photos
Job applications
Every application, its stage and the next step.
To apply
Applied
Interview
Offer
Position
Next step
Example company
Designer
Editor
Interview preparation
Common questions, your answers and what to ask them.
About the company
Can you introduce yourself?
Three sentences: what you do, what you did best, what you want next.
Can you describe a difficult project?
The situation, what you did, how it ended.
Questions for them
How is success measured in this role?
What does a normal week look like?
Bring along
Printed CV
Portfolio
Goals and key results
A few goals per quarter, each with a number to follow.
Planned
On track
Reached
Progress
Publish the new site
Reach 1,000 users
Answer every message within a day
SWOT analysis
Strengths, weaknesses, opportunities and threats side by side.
What decision will this help you make?
Strengths
Weaknesses
Opportunities
Threats
Decision
Sprint board
Two weeks of work, estimated and assigned.
Backlog
Points
Feature
Bug
Improvement
Sign-in page
Faster search
Wrong date in the calendar
Dark theme
Bug list
Reported problems, how serious they are and who is on it.
Confirmed
Being fixed
Closed
Severity
Steps to reproduce
Reported on
The page stays blank after signing in
Sign out, sign in again, open a page
The button is cut off on small screens
Roadmap
What comes now, next and later on a timeline.
Later
Released
Period
Product
Marketing
First release
Launch campaign
Mobile app
Retrospective
What went well, what did not and what changes next time.
Went well
Did not go well
Try next time
Thanks
One-on-one
A recurring conversation between two people, newest on top.
How is it going?
Since last time
Needs help with
Add the next conversation above this one.
First week at work
Accounts, introductions and first tasks for a new colleague.
Welcome. This page is your guide for the first week.
First day
Set up the computer and accounts
Meet the team
Read the team handbook
First week
Join a project meeting
Finish a small task
Who to ask
Accounts and devices
Leave and payments
Team handbook
How the team works, decides and communicates.
What we do
How we work
Working hours
Where we keep our notes
How we make decisions
Meetings
Useful links
Decision log
What was decided, when and why, so it is not discussed twice.
Reason
Decided by
Proposed
Trying
Final
Meetings are held on Tuesdays
Fewer interruptions
Every page has an owner
Pages were getting old
Video production
From idea to release: research, script, recording and editing.
Research
Script
Recording
Editing
Release date
Cover idea
Platform
Why does everyone buy the same phone?
Two identical phones, one question mark
My desk setup
Desk seen from above
Three free apps
Three icons on a dark background
Video script
Opening, sections and closing. Read it with the prompter.
Open the page menu and choose Prompter to read this while recording.
First ten seconds
Ask the question the viewer came for.
Say what the viewer will learn and why it matters.
Section 1
Section 2
Closing
Repeat the main idea in one sentence and suggest the next video.
Shots to record
Content calendar
Posts for every platform on a single calendar.
Scheduled
Published
Publish date
Caption
Behind the scenes
Question for followers
Short clip from the new video
Sponsorships
Offers, fees, delivery dates and payments.
New offer
Labeled as an ad
Example brand
Podcast episode
Guest, questions, recording checklist and show notes.
Guest
Before recording
Test the microphone
Turn off notifications
Fill a glass of water
Show notes
Clips to share
Idea pool
Every idea in one place, rated by effort and interest.
Topic
Technology
Daily life
Education
Interest
Effort
Selected
Used
A week without a phone
How are batteries made?
Studying with paper cards
Equipment list
Cameras, lights and cables, with prices and condition.
Camera
Sound
Other
Bought on
Good
Needs repair
Lent out
Wireless microphone
Soft light
Day plan
Three priorities, a schedule and a short evening note.
Three priorities
Morning
Afternoon
Evening
How did it go?
Daily journal
A few calm questions for the end of the day.
What happened today?
What went well?
What are you grateful for?
One thing for tomorrow
Year in review
Look back on the year and choose what comes next.
Moments to remember
What worked
What did not
What I learned
Next year
Personal goals
Goals by area of life, each with a first small step.
Family
First step
Run 5 kilometers
Walk for 20 minutes
Finish a language course
One lesson a day
Save for a trip
Set a monthly amount
Pros and cons
Compare two sides before making a decision.
The decision
Pros
Cons
If I do nothing
Write the decision and the reason in one sentence.
Birthdays
Dates that repeat every year, with gift ideas.
Birthday
Gift idea
Gift ready
Example friend
A book they mentioned
Example relative
Letter to your future self
Write today, read a year from now.
Where I am now
What I hope for
What I do not want to forget
Add a date reminder to this page for next year.
Groceries
Bus card
Salary
Subscriptions
What renews when, and what it costs you each month.
Monthly cost
Renews on
Entertainment
Keep
Music
Films and series
Cloud storage
Savings goals
What you are saving for and how close you are.
Target
Saved so far
Target date
Emergency fund
New computer
Debts and loans
Who owes whom, how much and until when.
Direction
I owe
Owed to me
Settled
Card payment
Shopping comparison
Compare options before you buy.
Option A
Light, long battery life
No warranty
Option B
Two-year warranty
Heavier
Workout log
Exercises, sets and weights by date.
Legs
Chest
Cardio
Sets
Repetitions
Weight (kg)
Squat
Row
Running
Meal plan
Meals for the week and the shopping list that follows.
Breakfast
Lunch
Dinner
Shopping list
Vegetables
Milk and eggs
Bread
Doctor visits
Appointments, results and questions to ask.
Appointment
Department
Dentist
Eye
General
Questions to ask
Result
Dental check
Is the filling still fine?
Eye test
Medicine schedule
What to take, when and until what date. Follow your doctor’s advice.
Dose
Time of day
Noon
End date
With food
Example medicine
1 tablet
Sleep log
Hours slept, how rested you feel and what affected it.
Hours
Rested
Affected by
Coffee
Screen
Stress
Nothing
Cleaning schedule
Household tasks by day, shared between people.
Next time
Room
Kitchen
Bathroom
Whole house
Who
Vacuum
Wipe the counters
Wash the towels
Moving house
Everything to do before, during and after the move.
One month before
Get quotes from movers
Collect boxes
Give away what you do not use
One week before
Move the electricity, water and internet contracts
Label the boxes by room
Moving day
Read the meters
Take photos of the old home
After the move
Change your address
Check the smoke alarm
Plant care
When each plant was watered and what it needs.
Next watering
Bright
Partial shade
Shade
Fern
Likes humidity
Cactus
Little water
Warranties and receipts
What you bought, when, and until when it is covered.
Covered until
Receipt
Washing machine
Headphones
Vehicle log
Service, fuel and insurance dates in one place.
Service
Fuel
Insurance
Inspection
Mileage
Oil change
Insurance renewal
Party plan
Guests, shopping and tasks for the day.
Guests
Answer
Invited
Maybe
Coming
No nuts
Drinks
Cake
On the day
Prepare the music
Arrange the table
Old town walk
Packing list
A reusable list by category.
Documents
Tickets
Rain jacket
Comfortable shoes
Nightwear
Electronics
Power bank
Care
Sunscreen
Places to visit
Restaurants, museums and streets you want to see.
Want to go
Visited
Museum
Nature
Street
City
A small bakery
City museum
Lake walk
Road trip
Stops, distances and nights along the way.
Distance (km)
Where to stay
Departure
First stop
Guesthouse
Coast road
Campsite
A book you recommend
Book notes
The main idea, quotes and what you will do with it.
The book in one sentence
Main ideas
Quotes
What will I change?
A watchlist with ratings and where to watch.
To watch
Watching
Watched
Film
Series
Documentary
Where to watch
A film a friend recommended
The series you started
A documentary worth seeing twice
Game list
Games to play, playing and finished.
To play
Playing
A game on sale
The one with your friends
A short story game
Quote collection
Lines worth keeping, with their source and topic.
Source
Life
Courage
Favorite
Well begun is half done.
Proverb
Slow and steady wins the race.
This is not a template file, or it is damaged.
Featured
All
Search {n} templates
Preview
From a file. It is added to your templates and to your notebook.
Add to my notebook
Save as a file to share
People, comments, attachments and contact details are left out of the file.
Categories
Open a template file
Open the menu of any page and choose Save as a template. It will wait for you here.
Lighting
Back muscles
Rowing
Trips
Voice note
Another recording is running.
Papyric is not allowed to use the microphone. Allow it in your system settings, then try again.
No microphone was found.
Paused
Finish
Start recording
This recording is not on this device.
Play
Position in the recording
Speed
Start the 14-day trial
Create a free account
Platforms
Finish chapter 4 in chemistry
Write three titles for the video
Look over the weekly plan
dentist tomorrow at 15:00
coffee 85 TL
video idea: my desk setup
Write something
This is only an example. Nothing you write here is saved.
Text, lists, tables, pictures and files on one page. Press / to add any of them.
Turn your lesson notes into cards. The ones you miss come back sooner.
Start from a template
{n} filled templates for school, work, content, money and home. Preview first, then add.
Voice notes
Mark a moment while recording and return to that second later.
Notes from a video
Write next to the minute you are watching. Press it and the video goes there.
Time machine
Look at an older version and bring back a single paragraph.
Plan my day
Tasks and calendar turn into a schedule you can edit.
Your notes stay with you.
Pages are saved on your device first. Leave them there, or connect your Google Drive and every device you sign in on has the same pages. We do not offer storage of our own.
A page you share is the one exception: its text is kept on our server so others can open it, and it is erased when you stop sharing.
The small model in Papyric
Download it once (1.3 GB). It handles simple jobs on your own computer, without internet, a key or a subscription.
Connect your own assistant
Papyric comes with a small model that runs on your computer. If you already use Claude or ChatGPT, you can let that read your notes too. Both are optional.
The assistant you already use
Reading is instant. Changes follow the approval settings you choose in Papyric.
You use your own account there. Any fee that service charges is separate and not included in Papyric.
These connections work in the computer app.
Try it for 14 days, then pay once.
The number of places left could not be loaded.
On your computer and in the browser
The browser version is open now. The computer app will be listed here as each platform is ready.
Write it as it comes to you.
Lesson notes, video ideas and the weekly plan in one notebook. Keep it on your device, or sync it with your own Google Drive.
Try the example
14 days free, then 199 TL once. No subscription.
Free for life for the first 1,000 people.
What goes on the first line?
No exam or deadline is coming up.
days
Pin a page and it will appear here.
Add the Habits template and it will appear here.
The list was left unchanged.
Pages are saved on your device first. Leave them there, or connect a cloud you already have, and every device that uses it has the same pages. We do not offer storage of our own.
Your devices write to your own cloud. Papyric only sees your account.
Your own cloud
iCloud Drive, Dropbox and OneDrive work in the computer app. Google Drive and your own Supabase also work in the browser.
The browser version has the same pages, tables and sharing, and syncs with Google Drive or your own Supabase. The assistant, calendar connections and links to other AI apps need the computer app, because they run on the computer itself.
You keep working. Everything is on your device first, and goes to your cloud when the connection returns.
Can Papyric see the rest of my cloud?
No. It works only with the files it created itself, in its own folder.
Your pages stay on your device and in your cloud. You can also export everything as Markdown, web pages or spreadsheets.
Notes are saved on your device and, if you choose it, in your own cloud: iCloud Drive, Google Drive, Dropbox, OneDrive or your own Supabase project. They do not pass through our server and we cannot read them. The one exception is a page you choose to share.
If you sign in with Google, we receive your name, email and picture. If you connect Google Drive, the app can only reach the files it created itself. That permission stays on your device and is never sent to us. You can remove it any time in your Google account.
Delete your account in Settings, Account. Your record and anything you shared are erased from our server. The notes on your device and in your cloud stay with you.
Lesson notes, video ideas and the weekly plan in one notebook. Keep it on your device, or sync it through your own cloud.
Closes the account and removes shared pages. Files in your cloud stay yours.
Your membership and shared pages are erased, and this device forgets your notes. What is in your own cloud stays there. Type your email to confirm.
Opening scene
Dot appears in a different paper scene each time you open Papyric.
A synced folder
In the folder named Papyric. That cloud’s own app carries the files between your computers.
Papyric could not write to that folder. Check that the cloud app is open and has permission, then try again.
They are always on this device. Connect a cloud you already use, and your other devices have the same pages.
Computer, phone and browser
Not available in this version yet
In the computer app
Ready on this computer
Not installed on this computer
Another synced folder
Any folder that a cloud app keeps in sync.
That did not work. Check your connection and try again.
Not accepted
Newest
Most liked
Sent by you
Every template is reviewed before it appears here.
Community templates could not be loaded.
You have not sent a template yet. Open one of your templates and choose Send to the community.
There are no community templates yet.
Likes
Show more
Report this template?
Tell us what is wrong. Reported templates are reviewed again.
Report
Remove from the community?
Nobody can add it after this. Copies people already added stay with them.
{n} person added this|{n} people added this
Like
Reported
Remove from the community
Sent. It appears in the community after review.
You already have three templates in review. Please wait for one of them.
You have reached the limit of 30 templates.
What is it for?
Name shown to everyone
The text of this template is stored on our server and everyone can see it. People, comments, attachments and contact details are left out. Please check the preview before sending.
This template is too large for the community. Remove some pages and try again.
Sending
Send for review
Send to the community
Community
The Mac version needs macOS 14 and an Apple silicon chip (M1 or later). It is not yet verified by Apple, so macOS blocks the first launch. To allow it, open System Settings, Privacy & Security, and choose Open Anyway.
Follow on GitHub
Papyric is being prepared for release. Each version will open here when it is ready.
{x} (you)
Invite someone
Download the speech model?
Recording and listening work without it. Only turning speech into text needs this model. It is {x} GB, is downloaded once and then runs on this computer without internet.
The model could not be downloaded. Check your connection and try again.
No speech was found in this recording.
This recording could not be turned into text. Try again.
Writing {n}%
Downloading {n}%
Turn into text
Nothing to download. You can record and listen right away.
Person
Together
The same pages on your phone and tablet. Voice notes and reminders work there too.
You can change the place later. Your pages move with you.
Works
Does not work
You can use these
Computer
iPhone and iPad
Browser
Recording and reading work everywhere, whichever row you choose.
Book the school hall
Design the poster
Buy cups and napkins
Write the thank-you note
Work on the same page, each with your own cloud.
Invite people by email or with a link. Choose who can read, comment or edit, and give each task to someone.
School fair
Only the text of a shared page is kept on our server, so everyone can open it. Stop sharing and it is erased.
The model did not want to answer this. Try asking it another way.
The model on this device does not know this language yet.
Added to “{x}”
Saved as a page
Your voice could not be turned into text. Try again.
Explain this board in a few sentences
Turn this board into a task list
What stands out in this list?
What is due soon here?
Add a new row to this list
Pull out the tasks on this page
Ask me questions about this page
Make it narrow
Make it wide
Turn on Apple Intelligence
Open Settings on your device, choose Apple Intelligence & Siri and turn it on. The assistant then works here, on the device itself.
Your device is still getting ready
Apple Intelligence is downloading its model. The assistant will work here when it finishes.
This device has no language model of its own. On a computer the assistant runs on the computer itself, so your notes are never sent anywhere.
Add to this page
Save as a page
Finish speaking
Speak
Assigned to you
Write a note, a task or a date
Make reading comfortable first, then pick a paper. The whole app follows it.
Easy on the eyes
Very large
Plain view
Hides drawings, paper texture and lines. Only your writing stays.
Soft contrast
Text is a little lighter against the paper, but still easy to read.
Warm light
Turns the screen slightly yellow. In the evening means between 7 PM and 7 AM.
In the evening
Always
Turn speech into text
Your system can do this. It fetches a small language file the first time.
Your system can do this in your language. Nothing to download.
Better transcription
Recognizes about 100 languages and adds punctuation. The sound never leaves this computer.
Optional. Adds punctuation, recognizes the language by itself and makes fewer mistakes.
Recording works without this. Download it only if you want your recordings written out as text. The sound never leaves this computer.
On devices with Apple Intelligence it runs on the device itself. What you ask and what you wrote never leave it.
Personal life
Step {a} of {b}
Welcome to Papyric
Five short steps. You can change every answer later.
What should we call you?
What will you write here?
A ready page is prepared for each one you pick.
Pick iCloud Drive on the page that opens, then press Open
Another folder in Files
OneDrive and similar apps appear here if they are installed and allow folders.
The assistant works on this device
Would you like an assistant?
It uses the language model that comes with your device. Nothing to download, and your notes stay here.
It needs Apple Intelligence. Turn it on in the settings of your device whenever you like.
It reads your notes only when you ask, and asks you before big changes. Papyric works fine without it too.
I already use ChatGPT or Claude
Let them read and write your notes, with your approval.
Do you have notes somewhere else?
Bring them now or later from settings. The originals stay where they are.
From Notion, Obsidian or Bear
Choose the zip you exported. Pages, tables, images and links come along.
Start with a new notebook
The pages you picked are waiting inside.
A short page shows you around.
Writes, moves and deletes
Reads and leaves notes
Only reads
People you worked with
They do not need the same cloud as you. While a page is shared, its text is kept on our server; stop sharing and it is erased.
A new shared page
Open to anyone with the link
Write, comment and hand out tasks on the same page.
Your tasks, new comments and shared pages.
Share something
Invite someone to a page
Enter their email and choose whether they can read, comment or edit.
Write on it together
Changes from both sides are merged. You see who is on the page.
Give a task to someone
Add a Person column to a database. The task appears on that person’s home page.
Start working together
It does not matter which cloud each person uses, or whether they use one at all. Only the text of shared pages is kept on our server, and it is erased when sharing stops.
Writing and recording work everywhere, whichever row you choose.
The model on this device could not answer. Try again in a moment.
A project board in Papyric
A page for everything on your mind.
Take notes, plan and study in one notebook. It lives on your device and syncs through your own cloud.
See how it works
chemistry homework on Friday
Write one line. It finds its own place.
Papyric reads the day, the hour and the amount while you type. No menus, no forms.
Tasks
Water the plants
A letter to my future self
Try your own line. Nothing you write here is saved.
Shopping
A page takes any shape.
Press / on an empty line and pick what you need. Text, lists, tables, pictures, sound and files sit side by side.
Mum is coming, be ready by ten.
Blocks
Record the opening
Pick the music
Write the script
Choose a topic
One plan, three ways to see it.
Move a job on the board and the table and the calendar follow. Press a job to move it on.
Mitochondrion
The part of a cell that produces energy
Capital of Australia
Derivative of x²
Lesson notes become cards.
The ones you miss come back sooner.
Press to turn
Missed it
The exam is at three tomorrow. I will go over derivatives tonight and sleep early.
Speak. It writes.
Record right away, nothing to download. If you want the words too, the speech model runs on your own computer.
Monday
We could go to the seaside.
Wednesday
We could go to the seaside. Two nights, the small hotel by the harbour.
Two nights, the small hotel by the harbour. The bus leaves at 08:30.
Nothing you wrote is lost.
Slide back to an older version and bring back a single paragraph.
Weekend trip
Bring this back
What a derivative means
The chain rule
Exam question
Take notes beside the video.
Each note remembers its minute. Press it and the video goes there.
Device
An assistant that asks before it acts.
I will add one line to “Sunday breakfast”. Shall I?
Allow
Don’t allow
No subscription, now or later.
Full version
Small, quick, on every screen you use.
Written in Rust, so it opens fast and leaves memory for your other apps.
Start with an empty page.
A calm notebook that lives with you, not with us.
Try it for 14 days, then 199 TL a year.
The first 1000 people get a year free.
One plan with every feature. There is no other package.
One year free
Every feature, no limit on pages, for a whole year.
Follow us on GitHub
Open your account when the app is out
Open your account
For everyone else
a year
Try everything for 14 days first. Pay only if you want to stay.
Storing your notes
Your notes are on your device and in your own cloud. We rent no storage for them, so there is none to charge you for.
Running the assistant
The small model works on your computer. If you connect another AI app, you use the account you already have there.
Turning speech into text
This also happens on your computer. There is no fee per minute and no monthly limit.
A more expensive plan
There isn’t one. No feature is kept back, so you never have to compare packages.
Why is it so cheap?
Because we don’t pay for the expensive parts. Press a line on the receipt to see why.
One year, one person
Our server and the work on Papyric
Total for a year
About 17 TL a month.
We liked having everything in one notebook. We did not like that it sat on someone else’s server, opened slowly, and charged extra for an assistant next to it.
See the price
Get your ticket
Why so cheap?
14 days free, then 199 TL a year.
A free year for the first 1,000 people.
The first 1,000 people use Papyric free for a year.
Your year has ended.
You are one of the first 1,000 members. Free until {d}.
Your year runs until {d}.
One price: {p} a year.
One plan with every feature. Try it for 14 days first.
One plan with every feature. The first 1000 people get a year free.
Every feature
No limit on pages
All your devices
A year of updates
How the 14 days work
Day 1
Write your name and email, then type the code we send. We don’t ask for a card or a phone number.
14 days
Everything is open. Write, plan and connect your cloud as if you had already paid.
Day 15
Pay {p} and carry on for a year. If you don’t, nothing is charged and your pages stay yours.
There is no free version.
After the 14 days there is one way to go on, and it is the full app. We would rather ask a small price than show you ads.
That is {p} a month.
Is there a free version?
No. You can try everything for 14 days, without a card. After that Papyric is {p} a year.
What do I need to sign up?
Your name and an email address. We send a code to confirm it. We don’t ask for your phone number.
14 days free, then {p} a year.
The whole app, {p} a year.
Every feature is included. Try it for 14 days first.
Every feature is included. The first 1000 people get a year free.
Team of five
One workspace, five accounts, the same features. That is {p} per person.
Locked features
There are none. One person and a team of five get exactly the same app.
Because we don’t pay for the expensive parts either. This is what a year costs.
Around {d}
The phone apps come a little later because the App Store and Google Play review every app before it goes out. The dates are our estimate.
Take my place
1,000 places
For the first 1,000 people. Every feature, no limit on pages.
Opens around {d}
You are number {n}. Your free year lasts until {d}.
Your year lasts until {d}.
Your trial lasts until {d}.
Your name and email. No card, no phone number.
Open an account
Open Papyric
Download for {x}
Pay for the year
Pay {p}
You pay after the 14 days, only if you want to stay.
Five accounts
Per person
First 1,000 people
Free year
One person
To pay today
Try it for 14 days first. No card needed.
Try it for 14 days
{p} per person, one workspace.
Choose
Pricing
No ads, no selling of data, no tracking cookies.
Visits to this site
We count visits to see what works: which parts of the page you reach, which buttons you press, how long you stay, the site you came from, and your language and device type. We also check whether the visitor moves like a person or a bot. We do not store your name, email or IP address with it, and it is erased after 90 days. If your browser sends a Do Not Track or Global Privacy Control signal, nothing is recorded.
Where thoughts become pages.
Runs on this computer. While it answers, the computer can slow down and get warm.
The computer is low on free memory. Close a few apps and try again.
Exam preparation
Topics, tests solved and mistakes for a big exam.
Write the exam date and the number of days left here.
Topics
Reviewed
Questions solved
Review date
Functions
Motion
Poetry
Practice tests
Correct
Wrong
Net
Test {n}
My mistakes
Topic, why it was wrong, the right way
Group project
Who does what, until when, and the shared sources.
Choose the topic
Collect sources
Write the first part
Prepare the slides
Rehearse together
Important and urgent
Four boxes that show what to do first.
Do it now.
Important, not urgent
Give it a date.
Urgent, not important
Ask someone or keep it short.
Neither
Leave it.
Business plan
Customer, problem, price and first steps on one page.
The idea in one sentence
Who is it for?
Which problem does it solve?
Why us?
How it earns money
Costs
Once
Monthly
Domain name
Advertising
First month
Talk to ten possible customers
Make the smallest version
Sell it to one person
Daily check-in
Yesterday, today and what is in the way.
Yesterday
In the way
Example person
Finished the draft
Collect comments
Another person
Fixed two bugs
Test the new version
Waiting for access
Problem report
What happened, what it affected and how to prevent it.
What happened
What it affected
Why it happened
So it does not happen again
Look for the cause, not for someone to blame.
Launch plan
Everything before, on and after launch day.
Phase
Before
Launch day
Write the announcement
Prepare the images
Test the link
Publish and answer comments
Thank the first users
Write what you learned
Brand guide
Name, tone, colours and what never to do.
In one sentence
We are
We are not
How we speak
Short sentences
No difficult words
Colours and fonts
Logo
Leave space around it
Never stretch it
Newsletter issue
Subject, opening, three pieces and a closing.
Subject line
Opening
Main story
Three short things
Before sending
Read it aloud once
Click every link
Send a test to yourself
Thirty day challenge
One small thing every day, thirty boxes to tick.
My challenge
Write it so that it takes ten minutes or less.
Why I want this
Days
Day {n}
After thirty days
Clear your head
Write everything down, then sort it into three.
Everything on my mind
Do it today
Plan it
Let it go
Pick only one thing for today.
People I care about
When you last talked and what to ask next time.
Last talked
Friend
Ask about
The new job
Health check
Income and expenses
The simplest version: what came in, what went out.
Expense
Bills
Invoices
What you sent, what was paid and what is late.
Sent
Late
Invoice 001
Invoice 002
Invoice 003
Shared expenses
Who paid for what at home or on a trip.
Who paid
Me
Friend one
Friend two
Mood diary
How you felt, how much energy you had and why.
Mood
Great
So-so
Hard
Energy
What affected it
A long walk
Saw friends
Slept badly
Finished a task
Too much screen
Running plan
Eight weeks from short runs to five kilometres.
Easy run
Intervals
Long run
Rest
How it felt
Week {n}
Weekly groceries
One list by aisle, ready to tick in the shop.
Fruit and vegetables
Tomatoes
Potatoes
Apples
Dairy and eggs
Milk
Eggs
Cheese
Pantry
Pasta
Rice
Cleaning
Dish soap
Paper towels
Untick everything on Sunday and start again.
Home renovation
Rooms, craftsmen, quotes and spending.
Quote received
Living room
Paint the walls
Change the taps
New cupboards
Pet care
Vaccines, food, vet visits and costs.
Vaccine
Vet
Grooming
Yearly vaccine
Dry food, 10 kg
General check
Ask about the weight
Weekend in a city
Two full days, hour by hour, with a small budget.
Leave one empty hour a day. The best places are found by accident.
Day one
Morning: a walk through the old town
Noon: something local to eat
Afternoon: a museum or a market
Evening: a view of the city
Day two
Morning: breakfast somewhere small
Noon: a park or the seaside
Afternoon: gifts
Evening: way back
Visa application
Documents, appointment and what is still missing.
Date, address and reference number
Passport valid for six more months
Two recent photos
Bank statement
Travel insurance
Hotel and ticket bookings
Letter from school or work
Fees
Rules change. Check the official page of the consulate before you go.
Book club
Meetings, the book of the month and what to talk about.
Suggested
Meeting
Suggested by
Questions to discuss
First book
Which character stayed with you?
Second book
Songs to learn
Pieces you practise, their level and how far you are.
Want to learn
Practising
Can play
Artist
Level
Easy
Example song
A harder one
Done.
It got stuck and could not finish. Say what you want in one short sentence and try again.
Find spelling mistakes on this page
What is missing on this page?
Other ideas
Writes down what you say in the language of the app and adds punctuation. The sound never leaves this computer.
Optional. Adds punctuation and makes fewer mistakes.
Searches the web and reads pages
Your files in Dropbox
Your highlights and saved articles
Your runs, rides and workouts
Search and competitor data
Tasks and habits
Search and read your Notion pages
Tasks and documents
Meetings people book with you
Your meeting notes
Your meeting recordings and summaries
Customer conversations
Presentations from a few sentences
Hand-drawn diagrams
Diagrams and flowcharts
Sites and their content
Your site and its content
Up-to-date library documentation
Microsoft documentation
Cloudflare documentation
Projects and deployments
Databases and projects
Postgres databases
Sites and deployments
Copy this into the MCP settings of any other app.
Off. Only the people you add can open it.
While a page is shared, its text is kept on our server. Stop sharing and it is erased.
Make a birthday poster in Canva that says:
Find my latest designs in Canva
What is left for today in {x}?
Which issues are assigned to me in {x}?
Search {x} for:
Use {x} to look up:
What is due this week?
Which three tasks should I do first?
What do I have tomorrow?
Find where I mentioned:
Summarize the page “{x}”
Make a shopping list with:
Make a simple income and expense table
Add a task:
Make a packing list for a three day trip
Make a weekly study plan for:
Write a short birthday message for:
Write a polite email about:
Draw a mind map about:
Explain this simply:
Give me five ideas for:
Rewrite this more clearly:
What can you do with {x}?
Membership and prices
Opens the pricing page in your browser.
Papyric does not send email itself. It opens a ready draft in the app you pick here, and you send it.
Added under every draft. For example your name and phone number.
Where it is used
Send a page
Open a page, press the three dots and choose Send by email.
Press the share button on a page, add the person and send the invitation.
A draft from Papyric
This is what a page or an invitation looks like as an email.
Open a sample draft
Invite someone to a page. They sign in to Papyric with the email you invited.
Share a page
Choose who can read it, comment on it or edit it.
Choose a page
While it answers, the computer can slow down and get warm.
Saved chats: {n}
No saved chats
They are kept with your notes.
Delete all chats?
Your pages are not affected. This cannot be undone.
Delete all
Use the assistant you already have
Claude or ChatGPT can work with your notes. It is stronger than the built-in model and does not tire this computer.
Built-in assistant
Try it
Ask this in the connected app
What are my open tasks in Papyric?
More options
A database of your own on supabase.com. For developers.
Looked in {app}
Made in {app}
Worked in {app}
{app} is still working on it. It will be in your {app} account when it is ready.
It’s ready! Open it in {app} and change anything you like.
I also made the page “{x}” for you.
Open in {app}
I didn’t hear anything. Check your microphone and try again.
Writing it down…
I hear you
I can’t hear anything. Check your microphone.
Listening, go ahead
{app} is preparing it…
See all {n}
Discover
More like this
{n} ready pages. Look inside, then add the one you like to your notebook.
Look inside
Support
Something not working, or an idea you want to share? Write it on our GitHub page. Please leave personal details out, because everyone can read it.
Write to us on GitHub
Deleting your account
Open Settings, Account, then choose to delete your account. Your record and anything you shared are erased from our server.
Where your notes are
On your device and in the cloud you chose. We have no copy, so we cannot restore a deleted note. Check the trash and the backups in Settings first.
`,le=`modulepreload`,ue=function(e,t){return new URL(e,t).href},de={},fe={},pe=function(e){return e.pathname.endsWith(`.css`)},me=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},C=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ue(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=pe(i);return me(de,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?fe[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:le,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete fe[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(fe[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},he=[{id:`en`,name:`English`,bn:`en`},{id:`tr`,name:`Türkçe`,bn:`tr`},{id:`ar`,name:`العربية`,bn:`ar`,rtl:!0},{id:`de`,name:`Deutsch`,bn:`de`},{id:`es`,name:`Español`,bn:`es`},{id:`fa`,name:`فارسی`,bn:`fa`,rtl:!0},{id:`fr`,name:`Français`,bn:`fr`},{id:`he`,name:`עברית`,bn:`he`,rtl:!0},{id:`hr`,name:`Hrvatski`,bn:`hr`},{id:`is`,name:`Íslenska`,bn:`is`},{id:`it`,name:`Italiano`,bn:`it`},{id:`ja`,name:`日本語`,bn:`ja`},{id:`ko`,name:`한국어`,bn:`ko`},{id:`nl`,name:`Nederlands`,bn:`nl`},{id:`nb`,name:`Norsk`,bn:`no`},{id:`pl`,name:`Polski`,bn:`pl`},{id:`pt`,name:`Português`,bn:`pt`},{id:`ru`,name:`Русский`,bn:`ru`},{id:`sk`,name:`Slovenčina`,bn:`sk`},{id:`uk`,name:`Українська`,bn:`uk`},{id:`uz`,name:`Oʻzbekcha`,bn:`uz`},{id:`vi`,name:`Tiếng Việt`,bn:`vi`},{id:`zh`,name:`简体中文`,bn:`zh`},{id:`zh-TW`,name:`繁體中文`,bn:`zhTW`}],ge=Object.assign({"../i18n/ar.txt":()=>C(()=>import(`./ar-D8eg1_7k.js`).then(e=>e.default),[],import.meta.url),"../i18n/de.txt":()=>C(()=>import(`./de-C8OM9ipr.js`).then(e=>e.default),[],import.meta.url),"../i18n/es.txt":()=>C(()=>import(`./es-BT-7wt63.js`).then(e=>e.default),[],import.meta.url),"../i18n/fa.txt":()=>C(()=>import(`./fa-DnQHNyf7.js`).then(e=>e.default),[],import.meta.url),"../i18n/fr.txt":()=>C(()=>import(`./fr-BnaTMFN7.js`).then(e=>e.default),[],import.meta.url),"../i18n/he.txt":()=>C(()=>import(`./he-2sBwDvku.js`).then(e=>e.default),[],import.meta.url),"../i18n/hr.txt":()=>C(()=>import(`./hr-BKQqQ3t8.js`).then(e=>e.default),[],import.meta.url),"../i18n/is.txt":()=>C(()=>import(`./is-Bcndr_rK.js`).then(e=>e.default),[],import.meta.url),"../i18n/it.txt":()=>C(()=>import(`./it-DGc-GsHX.js`).then(e=>e.default),[],import.meta.url),"../i18n/ja.txt":()=>C(()=>import(`./ja-CqE5-hFJ.js`).then(e=>e.default),[],import.meta.url),"../i18n/keys.txt":()=>C(()=>Promise.resolve().then(()=>se).then(e=>e.default),void 0,import.meta.url),"../i18n/ko.txt":()=>C(()=>import(`./ko-DbbU42XN.js`).then(e=>e.default),[],import.meta.url),"../i18n/nb.txt":()=>C(()=>import(`./nb-CVQ-MCnu.js`).then(e=>e.default),[],import.meta.url),"../i18n/nl.txt":()=>C(()=>import(`./nl-gEpG81-i.js`).then(e=>e.default),[],import.meta.url),"../i18n/pl.txt":()=>C(()=>import(`./pl-BKSvZdkY.js`).then(e=>e.default),[],import.meta.url),"../i18n/pt.txt":()=>C(()=>import(`./pt-Bq2KYnbu.js`).then(e=>e.default),[],import.meta.url),"../i18n/ru.txt":()=>C(()=>import(`./ru-DOu4kRu-.js`).then(e=>e.default),[],import.meta.url),"../i18n/sk.txt":()=>C(()=>import(`./sk-B_KPQT6P.js`).then(e=>e.default),[],import.meta.url),"../i18n/tr.txt":()=>C(()=>import(`./tr-DKLLxitL.js`).then(e=>e.default),[],import.meta.url),"../i18n/uk.txt":()=>C(()=>import(`./uk-avgazVTb.js`).then(e=>e.default),[],import.meta.url),"../i18n/uz.txt":()=>C(()=>import(`./uz-BKHv15qs.js`).then(e=>e.default),[],import.meta.url),"../i18n/vi.txt":()=>C(()=>import(`./vi-CWF69Vfs.js`).then(e=>e.default),[],import.meta.url),"../i18n/zh-TW.txt":()=>C(()=>import(`./zh-TW-Cuk12qfG.js`).then(e=>e.default),[],import.meta.url),"../i18n/zh.txt":()=>C(()=>import(`./zh-CKO2p2zf.js`).then(e=>e.default),[],import.meta.url)}),_e=he.filter(e=>e.id===`en`||`../i18n/${e.id}.txt`in ge),ve=e=>e.replace(/\r/g,``).replace(/\n+$/,``).split(`
`),ye=new Map,be=`en`,xe=oe(()=>({lang:`en`,v:0}));function Se(){for(let e of navigator.languages){let t=/^zh-(tw|hk|hant)/i.test(e)?`zh-TW`:/^(no|nn)/i.test(e)?`nb`:e.slice(0,2).toLowerCase();if(_e.some(e=>e.id===t))return t}return`en`}async function Ce(e){let t=_e.find(t=>t.id===e)||_e[0],n=new Map;if(t.id!==`en`){let e=ge[`../i18n/${t.id}.txt`];if(e){let t=ve(await e());ve(ce).forEach((e,r)=>{t[r]&&n.set(e,t[r])})}}(await C(()=>import(`./locales-CLg29_63.js`),[],import.meta.url))[t.bn],ye=n,be=t.id,T={},document.documentElement.lang=t.id,document.documentElement.dir=t.rtl?`rtl`:`ltr`,xe.setState(e=>({lang:t.id,v:e.v+1}))}var we=[`zero`,`one`,`two`,`few`,`many`,`other`],Te=(e,t,n)=>{let r=e.split(`|`);if(r.length<2)return e;let i=Ee(`p`+n,()=>{let e=new Intl.PluralRules(n),t=e.resolvedOptions().pluralCategories;return{p:e,c:we.filter(e=>t.includes(e))}});return r[Math.min(i.c.indexOf(i.p.select(t)),r.length-1)]},w=(e,t)=>{let n=ye.get(e)??e;return typeof t?.n==`number`&&(n=Te(n,t.n,ye.has(e)?be:`en`)),t?n.replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``)):n},T={},Ee=(e,t)=>T[e]??=t(),et=(e,t)=>Ee(`d`+JSON.stringify(t),()=>new Intl.DateTimeFormat(be,t)).format(e),tt=e=>e.charAt(0).toLocaleUpperCase(be)+e.slice(1),nt=()=>{let e=new Date;return new Date(e.getFullYear(),e.getMonth(),e.getDate())};function rt(e){let t=Math.round((+new Date(e.getFullYear(),e.getMonth(),e.getDate())-nt())/864e5);return Math.abs(t)<=1?tt(Ee(`rd`,()=>new Intl.RelativeTimeFormat(be,{numeric:`auto`})).format(t,`day`)):t>1&&t<7?tt(et(e,{weekday:`long`})):et(e,e.getFullYear()===new Date().getFullYear()?{day:`numeric`,month:`short`}:{day:`numeric`,month:`short`,year:`numeric`})}var E=(...e)=>e.filter(Boolean).join(` `),it=e=>String(e).padStart(2,`0`),at=e=>`${e.getFullYear()}-${it(e.getMonth()+1)}-${it(e.getDate())}`,ot=e=>{if(!e)return null;let t=/^(\d{4})-(\d\d)-(\d\d)(?:T(\d\d):(\d\d))?/.exec(e);if(!t)return null;let n=new Date(+t[1],t[2]-1,+t[3],+(t[4]||0),+(t[5]||0));return isNaN(+n)?null:n},st=(e,t)=>new Date(e.getFullYear(),e.getMonth(),e.getDate()+t,e.getHours(),e.getMinutes()),ct=(e,t)=>t.some(t=>e instanceof t),lt,ut,dt=new WeakMap,ft=new WeakMap,pt=new WeakMap;function mt(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(vt(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return pt.set(t,e),t}function ht(e){if(dt.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});dt.set(e,t)}var gt={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return dt.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return vt(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function _t(e){gt=e(gt)}function vt(e){if(e instanceof IDBRequest)return mt(e);if(ft.has(e))return ft.get(e);let t=typeof e==`function`?function(e){return(ut||=[`advance`,`continue`,`continuePrimaryKey`].map(e=>IDBCursor.prototype[e])).includes(e)?function(...t){return e.apply(yt(this),t),vt(this.request)}:function(...t){return vt(e.apply(yt(this),t))}}(e):(e instanceof IDBTransaction&&ht(e),ct(e,lt||=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])?new Proxy(e,gt):e);return Object.is(t,e)||(ft.set(e,t),pt.set(t,e)),t}var yt=e=>pt.get(e),bt=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],xt=[`put`,`add`,`delete`,`clear`],St={};function Ct(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(St[t])return St[t];let n=t.replace(/FromIndex$/,``),r=t!==n,i=xt.includes(n);return!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||bt.includes(n))?void 0:St[t]=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]}}_t(e=>({...e,get:(t,n,r)=>Ct(t,n)||e.get(t,n,r),has:(t,n)=>!!Ct(t,n)||e.has(t,n)}));var wt=[`advance`,`continue`,`continuePrimaryKey`],Tt={},Et=new WeakMap,en=new WeakMap,tn={get(e,t){if(!wt.includes(t))return e[t];let n=Tt[t];return n||=Tt[t]=function(...e){Et.set(this,en.get(this)[t](...e))}}};async function*nn(...e){let t=this;if(t instanceof IDBCursor||(t=await t.openCursor(...e)),!t)return;t=t;let n=new Proxy(t,tn);for(en.set(n,t),pt.set(n,yt(t));t;)yield n,t=await(Et.get(n)||t.continue()),Et.delete(n)}function rn(e,t){return t===Symbol.asyncIterator&&ct(e,[IDBIndex,IDBObjectStore,IDBCursor])||t===`iterate`&&ct(e,[IDBIndex,IDBObjectStore])}_t(e=>({...e,get(t,n,r){return rn(t,n)?nn:e.get(t,n,r)},has(t,n){return rn(t,n)||e.has(t,n)}}));var an=()=>{throw Error(`DB_CLOSED`)},on={get:e=>an().get(`files`,e),put:e=>an().put(`files`,e),del:e=>an().delete(`files`,e),async resend(){let e=an().transaction(`files`,`readwrite`);for(let t=await e.store.openCursor();t;t=await t.continue())t.update({...t.value,up:0});await e.done},pending:()=>an().getAllFromIndex(`files`,`up`,0)},sn={soft:[`plain`,`smooth`],notebook:[`ruled`,`smooth`],night:[`plain`,`smooth`],cream:[`plain`,`tooth`],kraft:[`plain`,`fibre`],sketch:[`plain`,`tooth`],rice:[`plain`,`fibre`],blueprint:[`grid`,`smooth`],board:[`plain`,`tooth`],mist:[`square`,`smooth`],sage:[`dot`,`smooth`],rose:[`plain`,`smooth`],lilac:[`dot`,`smooth`],white:[`plain`,`smooth`]},cn=[`night`,`blueprint`,`board`],ln={id:`settings`,name:``,avatar:``,lang:``,theme:`system`,paper:`soft`,ink:`auto`,lines:`auto`,tex:`auto`,face:`own`,motion:!0,opening:!0,buddy:!0,textSize:`m`,covers:!0,weekStart:1,peek:`side`,start:`today`,inbox:``,notify:{reminders:!0,daily:!1,dailyAt:`09:00`,shares:!0,comments:!0},mail:{app:`system`,signature:``},workspace:{name:``,icon:``},ai:{provider:``,model:``,readNotes:!0,instructions:``,ask:`big`,askApps:`all`},warm:`off`,soft:!1,plain:!1,tint:``,leading:`m`,measure:`m`,tight:!1,clock:`auto`,spell:!0,count:!1,autoBackup:!0,daily:{on:!0,parent:``,template:``},hide:[],keys:{},newPage:{font:`sans`,small:!1,wide:!1},onboarded:!1},un={get:(e,t)=>{try{return JSON.parse(localStorage.getItem(`notes.`+e)??`null`)??t}catch{return t}},set:(e,t)=>localStorage.setItem(`notes.`+e,JSON.stringify(t))},dn=globalThis.matchMedia?.(`(max-width: 700px)`)??{matches:!1},fn=oe(()=>({user:null,ready:!1,pages:{},comments:{},chats:{},settings:{...ln,...un.get(`look`,{})},sync:{state:`idle`,pending:0,last:0},route:{name:`home`},back:[],fwd:[],peek:null,tabs:[{id:`first`,route:{name:`home`},back:[],fwd:[]}],tab:`first`,beside:null,hand:`a`,panel:null,modal:null,sidebar:!dn.matches&&un.get(`sidebar`,!0),focus:!1,open:un.get(`open`,{}),aiSeed:null}));fn.setState;var pn=fn.getState,mn={remote:new Set,dirty:new Set,flush:new Set};Promise.resolve();var hn=e=>e.tabs.map(t=>t.id===e.tab?{...t,route:e.route,back:e.back,fwd:e.fwd}:t);fn.subscribe((e,t)=>{e.user&&e.ready&&(e.tabs!==t.tabs||e.tab!==t.tab||e.route!==t.route)&&un.set(`tabs.`+e.user.id,{tabs:hn(e).map(e=>e.route.name===`page`?{name:`page`,id:e.route.id}:e.route),at:e.tabs.findIndex(t=>t.id===e.tab)})}),dn.addEventListener?.(`change`,()=>fn.setState({sidebar:!dn.matches&&un.get(`sidebar`,!0)}));var gn=(e,t,n,r,i,a,o,s,c)=>Array.from({length:e},(l,u)=>{let d=(u+.6)/e,f=u%2?2:-1;return`M${(t+(r-t)*d-3).toFixed(1)} ${(n+(i-n)*d).toFixed(1)}L${(a+(s-a)*d+3).toFixed(1)} ${(o+(c-o)*d+f).toFixed(1)}`}).join(``),_n=e=>[...e.fill.map(([e,t])=>({d:t,fill:e})),...e.line.map(e=>({d:e}))],vn=[{fill:[[`b`,`M167 168C190 153 218 154 240 167C262 153 290 154 313 168L318 132C292 117 262 119 240 134C218 119 188 117 162 132Z`],[`a`,`M240 100C220 101 204 88 201 69C222 70 238 82 240 100ZM241 84C262 85 279 70 281 49C258 51 242 65 241 84Z`]],line:[`M167 168C190 153 218 154 240 167C262 153 290 154 313 168L318 132C292 117 262 119 240 134C218 119 188 117 162 132Z`,`M240 167C239 156 240 145 240 134C238 112 243 90 240 58`,`M240 100C220 101 204 88 201 69C222 70 238 82 240 100ZM240 100C230 88 219 79 210 75`,`M241 84C262 85 279 70 281 49C258 51 242 65 241 84ZM241 84C251 70 262 62 272 57`,`M180 141C194 136 208 137 223 143M182 152C196 147 210 148 224 154M258 142C272 136 286 136 301 141M257 153C271 147 285 147 299 152`]},{fill:[[`a`,`M196 108C196 148 207 169 237 169C267 169 278 148 278 108C262 116 212 116 196 108Z`],[`b`,`M228 92C214 78 240 68 226 48C246 56 260 76 246 92Z`]],line:[`M196 107C196 148 207 169 237 169C267 169 278 148 278 107`,`M196 107C198 97 276 97 278 107C276 117 198 117 196 107Z`,`M277 118C301 113 305 146 270 149`,`M224 90C211 77 236 67 223 51C214 40 228 32 224 22`,`M249 90C261 78 240 68 252 54C258 46 250 40 254 34`,`M172 172C200 181 274 181 302 171`]},{fill:[[`b`,`M240 70L204 134H276Z`],[`a`,`M172 132H308L280 164H202Z`]],line:[`M172 133C216 131 262 134 308 132L280 164C254 166 228 163 202 165Z`,`M205 132L240 69L276 132`,`M240 69C241 90 239 112 240 132`,`M240 69C239 60 241 52 240 42C250 44 258 47 266 51C258 55 250 57 241 59`],still:[`M150 172C166 163 180 163 194 171C210 179 226 179 240 171C256 163 270 163 286 171C300 178 316 178 330 170`,`M186 186C198 180 210 180 222 187M262 188C274 181 286 181 298 187`]},{fill:[[`a`,`M298 30L336 72L308 124L264 82Z`],[`b`,`M298 30L336 72L286 78Z`]],line:[`M298 30C312 44 324 58 336 72C327 90 318 107 308 124C293 111 278 96 264 82C276 65 287 48 298 30Z`,`M298 30C302 62 305 93 308 124M264 82C288 80 312 76 336 72`,`M308 124C300 152 274 128 252 144C230 160 214 140 192 154C182 160 176 166 170 171`,`M262 131L252 144L268 148M222 140L214 151L230 156`,`M160 172L166 156L174 172`]},{fill:[[`b`,`M292 28C264 32 250 56 258 80C266 104 296 110 316 94C294 92 280 78 279 60C278 46 283 36 292 28Z`]],line:[`M292 28C264 32 250 56 258 80C266 104 296 110 316 94C294 92 280 78 279 60C278 46 283 36 292 28Z`,`M190 172C212 140 236 108 257 78M214 172C234 144 252 120 272 98`,gn(6,190,172,257,78,214,172,272,98),`M206 52L206 62M201 57L211 57M336 48V56M332 52H340M178 92V98M175 95H181`,`M322 124C330 116 342 118 344 126C354 124 358 134 350 138H322C312 138 312 126 322 124Z`]},{fill:[[`b`,`M236 106L284 84L346 171H232Z`],[`a`,`M218 80C224 58 248 50 262 62L284 84C270 98 252 106 236 106Z`]],line:[`M178 171C180 160 228 160 230 171Z`,`M204 162C198 146 192 130 188 114C202 100 216 88 229 73`,`M218 80C224 58 248 50 262 62L284 84C270 98 252 106 236 106Z`,`M246 105C252 114 266 108 266 97`,`M268 168L282 158H336L326 169Z`,`M290 163H318`,`M300 122L306 130M280 126L283 135M318 116L326 122`]},{fill:[[`a`,`M128 172L206 70L240 112L264 84L350 172Z`],[`b`,`M206 70L184 99L198 106L208 96L219 106L229 98ZM206 42L232 50L206 60Z`]],line:[`M128 172C154 138 180 104 206 70C217 84 229 98 240 112C248 102 256 93 264 84C293 113 322 142 350 172`,`M184 99L198 107L208 96L219 107L230 99`,`M206 70V41C215 45 224 47 232 50C224 54 215 57 206 60`,`M226 172C248 158 208 150 222 134C230 124 216 118 212 110`,`M288 110C284 122 292 134 302 144M160 150L166 142`]},{fill:[[`a`,`M190 106C208 86 238 82 256 98C268 84 288 84 298 94L313 98L298 103C292 128 262 141 232 133C212 128 200 120 164 126C174 116 184 113 190 106Z`],[`b`,`M290 118L330 111L335 139L295 146Z`]],line:[`M256 98C268 84 288 84 298 94L313 98L298 103C292 128 262 141 232 133C212 128 200 120 164 126C174 116 184 113 190 106C202 94 212 90 224 89`,`M222 110C210 80 222 52 246 34C256 58 262 82 252 110`,`M232 98C230 84 234 70 242 58M243 100C244 90 246 80 248 72`,`M285 93V94.500`,`M309 100C313 105 311 110 310 115`,`M290 118L330 111L335 139L295 146ZM290 118L314 130L330 111`,`M140 66C152 62 160 62 170 66M126 84C136 80 142 80 150 83`]},{fill:[[`b`,`M206 86C196 94 192 102 192 114V154C192 166 200 172 212 172H268C280 172 288 166 288 154V114C288 102 284 94 274 86Z`],[`a`,`M240 134C222 134 212 124 211 110C226 111 238 120 240 134ZM241 120C258 120 268 110 270 96C254 97 243 106 241 120Z`]],line:[`M206 86C196 94 192 102 192 114V154C192 166 200 172 212 172H268C280 172 288 166 288 154V114C288 102 284 94 274 86`,`M203 72C201 82 206 86 214 86H266C274 86 279 82 277 72C262 78 218 78 203 72ZM203 72C206 65 274 65 277 72`,`M240 172C238 154 242 138 240 118C240 90 246 60 238 34`,`M240 134C222 134 212 124 211 110C226 111 238 120 240 134Z`,`M241 120C258 120 268 110 270 96C254 97 243 106 241 120Z`,`M242 62C256 60 262 50 262 38C250 40 243 50 242 62ZM240 48C228 46 222 38 222 28C232 30 239 37 240 48Z`]},{fill:[[`b`,`M262 84a19 19 0 1 0 38 0a19 19 0 1 0 -38 0`],[`a`,`M176 136C200 112 222 120 240 134C262 114 284 118 304 130V160H176Z`]],line:[`M176 40C218 38 262 41 304 40C305 80 303 120 304 160H176C175 120 177 80 176 40Z`,`M176 136C200 112 222 120 240 134C262 114 284 118 304 130`,`M262 84C262 60 300 60 300 84C300 109 262 109 262 84Z`,`M240 40C241 80 239 120 240 160M176 100C218 98 262 101 304 100`,`M162 160H318V172H162Z`,`M196 66C202 60 208 60 212 65`]},{fill:[[`a`,`M192 172C176 160 186 144 216 142C250 138 294 142 300 156C303 166 294 172 282 172Z`],[`b`,`M204 142C194 130 212 117 238 117C264 116 286 124 282 134C279 141 262 142 250 142Z`]],line:[`M192 172C176 160 186 144 216 142C250 138 294 142 300 156C303 166 294 172 282 172Z`,`M208 142C190 130 212 117 238 117C264 116 286 124 282 134C279 141 268 141 262 141`,`M221 117C210 106 226 95 244 96C262 97 268 109 258 117`,`M243 96C242 84 246 72 244 58`,`M244 78C256 78 264 70 265 58C253 59 245 66 244 78ZM244 66C234 65 228 58 228 48C238 50 244 56 244 66Z`,`M212 155C222 151 232 150 242 151M228 126C236 123 244 123 252 124`]},{fill:[[`a`,`M190 100C172 82 192 58 214 62C218 38 254 34 264 54C286 46 306 68 292 88C304 106 278 124 260 116C244 130 214 126 208 112C198 116 192 108 190 100Z`]],line:[`M190 100C172 82 192 58 214 62C218 38 254 34 264 54C286 46 306 68 292 88C304 106 278 124 260 116C244 130 214 126 208 112C198 116 192 108 190 100Z`,`M230 172C238 152 236 132 238 96M250 172C244 156 245 142 246 128`,`M238 112C230 104 224 98 220 90M239 104C248 96 254 88 256 78`,`M292 172V152M330 172V152M284 152C302 150 320 153 338 152M286 140C302 138 320 141 336 140M290 152V130M332 152V130`,`M206 82C210 76 216 75 220 77M268 74C274 72 280 74 282 79`]},{fill:[[`b`,`M212 138L292 40L318 61L237 158Z`],[`a`,`M292 40L302 28C312 26 328 40 328 50L318 61Z`]],line:[`M212 138L292 40L318 61L237 158Z`,`M292 40L302 28C312 26 328 40 328 50L318 61`,`M212 138C209 149 206 158 202 169C214 167 226 163 237 158M206 158C209 159 211 162 212 165`,`M224 145L303 50`,`M202 169C184 178 180 150 164 156C148 162 156 178 140 176C124 174 128 158 112 162C100 165 98 172 86 172`]},{fill:[[`b`,`M184 172V112L240 64L296 112V172Z`],[`a`,`M168 124L240 60L312 124L300 130L240 80L180 130Z`]],line:[`M184 118V172M296 118V172`,`M168 124C192 102 216 82 240 60C264 82 288 102 312 124`,`M226 172V138C226 124 254 124 254 138V172M248 152V153.500`,`M274 90V62H290V105`,`M282 54C270 44 290 38 279 24C274 17 281 12 280 8`,`M264 124H282V142H264ZM273 124V142M264 133H282M198 124H216V142H198ZM207 124V142M198 133H216`]},{fill:[[`b`,`M168 146a27 27 0 1 0 54 0a27 27 0 1 0 -54 0`],[`a`,`M276 78H318L311 104H283Z`]],line:[`M168 146C168 110 222 110 222 146C222 181 168 181 168 146Z`,`M264 146C264 110 318 110 318 146C318 181 264 181 264 146Z`,`M195 146L225 104L274 102L291 146M225 104L238 146L274 102M195 146H238`,`M220 92L227 108M208 91C216 88 226 88 234 92`,`M274 102L268 80C262 74 256 76 252 80`,`M276 78H318L311 104H283ZM280 90H314`,`M288 78C286 66 290 58 288 48M304 78C306 68 302 62 306 54M288 48C280 44 282 34 289 36C296 32 299 44 288 48ZM306 54C300 50 302 42 307 43C314 41 315 51 306 54Z`]},{fill:[[`a`,`M240 24C204 24 190 52 196 78C201 98 222 112 228 126H252C258 112 279 98 284 78C290 52 276 24 240 24Z`],[`b`,`M240 24C222 40 222 92 234 126H246C258 92 258 40 240 24Z`]],line:[`M240 24C204 24 190 52 196 78C201 98 222 112 228 126H252C258 112 279 98 284 78C290 52 276 24 240 24Z`,`M240 24C222 40 222 92 234 126M240 24C258 40 258 92 246 126`,`M229 126L231 142M251 126L249 142`,`M227 142H253L250 160H230Z`,`M310 66C318 58 330 60 332 68C342 66 346 76 338 80H310C300 80 300 68 310 66ZM150 98C156 92 166 93 168 100C176 98 180 106 173 110H150C141 110 141 100 150 98Z`]},{fill:[[`b`,`M254 62L340 34V92Z`],[`a`,`M227 110H257L259 134H225ZM230 76H254L255 92H229Z`]],line:[`M221 172C224 139 227 107 230 75H254C257 107 260 139 263 172`,`M232 75V54H252V75M224 75H260`,`M227 54L242 38L257 54Z`,`M229 92H255M227 110H257M225 134H259`,`M262 57L330 36M262 67L330 88`,`M186 172C190 160 204 158 212 166M270 172C274 156 296 156 300 172M302 172C306 164 316 164 318 172`]},{fill:[[`a`,`M213 118C205 96 213 79 226 72L224 56L235 65H246L257 56L255 72C267 80 273 98 265 118Z`],[`b`,`M176 172V153H296V172ZM180 135V118H286V135Z`]],line:[`M176 172V153H296V172M190 153V172M186 153V135H308V153M294 135V153M180 135V118H286V135`,`M213 118C205 96 213 79 226 72L224 56L235 65H246L257 56L255 72C267 80 273 98 265 118`,`M264 115C288 120 298 102 288 90C284 85 278 90 282 95`,`M234 80V82.500M247 80V82.500M238 89C239 91 242 91 243 89`,`M222 84L208 80M222 88L207 89M259 84L273 80M259 88L274 89`]},{fill:[[`a`,`M192 118L282 60L294 80L204 136Z`],[`b`,`M318 34a13 13 0 1 0 26 0a13 13 0 1 0 -26 0`]],line:[`M192 118L282 60L294 80L204 136Z`,`M282 60L296 50L310 72L294 80M192 118L182 128L188 138L204 136M222 99L233 118`,`M240 114L208 172M240 114L272 172M240 114V172M222 146H258`,`M318 34C318 17 344 17 344 34C344 51 318 51 318 34Z`,`M206 48V58M201 53H211M250 28V36M246 32H254M166 74V80M163 77H169`]},{fill:[[`a`,`M170 104C172 62 206 40 240 40C274 40 308 62 310 104C298 94 284 94 275 104C264 94 250 94 240 104C230 94 216 94 205 104C196 94 182 94 170 104Z`],[`b`,`M240 40C214 58 206 82 205 104C216 94 230 94 240 104C250 94 264 94 275 104C274 82 266 58 240 40Z`]],line:[`M170 104C172 62 206 40 240 40C274 40 308 62 310 104C298 94 284 94 275 104C264 94 250 94 240 104C230 94 216 94 205 104C196 94 182 94 170 104Z`,`M240 40C214 58 206 82 205 104M240 40C266 58 274 82 275 104M240 40V30`,`M240 104V158C240 174 218 174 219 159`,`M148 44L142 56M164 74L158 86M332 40L326 52M346 76L340 88M330 108L324 120M140 108L134 120M320 142L314 154M160 140L154 152`]},{fill:[[`a`,`M164 172L224 80L284 172Z`],[`b`,`M314 170C302 158 314 150 316 134C330 146 338 158 330 170Z`]],line:[`M164 172C184 141 204 111 224 80C244 111 264 141 284 172`,`M224 80C222 112 214 144 206 172M224 80C228 112 236 144 244 172M224 80L218 70M224 80L231 71`,`M314 170C302 158 314 150 316 134C330 146 338 158 330 170`,`M302 172L342 164M304 164L340 172`,`M320 122C314 114 326 108 320 98`,`M172 50V58M168 54H176M262 34V42M258 38H266M300 62V68M297 65H303`]},{fill:[[`a`,`M226 138V80C226 56 254 56 254 80V138Z`],[`b`,`M210 138H270L263 172H217Z`]],line:[`M226 138V80C226 56 254 56 254 80V138`,`M254 108H264C272 108 270 98 270 90C270 80 284 80 284 90V104C284 120 274 123 254 122`,`M226 114H216C208 114 210 104 210 98C210 88 196 88 196 98V110C196 126 206 129 226 128`,`M208 138H272V148H208ZM212 148L217 172H263L268 148`,`M240 62C232 58 230 48 236 44C238 38 246 38 246 45C254 48 250 60 240 62Z`,`M236 78V84M244 90V96M236 102V108M244 116V122M276 94V99M203 102V107`]},{fill:[[`a`,`M160 128C168 92 212 82 250 92C278 100 292 122 312 116C306 104 308 94 316 88C322 96 328 98 338 96C338 110 328 120 318 124C306 156 270 168 230 166C190 166 160 152 160 128Z`]],line:[`M160 128C168 92 212 82 250 92C278 100 292 122 312 116C306 104 308 94 316 88C322 96 328 98 338 96C338 110 328 120 318 124C306 156 270 168 230 166C190 166 160 152 160 128Z`,`M162 138C184 146 206 142 220 132M176 143L184 156M190 144L198 160M204 140L214 162`,`M192 116V118`,`M234 126C240 142 256 146 262 138C264 130 252 124 244 124`,`M212 84C212 72 208 64 200 60C192 56 188 64 194 68M212 84C212 70 216 60 226 56C234 54 238 62 231 66`]},{fill:[[`b`,`M196 122a44 44 0 1 0 88 0a44 44 0 1 0 -88 0`],[`a`,`M194 88C190 66 212 56 226 74ZM286 88C290 66 268 56 254 74Z`]],line:[`M196 122C196 63 284 63 284 122C284 181 196 181 196 122Z`,`M194 90C188 66 212 54 227 74M286 90C292 66 268 54 253 74`,`M232 62V52H248V62M240 62V77`,`M240 122V96M240 122L258 132`,`M210 154L200 172M270 154L280 172`,`M240 86V90M276 122H272M240 158V154M204 122H208`,`M176 66C170 72 168 78 168 84M304 66C310 72 312 78 312 84`]},{fill:[[`a`,`M174 96H306V168H174Z`],[`b`,`M188 132a24 24 0 1 0 48 0a24 24 0 1 0 -48 0`]],line:[`M182 96H298C304 96 306 99 306 104V160C306 166 303 168 298 168H182C176 168 174 165 174 160V104C174 98 177 96 182 96Z`,`M188 132C188 100 236 100 236 132C236 164 188 164 188 132ZM202 126H222M200 133H224M203 140H221`,`M250 112H292V126H250ZM262 112V126`,`M252 146C252 138 264 138 264 146C264 154 252 154 252 146ZM278 146C278 138 290 138 290 146C290 154 278 154 278 146Z`,`M288 96L318 46`,`M186 172V168M294 172V168`,`M196 78V56L212 52V72M196 78C196 84 186 84 186 78C186 73 196 73 196 78ZM212 72C212 78 202 78 202 72C202 67 212 67 212 72Z`]},{fill:[[`a`,`M184 108C186 66 214 48 240 48C266 48 294 66 296 108C270 118 210 118 184 108Z`],[`b`,`M222 114C226 136 220 156 215 172H267C260 156 256 136 260 114Z`]],line:[`M184 108C186 66 214 48 240 48C266 48 294 66 296 108C270 118 210 118 184 108Z`,`M222 115C226 136 220 156 215 172M260 115C256 136 260 156 267 172`,`M214 84C214 74 228 74 228 84C228 93 214 93 214 84ZM246 70C246 62 258 62 258 70C258 78 246 78 246 70ZM264 94C264 87 276 87 276 94C276 101 264 101 264 94Z`,`M300 172C304 162 302 156 304 148M292 150C292 134 316 134 316 150C308 154 300 154 292 150Z`,`M232 128V136M242 124V134M250 128V134`]},{fill:[[`a`,`M180 150V106H234V80H292V150Z`],[`b`,`M244 90H280V112H244Z`]],line:[`M180 150V112C180 106 184 106 188 106H234V80H292V150Z`,`M228 80H298M196 106V84H212V106M192 84H216`,`M244 90H280V112H244Z`,`M184 158C184 142 208 142 208 158C208 174 184 174 184 158ZM222 158C222 142 246 142 246 158C246 174 222 174 222 158ZM264 158C264 142 288 142 288 158C288 174 264 174 264 158Z`,`M196 158H276M180 142L166 160H180`,`M204 74C196 66 206 58 214 62C216 50 234 50 236 60C246 54 256 64 248 70M258 50C256 42 266 38 272 44C280 36 292 44 286 52`]},{fill:[[`a`,`M206 146C198 112 202 74 212 62C222 70 258 70 268 62C278 74 282 112 274 146C262 158 218 158 206 146Z`],[`b`,`M320 28C300 32 292 50 300 66C308 80 330 82 342 70C326 70 316 60 316 48C316 40 318 33 320 28Z`]],line:[`M206 146C198 112 202 74 212 62C222 70 258 70 268 62C278 74 282 112 274 146C262 158 218 158 206 146Z`,`M212 88C212 74 238 74 238 88C238 102 212 102 212 88ZM242 88C242 74 268 74 268 88C268 102 242 102 242 88Z`,`M225 87V90M255 87V90M236 98L240 107L244 98`,`M206 112C216 120 218 134 212 148M274 112C264 120 262 134 268 148M230 120C233 124 237 124 240 120C243 124 247 124 250 120M230 132C233 136 237 136 240 132C243 136 247 136 250 132`,`M150 158C200 152 280 162 346 152M176 156C168 164 160 168 152 170M312 156C320 162 328 164 338 164M228 154V162M234 155V163M248 155V163M254 154V162`,`M320 28C300 32 292 50 300 66C308 80 330 82 342 70C326 70 316 60 316 48C316 40 318 33 320 28Z`,`M160 60V70M155 65H165M178 96V102M175 99H181M284 34V40M281 37H287`]},{fill:[[`b`,`M198 141C194 112 216 88 240 88C264 88 284 106 284 129C258 124 234 134 214 149Z`],[`a`,`M96 172C130 128 176 126 214 150C250 116 320 116 388 172Z`]],line:[`M198 143C194 112 216 88 240 88C264 88 284 106 284 131`,`M96 172C130 128 176 126 214 150C250 116 320 116 388 172`,`M240 74V52M206 82L194 62M274 82L286 62M182 104L162 92M298 104L318 92`,`M214 150C222 156 228 163 232 172M150 152L156 144M160 154L166 146M310 146L316 138M320 150L326 142`]}],yn=[e=>({fill:[],line:[`M${e} 172C${e+1} 160 ${e-3} 152 ${e-8} 146M${e+2} 172C${e+3} 158 ${e+6} 150 ${e+12} 142M${e+1} 172C${e} 156 ${e+2} 148 ${e+1} 138`]}),e=>({fill:[[`a`,`M${e-22} 172C${e-24} 156 ${e+20} 152 ${e+24} 172Z`]],line:[`M${e-22} 172C${e-24} 156 ${e+20} 152 ${e+24} 172M${e+28} 172C${e+28} 164 ${e+40} 163 ${e+42} 172`]}),e=>({fill:[[`b`,`M${e} 128C${e-18} 130 ${e-18} 98 ${e} 88C${e+18} 98 ${e+18} 130 ${e} 128Z`]],line:[`M${e} 128C${e-18} 130 ${e-18} 98 ${e} 88C${e+18} 98 ${e+18} 130 ${e} 128Z`,`M${e} 172C${e+2} 150 ${e-1} 128 ${e} 106M${e} 122L${e+7} 114`]}),e=>({fill:[],line:[`M${e-14} 70C${e-9} 63 ${e-3} 63 ${e} 70C${e+4} 62 ${e+11} 62 ${e+15} 68M${e+26} 52C${e+30} 47 ${e+34} 47 ${e+36} 52C${e+39} 46 ${e+44} 46 ${e+47} 50`]}),e=>({fill:[[`a`,`M${e-1} 146C${e-13} 143 ${e-10} 128 ${e} 131C${e+11} 126 ${e+14} 143 ${e-1} 146Z`]],line:[`M${e} 172C${e+2} 162 ${e-1} 154 ${e} 146M${e} 162C${e+8} 161 ${e+12} 156 ${e+13} 150`,`M${e-1} 146C${e-13} 143 ${e-10} 128 ${e} 131C${e+11} 126 ${e+14} 143 ${e-1} 146Z`]})],bn=[`M-1600 172C-900 174 -300 170 60 172C180 173 300 171 420 172C800 175 1400 170 2100 172`,`M-1600 172C-1000 160 -700 182 -300 172C-120 167 -60 160 20 166C80 171 140 172 200 172H290C360 172 400 164 470 162C560 160 640 176 800 172C1200 164 1600 180 2100 172`,`M-1600 172H40C52 172 54 164 48 163C42 163 43 172 54 172H424C436 172 438 163 431 163C425 164 428 172 438 172H2100`],xn={cloud:{fill:[[`a`,`M188 104C164 104 162 74 186 71C186 42 226 32 243 54C264 42 294 56 291 78C314 80 314 104 292 104Z`],[`b`,`M214 170L208 136L240 130L246 164ZM270 158L278 128L304 135L296 165Z`]],line:[`M188 104C164 104 162 74 186 71C186 42 226 32 243 54C264 42 294 56 291 78C314 80 314 104 292 104Z`,`M214 170L208 136L240 130L246 164ZM216 144L234 141M218 152L236 149`,`M270 158L278 128L304 135L296 165ZM284 139L296 142M282 147L294 150`,`M222 124C220 116 222 110 228 106M288 122C290 116 288 110 284 106`,`M204 72C208 64 216 61 224 63`]},rack:{fill:[[`a`,`M190 78H290V108H190ZM190 140H290V172H190Z`],[`b`,`M226 78L222 60H252L248 78Z`]],line:[`M190 78H290V172H190ZM190 108H290M190 140H290`,`M204 93H236M204 124H230M204 156H240`,`M274 93V93.500M262 93V93.500M274 124V124.500M262 124V124.500M274 156V156.500M262 156V156.500`,`M226 78L222 60H252L248 78`,`M237 60C236 48 238 40 237 30M237 48C226 48 218 42 217 32C228 33 236 39 237 48ZM238 42C248 42 256 36 257 26C246 27 239 33 238 42Z`]},hidden:{fill:[[`a`,`M172 88H212L226 102H308V168H172Z`],[`b`,`M222 128H258V154H222Z`]],line:[`M180 88H208C212 88 214 90 216 92L226 102H300C306 102 308 104 308 110V160C308 166 306 168 300 168H180C174 168 172 166 172 160V96C172 90 174 88 180 88Z`,`M222 128H258V154H222Z`,`M229 128V120C229 108 251 108 251 120V128M240 139V145`,`M290 78H302L290 92H302M312 52H328L312 70H328`,`M160 58C146 60 140 44 150 36C132 36 124 58 138 68C146 73 156 68 160 58Z`]},folder:{fill:[[`a`,`M166 114H314L302 168H178Z`],[`b`,`M196 114L190 58L238 52L244 114ZM254 114L262 66L304 72L298 114Z`]],line:[`M176 114V98C176 94 178 92 182 92H190M302 168L314 114H166L178 168Z`,`M197 114L190 58L238 52L245 114M202 72L228 69M204 84L230 81M205 96L224 94`,`M254 114L262 66L304 72L298 114M270 82L292 85M268 94L290 97`,`M280 40C284 34 290 34 294 38M170 66L162 60M176 52L170 42`]},door:{fill:[[`b`,`M222 172V56H278V172Z`],[`a`,`M222 56L254 72V188L222 172Z`]],line:[`M212 172V46H288V172`,`M222 172V56H278V172`,`M222 56L254 72V188L222 172Z`,`M246 128V130`,`M150 172V146H178V172M164 146C162 128 154 122 146 118M164 146C164 126 172 116 182 112M164 146C163 130 164 118 162 104`,`M306 74H342V104H306ZM312 98L322 86L330 94L336 88`,`M232 34C236 30 244 30 248 34`]},laptop:{fill:[[`b`,`M188 84H292V150H188Z`],[`a`,`M214 124C214 100 266 100 266 124C266 146 214 146 214 124Z`]],line:[`M192 82H288C292 82 294 84 294 88V152H186V88C186 84 188 82 192 82Z`,`M168 164C168 158 172 152 178 152H302C308 152 312 158 312 164C312 170 306 172 300 172H180C172 172 168 170 168 164ZM224 152L228 158H252L256 152`,`M214 124C214 100 266 100 266 124C266 146 214 146 214 124Z`,`M231 118V126M249 118V126`,`M282 62C276 62 274 58 274 52V38C274 32 278 30 282 30H322C328 30 330 34 330 38V52C330 58 326 62 322 62H296L286 72ZM286 42H318M286 51H308`]},paper:{fill:[[`b`,`M176 160L158 72L214 60L232 148Z`],[`a`,`M250 148L268 58L324 70L306 160Z`]],line:[`M200 78L158 72L176 160L214 164M196 92L170 96M200 108L174 112`,`M280 78L324 70L306 160L266 164M286 92L312 96M282 108L308 112`,`M206 168V62H256L274 80V168ZM256 62V80H274`,`M220 98H258M220 112H260M220 126H256M220 140H242`,`M306 172L340 118L348 124L316 174L304 178ZM334 128L342 133`]}},Sn=e=>({scene:-1,still:[],move:e===`cloud`?`up`:e===`laptop`?`hop`:void 0,flip:!1,shift:[5,4],ground:bn[0],main:_n(xn[e]),extra:e===`door`||e===`laptop`?[]:_n(yn[e===`cloud`?0:e===`rack`?2:4](e===`rack`?128:92))});vn.length;var Cn=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},wn={2:`left`,3:`sway`,7:`left`,11:`sway`,14:`left`,15:`up`,17:`hop`,19:`sway`,21:`hop`,22:`right`,23:`ring`,24:`hop`,26:`right`,27:`hop`};function Tn(e,t){let n=Cn(e),r=t??(e%vn.length+vn.length)%vn.length,i=vn[r],a=r===2||r===28?[3]:[0,1,2,3,4],o=()=>a.splice(Math.floor(n()*a.length),1)[0],s=[Math.round(70+n()*36),Math.round(386+n()*44)];n()>.5&&s.reverse();let c=s.slice(0,1+Math.floor(n()*2)).flatMap(e=>{let t=o();return t===void 0?[]:_n(yn[t](e))});return{scene:r,move:wn[r],still:(i.still||[]).map(e=>({d:e})),flip:r!==12&&r!==28&&n()>.5,shift:[Math.round(3+n()*4),Math.round(2+n()*4)],ground:r===2?`M-1600 172C-1000 160 -700 182 -300 172C-120 166 0 178 90 172M392 172C520 164 640 180 800 172C1200 162 1600 182 2100 172`:bn[Math.floor(n()*bn.length)],main:_n(i),extra:c}}var En=Symbol.for(`@supabase/supabase-js.traceContextExtractor`);function er(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols==`function`)for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n}function tr(e,t,n,r){return new(n||=Promise)(function(i,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){e.done?i(e.value):function(e){return e instanceof n?e:new n(function(t){t(e)})}(e.value).then(o,s)}c((r=r.apply(e,t||[])).next())})}var nr=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),rr=class extends Error{constructor(e,t=`FunctionsError`,n){super(e),this.name=t,this.context=n}toJSON(){return{name:this.name,message:this.message,context:this.context}}},ir=class extends rr{constructor(e){super(`Failed to send a request to the Edge Function`,`FunctionsFetchError`,e)}},ar=class extends rr{constructor(e){super(`Relay Error invoking the Edge Function`,`FunctionsRelayError`,e)}},or=class extends rr{constructor(e){super(`Edge Function returned a non-2xx status code`,`FunctionsHttpError`,e)}},sr;{let e=sr||={};e.Any=`any`,e.ApNortheast1=`ap-northeast-1`,e.ApNortheast2=`ap-northeast-2`,e.ApSouth1=`ap-south-1`,e.ApSoutheast1=`ap-southeast-1`,e.ApSoutheast2=`ap-southeast-2`,e.CaCentral1=`ca-central-1`,e.EuCentral1=`eu-central-1`,e.EuWest1=`eu-west-1`,e.EuWest2=`eu-west-2`,e.EuWest3=`eu-west-3`,e.SaEast1=`sa-east-1`,e.UsEast1=`us-east-1`,e.UsWest1=`us-west-1`,e.UsWest2=`us-west-2`}var cr=class{constructor(e,{headers:t={},customFetch:n,region:r=sr.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=nr(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return tr(this,arguments,void 0,function*(e,t={}){var n;let r,i,a;try{let{headers:n,method:o,body:s,signal:c,timeout:l}=t,u={},{region:d}=t;d||=this.region;let f=new URL(`${this.url}/${e}`);d&&d!==`any`&&(u[`x-region`]=d,f.searchParams.set(`forceFunctionRegion`,d));let p,m=!!n&&Object.keys(n).some(e=>e.toLowerCase()===`content-type`);s&&!m?typeof Blob<`u`&&s instanceof Blob||s instanceof ArrayBuffer?(u[`Content-Type`]=s.type||`application/octet-stream`,p=s):typeof s==`string`?(u[`Content-Type`]=`text/plain`,p=s):typeof FormData<`u`&&s instanceof FormData?p=s:(u[`Content-Type`]=`application/json`,p=JSON.stringify(s)):p=s&&typeof s!=`string`&&!(typeof Blob<`u`&&s instanceof Blob)&&!(s instanceof ArrayBuffer)&&!(typeof FormData<`u`&&s instanceof FormData)?JSON.stringify(s):s;let h=c;l&&(i=new AbortController,r=setTimeout(()=>i.abort(),l),c?(h=i.signal,a=()=>i.abort(),c.addEventListener(`abort`,a)):h=i.signal);let g=yield this.fetch(f.toString(),{method:o||`POST`,headers:Object.assign(Object.assign(Object.assign({},u),this.headers),n),body:p,signal:h}).catch(e=>{throw new ir(e)}),_=g.headers.get(`x-relay-error`);if(_&&_===`true`)throw new ar(g);if(!g.ok)throw new or(g);let v=(g.headers.get(`Content-Type`)??`text/plain`).split(`;`)[0].trim().toLowerCase(),y;return y=v===`application/json`?yield g.json():v===`application/octet-stream`||v===`application/pdf`?yield g.blob():v===`text/event-stream`?g:v===`multipart/form-data`?yield g.formData():yield g.text(),{data:y,error:null,response:g}}catch(e){return{data:null,error:e,response:e instanceof or||e instanceof ar?e.context:void 0}}finally{r&&clearTimeout(r),a&&((n=t.signal)==null||n.removeEventListener(`abort`,a))}})}},lr=class extends Error{constructor(e){super(e.message),this.name=`PostgrestError`,this.details=e.details,this.hint=e.hint,this.code=e.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}},ur=3,dr=e=>Math.min(1e3*2**e,3e4),fr=[520,503],pr=[`GET`,`HEAD`,`OPTIONS`];function mr(e){"@babel/helpers - typeof";return mr=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},mr(e)}function hr(e,t){if(mr(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(mr(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function gr(e,t,n){return(t=function(e){var t=hr(e,`string`);return mr(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _r(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function vr(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?_r(Object(n),!0).forEach(function(t){gr(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):_r(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function yr(e,t){return new Promise(n=>{if(t?.aborted){n();return}let r=setTimeout(()=>{t?.removeEventListener(`abort`,i),n()},e);function i(){clearTimeout(r),n()}t?.addEventListener(`abort`,i)})}function br(e,t,n,r){return!(!r||n>=ur||!pr.includes(e)||!fr.includes(t))}async function xr(e,t,n,r){let i=0;for(;;){let a=vr({},n.headers),o;i>0&&(a[`X-Retry-Count`]=String(i));try{o=await e(t,{method:n.method,headers:a,body:n.body,signal:n.signal})}catch(e){if(e?.name===`AbortError`||e?.code===`ABORT_ERR`||e?.name===`TimeoutError`&&n.signal?.aborted||!pr.includes(n.method))throw e;if(r&&i<ur){let e=dr(i);i++,await yr(e,n.signal);continue}throw e}if(br(n.method,o.status,i,r)){let e=o.headers?.get(`Retry-After`)??null,t=e===null?dr(i):Math.max(0,parseInt(e,10)||0)*1e3;await o.text(),i++,await yr(t,n.signal)}else return o}}var Sr=class{constructor(e){this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=e.method,this.url=e.url,this.headers=new Headers(e.headers),this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError??!1,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle??!1,this.shouldStripNulls=e.shouldStripNulls??!1,this.urlLengthLimit=e.urlLengthLimit??8e3,this.retryEnabled=e.retry??!0,this.fetch=e.fetch?e.fetch:fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get(`Accept`)===`text/csv`)throw Error(`stripNulls() cannot be used with csv()`);return this.shouldStripNulls=!0,this}setHeader(e,t){return this.headers=new Headers(this.headers),this.headers.set(e,t),this}retry(e){return this.retryEnabled=e,this}then(e,t){var n=this;if(this.schema===void 0||([`GET`,`HEAD`].includes(this.method)?this.headers.set(`Accept-Profile`,this.schema):this.headers.set(`Content-Profile`,this.schema)),this.method!==`GET`&&this.method!==`HEAD`&&this.headers.set(`Content-Type`,`application/json`),this.shouldStripNulls){let e=this.headers.get(`Accept`);e===`application/vnd.pgrst.object+json`?this.headers.set(`Accept`,`application/vnd.pgrst.object+json;nulls=stripped`):e&&e!==`application/json`||this.headers.set(`Accept`,`application/vnd.pgrst.array+json;nulls=stripped`)}let r=this.fetch,i=(async()=>{let e={};n.headers.forEach((t,n)=>{e[n]=t});let t=await xr(r,n.url.toString(),{method:n.method,headers:e,body:JSON.stringify(n.body,(e,t)=>typeof t==`bigint`?t.toString():t),signal:n.signal},n.retryEnabled);return await n.processResponse(t)})();return this.shouldThrowOnError||(i=i.catch(e=>{let t=``,n=``,r=``,i=e?.cause;if(i){let n=i?.message??``,r=i?.code??``;t=`${e?.name??`FetchError`}: ${e?.message}`,t+=`

Caused by: ${i?.name??`Error`}: ${n}`,r&&(t+=` (${r})`),i?.stack&&(t+=`
${i.stack}`)}else t=e?.stack??``;let a=this.url.toString().length;return e?.name===`AbortError`||e?.code===`ABORT_ERR`?(r=``,n=`Request was aborted (timeout or manual cancellation)`,a>this.urlLengthLimit&&(n+=`. Note: Your request URL is ${a} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(i?.name===`HeadersOverflowError`||i?.code===`UND_ERR_HEADERS_OVERFLOW`)&&(r=``,n=`HTTP headers exceeded server limits (typically 16KB)`,a>this.urlLengthLimit&&(n+=`. Your request URL is ${a} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${e?.name??`FetchError`}: ${e?.message}`,details:t,hint:n,code:r},data:null,count:null,status:0,statusText:``}})),i.then(e,t)}async processResponse(e){var t=this;let n=null,r=null,i=null,a=e.status,o=e.statusText;if(e.ok){if(t.method!==`HEAD`){let i=await e.text();if(i!==``){if(t.headers.get(`Accept`)===`text/csv`)r=i;else if(t.headers.get(`Accept`)&&t.headers.get(`Accept`)?.includes(`application/vnd.pgrst.plan+text`))r=i;else try{r=JSON.parse(i)}catch{if(n={message:i},r=null,t.shouldThrowOnError)throw new lr({message:i,details:``,hint:``,code:``})}}}let s=t.headers.get(`Prefer`)?.match(/count=(exact|planned|estimated)/),c=e.headers.get(`content-range`)?.split(`/`);if(s&&c&&c.length>1&&(i=parseInt(c[1])),t.isMaybeSingle&&Array.isArray(r)){if(r.length>1){if(n={code:`PGRST116`,details:`Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:`JSON object requested, multiple (or no) rows returned`},i=r=null,a=406,o=`Not Acceptable`,t.shouldThrowOnError)throw new lr(vr(vr({},n),{},{hint:n.hint??``}))}else r=r.length===1?r[0]:null}}else{let i=await e.text();try{n=JSON.parse(i),Array.isArray(n)&&e.status===404&&(r=[],n=null,a=200,o=`OK`)}catch{e.status===404&&i===``?(a=204,o=`No Content`):n={message:i}}if(n&&t.shouldThrowOnError)throw new lr(n)}return{success:n===null,error:n,data:r,count:i,status:a,statusText:o}}returns(){return this}overrideTypes(){return this}};function Cr(e){let t=e.indexOf(`=`);return t===-1?null:e.slice(0,t)}function wr(e,t){if(t.length===0)return;let n=new Set(t.map(Cr)),r=(e.get(`Prefer`)??``).split(`,`).map(e=>e.trim()).filter(e=>e!==``).filter(e=>!n.has(Cr(e)));e.set(`Prefer`,[...r,...t].join(`, `))}var Tr=class extends Sr{throwOnError(){return super.throwOnError()}select(e){let t=!1,n=(e??`*`).split(``).map(e=>/\s/.test(e)&&!t?``:(e===`"`&&(t=!t),e)).join(``);return this.url.searchParams.set(`select`,n),this.headers.append(`Prefer`,`return=representation`),this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:r,referencedTable:i=r}={}){let a=i?`${i}.order`:`order`,o=this.url.searchParams.get(a);return this.url.searchParams.set(a,`${o?`${o},`:``}${e}.${t?`asc`:`desc`}${n===void 0?``:n?`.nullsfirst`:`.nullslast`}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){let r=n===void 0?`limit`:`${n}.limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:r=n}={}){let i=r===void 0?`offset`:`${r}.offset`,a=r===void 0?`limit`:`${r}.limit`;return this.url.searchParams.set(i,`${e}`),this.url.searchParams.set(a,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.set(`Accept`,`application/vnd.pgrst.object+json`),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set(`Accept`,`text/csv`),this}geojson(){return this.headers.set(`Accept`,`application/geo+json`),this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:r=!1,wal:i=!1,format:a=`text`}={}){let o=[e?`analyze`:null,t?`verbose`:null,n?`settings`:null,r?`buffers`:null,i?`wal`:null].filter(Boolean).join(`|`),s=this.headers.get(`Accept`)??`application/json`;return this.headers.set(`Accept`,`application/vnd.pgrst.plan+${a}; for="${s}"; options=${o};`),this}rollback(){return wr(this.headers,[`tx=rollback`]),this}returns(){return this}maxAffected(e){return wr(this.headers,[`handling=strict`,`max-affected=${e}`]),this}},Er=RegExp(`[,()]`),ei=class extends Tr{throwOnError(){return super.throwOnError()}eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(`,`)}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(`,`)}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(`,`)}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(`,`)}}`),this}regexMatch(e,t){return this.url.searchParams.append(e,`match.${t}`),this}regexIMatch(e,t){return this.url.searchParams.append(e,`imatch.${t}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}isDistinct(e,t){return this.url.searchParams.append(e,`isdistinct.${t}`),this}in(e,t){let n=Array.from(new Set(t)).map(e=>typeof e==`string`&&Er.test(e)?`"${e}"`:`${e}`).join(`,`);return this.url.searchParams.append(e,`in.(${n})`),this}notIn(e,t){let n=Array.from(new Set(t)).map(e=>typeof e==`string`&&Er.test(e)?`"${e}"`:`${e}`).join(`,`);return this.url.searchParams.append(e,`not.in.(${n})`),this}contains(e,t){return typeof t==`string`?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(`,`)}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t==`string`?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(`,`)}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t==`string`?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(`,`)}}`),this}textSearch(e,t,{config:n,type:r}={}){let i=``;r===`plain`?i=`pl`:r===`phrase`?i=`ph`:r===`websearch`&&(i=`w`);let a=n===void 0?``:`(${n})`;return this.url.searchParams.append(e,`${i}fts${a}.${t}`),this}match(e){return Object.entries(e).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){let r=n?`${n}.or`:`or`;return this.url.searchParams.append(r,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}},ti=class{constructor(e,{headers:t={},schema:n,fetch:r,urlLengthLimit:i=8e3,retry:a}){this.url=e,this.headers=new Headers(t),this.schema=n,this.fetch=r,this.urlLengthLimit=i,this.retry=a}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(e,t){let{head:n=!1,count:r}=t??{},i=n?`HEAD`:`GET`,a=!1,o=(e??`*`).split(``).map(e=>/\s/.test(e)&&!a?``:(e===`"`&&(a=!a),e)).join(``),{url:s,headers:c}=this.cloneRequestState();return s.searchParams.set(`select`,o),r&&c.append(`Prefer`,`count=${r}`),new ei({method:i,url:s,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(e,{count:t,defaultToNull:n=!0}={}){let{url:r,headers:i}=this.cloneRequestState();if(t&&i.append(`Prefer`,`count=${t}`),n||i.append(`Prefer`,`missing=default`),Array.isArray(e)){let t=e.reduce((e,t)=>e.concat(Object.keys(t)),[]);if(t.length>0){let e=[...new Set(t)].map(e=>`"${e}"`);r.searchParams.set(`columns`,e.join(`,`))}}return new ei({method:`POST`,url:r,headers:i,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:r,defaultToNull:i=!0}={}){let{url:a,headers:o}=this.cloneRequestState();if(o.append(`Prefer`,`resolution=${n?`ignore`:`merge`}-duplicates`),t!==void 0&&a.searchParams.set(`on_conflict`,t),r&&o.append(`Prefer`,`count=${r}`),i||o.append(`Prefer`,`missing=default`),Array.isArray(e)){let t=e.reduce((e,t)=>e.concat(Object.keys(t)),[]);if(t.length>0){let e=[...new Set(t)].map(e=>`"${e}"`);a.searchParams.set(`columns`,e.join(`,`))}}return new ei({method:`POST`,url:a,headers:o,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(e,{count:t}={}){let{url:n,headers:r}=this.cloneRequestState();return t&&r.append(`Prefer`,`count=${t}`),new ei({method:`PATCH`,url:n,headers:r,schema:this.schema,body:e,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:e}={}){let{url:t,headers:n}=this.cloneRequestState();return e&&n.append(`Prefer`,`count=${e}`),new ei({method:`DELETE`,url:t,headers:n,schema:this.schema,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function ni(e,t){try{let t=JSON.parse(e);if(t&&typeof t==`object`&&!Array.isArray(t))return new lr({message:String(t.message??e),details:t.details??``,hint:t.hint??``,code:t.code??``})}catch{}return new lr({message:e||t,details:``,hint:``,code:``})}function D(e,t,n){let r=e;return{success:!1,error:new lr({message:`${r?.name??`FetchError`}: ${r?.message}`,details:``,hint:``,code:``}),data:null,count:null,status:t,statusText:n}}function ri(e,t){return t===void 0||t<=0?e:(n,r)=>{let i=new AbortController,a=setTimeout(()=>i.abort(),t),o=r?.signal;if(o){if(o.aborted)return clearTimeout(a),e(n,r);let t=()=>{clearTimeout(a),i.abort()};return o.addEventListener(`abort`,t,{once:!0}),e(n,vr(vr({},r),{},{signal:i.signal})).finally(()=>{clearTimeout(a),o.removeEventListener(`abort`,t)})}return e(n,vr(vr({},r),{},{signal:i.signal})).finally(()=>clearTimeout(a))}}var ii=class e{constructor(e,{headers:t={},schema:n,fetch:r,timeout:i,urlLengthLimit:a=8e3,retry:o,wrapFetch:s}={}){this.url=e,this.headers=new Headers(t),this.schemaName=n,this.urlLengthLimit=a,this.timeout=i,this.wrapFetch=s,this.baseFetch=r??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return ri(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){if(!e||typeof e!=`string`||e.trim()===``)throw Error(`Invalid relation name: relation must be a non-empty string.`);return new ti(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:t?.urlLengthLimit??this.urlLengthLimit,retry:t?.retry??this.retry})}schema(t){return new e(this.url,{headers:this.headers,schema:t,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this;let t=new Headers(e.headers);t.set(`Accept`,`application/openapi+json`),e.schemaName&&t.set(`Accept-Profile`,e.schemaName);let n={};t.forEach((e,t)=>{n[t]=e});let r=e.fetch??globalThis.fetch,i,a;try{i=await xr(r,`${e.url}/`,{method:`GET`,headers:n},e.retry??!0)}catch(e){return D(e,0,``)}try{a=await i.text()}catch(e){return D(e,i.status,i.statusText)}if(i.ok)try{return{success:!0,error:null,data:JSON.parse(a),count:null,status:i.status,statusText:i.statusText}}catch{}return{success:!1,error:ni(a,i.statusText),data:null,count:null,status:i.status,statusText:i.statusText}}rpc(e,t={},{head:n=!1,get:r=!1,count:i}={}){let a,o=new URL(`${this.url}/rpc/${e}`),s,c=e=>typeof e==`object`&&!!e&&(!Array.isArray(e)||e.some(c)),l=n&&Object.values(t).some(c);l?(a=`POST`,s=t):n||r?(a=n?`HEAD`:`GET`,Object.entries(t).filter(([e,t])=>t!==void 0).map(([e,t])=>[e,Array.isArray(t)?`{${t.join(`,`)}}`:`${t}`]).forEach(([e,t])=>{o.searchParams.append(e,t)})):(a=`POST`,s=t);let u=new Headers(this.headers),d=[];return i&&d.push(`count=${i}`),l&&d.push(`return=minimal`),wr(u,d),new ei({method:a,url:o,headers:u,schema:this.schemaName,body:s,fetch:this.fetch??fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}},ai=class{constructor(){}static detectEnvironment(){if(typeof WebSocket<`u`)return{type:`native`,wsConstructor:WebSocket};let e=globalThis;if(typeof globalThis<`u`&&e.WebSocket!==void 0)return{type:`native`,wsConstructor:e.WebSocket};let t=typeof global<`u`?global:void 0;if(t&&t.WebSocket!==void 0)return{type:`native`,wsConstructor:t.WebSocket};if(typeof globalThis<`u`&&e.WebSocketPair!==void 0&&globalThis.WebSocket===void 0)return{type:`cloudflare`,error:`Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.`,workaround:`Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.`};if(typeof globalThis<`u`&&e.EdgeRuntime||typeof navigator<`u`&&navigator.userAgent?.includes(`Vercel-Edge`))return{type:`unsupported`,error:`Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.`,workaround:`Use serverless functions or a different deployment target for WebSocket functionality.`};let n=globalThis.process;if(n){let e=n.versions;if(e&&e.node)return{type:`unsupported`,error:`Node.js detected but native WebSocket not found.`,workaround:`Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option.`}}return{type:`unsupported`,error:`Unknown JavaScript runtime without WebSocket support.`,workaround:`Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.`}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||`WebSocket not supported in this environment.`;throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type===`native`}catch{return!1}}},oi=`realtime-js/2.121.0`,si=`1.0.0`,ci=`2.0.0`,li=ci,ui=1e4,di=15e3,fi=1e4,pi={closed:`closed`,errored:`errored`,joined:`joined`,joining:`joining`,leaving:`leaving`},mi={close:`phx_close`,error:`phx_error`,join:`phx_join`,reply:`phx_reply`,leave:`phx_leave`,access_token:`access_token`},hi={connecting:`connecting`,open:`open`,closing:`closing`,closed:`closed`},gi=class e{constructor(t){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT=`broadcast`,this.allowedMetadataKeys=e.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=t??e.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event==`string`)return t(this._binaryEncodeUserBroadcastPush(e));let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}_binaryEncodeUserBroadcastPush(e){return this._isArrayBuffer(e.payload?.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){let t=e.payload?.payload??new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,t)}_encodeJsonUserBroadcastPush(e){let t=e.payload?.payload??{},n=new TextEncoder().encode(JSON.stringify(t)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,n)}_encodeUserBroadcastPush(e,t,n){let r=new TextEncoder,i=r.encode(e.topic),a=r.encode(e.ref??``),o=r.encode(e.join_ref??``),s=r.encode(e.payload.event),c=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},l=r.encode(Object.keys(c).length===0?``:JSON.stringify(c));if(o.length>255)throw Error(`joinRef length ${o.length} exceeds maximum of 255`);if(a.length>255)throw Error(`ref length ${a.length} exceeds maximum of 255`);if(i.length>255)throw Error(`topic length ${i.length} exceeds maximum of 255`);if(s.length>255)throw Error(`userEvent length ${s.length} exceeds maximum of 255`);if(l.length>255)throw Error(`metadata length ${l.length} exceeds maximum of 255`);let u=this.USER_BROADCAST_PUSH_META_LENGTH+o.length+a.length+i.length+s.length+l.length,d=new ArrayBuffer(this.HEADER_LENGTH+u),f=new DataView(d),p=new Uint8Array(d),m=0;f.setUint8(m++,this.KINDS.userBroadcastPush),f.setUint8(m++,o.length),f.setUint8(m++,a.length),f.setUint8(m++,i.length),f.setUint8(m++,s.length),f.setUint8(m++,l.length),f.setUint8(m++,t),p.set(o,m),m+=o.length,p.set(a,m),m+=a.length,p.set(i,m),m+=i.length,p.set(s,m),m+=s.length,p.set(l,m),m+=l.length;var h=new Uint8Array(d.byteLength+n.byteLength);return h.set(new Uint8Array(d),0),h.set(new Uint8Array(n),d.byteLength),h.buffer}decode(e,t){if(this._isArrayBuffer(e))return t(this._binaryDecode(e));if(typeof e==`string`){let[n,r,i,a,o]=JSON.parse(e);return t({join_ref:n,ref:r,topic:i,event:a,payload:o})}return t({})}_binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),r=new TextDecoder;switch(n){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,r)}}_decodeUserBroadcast(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),s=this.HEADER_LENGTH+4,c=n.decode(e.slice(s,s+r));s+=r;let l=n.decode(e.slice(s,s+i));s+=i;let u=n.decode(e.slice(s,s+a));s+=a;let d=e.slice(s,e.byteLength),f=o===this.JSON_ENCODING?JSON.parse(n.decode(d)):d,p={type:this.BROADCAST_EVENT,event:l,payload:f};return a>0&&(p.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:c,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){return e instanceof ArrayBuffer||e?.constructor?.name===`ArrayBuffer`}_pick(e,t){return!e||typeof e!=`object`?{}:Object.fromEntries(Object.entries(e).filter(([e])=>t.includes(e)))}};gi.DEFAULT_METADATA_KEYS=[`persist`];var O;{let e=O||={};e.abstime=`abstime`,e.bool=`bool`,e.date=`date`,e.daterange=`daterange`,e.float4=`float4`,e.float8=`float8`,e.int2=`int2`,e.int4=`int4`,e.int4range=`int4range`,e.int8=`int8`,e.int8range=`int8range`,e.json=`json`,e.jsonb=`jsonb`,e.money=`money`,e.numeric=`numeric`,e.oid=`oid`,e.reltime=`reltime`,e.text=`text`,e.time=`time`,e.timestamp=`timestamp`,e.timestamptz=`timestamptz`,e.timetz=`timetz`,e.tsrange=`tsrange`,e.tstzrange=`tstzrange`}var _i=(e,t,n={})=>{let r=n.skipTypes??[];return t?Object.keys(t).reduce((n,i)=>(n[i]=vi(i,e,t,r),n),{}):{}},vi=(e,t,n,r)=>{let i=t.find(t=>t.name===e)?.type,a=n[e];return i&&!r.includes(i)?yi(i,a):bi(a)},yi=(e,t)=>{if(e.charAt(0)===`_`)return wi(t,e.slice(1,e.length));switch(e){case O.bool:return xi(t);case O.float4:case O.float8:case O.int2:case O.int4:case O.int8:case O.numeric:case O.oid:return Si(t);case O.json:case O.jsonb:return Ci(t);case O.timestamp:return Ti(t);case O.abstime:case O.date:case O.daterange:case O.int4range:case O.int8range:case O.money:case O.reltime:case O.text:case O.time:case O.timestamptz:case O.timetz:case O.tsrange:case O.tstzrange:default:return bi(t)}},bi=e=>e,xi=e=>{switch(e){case`t`:return!0;case`f`:return!1;default:return e}},Si=e=>{if(typeof e==`string`){let t=parseFloat(e);if(!Number.isNaN(t))return t}return e},Ci=e=>{if(typeof e==`string`)try{return JSON.parse(e)}catch{return e}return e},wi=(e,t)=>{if(typeof e!=`string`)return e;let n=e.length-1,r=e[n];if(e[0]===`{`&&r===`}`){let r,i=e.slice(1,n);try{r=JSON.parse(`[`+i+`]`)}catch{r=i?i.split(`,`):[]}return r.map(e=>yi(t,e))}return e},Ti=e=>typeof e==`string`?e.replace(` `,`T`):e,Ei=e=>{let t=new URL(e);return t.protocol=t.protocol.replace(/^ws/i,`http`),t.pathname=t.pathname.replace(/\/+$/,``).replace(/\/socket\/websocket$/i,``).replace(/\/socket$/i,``).replace(/\/websocket$/i,``),t.pathname===``||t.pathname===`/`?t.pathname=`/api/broadcast`:t.pathname+=`/api/broadcast`,t.href},ea=e=>typeof e==`function`?e:function(){return e},ta=typeof self<`u`?self:null,na=typeof window<`u`?window:null,ra=ta||na||globalThis,ia=`2.0.0`,aa=1e4,oa=1e3,sa=100,ca={connecting:0,open:1,closing:2,closed:3},la={closed:`closed`,errored:`errored`,joined:`joined`,joining:`joining`,leaving:`leaving`},ua={close:`phx_close`,error:`phx_error`,join:`phx_join`,reply:`phx_reply`,leave:`phx_leave`},da={longpoll:`longpoll`,websocket:`websocket`},fa={complete:4},pa=`base64url.bearer.phx.`,ma=class{constructor(e,t,n,r){this.channel=e,this.event=t,this.payload=n||function(){return{}},this.receivedResp=null,this.timeout=r,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(e){this.timeout=e,this.reset(),this.send()}send(){this.hasReceived(`timeout`)||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(e,t){return this.hasReceived(e)&&t(this.receivedResp.response),this.recHooks.push({status:e,callback:t}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:e,response:t,_ref:n}){this.recHooks.filter(t=>t.status===e).forEach(e=>e.callback(t))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,e=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=e,this.matchReceive(e)}),this.timeoutTimer=setTimeout(()=>{this.trigger(`timeout`,{})},this.timeout)}hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}trigger(e,t){this.channel.trigger(this.refEvent,{status:e,response:t})}},ha=class{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries+=1,this.callback()},this.timerCalc(this.tries+1))}},ga=class{constructor(e,t,n){this.state=la.closed,this.topic=e,this.params=ea(t||{}),this.socket=n,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new ma(this,ua.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new ha(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive(`ok`,()=>{this.state=la.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(e=>e.send()),this.pushBuffer=[]}),this.joinPush.receive(`error`,e=>{this.state=la.errored,this.socket.hasLogger()&&this.socket.log(`channel`,`error ${this.topic}`,e),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log(`channel`,`close ${this.topic}`),this.state=la.closed,this.socket.remove(this)}),this.onError(e=>{this.socket.hasLogger()&&this.socket.log(`channel`,`error ${this.topic}`,e),this.isJoining()&&this.joinPush.reset(),this.state=la.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive(`timeout`,()=>{this.socket.hasLogger()&&this.socket.log(`channel`,`timeout ${this.topic}`,this.joinPush.timeout),new ma(this,ua.leave,ea({}),this.timeout).send(),this.state=la.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(ua.reply,(e,t)=>{this.trigger(this.replyEventName(t),e)})}join(e=this.timeout){if(this.joinedOnce)throw Error(`tried to join multiple times. 'join' can only be called a single time per channel instance`);return this.timeout=e,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(e=>e.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=la.closed,this.bindings=[]}onClose(e){this.on(ua.close,e)}onError(e){return this.on(ua.error,t=>e(t))}on(e,t){let n=this.bindingRef++;return this.bindings.push({event:e,ref:n,callback:t}),n}off(e,t){this.bindings=this.bindings.filter(n=>n.event!==e||t!==void 0&&t!==n.ref)}canPush(){return this.socket.isConnected()&&this.isJoined()}push(e,t,n=this.timeout){if(t||={},!this.joinedOnce)throw Error(`tried to push '${e}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let r=new ma(this,e,function(){return t},n);return this.canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}leave(e=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=la.leaving;let t=()=>{this.socket.hasLogger()&&this.socket.log(`channel`,`leave ${this.topic}`),this.trigger(ua.close,`leave`)},n=new ma(this,ua.leave,ea({}),e);return n.receive(`ok`,()=>t()).receive(`timeout`,()=>t()),n.send(),this.canPush()||n.trigger(`ok`,{}),n}onMessage(e,t,n){return t}filterBindings(e,t,n){return!0}isMember(e,t,n,r){return this.topic===e?r&&r!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log(`channel`,`dropping outdated message`,{topic:e,event:t,payload:n,joinRef:r}),!1):!0:!1}joinRef(){return this.joinPush.ref}rejoin(e=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=la.joining,this.joinPush.resend(e))}trigger(e,t,n,r){let i=this.onMessage(e,t,n,r);if(t&&!i)throw Error(`channel onMessage callbacks must return the payload, modified or unmodified`);let a=this.bindings.filter(r=>r.event===e&&this.filterBindings(r,t,n));for(let e=0;e<a.length;e++)a[e].callback(i,n,r||this.joinRef())}replyEventName(e){return`chan_reply_${e}`}isClosed(){return this.state===la.closed}isErrored(){return this.state===la.errored}isJoined(){return this.state===la.joined}isJoining(){return this.state===la.joining}isLeaving(){return this.state===la.leaving}},_a=class{static request(e,t,n,r,i,a,o){if(ra.XDomainRequest){let n=new ra.XDomainRequest;return this.xdomainRequest(n,e,t,r,i,a,o)}if(ra.XMLHttpRequest){let s=new ra.XMLHttpRequest;return this.xhrRequest(s,e,t,n,r,i,a,o)}if(ra.fetch&&ra.AbortController)return this.fetchRequest(e,t,n,r,i,a,o);throw Error(`No suitable XMLHttpRequest implementation found`)}static fetchRequest(e,t,n,r,i,a,o){let s={method:e,headers:n,body:r},c=null;return i&&(c=new AbortController,setTimeout(()=>c.abort(),i),s.signal=c.signal),ra.fetch(t,s).then(e=>e.text()).then(e=>this.parseJSON(e)).then(e=>o&&o(e)).catch(e=>{e.name===`AbortError`&&a?a():o&&o(null)}),c}static xdomainRequest(e,t,n,r,i,a,o){return e.timeout=i,e.open(t,n),e.onload=()=>{let t=this.parseJSON(e.responseText);o&&o(t)},a&&(e.ontimeout=a),e.onprogress=()=>{},e.send(r),e}static xhrRequest(e,t,n,r,i,a,o,s){e.open(t,n,!0),e.timeout=a;for(let[t,n]of Object.entries(r))e.setRequestHeader(t,n);return e.onerror=()=>s&&s(null),e.onreadystatechange=()=>{e.readyState===fa.complete&&s&&s(this.parseJSON(e.responseText))},o&&(e.ontimeout=o),e.send(i),e}static parseJSON(e){if(!e||e===``)return null;try{return JSON.parse(e)}catch{return console&&console.log(`failed to parse JSON response`,e),null}}static serialize(e,t){let n=[];for(var r in e){if(!Object.prototype.hasOwnProperty.call(e,r))continue;let i=t?`${t}[${r}]`:r,a=e[r];typeof a==`object`?n.push(this.serialize(a,i)):n.push(encodeURIComponent(i)+`=`+encodeURIComponent(a))}return n.join(`&`)}static appendParams(e,t){return Object.keys(t).length===0?e:`${e}${e.match(/\?/)?`&`:`?`}${this.serialize(t)}`}},va=e=>{let t=``,n=new Uint8Array(e),r=n.byteLength;for(let e=0;e<r;e++)t+=String.fromCharCode(n[e]);return btoa(t)},ya=class{constructor(e,t){t&&t.length===2&&t[1].startsWith(pa)&&(this.authToken=atob(t[1].slice(pa.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(e),this.readyState=ca.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(e){return e.replace(`ws://`,`http://`).replace(`wss://`,`https://`).replace(RegExp(`(.*)/`+da.websocket),`$1/`+da.longpoll)}endpointURL(){return _a.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(e,t,n){this.close(e,t,n),this.readyState=ca.connecting}ontimeout(){this.onerror(`timeout`),this.closeAndRetry(1005,`timeout`,!1)}isActive(){return this.readyState===ca.open||this.readyState===ca.connecting}poll(){let e={Accept:`application/json`};this.authToken&&(e[`X-Phoenix-AuthToken`]=this.authToken),this.ajax(`GET`,e,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:n,messages:r}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,`session_gone`,!1);return}this.token=n}else t=0;switch(t){case 200:r.forEach(e=>{setTimeout(()=>this.onmessage({data:e}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=ca.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,`forbidden`,!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,`internal server error`,500);break;default:throw Error(`unhandled poll status ${t}`)}})}send(e){typeof e!=`string`&&(e=va(e)),this.currentBatch?this.currentBatch.push(e):this.awaitingBatchAck?this.batchBuffer.push(e):(this.currentBatch=[e],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(e,t=0){this.awaitingBatchAck=!0;let n=t+sa,r=e.slice(t,n);this.ajax(`POST`,{"Content-Type":`application/x-ndjson`},r.join(`
`),()=>this.onerror(`timeout`),t=>{!t||t.status!==200?(this.awaitingBatchAck=!1,this.onerror(t&&t.status),this.closeAndRetry(1011,`internal server error`,!1)):n<e.length?this.batchSend(e,n):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(e,t,n){for(let e of this.reqs)e.abort();this.readyState=ca.closed;let r=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:e,reason:t,wasClean:n});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<`u`?this.onclose(new CloseEvent(`close`,r)):this.onclose(r)}ajax(e,t,n,r,i){let a;a=_a.request(e,this.endpointURL(),t,n,this.timeout,()=>{this.reqs.delete(a),r()},e=>{this.reqs.delete(a),this.isActive()&&i(e)}),this.reqs.add(a)}},ba=class e{constructor(t,n={}){let r=n.events||{state:`presence_state`,diff:`presence_diff`};this.state=Object.create(null),this.pendingDiffs=[],this.channel=t,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(r.state,t=>{let{onJoin:n,onLeave:r,onSync:i}=this.caller;this.joinRef=this.channel.joinRef(),this.state=e.syncState(this.state,t,n,r),this.pendingDiffs.forEach(t=>{this.state=e.syncDiff(this.state,t,n,r)}),this.pendingDiffs=[],i()}),this.channel.on(r.diff,t=>{let{onJoin:n,onLeave:r,onSync:i}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(t):(this.state=e.syncDiff(this.state,t,n,r),i())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(t){return e.list(this.state,t)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,n,r){let i=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(i,(e,n)=>{t[e]||(o[e]=n)}),this.map(t,(e,t)=>{let n=i[e];if(n){let r=t.metas.map(e=>e.phx_ref),i=n.metas.map(e=>e.phx_ref),s=t.metas.filter(e=>i.indexOf(e.phx_ref)<0),c=n.metas.filter(e=>r.indexOf(e.phx_ref)<0);s.length>0&&(a[e]=t,a[e].metas=s),c.length>0&&(o[e]=this.clone(n),o[e].metas=c)}else a[e]=t}),this.syncDiff(i,{joins:a,leaves:o},n,r)}static syncDiff(e,t,n,r){e=this.toNullProtoObj(e);let{joins:i,leaves:a}=this.clone(t);return n||=function(){},r||=function(){},this.map(i,(t,r)=>{let i=e[t];if(e[t]=this.clone(r),i){let n=e[t].metas.map(e=>e.phx_ref),r=i.metas.filter(e=>n.indexOf(e.phx_ref)<0);e[t].metas.unshift(...r)}n(t,i,r)}),this.map(a,(t,n)=>{let i=e[t];if(!i)return;let a=n.metas.map(e=>e.phx_ref);i.metas=i.metas.filter(e=>a.indexOf(e.phx_ref)<0),r(t,i,n),i.metas.length===0&&delete e[t]}),e}static list(e,t){return t||=function(e,t){return t},this.map(e,(e,n)=>t(e,n))}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(n=>{t[n]=e[n]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},xa={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(e,t){if(e.payload.constructor===ArrayBuffer)return t(this.binaryEncode(e));{let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}},decode(e,t){if(e.constructor===ArrayBuffer)return t(this.binaryDecode(e));{let[n,r,i,a,o]=JSON.parse(e);return t({join_ref:n,ref:r,topic:i,event:a,payload:o})}},binaryEncode(e){let{join_ref:t,ref:n,event:r,topic:i,payload:a}=e,o=new TextEncoder,s=o.encode(t),c=o.encode(n),l=o.encode(i),u=o.encode(r);this.assertFieldSize(s.byteLength,`join_ref`),this.assertFieldSize(c.byteLength,`ref`),this.assertFieldSize(l.byteLength,`topic`),this.assertFieldSize(u.byteLength,`event`);let d=this.META_LENGTH+s.byteLength+c.byteLength+l.byteLength+u.byteLength,f=new ArrayBuffer(this.HEADER_LENGTH+d),p=new Uint8Array(f),m=new DataView(f),h=0;m.setUint8(h++,this.KINDS.push),m.setUint8(h++,s.byteLength),m.setUint8(h++,c.byteLength),m.setUint8(h++,l.byteLength),m.setUint8(h++,u.byteLength),p.set(s,h),h+=s.byteLength,p.set(c,h),h+=c.byteLength,p.set(l,h),h+=l.byteLength,p.set(u,h),h+=u.byteLength;var g=new Uint8Array(f.byteLength+a.byteLength);return g.set(p,0),g.set(new Uint8Array(a),f.byteLength),g.buffer},assertFieldSize(e,t){if(e>255)throw Error(`unable to convert ${t} to binary: must be less than or equal to 255 bytes, but is ${e} bytes`)},binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),r=new TextDecoder;switch(n){case this.KINDS.push:return this.decodePush(e,t,r);case this.KINDS.reply:return this.decodeReply(e,t,r);case this.KINDS.broadcast:return this.decodeBroadcast(e,t,r)}},decodePush(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=this.HEADER_LENGTH+this.META_LENGTH-1,s=n.decode(e.slice(o,o+r));o+=r;let c=n.decode(e.slice(o,o+i));o+=i;let l=n.decode(e.slice(o,o+a));return o+=a,{join_ref:s,ref:null,topic:c,event:l,payload:e.slice(o,e.byteLength)}},decodeReply(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),s=this.HEADER_LENGTH+this.META_LENGTH,c=n.decode(e.slice(s,s+r));s+=r;let l=n.decode(e.slice(s,s+i));s+=i;let u=n.decode(e.slice(s,s+a));s+=a;let d=n.decode(e.slice(s,s+o));s+=o;let f={status:d,response:e.slice(s,e.byteLength)};return{join_ref:c,ref:l,topic:u,event:ua.reply,payload:f}},decodeBroadcast(e,t,n){let r=t.getUint8(1),i=t.getUint8(2),a=this.HEADER_LENGTH+2,o=n.decode(e.slice(a,a+r));a+=r;let s=n.decode(e.slice(a,a+i));return a+=i,{join_ref:null,ref:null,topic:o,event:s,payload:e.slice(a,e.byteLength)}}},Sa=class{constructor(e,t={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=t.timeout||aa,this.transport=t.transport||ra.WebSocket||ya,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=t.longPollFallbackMs,this.fallbackTimer=null;let n=null;try{n=ra&&ra.sessionStorage}catch{}this.sessionStore=t.sessionStorage||n,this.establishedConnections=0,this.defaultEncoder=xa.encode.bind(xa),this.defaultDecoder=xa.decode.bind(xa),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=t.binaryType||`arraybuffer`,this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport===ya?(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder):(this.encode=t.encode||this.defaultEncoder,this.decode=t.decode||this.defaultDecoder);let r=null;na&&na.addEventListener&&(na.addEventListener(`pagehide`,e=>{this.conn&&(this.disconnect(),r=this.connectClock)}),na.addEventListener(`pageshow`,e=>{r===this.connectClock&&(r=null,this.connect())}),na.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=t.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=t.autoSendHeartbeat??!0,this.heartbeatCallback=t.heartbeatCallback??(()=>{}),this.rejoinAfterMs=e=>t.rejoinAfterMs?t.rejoinAfterMs(e):[1e3,2e3,5e3][e-1]||1e4,this.reconnectAfterMs=e=>t.reconnectAfterMs?t.reconnectAfterMs(e):[10,50,100,150,200,250,500,1e3,2e3][e-1]||5e3,this.logger=t.logger||null,!this.logger&&t.debug&&(this.logger=(e,t,n)=>{console.log(`${e}: ${t}`,n)}),this.longpollerTimeout=t.longpollerTimeout||2e4,this.params=ea(t.params||{}),this.endPoint=`${e}/${da.websocket}`,this.vsn=t.vsn||ia,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new ha(()=>{this.pageHidden?(this.log(`Not reconnecting as page is hidden!`),this.teardown()):this.teardown(async()=>{t.beforeReconnect&&await t.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=t.authToken&&ea(t.authToken)}getLongPollTransport(){return ya}replaceTransport(e){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&=(this.conn.close(),null),this.transport=e}protocol(){return location.protocol.match(/^https/)?`wss`:`ws`}endPointURL(){let e=_a.appendParams(_a.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return e.charAt(0)===`/`?e.charAt(1)===`/`?`${this.protocol()}:${e}`:`${this.protocol()}://${location.host}${e}`:e}disconnect(e,t,n){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,e&&e()},t,n)}connect(e){e&&(console&&console.log(`passing params to connect is deprecated. Instead pass :params to the Socket constructor`),this.params=ea(e)),(!this.conn||this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==ya?this.connectWithFallback(ya,this.longPollFallbackMs):this.transportConnect())}log(e,t,n){this.logger&&this.logger(e,t,n)}hasLogger(){return this.logger!==null}onOpen(e){let t=this.makeRef();return this.stateChangeCallbacks.open.push([t,e]),t}onClose(e){let t=this.makeRef();return this.stateChangeCallbacks.close.push([t,e]),t}onError(e){let t=this.makeRef();return this.stateChangeCallbacks.error.push([t,e]),t}onMessage(e){let t=this.makeRef();return this.stateChangeCallbacks.message.push([t,e]),t}onHeartbeat(e){this.heartbeatCallback=e}ping(e){if(!this.isConnected())return!1;let t=this.makeRef(),n=Date.now();this.push({topic:`phoenix`,event:`heartbeat`,payload:{},ref:t});let r=this.onMessage(i=>{i.ref===t&&(this.off([r]),e(Date.now()-n))});return!0}transportName(e){return e===ya?`LongPoll`:e.name}transportConnect(){this.connectClock++,this.closeWasClean=!1;let e;this.authToken&&(e=[`phoenix`,`${pa}${btoa(this.authToken()).replace(/=/g,``)}`]),this.conn=new this.transport(this.endPointURL(),e),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(e){return this.sessionStore&&this.sessionStore.getItem(e)}storeSession(e,t){this.sessionStore&&this.sessionStore.setItem(e,t)}connectWithFallback(e,t=2500){clearTimeout(this.fallbackTimer);let n=!1,r=!0,i,a,o=this.transportName(e),s=t=>{this.log(`transport`,`falling back to ${o}...`,t),this.off([i,a]),r=!1,this.replaceTransport(e),this.transportConnect()};if(this.getSession(`phx:fallback:${o}`))return s(`memorized`);this.fallbackTimer=setTimeout(s,t),a=this.onError(e=>{this.log(`transport`,`error`,e),r&&!n&&(clearTimeout(this.fallbackTimer),s(e))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(n=!0,!r){let t=this.transportName(e);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${t}`,`true`),this.log(`transport`,`established ${t} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(s,t),this.ping(e=>{this.log(`transport`,`connected to primary after`,e),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log(`transport`,`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks(`open`)}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log(`transport`,`heartbeat timeout. Attempting to re-establish connection`);try{this.heartbeatCallback(`timeout`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.triggerChanError(Error(`heartbeat timeout`)),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),oa,`heartbeat timeout`)}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(e,t,n){if(!this.conn)return e&&e();let r=this.conn;this.waitForBufferDone(r,()=>{t?r.close(t,n||``):r.close(),this.waitForSocketClosed(r,()=>{this.conn===r&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),e&&e()})})}waitForBufferDone(e,t,n=1){n===5||!e.bufferedAmount?t():setTimeout(()=>{this.waitForBufferDone(e,t,n+1)},150*n)}waitForSocketClosed(e,t,n=1){n===5||e.readyState===ca.closed?t():setTimeout(()=>{this.waitForSocketClosed(e,t,n+1)},150*n)}onConnClose(e){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log(`transport`,`close`,e),this.triggerChanError(e),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks(`close`,e)}onConnError(e){this.hasLogger()&&this.log(`transport`,`error`,e);let t=this.transport,n=this.establishedConnections;this.triggerStateCallbacks(`error`,e,t,n),(t===this.transport||n>0)&&this.triggerChanError(e)}triggerChanError(e){this.channels.forEach(t=>{t.isErrored()||t.isLeaving()||t.isClosed()||t.trigger(ua.error,e)})}connectionState(){switch(this.conn&&this.conn.readyState){case ca.connecting:return`connecting`;case ca.open:return`open`;case ca.closing:return`closing`;default:return`closed`}}isConnected(){return this.connectionState()===`open`}remove(e){this.off(e.stateChangeRefs),this.channels=this.channels.filter(t=>t!==e)}off(e){for(let t in this.stateChangeCallbacks)this.stateChangeCallbacks[t]=this.stateChangeCallbacks[t].filter(([t])=>e.indexOf(t)===-1)}channel(e,t={}){let n=new ga(e,t,this);return this.channels.push(n),n}push(e){if(this.hasLogger()){let{topic:t,event:n,payload:r,ref:i,join_ref:a}=e;this.log(`push`,`${t} ${n} (${a}, ${i})`,r)}this.isConnected()?this.encode(e,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(e,e=>this.conn.send(e)))}makeRef(){let e=this.ref+1;return this.ref=e===this.ref?0:e,this.ref.toString()}sendHeartbeat(){if(!this.isConnected())try{this.heartbeatCallback(`disconnected`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}else if(this.pendingHeartbeatRef)this.heartbeatTimeout();else{this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:`phoenix`,event:`heartbeat`,payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback(`sent`)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}onConnMessage(e){this.decode(e.data,e=>{let{topic:t,event:n,payload:r,ref:i,join_ref:a}=e;if(i&&i===this.pendingHeartbeatRef){let e=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(r.status===`ok`?`ok`:`error`,e)}catch(e){this.log(`error`,`error in heartbeat callback`,e)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log(`receive`,`${r.status||``} ${t} ${n} ${i&&`(`+i+`)`||``}`.trim(),r);for(let e=0;e<this.channels.length;e++){let o=this.channels[e];o.isMember(t,n,r,a)&&o.trigger(n,r,i,a)}this.triggerStateCallbacks(`message`,e)})}triggerStateCallbacks(e,...t){try{this.stateChangeCallbacks[e].forEach(([n,r])=>{try{r(...t)}catch(t){this.log(`error`,`error in ${e} callback`,t)}})}catch(t){this.log(`error`,`error triggering ${e} callbacks`,t)}}leaveOpenTopic(e){let t=this.channels.find(t=>t.topic===e&&(t.isJoined()||t.isJoining()));t&&(this.hasLogger()&&this.log(`transport`,`leaving duplicate topic "${e}"`),t.leave())}},Ca=class e{constructor(t,n){let r=Ea(n);this.presence=new ba(t.getChannel(),r),this.presence.onJoin((n,r,i)=>{let a=e.onJoinPayload(n,r,i);t.getChannel().trigger(`presence`,a)}),this.presence.onLeave((n,r,i)=>{let a=e.onLeavePayload(n,r,i);t.getChannel().trigger(`presence`,a)}),this.presence.onSync(()=>{t.getChannel().trigger(`presence`,{event:`sync`})})}get state(){return e.transformState(this.presence.state)}static transformState(e){return e=Ta(e),Object.getOwnPropertyNames(e).reduce((t,n)=>(t[n]=wa(e[n]),t),{})}static onJoinPayload(e,t,n){return{event:`join`,key:e,currentPresences:eo(t),newPresences:wa(n)}}static onLeavePayload(e,t,n){return{event:`leave`,key:e,currentPresences:eo(t),leftPresences:wa(n)}}};function wa(e){return e.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),n=Object.defineProperties({},t);return n.presence_ref=n.phx_ref,delete n.phx_ref,delete n.phx_ref_prev,n})}function Ta(e){return JSON.parse(JSON.stringify(e))}function Ea(e){return e?.events&&{events:e.events}}function eo(e){return e?.metas?wa(e):[]}var to;{let e=to||={};e.SYNC=`sync`,e.JOIN=`join`,e.LEAVE=`leave`}var no=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Ca(this.channel.channelAdapter,t)}};function ro(e){if(e instanceof Error)return e;if(typeof e==`string`)return Error(e);if(e&&typeof e==`object`){let t=e;if(typeof t.code==`number`){let n=typeof t.reason==`string`&&t.reason?` (${t.reason})`:``;return Error(`socket closed: ${t.code}${n}`,{cause:e})}return Error(`channel error: transport failure`,{cause:e})}return Error(`channel error: connection lost`)}var io=class{constructor(e,t,n){let r=ao(n);this.channel=e.getSocket().channel(t,r),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,n){let r;try{r=this.channel.push(e,t,n)}catch{throw Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>100){let e=this.channel.pushBuffer.shift();e.cancelTimeout(),this.socket.log(`channel`,`discarded push due to buffer overflow: ${e.event}`,e.payload())}return r}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===pi.joined}isJoined(){return this.state===pi.joined}isJoining(){return this.state===pi.joining}isClosed(){return this.state===pi.closed}isLeaving(){return this.state===pi.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function ao(e){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:``,enabled:!1},private:!1},e.config)}}var oo=/[,()"\\]/,so=e=>oo.test(e)||e!==e.trim(),co=e=>`"${e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}"`,lo=e=>{let t=e===null?`null`:String(e);return so(t)?co(t):t},uo=e=>e===null?`null`:String(e),fo=(e,t)=>{if(e===`in`){let e=Array.isArray(t)?t:[t];if(e.length===0)throw Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(e)).map(e=>lo(e)).join(`,`)})`}return e===`is`?`is.${uo(t)}`:`${e}.${lo(t)}`},po=class{constructor(){this.filters=[]}add(e,t,n,r=!1){let i=r?`not.`:``;return this.filters.push(`${e}=${i}${fo(t,n)}`),this}eq(e,t){return this.add(e,`eq`,t)}neq(e,t){return this.add(e,`neq`,t)}gt(e,t){return this.add(e,`gt`,t)}gte(e,t){return this.add(e,`gte`,t)}lt(e,t){return this.add(e,`lt`,t)}lte(e,t){return this.add(e,`lte`,t)}in(e,t){return this.add(e,`in`,t)}like(e,t){return this.add(e,`like`,t)}ilike(e,t){return this.add(e,`ilike`,t)}match(e,t){return this.add(e,`match`,t)}imatch(e,t){return this.add(e,`imatch`,t)}is(e,t){return this.add(e,`is`,t)}isDistinct(e,t){return this.add(e,`isdistinct`,t)}not(e,t,n){return this.add(e,t,n,!0)}build(){return this.filters.join(`,`)}toString(){return this.build()}},mo;{let e=mo||={};e.ALL=`*`,e.INSERT=`INSERT`,e.UPDATE=`UPDATE`,e.DELETE=`DELETE`}var ho;{let e=ho||={};e.BROADCAST=`broadcast`,e.PRESENCE=`presence`,e.POSTGRES_CHANGES=`postgres_changes`,e.SYSTEM=`system`}var go;{let e=go||={};e.SUBSCRIBED=`SUBSCRIBED`,e.TIMED_OUT=`TIMED_OUT`,e.CLOSED=`CLOSED`,e.CHANNEL_ERROR=`CHANNEL_ERROR`}var _o=class e{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},n){if(this.topic=e,this.params=t,this.socket=n,this.bindings={},this.subTopic=e.replace(/^realtime:/i,``),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:``,enabled:!1},private:!1},t.config),this.channelAdapter=new io(this.socket.socketAdapter,e,this.params),this.presence=new no(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Ei(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&this.params.config?.broadcast?.replay)throw Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:n,presence:r,private:i,postgres_changes_options:a}}=this.params,o=this.bindings.postgres_changes?.map(e=>e.filter)??[],s=!!this.bindings[ho.PRESENCE]&&this.bindings[ho.PRESENCE].length>0||this.params.config.presence?.enabled===!0,c={},l=Object.assign({broadcast:n,presence:Object.assign(Object.assign({},r),{enabled:s}),postgres_changes:o,private:i},a?{postgres_changes_options:a}:{});this.socket.accessTokenValue&&(c.access_token=this.socket.accessTokenValue),this._onError(t=>{e?.(go.CHANNEL_ERROR,ro(t))}),this._onClose(()=>e?.(go.CLOSED)),this.updateJoinPayload(Object.assign({config:l},c)),this._updateFilterMessage();let u=a?.wait&&o.length>0?Math.max(t,(a.timeout??di)+fi):t;this.channelAdapter.subscribe(u).receive(`ok`,async({postgres_changes:t})=>{this.socket._isManualToken()||this.socket.setAuth(),t===void 0?e?.(go.SUBSCRIBED):this._updatePostgresBindings(t,e)}).receive(`error`,t=>{this.state=pi.errored;let n=Object.values(t).join(`, `)||`error`;e?.(go.CHANNEL_ERROR,Error(n,{cause:t}))}).receive(`timeout`,()=>{e?.(go.TIMED_OUT)})}return this}_updatePostgresBindings(t,n){let r=this.bindings.postgres_changes,i=r?.length??0,a=[];for(let o=0;o<i;o++){let i=r[o],{filter:{event:s,schema:c,table:l,filter:u}}=i,d=t&&t[o];if(d&&d.event===s&&e.isFilterValueEqual(d.schema,c)&&e.isFilterValueEqual(d.table,l)&&e.isFilterValueEqual(d.filter,u))a.push(Object.assign(Object.assign({},i),{id:d.id}));else{this.unsubscribe(),this.state=pi.errored,n?.(go.CHANNEL_ERROR,Error(`mismatch between server and client bindings for postgres changes`));return}}this.bindings.postgres_changes=a,this.state!=pi.errored&&n&&n(go.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:`presence`,event:`track`,payload:e},t)}async untrack(e={}){return await this.send({type:`presence`,event:`untrack`},e)}on(e,t,n){let r=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),i=e===ho.PRESENCE||e===ho.POSTGRES_CHANGES;if(r&&i)throw this.socket.log(`channel`,`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,n)}async httpSend(e,t,n={}){if(t==null)return Promise.reject(Error(`Payload is required for httpSend()`));let r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),i={apikey:this.socket.apiKey?this.socket.apiKey:``,"Content-Type":r?`application/octet-stream`:`application/json`};this.socket.accessTokenValue&&(i.Authorization=`Bearer ${this.socket.accessTokenValue}`);let a=new URL(this.broadcastEndpointURL);if(a.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&a.searchParams.set(`private`,`true`),n.persist){if(!this.private)return Promise.reject(Error(`Realtime httpSend() cannot store a message on a public channel.`));let e=typeof n.persist==`object`?n.persist.ttl:void 0;e===void 0?a.searchParams.set(`persist`,`true`):a.searchParams.set(`persist[ttl]`,String(e))}let o={method:`POST`,headers:i,body:r?t:JSON.stringify(t)},s=await this._fetchWithTimeout(a.toString(),o,n.timeout??this.timeout);if(s.status===202)return{success:!0};if(s.status===404)return Promise.reject(Error(`httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md`));let c=s.statusText;try{let e=await s.json();c=e.error||e.message||c}catch{}return Promise.reject(Error(c))}async send(e,t={}){if(e.type===`broadcast`&&e.persist&&(!this.private||this.socket.vsn===`1.0.0`)){let e=this.private?`Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.`:`Realtime send() cannot store a message on a public channel.`;return this.socket.hasLogger()?this.socket.log(`channel`,e):console.error(e),`error`}if(!this.channelAdapter.canPush()&&e.type===`broadcast`){let n=`Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.`;this.socket.hasLogger()?this.socket.log(`channel`,n):console.warn(n);let{event:r,payload:i}=e;if(e.persist){let e=`Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.`;return this.socket.hasLogger()?this.socket.log(`channel`,e):console.error(e),`error`}let a={apikey:this.socket.apiKey?this.socket.apiKey:``,"Content-Type":`application/json`};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);let o={method:`POST`,headers:a,body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:i,private:this.private}]})};try{let e=await this._fetchWithTimeout(this.broadcastEndpointURL,o,t.timeout??this.timeout);return await e.body?.cancel(),e.ok?`ok`:`error`}catch(e){return e instanceof Error&&e.name===`AbortError`?`timed out`:`error`}}return new Promise(n=>{let r=this.channelAdapter.push(e.type,e,t.timeout??this.timeout);e.type===`broadcast`&&!this.params?.config?.broadcast?.ack&&n(`ok`),r.receive(`ok`,()=>n(`ok`)),r.receive(`error`,t=>n(e.persist&&typeof t?.error==`string`?t.error:`error`)),r.receive(`timeout`,()=>n(`timed out`))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive(`ok`,()=>t(`ok`)).receive(`timeout`,()=>t(`timed out`)).receive(`error`,()=>t(`error`))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,n){let r=new AbortController,i=setTimeout(()=>r.abort(),n),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),a}_on(t,n,r){let i=t.toLocaleLowerCase(),a=n?.filter;if((a instanceof po||typeof a==`object`&&a&&typeof a.build==`function`)&&(n=Object.assign(Object.assign({},n),{filter:a.build()})),i===ho.POSTGRES_CHANGES&&this.bindings[i]?.find(t=>e.isSamePostgresFilter(t.filter,n)))return this.socket.log(`error`,`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,n),this;let o=this.channelAdapter.on(t,r),s={type:i,filter:n,callback:r,ref:o};return this.bindings[i]?this.bindings[i].push(s):this.bindings[i]=[s],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,n)=>{let r=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(r,n))return!1;let i=this.bindings[r]?.find(t=>t.ref===e.ref);if(!i)return!0;if([`broadcast`,`presence`,`postgres_changes`].includes(r)){if(`id`in i){let e=i.id,n=i.filter?.event;return e&&t.ids?.includes(e)&&(n===`*`||n?.toLocaleLowerCase()===t.data?.type.toLocaleLowerCase())}{let e=(i?.filter?.event)?.toLocaleLowerCase();return e===`*`||e===(t?.event)?.toLocaleLowerCase()}}return i.type.toLocaleLowerCase()===r})}_notThisChannelEvent(e,t){let{close:n,error:r,leave:i,join:a}=mi;return t&&[n,r,i,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,n)=>{if(typeof t==`object`&&`ids`in t){let e=t.data,{schema:n,table:r,commit_timestamp:i,type:a,errors:o}=e;return Object.assign(Object.assign({},{schema:n,table:r,commit_timestamp:i,eventType:a,new:{},old:{},errors:o}),this._getPayloadRecords(e))}return t})}copyBindings(e){if(this.joinedOnce)throw Error(`cannot copy bindings into joined channel`);for(let t in e.bindings)for(let n of e.bindings[t])this._on(n.type,n.filter,n.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(t,n){let r=(t?.select)?.join()??void 0,i=(n?.select)?.join()??void 0;return t?.event===n?.event&&e.isFilterValueEqual(t?.schema,n?.schema)&&e.isFilterValueEqual(t?.table,n?.table)&&e.isFilterValueEqual(t?.filter,n?.filter)&&r===i}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type===`INSERT`||e.type===`UPDATE`)&&(t.new=_i(e.columns,e.record)),(e.type===`UPDATE`||e.type===`DELETE`)&&(t.old=_i(e.columns,e.old_record)),t}},vo=class{constructor(e,t){this.socket=new Sa(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,n,r=1e4){return new Promise(i=>{setTimeout(()=>i(`timeout`),r),this.socket.disconnect(()=>{e(),i(`ok`)},t,n)})}push(e){this.socket.push(e)}log(e,t,n){this.socket.log(e,t,n)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==hi.connecting}isDisconnecting(){return this.socket.connectionState()==hi.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}},yo={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},bo=[1e3,2e3,5e3,1e4],xo=1e4;function So(){let e=new Map;return{get length(){return e.size},clear(){e.clear()},getItem(t){return e.has(t)?e.get(t):null},key(t){return Array.from(e.keys())[t]??null},removeItem(t){e.delete(t)},setItem(t,n){e.set(t,String(n))}}}function Co(){try{if(typeof globalThis<`u`&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return So()}var wo=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,To=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){if(this.channels=[],this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint=``,this.headers={},this.params={},this.ref=0,this.serializer=new gi,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),!t?.params?.apikey)throw Error(`API key is required to connect to Realtime`);this.apiKey=t.params.apikey;let n=this._initializeOptions(t);this.socketAdapter=new vo(e,n),this.httpEndpoint=Ei(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely(`connect`),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?`ok`:await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t===`ok`&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async e=>{let t=await e.unsubscribe();return e.teardown(),t}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,n){this.socketAdapter.log(e,t,n)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||hi.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let n=`realtime:${e}`,r=this.getChannels().find(e=>e.topic===n);if(r)return r;{let n=new _o(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(n),n}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,n=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=n);try{await n}finally{this._authPromise===n&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log(`transport`,`no channels remaining, scheduling disconnect`),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0?(this.log(`transport`,`disconnecting immediately - no channels`),this.disconnect()):(this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log(`transport`,`deferred disconnect fired - no channels, disconnecting`),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log(`transport`,`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`))}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log(`transport`,`pending disconnect cancelled - channel activity detected`),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let n,r=!1;if(e)n=e,r=!0;else if(this.accessToken)try{n=await this.accessToken()}catch(e){this.log(`error`,`Error fetching access token from callback`,e),n=this.accessTokenValue}else n=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:r&&(this._manuallySetToken=!0),this.accessTokenValue!=n&&(this.accessTokenValue=n,this.channels.forEach(e=>{let t={access_token:n,version:oi};e.updateJoinPayload(t),e.joinedOnce&&e.channelAdapter.isJoined()&&e.channelAdapter.push(mi.access_token,{access_token:n})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e=`general`){this._isManualToken()||this.setAuth().catch(t=>{this.log(`error`,`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(e=>{this.log(`error`,`error waiting for auth on connect`,e)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,n)=>{t!==`disconnected`&&(t==`sent`&&this._setAuthSafely(),e&&e(t,n))}}_startWorkerHeartbeat(){this.workerUrl?this.log(`worker`,`starting worker for from ${this.workerUrl}`):this.log(`worker`,`starting default worker`);let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=e=>{this.log(`worker`,`worker error`,e.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=e=>{e.data.event===`keepAlive`&&this.sendHeartbeat()},this.workerRef.postMessage({event:`start`,interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&=(this.log(`worker`,`terminating worker`),this.workerRef.terminate(),void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let e=new Blob([wo],{type:`application/javascript`});t=URL.createObjectURL(e)}return t}_initializeOptions(e){this.worker=e?.worker??!1,this.accessToken=e?.accessToken??null;let t={};t.timeout=e?.timeout??ui,t.heartbeatIntervalMs=e?.heartbeatIntervalMs??yo.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=e?.disconnectOnEmptyChannelsAfterMs??2*(e?.heartbeatIntervalMs??yo.HEARTBEAT_INTERVAL),t.transport=e?.transport??ai.getWebSocketConstructor(),t.params=e?.params,t.logger=e?.logger,t.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),t.sessionStorage=e?.sessionStorage??Co(),t.reconnectAfterMs=e?.reconnectAfterMs??(e=>bo[e-1]||xo);let n,r,i=e?.vsn??li;switch(i){case si:n=(e,t)=>t(JSON.stringify(e)),r=(e,t)=>t(JSON.parse(e));break;case ci:n=this.serializer.encode.bind(this.serializer),r=this.serializer.decode.bind(this.serializer);break;default:throw Error(`Unsupported serializer version: ${i}`)}if(t.vsn=i,t.encode=e?.encode??n,t.decode=e?.decode??r,t.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,t.params=Object.assign(Object.assign({},t.params),{log_level:this.logLevel})),this.worker){if(typeof window<`u`&&!window.Worker)throw Error(`Web Worker is not supported`);this.workerUrl=e?.workerUrl,t.autoSendHeartbeat=!this.worker}return t}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}},Eo=class extends Error{constructor(e,t){super(e),this.name=`IcebergError`,this.status=t.status,this.icebergType=t.icebergType,this.icebergCode=t.icebergCode,this.details=t.details,this.isCommitStateUnknown=t.icebergType===`CommitStateUnknownException`||[500,502,504].includes(t.status)&&t.icebergType?.includes(`CommitState`)===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function es(e,t,n){let r=new URL(t,e);if(n)for(let[e,t]of Object.entries(n))t!==void 0&&r.searchParams.set(e,t);return r.toString()}async function ts(e){return!e||e.type===`none`?{}:e.type===`bearer`?{Authorization:`Bearer ${e.token}`}:e.type===`header`?{[e.name]:e.value}:e.type===`custom`?await e.getHeaders():{}}function ns(e){let t=e.fetchImpl??globalThis.fetch;return{async request({method:n,path:r,query:i,body:a,headers:o}){let s=es(e.baseUrl,r,i),c=await ts(e.auth),l=await t(s,{method:n,headers:{...a?{"Content-Type":`application/json`}:{},...c,...o},body:a?JSON.stringify(a):void 0}),u=await l.text(),d=(l.headers.get(`content-type`)||``).includes(`application/json`),f=d&&u?JSON.parse(u):u;if(!l.ok){let e=d?f:void 0,t=e?.error;throw new Eo(t?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:t?.type,icebergCode:t?.code,details:e})}return{status:l.status,headers:l.headers,data:f}}}}function rs(e){return e.join(``)}var is=class{constructor(e,t=``){this.client=e,this.prefix=t}async listNamespaces(e){let t=e?{parent:rs(e.namespace)}:void 0;return(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces`,query:t})).data.namespaces.map(e=>({namespace:e}))}async createNamespace(e,t){let n={namespace:e.namespace,properties:t?.properties};return(await this.client.request({method:`POST`,path:`${this.prefix}/namespaces`,body:n})).data}async dropNamespace(e){await this.client.request({method:`DELETE`,path:`${this.prefix}/namespaces/${rs(e.namespace)}`})}async loadNamespaceMetadata(e){return{properties:(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${rs(e.namespace)}`})).data.properties}}async namespaceExists(e){try{return await this.client.request({method:`HEAD`,path:`${this.prefix}/namespaces/${rs(e.namespace)}`}),!0}catch(e){if(e instanceof Eo&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(e,t){try{return await this.createNamespace(e,t)}catch(e){if(e instanceof Eo&&e.status===409)return;throw e}}};function as(e){return e.join(``)}var os=class{constructor(e,t=``,n){this.client=e,this.prefix=t,this.accessDelegation=n}async listTables(e){return(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${as(e.namespace)}/tables`})).data.identifiers}async createTable(e,t){let n={};return this.accessDelegation&&(n[`X-Iceberg-Access-Delegation`]=this.accessDelegation),(await this.client.request({method:`POST`,path:`${this.prefix}/namespaces/${as(e.namespace)}/tables`,body:t,headers:n})).data.metadata}async updateTable(e,t){let n=await this.client.request({method:`POST`,path:`${this.prefix}/namespaces/${as(e.namespace)}/tables/${e.name}`,body:t});return{"metadata-location":n.data[`metadata-location`],metadata:n.data.metadata}}async dropTable(e,t){await this.client.request({method:`DELETE`,path:`${this.prefix}/namespaces/${as(e.namespace)}/tables/${e.name}`,query:{purgeRequested:String(t?.purge??!1)}})}async loadTable(e){let t={};return this.accessDelegation&&(t[`X-Iceberg-Access-Delegation`]=this.accessDelegation),(await this.client.request({method:`GET`,path:`${this.prefix}/namespaces/${as(e.namespace)}/tables/${e.name}`,headers:t})).data.metadata}async tableExists(e){let t={};this.accessDelegation&&(t[`X-Iceberg-Access-Delegation`]=this.accessDelegation);try{return await this.client.request({method:`HEAD`,path:`${this.prefix}/namespaces/${as(e.namespace)}/tables/${e.name}`,headers:t}),!0}catch(e){if(e instanceof Eo&&e.status===404)return!1;throw e}}async createTableIfNotExists(e,t){try{return await this.createTable(e,t)}catch(n){if(n instanceof Eo&&n.status===409)return await this.loadTable({namespace:e.namespace,name:t.name});throw n}}},ss=class{constructor(e){let t=`v1`;e.catalogName&&(t+=`/${e.catalogName}`);let n=e.baseUrl.endsWith(`/`)?e.baseUrl:`${e.baseUrl}/`;this.client=ns({baseUrl:n,auth:e.auth,fetchImpl:e.fetch}),this.accessDelegation=e.accessDelegation?.join(`,`),this.namespaceOps=new is(this.client,t),this.tableOps=new os(this.client,t,this.accessDelegation)}async listNamespaces(e){return this.namespaceOps.listNamespaces(e)}async createNamespace(e,t){return this.namespaceOps.createNamespace(e,t)}async dropNamespace(e){await this.namespaceOps.dropNamespace(e)}async loadNamespaceMetadata(e){return this.namespaceOps.loadNamespaceMetadata(e)}async listTables(e){return this.tableOps.listTables(e)}async createTable(e,t){return this.tableOps.createTable(e,t)}async updateTable(e,t){return this.tableOps.updateTable(e,t)}async dropTable(e,t){await this.tableOps.dropTable(e,t)}async loadTable(e){return this.tableOps.loadTable(e)}async namespaceExists(e){return this.namespaceOps.namespaceExists(e)}async tableExists(e){return this.tableOps.tableExists(e)}async createNamespaceIfNotExists(e,t){return this.namespaceOps.createNamespaceIfNotExists(e,t)}async createTableIfNotExists(e,t){return this.tableOps.createTableIfNotExists(e,t)}};function cs(e){"@babel/helpers - typeof";return cs=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},cs(e)}function ls(e,t){if(cs(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(cs(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function us(e,t,n){return(t=function(e){var t=ls(e,`string`);return cs(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ds(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function k(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?ds(Object(n),!0).forEach(function(t){us(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ds(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var fs=class extends Error{constructor(e,t=`storage`,n,r){super(e),this.__isStorageError=!0,this.namespace=t,this.name=t===`vectors`?`StorageVectorsError`:`StorageError`,this.status=n,this.statusCode=r}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function ps(e){return typeof e==`object`&&!!e&&`__isStorageError`in e}var ms=class extends fs{constructor(e,t,n,r=`storage`,i){super(e,r,t,n),this.name=r===`vectors`?`StorageVectorsApiError`:`StorageApiError`,this.status=t,this.statusCode=n,this.code=i}toJSON(){return k(k({},super.toJSON()),{},{code:this.code})}},hs=class extends fs{constructor(e,t,n=`storage`){super(e,n),this.name=n===`vectors`?`StorageVectorsUnknownError`:`StorageUnknownError`,this.originalError=t}};function gs(e,t,n){let r=k({},e),i=t.toLowerCase();for(let e of Object.keys(r))e.toLowerCase()===i&&delete r[e];return r[i]=n,r}function _s(e){let t={};for(let[n,r]of Object.entries(e))t[n.toLowerCase()]=r;return t}var vs=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),ys=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},bs=e=>{if(Array.isArray(e))return e.map(e=>bs(e));if(typeof e==`function`||e!==Object(e))return e;let t={};return Object.entries(e).forEach(([e,n])=>{let r=e.replace(/([-_][a-z])/gi,e=>e.toUpperCase().replace(/[-_]/g,``));t[r]=bs(n)}),t},xs=e=>!e||typeof e!=`string`||e.length===0||e.length>100||e.trim()!==e||e.includes(`/`)||e.includes(`\\`)?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(e),Ss=e=>e.split(`/`).map(encodeURIComponent).join(`/`),Cs=e=>{if(typeof e==`object`&&e){let t=e;if(typeof t.msg==`string`)return t.msg;if(typeof t.message==`string`)return t.message;if(typeof t.error_description==`string`)return t.error_description;if(typeof t.error==`string`)return t.error;if(typeof t.error==`object`&&t.error!==null){let e=t.error;if(typeof e.message==`string`)return e.message}}return JSON.stringify(e)},ws=async(e,t,n,r)=>{if(typeof e==`object`&&e&&`json`in e&&typeof e.json==`function`){let n=e,i=parseInt(String(n.status),10);Number.isFinite(i)||(i=500),n.json().then(e=>{let n=e?.statusCode||e?.code||i+``;t(new ms(Cs(e),i,n,r,e?.code))}).catch(()=>{let e=i+``;t(new ms(n.statusText||`HTTP ${i} error`,i,e,r))})}else t(new hs(Cs(e),e,r))},Ts=(e,t,n,r)=>{let i={method:e,headers:t?.headers||{}};if(e===`GET`||e===`HEAD`||!r)return k(k({},i),n);if(ys(r)){let e=t?.headers||{},n;for(let[t,r]of Object.entries(e))t.toLowerCase()===`content-type`&&(n=r);i.headers=gs(e,`Content-Type`,n??`application/json`),i.body=JSON.stringify(r)}else i.body=r;return t?.duplex&&(i.duplex=t.duplex),k(k({},i),n)};async function Es(e,t,n,r,i,a,o){return new Promise((s,c)=>{e(n,Ts(t,r,i,a)).then(e=>{if(!e.ok)throw e;if(r?.noResolveJson)return e;if(o===`vectors`){let t=e.headers.get(`content-type`);if(e.headers.get(`content-length`)===`0`||e.status===204||!t||!t.includes(`application/json`))return{}}return e.json()}).then(e=>s(e)).catch(e=>ws(e,c,r,o))})}function ec(e=`storage`){return{get:async(t,n,r,i)=>Es(t,`GET`,n,r,i,void 0,e),post:async(t,n,r,i,a)=>Es(t,`POST`,n,i,a,r,e),put:async(t,n,r,i,a)=>Es(t,`PUT`,n,i,a,r,e),head:async(t,n,r,i)=>Es(t,`HEAD`,n,k(k({},r),{},{noResolveJson:!0}),i,void 0,e),remove:async(t,n,r,i,a)=>Es(t,`DELETE`,n,i,a,r,e)}}var{get:tc,post:nc,put:rc,head:ic,remove:ac}=ec(`storage`),oc=ec(`vectors`),sc=class{constructor(e,t={},n,r=`storage`){this.shouldThrowOnError=!1,this.url=e,this.headers=_s(t),this.fetch=vs(n),this.namespace=r}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=gs(this.headers,e,t),this}async handleOperation(e){var t=this;try{return{data:await e(),error:null}}catch(e){if(t.shouldThrowOnError)throw e;if(ps(e))return{data:null,error:e};throw e}}},cc=Symbol.toStringTag,lc=class{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t,this[cc]=`StreamDownloadBuilder`,this.promise=null}then(e,t){return this.getPromise().then(e,t)}catch(e){return this.getPromise().catch(e)}finally(e){return this.getPromise().finally(e)}getPromise(){return this.promise||=this.execute(),this.promise}async execute(){var e=this;try{return{data:(await e.downloadFn()).body,error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(ps(t))return{data:null,error:t};throw t}}},uc=Symbol.toStringTag,dc=class{constructor(e,t){this.downloadFn=e,this.shouldThrowOnError=t,this[uc]=`BlobDownloadBuilder`,this.promise=null}asStream(){return new lc(this.downloadFn,this.shouldThrowOnError)}then(e,t){return this.getPromise().then(e,t)}catch(e){return this.getPromise().catch(e)}finally(e){return this.getPromise().finally(e)}getPromise(){return this.promise||=this.execute(),this.promise}async execute(){var e=this;try{return{data:await(await e.downloadFn()).blob(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(ps(t))return{data:null,error:t};throw t}}};function fc(e,t){let n=new URL(e),r=t.pathname.endsWith(`/`)?t.pathname:`${t.pathname}/`;if(n.origin!==t.origin||!n.pathname.startsWith(r))throw new fs(`Object path escapes the intended bucket endpoint`);return n.href}var pc={limit:100,offset:0,sortBy:{column:`name`,order:`asc`}},mc={cacheControl:`3600`,contentType:`text/plain;charset=UTF-8`,upsert:!1};function hc(e){let t=Object.fromEntries(Object.entries(e??{}).filter(([,e])=>e!==void 0));return k(k({},mc),t)}var gc=class extends sc{constructor(e,t={},n,r){super(e,t,r,`storage`),this.bucketId=n}async uploadOrUpdate(e,t,n,r){var i=this;return i.handleOperation(async()=>{let a,o=hc(r),s=k(k({},i.headers),e===`POST`&&{"x-upsert":String(o.upsert)}),c=o.metadata;if(typeof Blob<`u`&&n instanceof Blob||typeof FormData<`u`&&n instanceof FormData?a=i.prepareUploadFormData(n,o):(a=n,s[`cache-control`]=`max-age=${o.cacheControl}`,s[`content-type`]=o.contentType,o.contentEncoding&&(s[`content-encoding`]=o.contentEncoding),c&&(s[`x-metadata`]=i.toBase64(i.encodeMetadata(c))),(typeof ReadableStream<`u`&&a instanceof ReadableStream||a&&typeof a==`object`&&`pipe`in a&&typeof a.pipe==`function`)&&!o.duplex&&(o.duplex=`half`)),r?.headers)for(let[e,t]of Object.entries(r.headers))s=gs(s,e,t);let l=i._removeEmptyFolders(t),u=await(e==`PUT`?rc:nc)(i.fetch,i._getRequestUrl(`object`,l),a,k({headers:s},o?.duplex?{duplex:o.duplex}:{}));return{path:l,id:u.Id,fullPath:u.Key}})}async upload(e,t,n){return this.uploadOrUpdate(`POST`,e,t,n)}async uploadToSignedUrl(e,t,n,r){var i=this;let a=i._removeEmptyFolders(e);return i.handleOperation(async()=>{let e=new URL(i._getRequestUrl(`object/upload/sign`,a));e.searchParams.set(`token`,t);let o,s=hc(r),c=k(k({},i.headers),{"x-upsert":String(s.upsert)}),l=s.metadata;if(typeof Blob<`u`&&n instanceof Blob||typeof FormData<`u`&&n instanceof FormData?o=i.prepareUploadFormData(n,s):(o=n,c[`cache-control`]=`max-age=${s.cacheControl}`,c[`content-type`]=s.contentType,s.contentEncoding&&(c[`content-encoding`]=s.contentEncoding),l&&(c[`x-metadata`]=i.toBase64(i.encodeMetadata(l))),(typeof ReadableStream<`u`&&o instanceof ReadableStream||o&&typeof o==`object`&&`pipe`in o&&typeof o.pipe==`function`)&&!s.duplex&&(s.duplex=`half`)),r?.headers)for(let[e,t]of Object.entries(r.headers))c=gs(c,e,t);return{path:a,fullPath:(await rc(i.fetch,e.toString(),o,k({headers:c},s?.duplex?{duplex:s.duplex}:{}))).Key}})}async createSignedUploadUrl(e,t){var n=this;return n.handleOperation(async()=>{let r=k({},n.headers);t?.upsert&&(r[`x-upsert`]=`true`);let i=await nc(n.fetch,n._getRequestUrl(`object/upload/sign`,e),{},{headers:r}),a=new URL(n.url+i.url),o=a.searchParams.get(`token`);if(!o)throw new fs(`No token returned by API`);return{signedUrl:a.toString(),path:e,token:o}})}async update(e,t,n){return this.uploadOrUpdate(`PUT`,e,t,n)}async move(e,t,n){var r=this;return r.handleOperation(async()=>await nc(r.fetch,`${r.url}/object/move`,{bucketId:r.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket,sourceVersionId:n?.sourceVersionId},{headers:r.headers}))}async copy(e,t,n){var r=this;return r.handleOperation(async()=>{let i=n;return{path:(await nc(r.fetch,`${r.url}/object/copy`,{bucketId:r.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket,sourceVersionId:n?.sourceVersionId,copyMetadata:typeof i?.copyMetadata==`boolean`?i.copyMetadata:void 0,metadata:i?.copyMetadata===!1?i.metadata:void 0},{headers:r.headers})).Key}})}async createSignedUrl(e,t,n){var r=this;return r.handleOperation(async()=>{let i=typeof n?.transform==`object`&&n.transform!==null&&Object.keys(n.transform).length>0,a=await nc(r.fetch,r._getRequestUrl(`object/sign`,e),k(k({expiresIn:t},i?{transform:n.transform}:{}),n?.versionId==null?{}:{versionId:n.versionId}),{headers:r.headers});return{signedUrl:r._toSignedUrl(a.signedURL,n)}})}async createSignedUrls(e,t,n){var r=this;return r.handleOperation(async()=>(await nc(r.fetch,`${r.url}/object/sign/${r.bucketId}`,{expiresIn:t,paths:e},{headers:r.headers})).map(e=>k(k({},e),{},{signedUrl:e.signedURL?r._toSignedUrl(e.signedURL,n):null})))}download(e,t,n){let r=typeof t?.transform==`object`&&t.transform!==null&&Object.keys(t.transform).length>0?`render/image/authenticated`:`object`,i=new URLSearchParams;t?.transform&&this.applyTransformOptsToQuery(i,t.transform),t?.cacheNonce!=null&&i.set(`cacheNonce`,String(t.cacheNonce)),t?.versionId!=null&&i.set(`versionId`,String(t.versionId));let a=i.toString();return new dc(()=>tc(this.fetch,this._getRequestUrl(r,e,{queryString:a}),{headers:this.headers,noResolveJson:!0},n),this.shouldThrowOnError)}async info(e,t){var n=this;let r=new URLSearchParams;t?.versionId!=null&&r.set(`versionId`,String(t.versionId));let i=r.toString();return n.handleOperation(async()=>bs(await tc(n.fetch,n._getRequestUrl(`object/info`,e,{queryString:i}),{headers:n.headers})))}async exists(e){let{error:t}=await this.info(e);if(!t)return{data:!0,error:null};if(t instanceof ms&&(t.code===`NoSuchKey`||t.status===404&&t.code===void 0))return{data:!1,error:t};throw t}getPublicUrl(e,t){let n=this._getFinalPath(e),r=new URLSearchParams;t?.download&&r.set(`download`,t.download===!0?``:t.download),t?.transform&&this.applyTransformOptsToQuery(r,t.transform),t?.cacheNonce!=null&&r.set(`cacheNonce`,String(t.cacheNonce)),t?.versionId!=null&&r.set(`versionId`,String(t.versionId));let i=r.toString(),a=typeof t?.transform==`object`&&t.transform!==null&&Object.keys(t.transform).length>0?`render/image`:`object`;return{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${n}`)+(i?`?${i}`:``)}}}async remove(e){var t=this;return t.handleOperation(async()=>await ac(t.fetch,`${t.url}/object/${t.bucketId}`,{prefixes:e},{headers:t.headers}))}async purgeCache(e,t,n){var r=this;return r.handleOperation(async()=>{let i=new URLSearchParams;t?.transformations&&i.set(`transformations`,`true`);let a=i.toString();return await ac(r.fetch,r._getRequestUrl(`cdn`,e,{encodePath:!0,queryString:a}),{},{headers:r.headers},n)})}async list(e,t,n){var r=this;return r.handleOperation(async()=>{let i=t?.sortBy?k(k({},pc.sortBy),t.sortBy):pc.sortBy,a=k(k(k({},pc),t),{},{sortBy:i,prefix:e||``});return await nc(r.fetch,`${r.url}/object/list/${r.bucketId}`,a,{headers:r.headers},n)})}async listV2(e,t){var n=this;return n.handleOperation(async()=>{let r=k({},e);return await nc(n.fetch,`${n.url}/object/list-v2/${n.bucketId}`,r,{headers:n.headers},t)})}prepareUploadFormData(e,t){let n=new FormData,r=[];e instanceof FormData?e.forEach((e,t)=>{typeof e==`string`?n.append(t,e):r.push([t,e])}):r.push([``,e]),n.has(`cacheControl`)||n.append(`cacheControl`,t.cacheControl),t.metadata&&!n.has(`metadata`)&&n.append(`metadata`,this.encodeMetadata(t.metadata)),t.contentEncoding&&!n.has(`contentEncoding`)&&n.append(`contentEncoding`,t.contentEncoding);for(let[e,t]of r)n.append(e,t);return n}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<`u`?Buffer.from(e).toString(`base64`):btoa(e)}_getRequestUrl(e,t,{encodePath:n=!1,queryString:r=``}={}){let i=this._getFinalPath(t),a=n?Ss(String(this.bucketId)):this.bucketId,o=`${this.url}/${e}/${n?Ss(i):i}${r?`?${r}`:``}`,s=new URL(`${this.url}/${e}/`),c=fc(o,s),l=new URL(`${this.url}/${e}/${a}/`);if(l.pathname.startsWith(s.pathname)){let e=l.pathname.slice(s.pathname.length).split(`/`)[0];e&&(l.pathname=`${s.pathname}${e}/`)}return fc(c,l)}_toSignedUrl(e,t){let n=e.indexOf(`?`),r=n===-1?e:e.slice(0,n),i=n===-1?``:e.slice(n+1),a=new URLSearchParams;t?.download&&a.set(`download`,t.download===!0?``:t.download),t?.cacheNonce!=null&&a.set(`cacheNonce`,String(t.cacheNonce));let o=[i,a.toString()].filter(Boolean).join(`&`),s=encodeURI(`${this.url}${r}`).replace(/%25([0-9A-Fa-f]{2})/g,`%$1`);return o?`${s}?${o}`:s}_getFinalPath(e){return`${this.bucketId}/${e.replace(/^\/+/,``)}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,``).replace(/\/+/g,`/`)}applyTransformOptsToQuery(e,t){return t.width&&e.set(`width`,t.width.toString()),t.height&&e.set(`height`,t.height.toString()),t.resize&&e.set(`resize`,t.resize),t.format&&e.set(`format`,t.format),t.quality&&e.set(`quality`,t.quality.toString()),e}},_c={"X-Client-Info":`storage-js/2.121.0`},vc=class extends sc{constructor(e,t={},n,r){let i=new URL(e);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes(`storage.supabase.`)&&(i.hostname=i.hostname.replace(`supabase.`,`storage.supabase.`));let a=i.href.replace(/\/$/,``),o=k(k({},_c),t);super(a,o,n,`storage`)}async listBuckets(e){var t=this;return t.handleOperation(async()=>{let n=t.listBucketOptionsToQueryString(e);return await tc(t.fetch,`${t.url}/bucket${n}`,{headers:t.headers})})}async getBucket(e){var t=this;return t.handleOperation(async()=>await tc(t.fetch,`${t.url}/bucket/${e}`,{headers:t.headers}))}async createBucket(e,t={public:!1}){var n=this;return n.handleOperation(async()=>await nc(n.fetch,`${n.url}/bucket`,{id:e,name:e,type:t.type,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes,versioning_status:t.versioningStatus},{headers:n.headers}))}async updateBucket(e,t){var n=this;return n.handleOperation(async()=>await rc(n.fetch,`${n.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes,versioning_status:t.versioningStatus},{headers:n.headers}))}async emptyBucket(e){var t=this;return t.handleOperation(async()=>await nc(t.fetch,`${t.url}/bucket/${e}/empty`,{},{headers:t.headers}))}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await ac(t.fetch,`${t.url}/bucket/${e}`,{},{headers:t.headers}))}async getBucketLifecycle(e){var t=this;return t.handleOperation(async()=>await tc(t.fetch,t.bucketLifecycleUrl(e),{headers:t.headers}))}async updateBucketLifecycle(e,t){var n=this;return n.handleOperation(async()=>await rc(n.fetch,n.bucketLifecycleUrl(e),t,{headers:n.headers}))}async deleteBucketLifecycle(e){var t=this;return t.handleOperation(async()=>await ac(t.fetch,t.bucketLifecycleUrl(e),{},{headers:t.headers}))}async purgeBucketCache(e,t,n){var r=this;return r.handleOperation(async()=>{let i=new URLSearchParams;t?.transformations&&i.set(`transformations`,`true`);let a=i.toString();return await ac(r.fetch,`${r.url}/cdn/${Ss(e)}${a?`?${a}`:``}`,{},{headers:r.headers},n)})}bucketLifecycleUrl(e){return`${this.url}/bucket/${Ss(e)}/lifecycle`}listBucketOptionsToQueryString(e){let t={};return e&&(`limit`in e&&(t.limit=String(e.limit)),`offset`in e&&(t.offset=String(e.offset)),e.search&&(t.search=e.search),e.sortColumn&&(t.sortColumn=e.sortColumn),e.sortOrder&&(t.sortOrder=e.sortOrder)),Object.keys(t).length>0?`?`+new URLSearchParams(t).toString():``}},yc=class extends sc{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},_c),t);super(r,i,n,`storage`)}async createBucket(e){var t=this;return t.handleOperation(async()=>await nc(t.fetch,`${t.url}/bucket`,{name:e},{headers:t.headers}))}async listBuckets(e){var t=this;return t.handleOperation(async()=>{let n=new URLSearchParams;e?.limit!==void 0&&n.set(`limit`,e.limit.toString()),e?.offset!==void 0&&n.set(`offset`,e.offset.toString()),e?.sortColumn&&n.set(`sortColumn`,e.sortColumn),e?.sortOrder&&n.set(`sortOrder`,e.sortOrder),e?.search&&n.set(`search`,e.search);let r=n.toString(),i=r?`${t.url}/bucket?${r}`:`${t.url}/bucket`;return await tc(t.fetch,i,{headers:t.headers})})}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await ac(t.fetch,`${t.url}/bucket/${e}`,{},{headers:t.headers}))}from(e){var t=this;if(!xs(e))throw new fs(`Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.`);let n=new ss({baseUrl:this.url,catalogName:e,auth:{type:`custom`,getHeaders:async()=>t.headers},fetch:this.fetch}),r=this.shouldThrowOnError;return new Proxy(n,{get(e,t){let n=e[t];return typeof n==`function`?async(...t)=>{try{return{data:await n.apply(e,t),error:null}}catch(e){if(r)throw e;return{data:null,error:e}}}:n}})}},bc=class extends sc{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},_c),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async createIndex(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/CreateIndex`,e,{headers:t.headers})||{})}async getIndex(e,t){var n=this;return n.handleOperation(async()=>await oc.post(n.fetch,`${n.url}/GetIndex`,{vectorBucketName:e,indexName:t},{headers:n.headers}))}async listIndexes(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/ListIndexes`,e,{headers:t.headers}))}async deleteIndex(e,t){var n=this;return n.handleOperation(async()=>await oc.post(n.fetch,`${n.url}/DeleteIndex`,{vectorBucketName:e,indexName:t},{headers:n.headers})||{})}},xc=class extends sc{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},_c),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async putVectors(e){var t=this;if(e.vectors.length<1||e.vectors.length>500)throw Error(`Vector batch size must be between 1 and 500 items`);return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/PutVectors`,e,{headers:t.headers})||{})}async getVectors(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/GetVectors`,e,{headers:t.headers}))}async listVectors(e){var t=this;if(e.segmentCount!==void 0){if(e.segmentCount<1||e.segmentCount>16)throw Error(`segmentCount must be between 1 and 16`);if(e.segmentIndex!==void 0&&(e.segmentIndex<0||e.segmentIndex>=e.segmentCount))throw Error(`segmentIndex must be between 0 and ${e.segmentCount-1}`)}return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/ListVectors`,e,{headers:t.headers}))}async queryVectors(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/QueryVectors`,e,{headers:t.headers}))}async deleteVectors(e){var t=this;if(e.keys.length<1||e.keys.length>500)throw Error(`Keys batch size must be between 1 and 500 items`);return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/DeleteVectors`,e,{headers:t.headers})||{})}},Sc=class extends sc{constructor(e,t={},n){let r=e.replace(/\/$/,``),i=k(k({},_c),{},{"Content-Type":`application/json`},t);super(r,i,n,`vectors`)}async createBucket(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/CreateVectorBucket`,{vectorBucketName:e},{headers:t.headers})||{})}async getBucket(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/GetVectorBucket`,{vectorBucketName:e},{headers:t.headers}))}async listBuckets(e={}){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/ListVectorBuckets`,e,{headers:t.headers}))}async deleteBucket(e){var t=this;return t.handleOperation(async()=>await oc.post(t.fetch,`${t.url}/DeleteVectorBucket`,{vectorBucketName:e},{headers:t.headers})||{})}},Cc=class extends Sc{constructor(e,t={}){super(e,t.headers||{},t.fetch)}from(e){return new wc(this.url,this.headers,e,this.fetch)}async createBucket(e){var t=()=>super.createBucket,n=this;return t().call(n,e)}async getBucket(e){var t=()=>super.getBucket,n=this;return t().call(n,e)}async listBuckets(e={}){var t=()=>super.listBuckets,n=this;return t().call(n,e)}async deleteBucket(e){var t=()=>super.deleteBucket,n=this;return t().call(n,e)}},wc=class extends bc{constructor(e,t,n,r){super(e,t,r),this.vectorBucketName=n}async createIndex(e){var t=()=>super.createIndex,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName}))}async listIndexes(e={}){var t=()=>super.listIndexes,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName}))}async getIndex(e){var t=()=>super.getIndex,n=this;return t().call(n,n.vectorBucketName,e)}async deleteIndex(e){var t=()=>super.deleteIndex,n=this;return t().call(n,n.vectorBucketName,e)}index(e){return new Tc(this.url,this.headers,this.vectorBucketName,e,this.fetch)}},Tc=class extends xc{constructor(e,t,n,r,i){super(e,t,i),this.vectorBucketName=n,this.indexName=r}async putVectors(e){var t=()=>super.putVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async getVectors(e){var t=()=>super.getVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async listVectors(e={}){var t=()=>super.listVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async queryVectors(e){var t=()=>super.queryVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}async deleteVectors(e){var t=()=>super.deleteVectors,n=this;return t().call(n,k(k({},e),{},{vectorBucketName:n.vectorBucketName,indexName:n.indexName}))}},Ec=class extends vc{constructor(e,t={},n,r){super(e,t,n,r)}from(e){return new gc(this.url,this.headers,e,this.fetch)}get vectors(){return new Cc(this.url+`/vector`,{headers:this.headers,fetch:this.fetch})}get analytics(){return new yc(this.url+`/iceberg`,this.headers,this.fetch)}},el=`2.121.0`,tl=3e4,nl=3*tl,rl=2*tl,il={"X-Client-Info":`gotrue-js/${el}`},al=`X-Supabase-Api-Version`,ol={"2024-01-01":{timestamp:Date.parse(`2024-01-01T00:00:00.0Z`),name:`2024-01-01`}},sl=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,cl=`sb_flow_id`,ll=class extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name=`AuthError`,this.status=t,this.code=n}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}};function A(e){return typeof e==`object`&&!!e&&`__isAuthError`in e}var ul=class extends ll{constructor(e,t,n){super(e,t,n),this.name=`AuthApiError`,this.status=t,this.code=n}};function dl(e){return A(e)&&e.name===`AuthApiError`}var j=class extends ll{constructor(e,t){super(e),this.name=`AuthUnknownError`,this.originalError=t}},fl=class extends ll{constructor(e,t,n,r){super(e,n,r),this.name=t,this.status=n}},M=class extends fl{constructor(){super(`Auth session missing!`,`AuthSessionMissingError`,400,void 0)}};function pl(e){return A(e)&&e.name===`AuthSessionMissingError`}var ml=class extends fl{constructor(){super(`Auth session or user missing`,`AuthInvalidTokenResponseError`,500,void 0)}},hl=class extends fl{constructor(e){super(e,`AuthInvalidCredentialsError`,400,void 0)}},gl=class extends fl{constructor(e,t=null){super(e,`AuthImplicitGrantRedirectError`,500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}};function _l(e){return A(e)&&e.name===`AuthImplicitGrantRedirectError`}var vl=class extends fl{constructor(e,t=null){super(e,`AuthPKCEGrantCodeExchangeError`,500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}},yl=class extends fl{constructor(){super(`PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.`,`AuthPKCECodeVerifierMissingError`,400,`pkce_code_verifier_not_found`)}},bl=class extends fl{constructor(e,t){super(e,`AuthRetryableFetchError`,t,void 0)}};function xl(e){return A(e)&&e.name===`AuthRetryableFetchError`}var Sl=class extends fl{constructor(e=`Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)`){super(e,`AuthRefreshDiscardedError`,409,void 0)}};function Cl(e){return A(e)&&e.name===`AuthRefreshDiscardedError`}var wl=class extends fl{constructor(e,t,n){super(e,`AuthWeakPasswordError`,t,`weak_password`),this.reasons=n}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}},Tl=class extends fl{constructor(e){super(e,`AuthInvalidJwtError`,400,`invalid_jwt`)}},El=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`.split(``),eu=` 	
\r=`.split(``),tu=(()=>{let e=Array(128);for(let t=0;t<e.length;t+=1)e[t]=-1;for(let t=0;t<eu.length;t+=1)e[eu[t].charCodeAt(0)]=-2;for(let t=0;t<El.length;t+=1)e[El[t].charCodeAt(0)]=t;return e})();function nu(e,t,n){if(e!==null)for(t.queue=t.queue<<8|e,t.queuedBits+=8;t.queuedBits>=6;)n(El[t.queue>>t.queuedBits-6&63]),t.queuedBits-=6;else if(t.queuedBits>0)for(t.queue<<=6-t.queuedBits,t.queuedBits=6;t.queuedBits>=6;)n(El[t.queue>>t.queuedBits-6&63]),t.queuedBits-=6}function ru(e,t,n){let r=tu[e];if(r>-1)for(t.queue=t.queue<<6|r,t.queuedBits+=6;t.queuedBits>=8;)n(t.queue>>t.queuedBits-8&255),t.queuedBits-=8;else if(r!==-2)throw Error(`Invalid Base64-URL character "${String.fromCharCode(e)}"`)}function iu(e){let t=[],n=e=>{t.push(String.fromCodePoint(e))},r={utf8seq:0,codepoint:0},i={queue:0,queuedBits:0},a=e=>{su(e,r,n)};for(let t=0;t<e.length;t+=1)ru(e.charCodeAt(t),i,a);return t.join(``)}function au(e,t){if(e<=127)t(e);else if(e<=2047)t(192|e>>6),t(128|e&63);else if(e<=65535)t(224|e>>12),t(128|e>>6&63),t(128|e&63);else if(e<=1114111)t(240|e>>18),t(128|e>>12&63),t(128|e>>6&63),t(128|e&63);else throw Error(`Unrecognized Unicode codepoint: ${e.toString(16)}`)}function ou(e,t){for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);if(r>55295&&r<=56319){let t=(r-55296)*1024&65535;r=(e.charCodeAt(n+1)-56320&65535|t)+65536,n+=1}au(r,t)}}function su(e,t,n){if(t.utf8seq===0){if(e<=127){n(e);return}for(let n=1;n<6;n+=1)if(!(e>>7-n&1)){t.utf8seq=n;break}if(t.utf8seq===2)t.codepoint=e&31;else if(t.utf8seq===3)t.codepoint=e&15;else if(t.utf8seq===4)t.codepoint=e&7;else throw Error(`Invalid UTF-8 sequence`);--t.utf8seq}else if(t.utf8seq>0){if(e<=127)throw Error(`Invalid UTF-8 sequence`);t.codepoint=t.codepoint<<6|e&63,--t.utf8seq,t.utf8seq===0&&n(t.codepoint)}}function N(e){let t=[],n={queue:0,queuedBits:0},r=e=>{t.push(e)};for(let t=0;t<e.length;t+=1)ru(e.charCodeAt(t),n,r);return new Uint8Array(t)}function P(e){let t=[];return ou(e,e=>t.push(e)),new Uint8Array(t)}function F(e){let t=[],n={queue:0,queuedBits:0},r=e=>{t.push(e)};return e.forEach(e=>nu(e,n,r)),nu(null,n,r),t.join(``)}function cu(e){return Math.round(Date.now()/1e3)+e}function lu(){return Symbol(`auth-callback`)}var uu=()=>typeof window<`u`&&typeof document<`u`,du={tested:!1,writable:!1},fu=()=>{if(!uu())return!1;try{if(typeof globalThis.localStorage!=`object`)return!1}catch{return!1}if(du.tested)return du.writable;let e=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(e,e),globalThis.localStorage.removeItem(e),du.tested=!0,du.writable=!0}catch{du.tested=!0,du.writable=!1}return du.writable};function pu(e){let t={},n=new URL(e);if(n.hash&&n.hash[0]===`#`)try{new URLSearchParams(n.hash.substring(1)).forEach((e,n)=>{t[n]=e})}catch{}return n.searchParams.forEach((e,n)=>{t[n]=e}),t}var mu=e=>e?(...t)=>e(...t):(...e)=>fetch(...e),hu=e=>typeof e==`object`&&!!e&&`status`in e&&`ok`in e&&`json`in e&&typeof e.json==`function`,gu=async(e,t,n)=>{await e.setItem(t,JSON.stringify(n))},_u=async(e,t)=>{let n=await e.getItem(t);if(!n)return null;try{return JSON.parse(n)}catch{return null}},vu=async(e,t)=>{await e.removeItem(t)},yu=class e{constructor(){this.promise=new e.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};yu.promiseConstructor=Promise;function bu(e){let t=e.split(`.`),n,r;if(t.length!==3)throw new Tl(`Invalid JWT structure`);for(let e=0;e<t.length;e++)if(!sl.test(t[e]))throw new Tl(`JWT not in base64url format`);try{n=JSON.parse(iu(t[0])),r=JSON.parse(iu(t[1]))}catch{throw new Tl(`JWT header or payload is not valid JSON`)}return{header:n,payload:r,signature:N(t[2]),raw:{header:t[0],payload:t[1]}}}async function xu(e){return await new Promise(t=>{setTimeout(()=>t(null),e)})}function Su(e,t){return new Promise((n,r)=>{(async()=>{for(let i=0;i<1/0;i++)try{let r=await e(i);if(!t(i,null,r)){n(r);return}}catch(e){if(!t(i,e)){r(e);return}}})()})}function Cu(e){return(`0`+e.toString(16)).substr(-2)}function wu(){let e=new Uint32Array(56);if(typeof crypto>`u`){let e=``;for(let t=0;t<56;t++)e+=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~`.charAt(Math.floor(Math.random()*66));return e}return crypto.getRandomValues(e),Array.from(e,Cu).join(``)}async function Tu(e){let t=new TextEncoder().encode(e),n=await crypto.subtle.digest(`SHA-256`,t),r=new Uint8Array(n);return Array.from(r).map(e=>String.fromCharCode(e)).join(``)}async function Eu(e){if(typeof crypto>`u`||crypto.subtle===void 0||typeof TextEncoder>`u`)return console.warn(`WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.`),e;let t=await Tu(e);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}var ed=/^[a-zA-Z0-9_-]{8,64}$/;function td(e){return typeof e==`string`&&ed.test(e)?e:null}function nd(){if(typeof crypto<`u`&&typeof crypto.getRandomValues==`function`){let e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,Cu).join(``)}let e=``;for(let t=0;t<32;t++)e+=Math.floor(Math.random()*16).toString(16);return e}var rd=(e,t)=>`${e}-flow-${t}-code-verifier`,id=e=>`${e}-flows-code-verifier`;async function ad(e,t){let n=await _u(e,id(t));return Array.isArray(n)?n.filter(e=>td(e)!==null):[]}async function od(e,t,n,r,i){await gu(e,rd(t,n),r);let a=(await ad(e,t)).filter(e=>e!==n);for(a.push(n);a.length>5;){let n=a.shift();await vu(e,rd(t,n)),i?.(n)}await gu(e,id(t),a),await gu(e,`${t}-code-verifier`,r)}async function sd(e,t,n){if(n){let r=await _u(e,rd(t,n));return{verifier:typeof r==`string`?r:null,flowId:n}}let r=await _u(e,`${t}-code-verifier`);return{verifier:typeof r==`string`?r:null,flowId:null}}async function cd(e,t,n){let r=`${t}-code-verifier`;if(!n){await vu(e,r);return}let i=rd(t,n),a=await _u(e,i);await vu(e,i);let o=await ad(e,t),s=o.filter(e=>e!==n);s.length!==o.length&&(s.length>0?await gu(e,id(t),s):await vu(e,id(t))),a!=null&&a===await _u(e,r)&&await vu(e,r)}async function ld(e,t){let n=await ad(e,t);for(let r of n)await vu(e,rd(t,r));await vu(e,id(t)),await vu(e,`${t}-code-verifier`)}function ud(e,t){let n=e.indexOf(`#`),r=n===-1?e:e.slice(0,n),i=n===-1?``:e.slice(n),a=r.indexOf(`?`);if(a!==-1){let e=r.slice(0,a),t=r.slice(a+1).split(`&`).filter(e=>e!==``&&e!==`sb_flow_id`&&!e.startsWith(`sb_flow_id=`));r=t.length>0?`${e}?${t.join(`&`)}`:e}let o=r.includes(`?`)?`&`:`?`;return`${r}${o}${cl}=${encodeURIComponent(t)}${i}`}async function dd(e,t,n=!1,r){let i=wu(),a=i;n&&(a+=`/recovery`);let o=nd();await od(e,t,o,a,r);let s=await Eu(i);return[s,i===s?`plain`:`s256`,o]}var fd=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function pd(e){let t=e.headers.get(al);if(!t||!t.match(fd))return null;try{return new Date(`${t}T00:00:00.0Z`)}catch{return null}}function md(e){if(!e)throw Error(`Missing exp claim`);if(e<=Math.floor(Date.now()/1e3))throw Error(`JWT has expired`)}function hd(e){switch(e){case`RS256`:return{name:`RSASSA-PKCS1-v1_5`,hash:{name:`SHA-256`}};case`ES256`:return{name:`ECDSA`,namedCurve:`P-256`,hash:{name:`SHA-256`}};case`ES384`:return{name:`ECDSA`,namedCurve:`P-384`,hash:{name:`SHA-384`}};case`ES512`:return{name:`ECDSA`,namedCurve:`P-521`,hash:{name:`SHA-512`}};default:throw Error(`Invalid alg claim`)}}var gd=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function _d(e){if(!gd.test(e))throw Error(`@supabase/auth-js: Expected parameter to be UUID but is not`)}function vd(e){if(!e.recoveryCodes)throw Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function yd(){return new Proxy({},{get:(e,t)=>{if(t===`__isUserNotAvailableProxy`)return!0;if(typeof t==`symbol`){let e=t.toString();if(e===`Symbol(Symbol.toPrimitive)`||e===`Symbol(Symbol.toStringTag)`||e===`Symbol(util.inspect.custom)`)return}throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function bd(e,t){return new Proxy(e,{get:(e,n,r)=>{if(n===`__isInsecureUserWarningProxy`)return!0;if(typeof n==`symbol`){let t=n.toString();if(t===`Symbol(Symbol.toPrimitive)`||t===`Symbol(Symbol.toStringTag)`||t===`Symbol(util.inspect.custom)`||t===`Symbol(nodejs.util.inspect.custom)`)return Reflect.get(e,n,r)}return!t.value&&typeof n==`string`&&(console.warn(`Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.`),t.value=!0),Reflect.get(e,n,r)}})}function xd(e){return JSON.parse(JSON.stringify(e))}var Sd=e=>{if(typeof e==`object`&&e){let t=e;if(typeof t.msg==`string`)return t.msg;if(typeof t.message==`string`)return t.message;if(typeof t.error_description==`string`)return t.error_description;if(typeof t.error==`string`)return t.error}return JSON.stringify(e)},Cd=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function wd(e){if(!hu(e))throw new bl(Sd(e),0);let t;try{t=await e.json()}catch(t){throw Cd.includes(e.status)?new bl(e.statusText||`HTTP ${e.status}`,e.status):new j(Sd(t),t)}if(Cd.includes(e.status))throw new bl(Sd(t),e.status);let n,r=pd(e);if(r&&r.getTime()>=ol[`2024-01-01`].timestamp&&typeof t==`object`&&t&&typeof t.code==`string`?n=t.code:typeof t==`object`&&t&&typeof t.error_code==`string`&&(n=t.error_code),!n){if(typeof t==`object`&&t&&typeof t.weak_password==`object`&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((e,t)=>e&&typeof t==`string`,!0))throw new wl(Sd(t),e.status,t.weak_password.reasons)}else if(n===`weak_password`)throw new wl(Sd(t),e.status,t.weak_password?.reasons||[]);else if(n===`session_not_found`)throw new M;throw new ul(Sd(t),e.status||500,n)}var Td=(e,t,n,r)=>{let i={method:e,headers:t?.headers||{}};return e===`GET`?i:(i.headers=Object.assign({"Content-Type":`application/json;charset=UTF-8`},t?.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),n))};async function I(e,t,n,r){let i=Object.assign({},r?.headers);i[`X-Supabase-Api-Version`]||(i[al]=ol[`2024-01-01`].name),r?.jwt&&(i.Authorization=`Bearer ${r.jwt}`);let a=r?.query??{};r?.redirectTo&&(a.redirect_to=r.redirectTo);let o=await Ed(e,t,n+(Object.keys(a).length?`?`+new URLSearchParams(a).toString():``),{headers:i,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(o):{data:Object.assign({},o),error:null}}async function Ed(e,t,n,r,i,a){let o=Td(t,r,i,a),s;try{s=await e(n,Object.assign({},o))}catch(e){throw new bl(Sd(e),0)}if(s.ok||await wd(s),r?.noResolveJson)return s;try{return await s.json()}catch(e){await wd(e)}}function ef(e){let t=null;e.access_token&&e.refresh_token&&e.expires_in&&(t=Object.assign({},e),e.expires_at||(t.expires_at=cu(e.expires_in)));let n=e.user??(typeof e?.id==`string`?e:null);return{data:{session:t,user:n},error:null}}function tf(e){let t=ef(e);return!t.error&&e.weak_password&&typeof e.weak_password==`object`&&Array.isArray(e.weak_password.reasons)&&e.weak_password.reasons.length&&e.weak_password.message&&typeof e.weak_password.message==`string`&&e.weak_password.reasons.reduce((e,t)=>e&&typeof t==`string`,!0)&&(t.data.weak_password=e.weak_password),t}function nf(e){return{data:{user:e.user??e},error:null}}function rf(e){return{data:e,error:null}}function af(e){let{action_link:t,email_otp:n,hashed_token:r,redirect_to:i,verification_type:a}=e,o=er(e,[`action_link`,`email_otp`,`hashed_token`,`redirect_to`,`verification_type`]);return{data:{properties:{action_link:t,email_otp:n,hashed_token:r,redirect_to:i,verification_type:a},user:Object.assign({},o)},error:null}}function of(e){return e}var sf=[`global`,`local`,`others`],cf=class{constructor({url:e=``,headers:t={},fetch:n,experimental:r}){this.url=e,this.headers=t,this.fetch=mu(n),this.experimental=r??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=sf[0]){if(sf.indexOf(t)<0)throw Error(`@supabase/auth-js: Parameter scope must be one of ${sf.join(`, `)}`);try{return await I(this.fetch,`POST`,`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(e){if(A(e))return{data:null,error:e};throw e}}async inviteUserByEmail(e,t={}){try{return await I(this.fetch,`POST`,`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:nf})}catch(e){if(A(e))return{data:{user:null},error:e};throw e}}async generateLink(e){try{let{options:t}=e,n=er(e,[`options`]),r=Object.assign(Object.assign({},n),t);return`newEmail`in n&&(r.new_email=n?.newEmail,delete r.newEmail),await I(this.fetch,`POST`,`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:af,redirectTo:t?.redirectTo})}catch(e){if(A(e))return{data:{properties:null,user:null},error:e};throw e}}async createUser(e){try{return await I(this.fetch,`POST`,`${this.url}/admin/users`,{body:e,headers:this.headers,xform:nf})}catch(e){if(A(e))return{data:{user:null},error:e};throw e}}async listUsers(e){try{let t={nextPage:null,lastPage:0,total:0},n=await I(this.fetch,`GET`,`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(e?.page)?.toString()??``,per_page:(e?.perPage)?.toString()??``},xform:of});if(n.error)throw n.error;let r=await n.json(),i=n.headers.get(`x-total-count`)??0,a=n.headers.get(`link`)?.split(`,`)??[];return a.length>0&&(a.forEach(e=>{let n=parseInt(e.split(`;`)[0].split(`=`)[1].substring(0,1)),r=JSON.parse(e.split(`;`)[1].split(`=`)[1]);t[`${r}Page`]=n}),t.total=parseInt(i)),{data:Object.assign(Object.assign({},r),t),error:null}}catch(e){if(A(e))return{data:{users:[]},error:e};throw e}}async getUserById(e){_d(e);try{return await I(this.fetch,`GET`,`${this.url}/admin/users/${e}`,{headers:this.headers,xform:nf})}catch(e){if(A(e))return{data:{user:null},error:e};throw e}}async updateUserById(e,t){_d(e);try{return await I(this.fetch,`PUT`,`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:nf})}catch(e){if(A(e))return{data:{user:null},error:e};throw e}}async deleteUser(e,t=!1){_d(e);try{let{data:n,error:r}=await this.getUserById(e);return r?{data:{user:null},error:r}:(await I(this.fetch,`DELETE`,`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:n,error:null})}catch(e){if(A(e))return{data:{user:null},error:e};throw e}}async _listFactors(e){_d(e.userId);try{let{data:t,error:n}=await I(this.fetch,`GET`,`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:e=>({data:{factors:e},error:null})});return{data:t,error:n}}catch(e){if(A(e))return{data:null,error:e};throw e}}async _deleteFactor(e){_d(e.userId),_d(e.id);try{return{data:await I(this.fetch,`DELETE`,`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(e){if(A(e))return{data:null,error:e};throw e}}async _listOAuthClients(e){try{let t={nextPage:null,lastPage:0,total:0},n=await I(this.fetch,`GET`,`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(e?.page)?.toString()??``,per_page:(e?.perPage)?.toString()??``},xform:of});if(n.error)throw n.error;let r=await n.json(),i=n.headers.get(`x-total-count`)??0,a=n.headers.get(`link`)?.split(`,`)??[];return a.length>0&&(a.forEach(e=>{let n=parseInt(e.split(`;`)[0].split(`=`)[1].substring(0,1)),r=JSON.parse(e.split(`;`)[1].split(`=`)[1]);t[`${r}Page`]=n}),t.total=parseInt(i)),{data:Object.assign(Object.assign({},r),t),error:null}}catch(e){if(A(e))return{data:{clients:[]},error:e};throw e}}async _createOAuthClient(e){try{return await I(this.fetch,`POST`,`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _getOAuthClient(e){try{return await I(this.fetch,`GET`,`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _updateOAuthClient(e,t){try{return await I(this.fetch,`PUT`,`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _deleteOAuthClient(e){try{return await I(this.fetch,`DELETE`,`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(A(e))return{data:null,error:e};throw e}}async _regenerateOAuthClientSecret(e){try{return await I(this.fetch,`POST`,`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _listCustomProviders(e){try{let t={};return e?.type&&(t.type=e.type),await I(this.fetch,`GET`,`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:e=>({data:{providers:e?.providers??[]},error:null})})}catch(e){if(A(e))return{data:{providers:[]},error:e};throw e}}async _createCustomProvider(e){try{return await I(this.fetch,`POST`,`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _getCustomProvider(e){try{return await I(this.fetch,`GET`,`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _updateCustomProvider(e,t){try{return await I(this.fetch,`PUT`,`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _deleteCustomProvider(e){try{return await I(this.fetch,`DELETE`,`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(A(e))return{data:null,error:e};throw e}}async _adminListPasskeys(e){_d(e.userId);try{return await I(this.fetch,`GET`,`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:e=>({data:e,error:null})})}catch(e){if(A(e))return{data:null,error:e};throw e}}async _adminDeletePasskey(e){_d(e.userId),_d(e.passkeyId);try{return await I(this.fetch,`DELETE`,`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(e){if(A(e))return{data:null,error:e};throw e}}};function lf(e={}){return{getItem:t=>e[t]||null,setItem:(t,n)=>{e[t]=n},removeItem:t=>{delete e[t]}}}globalThis&&fu()&&globalThis.localStorage&&globalThis.localStorage.getItem(`supabase.gotrue-js.locks.debug`);var uf=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}};function df(e){if(!/^0x[a-fA-F0-9]{40}$/.test(e))throw Error(`@supabase/auth-js: Address "${e}" is invalid.`);return e.toLowerCase()}function ff(e){return parseInt(e,16)}function pf(e){let t=new TextEncoder().encode(e);return`0x`+Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)}function mf(e){let{chainId:t,domain:n,expirationTime:r,issuedAt:i=new Date,nonce:a,notBefore:o,requestId:s,resources:c,scheme:l,uri:u,version:d}=e;if(!Number.isInteger(t))throw Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!n)throw Error(`@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.`);if(a&&a.length<8)throw Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw Error(`@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.`);if(d!==`1`)throw Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${d}`);if(e.statement?.includes(`
`))throw Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${e.statement}`);let f=df(e.address),p=`${l?`${l}://${n}`:n} wants you to sign in with your Ethereum account:
${f}

${e.statement?`${e.statement}
`:``}`,m=`URI: ${u}
Version: ${d}
Chain ID: ${t}${a?`
Nonce: ${a}`:``}
Issued At: ${i.toISOString()}`;if(r&&(m+=`
Expiration Time: ${r.toISOString()}`),o&&(m+=`
Not Before: ${o.toISOString()}`),s&&(m+=`
Request ID: ${s}`),c){let e=`
Resources:`;for(let t of c){if(!t||typeof t!=`string`)throw Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${t}`);e+=`
- ${t}`}m+=e}return`${p}
${m}`}var L=class extends Error{constructor({message:e,code:t,cause:n,name:r}){super(e,{cause:n}),this.__isWebAuthnError=!0,this.name=r??(n instanceof Error?n.name:void 0)??`Unknown Error`,this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}},hf=class extends L{constructor(e,t){super({code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:t,message:e}),this.name=`WebAuthnUnknownError`,this.originalError=t}};function gf({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new L({message:`Registration ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`ConstraintError`){if(n.authenticatorSelection?.requireResidentKey===!0)return new L({message:`Discoverable credentials were required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT`,cause:e});if(t.mediation===`conditional`&&n.authenticatorSelection?.userVerification===`required`)return new L({message:`User verification was required during automatic registration but it could not be performed`,code:`ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE`,cause:e});if(n.authenticatorSelection?.userVerification===`required`)return new L({message:`User verification was required but no available authenticator supported it`,code:`ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT`,cause:e})}else if(e.name===`InvalidStateError`)return new L({message:`The authenticator was previously registered`,code:`ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED`,cause:e});else if(e.name===`NotAllowedError`)return new L({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`NotSupportedError`)return n.pubKeyCredParams.filter(e=>e.type===`public-key`).length===0?new L({message:`No entry in pubKeyCredParams was of type "public-key"`,code:`ERROR_MALFORMED_PUBKEYCREDPARAMS`,cause:e}):new L({message:`No available authenticator supported any of the specified pubKeyCredParams algorithms`,code:`ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG`,cause:e});else if(e.name===`SecurityError`){let t=window.location.hostname;if(!Cf(t))return new L({message:`${window.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e});if(n.rp.id!==t)return new L({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else if(e.name===`TypeError`){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new L({message:`User ID was not between 1 and 64 characters`,code:`ERROR_INVALID_USER_ID_LENGTH`,cause:e})}else if(e.name===`UnknownError`)return new L({message:`The authenticator was unable to process the specified options, or could not create a new credential`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return new L({message:`a Non-Webauthn related error has occurred`,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e})}function _f({error:e,options:t}){let{publicKey:n}=t;if(!n)throw Error(`options was missing required publicKey property`);if(e.name===`AbortError`){if(t.signal instanceof AbortSignal)return new L({message:`Authentication ceremony was sent an abort signal`,code:`ERROR_CEREMONY_ABORTED`,cause:e})}else if(e.name===`NotAllowedError`)return new L({message:e.message,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e});else if(e.name===`SecurityError`){let t=window.location.hostname;if(!Cf(t))return new L({message:`${window.location.hostname} is an invalid domain`,code:`ERROR_INVALID_DOMAIN`,cause:e});if(n.rpId!==t)return new L({message:`The RP ID "${n.rpId}" is invalid for this domain`,code:`ERROR_INVALID_RP_ID`,cause:e})}else if(e.name===`UnknownError`)return new L({message:`The authenticator was unable to process the specified options, or could not create a new assertion signature`,code:`ERROR_AUTHENTICATOR_GENERAL_ERROR`,cause:e});return new L({message:`a Non-Webauthn related error has occurred`,code:`ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY`,cause:e})}var vf=new class{createNewAbortSignal(){if(this.controller){let e=Error(`Cancelling existing WebAuthn API call for new one`);e.name=`AbortError`,this.controller.abort(e)}let e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){let e=Error(`Manually cancelling existing WebAuthn API call`);e.name=`AbortError`,this.controller.abort(e),this.controller=void 0}}};function yf(e){if(!e)throw Error(`Credential creation options are required`);if(typeof PublicKeyCredential<`u`&&`parseCreationOptionsFromJSON`in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON==`function`)return PublicKeyCredential.parseCreationOptionsFromJSON(e);let{challenge:t,user:n,excludeCredentials:r}=e,i=er(e,[`challenge`,`user`,`excludeCredentials`]),a=N(t).buffer,o=Object.assign(Object.assign({},n),{id:N(n.id).buffer}),s=Object.assign(Object.assign({},i),{challenge:a,user:o});if(r&&r.length>0){s.excludeCredentials=Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];s.excludeCredentials[e]=Object.assign(Object.assign({},t),{id:N(t.id).buffer,type:t.type||`public-key`,transports:t.transports})}}return s}function bf(e){if(!e)throw Error(`Credential request options are required`);if(typeof PublicKeyCredential<`u`&&`parseRequestOptionsFromJSON`in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON==`function`)return PublicKeyCredential.parseRequestOptionsFromJSON(e);let{challenge:t,allowCredentials:n}=e,r=er(e,[`challenge`,`allowCredentials`]),i=N(t).buffer,a=Object.assign(Object.assign({},r),{challenge:i});if(n&&n.length>0){a.allowCredentials=Array(n.length);for(let e=0;e<n.length;e++){let t=n[e];a.allowCredentials[e]=Object.assign(Object.assign({},t),{id:N(t.id).buffer,type:t.type||`public-key`,transports:t.transports})}}return a}function xf(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return e.toJSON();let t=e;return{id:e.id,rawId:e.id,response:{attestationObject:F(new Uint8Array(e.response.attestationObject)),clientDataJSON:F(new Uint8Array(e.response.clientDataJSON))},type:`public-key`,clientExtensionResults:e.getClientExtensionResults(),authenticatorAttachment:t.authenticatorAttachment??void 0}}function Sf(e){if(`toJSON`in e&&typeof e.toJSON==`function`)return e.toJSON();let t=e,n=e.getClientExtensionResults(),r=e.response;return{id:e.id,rawId:e.id,response:{authenticatorData:F(new Uint8Array(r.authenticatorData)),clientDataJSON:F(new Uint8Array(r.clientDataJSON)),signature:F(new Uint8Array(r.signature)),userHandle:r.userHandle?F(new Uint8Array(r.userHandle)):void 0},type:`public-key`,clientExtensionResults:n,authenticatorAttachment:t.authenticatorAttachment??void 0}}function Cf(e){return e===`localhost`||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(e)}function wf(){return!!(uu()&&`PublicKeyCredential`in window&&window.PublicKeyCredential&&`credentials`in navigator&&typeof(navigator==null?void 0:navigator.credentials)?.create==`function`&&typeof(navigator==null?void 0:navigator.credentials)?.get==`function`)}async function Tf(e){try{let t=await navigator.credentials.create(e);return t?t instanceof PublicKeyCredential?{data:t,error:null}:{data:null,error:new hf(`Browser returned unexpected credential type`,t)}:{data:null,error:new hf(`Empty credential response`,t)}}catch(t){return{data:null,error:gf({error:t,options:e})}}}async function Ef(e){try{let t=await navigator.credentials.get(e);return t?t instanceof PublicKeyCredential?{data:t,error:null}:{data:null,error:new hf(`Browser returned unexpected credential type`,t)}:{data:null,error:new hf(`Empty credential response`,t)}}catch(t){return{data:null,error:_f({error:t,options:e})}}}var ep={hints:[`security-key`],authenticatorSelection:{authenticatorAttachment:`cross-platform`,requireResidentKey:!1,userVerification:`preferred`,residentKey:`discouraged`},attestation:`direct`},tp={userVerification:`preferred`,hints:[`security-key`],attestation:`direct`};function np(...e){let t=e=>typeof e==`object`&&!!e&&!Array.isArray(e),n=e=>e instanceof ArrayBuffer||ArrayBuffer.isView(e),r={};for(let i of e)if(i)for(let e in i){let a=i[e];if(a!==void 0){if(Array.isArray(a))r[e]=a;else if(n(a))r[e]=a;else if(t(a)){let n=r[e];r[e]=t(n)?np(n,a):np(a)}else r[e]=a}}return r}function rp(e,t){return np(ep,e,t||{})}function ip(e,t){return np(tp,e,t||{})}var ap=class{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:`webauthn`}))}async _challenge({factorId:e,webauthn:t,friendlyName:n,signal:r},i){try{let{data:a,error:o}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!a)return{data:null,error:o};let s=r??vf.createNewAbortSignal();if(a.webauthn.type===`create`){let{user:e}=a.webauthn.credential_options.publicKey;if(!e.name){let t=n;if(t)e.name=`${e.id}:${t}`;else{let t=(await this.client.getUser()).data.user,n=t?.user_metadata?.name||t?.email||t?.id||`User`;e.name=`${e.id}:${n}`}}e.displayName||=e.name}switch(a.webauthn.type){case`create`:{let{data:t,error:n}=await Tf({publicKey:rp(a.webauthn.credential_options.publicKey,i?.create),signal:s});return t?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:t}},error:null}:{data:null,error:n}}case`request`:{let t=ip(a.webauthn.credential_options.publicKey,i?.request),{data:n,error:r}=await Ef(Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:t,signal:s}));return n?{data:{factorId:e,challengeId:a.id,webauthn:{type:a.webauthn.type,credential_response:n}},error:null}:{data:null,error:r}}}}catch(e){return A(e)?{data:null,error:e}:{data:null,error:new j(`Unexpected error in challenge`,e)}}}async _verify({challengeId:e,factorId:t,webauthn:n}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:n})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<`u`?window.location.hostname:void 0,rpOrigins:n=typeof window<`u`?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new ll(`rpId is required for WebAuthn authentication`)};try{if(!wf())return{data:null,error:new j(`Browser does not support WebAuthn`,null)};let{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:n},signal:r},{request:i});if(!a)return{data:null,error:o};let{webauthn:s}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:s.type,rpId:t,rpOrigins:n,credential_response:s.credential_response}})}catch(e){return A(e)?{data:null,error:e}:{data:null,error:new j(`Unexpected error in authenticate`,e)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<`u`?window.location.hostname:void 0,rpOrigins:n=typeof window<`u`?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new ll(`rpId is required for WebAuthn registration`)};try{if(!wf())return{data:null,error:new j(`Browser does not support WebAuthn`,null)};let{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(t=>t.data?.all.find(t=>t.factor_type===`webauthn`&&t.friendly_name===e&&t.status===`unverified`)).then(e=>e?this.client.mfa.unenroll({factorId:e?.id}):void 0),{data:null,error:o};let{data:s,error:c}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:n},signal:r},{create:i});return s?this._verify({factorId:a.id,challengeId:s.challengeId,webauthn:{rpId:t,rpOrigins:n,type:s.webauthn.type,credential_response:s.webauthn.credential_response}}):{data:null,error:c}}catch(e){return A(e)?{data:null,error:e}:{data:null,error:new j(`Unexpected error in register`,e)}}}};if(typeof globalThis!=`object`)try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<`u`&&(self.globalThis=self)}var op={url:`http://localhost:9999`,storageKey:`supabase.auth.token`,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:il,flowType:`implicit`,debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},sp={},cp=!1,lp=class e{get jwks(){return sp[this.storageKey]?.jwks??{keys:[]}}set jwks(e){sp[this.storageKey]=Object.assign(Object.assign({},sp[this.storageKey]),{jwks:e})}get jwks_cached_at(){return sp[this.storageKey]?.cachedAt??-(2**53-1)}set jwks_cached_at(e){sp[this.storageKey]=Object.assign(Object.assign({},sp[this.storageKey]),{cachedAt:e})}constructor(t){var n;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;let r=Object.assign(Object.assign({},op),t);if(this.storageKey=r.storageKey,this.instanceID=e.nextInstanceID[this.storageKey]??0,e.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!r.debug,typeof r.debug==`function`&&(this.logger=r.debug),this.instanceID>0&&uu()){let e=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(e),this.logDebugMessages&&console.trace(e)}if(this.persistSession=r.persistSession,this.autoRefreshToken=r.autoRefreshToken,this.experimental=r.experimental??{},this.admin=new cf({url:r.url,headers:r.headers,fetch:r.fetch,experimental:this.experimental}),this.url=r.url,this.headers=r.headers,this.fetch=mu(r.fetch),this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,this.throwOnError=r.throwOnError,this.lockAcquireTimeout=r.lockAcquireTimeout,r.lock!=null&&(this.lock=r.lock,cp||(cp=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=-(2**53-1)),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new ap(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:fu()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=lf(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=lf(this.memoryStorage)),uu()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(e){console.error(`Failed to create a new BroadcastChannel, multi-tab state changes will not be available`,e)}(n=this.broadcastChannel)==null||n.addEventListener(`message`,async e=>{this._debug(`received broadcast notification from other tab or client`,e),(e.data.event===`TOKEN_REFRESHED`||e.data.event===`SIGNED_IN`)&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(e.data.event,e.data.session,!1)}catch(e){this._debug(`#broadcastChannel`,`error`,e)}})}r.skipAutoInitialize||this.initialize().catch(e=>{this._debug(`#initialize()`,`error`,e)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${el}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock==null?await this._initialize():await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()))();let e=await this.initializePromise,t=this._pendingInitNotifications??[];this._pendingInitNotifications=null;for(let e of t)await this._notifyAllSubscribers(e.event,e.session,e.broadcast);return e}async _initialize(){try{let e={},t=`none`;if(uu()&&(e=pu(window.location.href),this._isImplicitGrantCallback(e)?t=`implicit`:await this._isPKCECallback(e)&&(t=`pkce`)),uu()&&this.detectSessionInUrl&&t!==`none`){let{data:n,error:r}=await this._getSessionFromURL(e,t);if(r){if(this._debug(`#_initialize()`,`error detecting session from URL`,r),_l(r)){let e=r.details?.code;if(e===`identity_already_exists`||e===`identity_not_found`||e===`single_identity_not_deletable`)return{error:r}}return{error:r}}let{session:i,redirectType:a}=n;return this._debug(`#_initialize()`,`detected session in URL`,i,`redirect type`,a),await this._saveSession(i),setTimeout(async()=>{a===`recovery`?await this._notifyAllSubscribers(`PASSWORD_RECOVERY`,i):await this._notifyAllSubscribers(`SIGNED_IN`,i)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return A(e)?this._returnResult({error:e}):this._returnResult({error:new j(`Unexpected error during initialization`,e)})}finally{await this._handleVisibilityChange(),this._debug(`#_initialize()`,`end`)}}async signInAnonymously(e){try{let{data:t,error:n}=await I(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,body:{data:e?.options?.data??{},gotrue_meta_security:{captcha_token:e?.options?.captchaToken}},xform:ef});if(n||!t)return this._returnResult({data:{user:null,session:null},error:n});let r=t.session,i=t.user;return t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(`SIGNED_IN`,r)),this._returnResult({data:{user:i,session:r},error:null})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signUp(e){let t=null;try{let n;if(`email`in e){let{email:r,password:i,options:a}=e,o=null,s=null;this.flowType===`pkce`&&([o,s,t]=await this._getCodeChallengeAndMethod()),n=await I(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t),body:{email:r,password:i,data:a?.data??{},gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:s},xform:ef})}else if(`phone`in e){let{phone:t,password:r,options:i}=e;n=await I(this.fetch,`POST`,`${this.url}/signup`,{headers:this.headers,body:{phone:t,password:r,data:i?.data??{},channel:i?.channel??`sms`,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:ef})}else throw new hl(`You must provide either an email or phone number and a password`);let{data:r,error:i}=n;if(i||!r)return await cd(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:i});let a=r.session,o=r.user;return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,a)),this._returnResult({data:{user:o,session:a},error:null})}catch(e){if(await cd(this.storage,this.storageKey,t),A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithPassword(e){try{let t;if(`email`in e){let{email:n,password:r,options:i}=e;t=await I(this.fetch,`POST`,`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:tf})}else if(`phone`in e){let{phone:n,password:r,options:i}=e;t=await I(this.fetch,`POST`,`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:r,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:tf})}else throw new hl(`You must provide either an email or phone number and a password`);let{data:n,error:r}=t;if(r)return this._returnResult({data:{user:null,session:null},error:r});if(!n||!n.session||!n.user){let e=new ml;return this._returnResult({data:{user:null,session:null},error:e})}return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers(`SIGNED_IN`,n.session)),this._returnResult({data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:r})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithOAuth(e){return await this._handleProviderSignIn(e.provider,{redirectTo:e.options?.redirectTo,scopes:e.options?.scopes,queryParams:e.options?.queryParams,skipBrowserRedirect:e.options?.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock==null?this._exchangeCodeForSession(e,t):this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t))}async signInWithWeb3(e){let{chain:t}=e;switch(t){case`ethereum`:return await this.signInWithEthereum(e);case`solana`:return await this.signInWithSolana(e);default:throw Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){let t,n;if(`message`in e)t=e.message,n=e.signature;else{let{chain:r,wallet:i,statement:a,options:o}=e,s;if(!uu()){if(typeof i!=`object`||!o?.url)throw Error(`@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`);s=i}else if(typeof i==`object`)s=i;else{let e=window;if(`ethereum`in e&&typeof e.ethereum==`object`&&`request`in e.ethereum&&typeof e.ethereum.request==`function`)s=e.ethereum;else throw Error(`@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.`)}let c=new URL(o?.url??window.location.href),l=await s.request({method:`eth_requestAccounts`}).then(e=>e).catch(()=>{throw Error(`@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid`)});if(!l||l.length===0)throw Error(`@supabase/auth-js: No accounts available. Please ensure the wallet is connected.`);let u=df(l[0]),d=o?.signInWithEthereum?.chainId;d||=ff(await s.request({method:`eth_chainId`})),t=mf({domain:c.host,address:u,statement:a,uri:c.href,version:`1`,chainId:d,nonce:o?.signInWithEthereum?.nonce,issuedAt:o?.signInWithEthereum?.issuedAt??new Date,expirationTime:o?.signInWithEthereum?.expirationTime,notBefore:o?.signInWithEthereum?.notBefore,requestId:o?.signInWithEthereum?.requestId,resources:o?.signInWithEthereum?.resources}),n=await s.request({method:`personal_sign`,params:[pf(t),u]})}try{let{data:r,error:i}=await I(this.fetch,`POST`,`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:`ethereum`,message:t,signature:n},e.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options?.captchaToken}}:null),xform:ef});if(i)throw i;if(!r||!r.session||!r.user){let e=new ml;return this._returnResult({data:{user:null,session:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign({},r),error:i})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithSolana(e){let t,n;if(`message`in e)t=e.message,n=e.signature;else{let{chain:r,wallet:i,statement:a,options:o}=e,s;if(!uu()){if(typeof i!=`object`||!o?.url)throw Error(`@supabase/auth-js: Both wallet and url must be specified in non-browser environments.`);s=i}else if(typeof i==`object`)s=i;else{let e=window;if(`solana`in e&&typeof e.solana==`object`&&(`signIn`in e.solana&&typeof e.solana.signIn==`function`||`signMessage`in e.solana&&typeof e.solana.signMessage==`function`))s=e.solana;else throw Error(`@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.`)}let c=new URL(o?.url??window.location.href);if(`signIn`in s&&s.signIn){let e=await s.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},o?.signInWithSolana),{version:`1`,domain:c.host,uri:c.href}),a?{statement:a}:null)),r;if(Array.isArray(e)&&e[0]&&typeof e[0]==`object`)r=e[0];else if(e&&typeof e==`object`&&`signedMessage`in e&&`signature`in e)r=e;else throw Error(`@supabase/auth-js: Wallet method signIn() returned unrecognized value`);if(`signedMessage`in r&&`signature`in r&&(typeof r.signedMessage==`string`||r.signedMessage instanceof Uint8Array)&&r.signature instanceof Uint8Array)t=typeof r.signedMessage==`string`?r.signedMessage:new TextDecoder().decode(r.signedMessage),n=r.signature;else throw Error(`@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields`)}else{if(!(`signMessage`in s)||typeof s.signMessage!=`function`||!(`publicKey`in s)||typeof s!=`object`||!s.publicKey||!(`toBase58`in s.publicKey)||typeof s.publicKey.toBase58!=`function`)throw Error(`@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API`);t=[`${c.host} wants you to sign in with your Solana account:`,s.publicKey.toBase58(),...a?[``,a,``]:[``],`Version: 1`,`URI: ${c.href}`,`Issued At: ${o?.signInWithSolana?.issuedAt??new Date().toISOString()}`,...o?.signInWithSolana?.notBefore?[`Not Before: ${o.signInWithSolana.notBefore}`]:[],...o?.signInWithSolana?.expirationTime?[`Expiration Time: ${o.signInWithSolana.expirationTime}`]:[],...o?.signInWithSolana?.chainId?[`Chain ID: ${o.signInWithSolana.chainId}`]:[],...o?.signInWithSolana?.nonce?[`Nonce: ${o.signInWithSolana.nonce}`]:[],...o?.signInWithSolana?.requestId?[`Request ID: ${o.signInWithSolana.requestId}`]:[],...o?.signInWithSolana?.resources?.length?[`Resources:`,...o.signInWithSolana.resources.map(e=>`- ${e}`)]:[]].join(`
`);let e=await s.signMessage(new TextEncoder().encode(t),`utf8`);if(!e||!(e instanceof Uint8Array))throw Error(`@supabase/auth-js: Wallet signMessage() API returned an recognized value`);n=e}}try{let{data:r,error:i}=await I(this.fetch,`POST`,`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:`solana`,message:t,signature:F(n)},e.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options?.captchaToken}}:null),xform:ef});if(i)throw i;if(!r||!r.session||!r.user){let e=new ml;return this._returnResult({data:{user:null,session:null},error:e})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers(`SIGNED_IN`,r.session)),this._returnResult({data:Object.assign({},r),error:i})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async _exchangeCodeForSession(e,t){let n=t?.flowId!=null,r=n?td(t?.flowId):uu()?td(pu(window.location.href)[cl]):null;n&&!r&&this._debug(`#_exchangeCodeForSession()`,`provided flowId is not a valid flow id`,t?.flowId);let{verifier:i,flowId:a}=n&&!r?{verifier:null,flowId:null}:await sd(this.storage,this.storageKey,r),[o,s]=(i??``).split(`/`);try{if(!o&&this.flowType===`pkce`)throw new yl;let{data:t,error:n}=await I(this.fetch,`POST`,`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:ef});if(await cd(this.storage,this.storageKey,a),n)throw n;if(!t||!t.session||!t.user){let e=new ml;return this._returnResult({data:{user:null,session:null,redirectType:null},error:e})}return t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(s===`recovery`?`PASSWORD_RECOVERY`:`SIGNED_IN`,t.session)),this._returnResult({data:Object.assign(Object.assign({},t),{redirectType:s??null}),error:n})}catch(e){if(await cd(this.storage,this.storageKey,a),A(e))return this._returnResult({data:{user:null,session:null,redirectType:null},error:e});throw e}}async signInWithIdToken(e){try{let{options:t,provider:n,token:r,access_token:i,nonce:a}=e,{data:o,error:s}=await I(this.fetch,`POST`,`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:r,access_token:i,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:ef});if(s)return this._returnResult({data:{user:null,session:null},error:s});if(!o||!o.session||!o.user){let e=new ml;return this._returnResult({data:{user:null,session:null},error:e})}return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers(`SIGNED_IN`,o.session)),this._returnResult({data:o,error:s})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithOtp(e){let t=null;try{if(`email`in e){let{email:n,options:r}=e,i=null,a=null;this.flowType===`pkce`&&([i,a,t]=await this._getCodeChallengeAndMethod());let{error:o}=await I(this.fetch,`POST`,`${this.url}/otp`,{headers:this.headers,body:{email:n,data:r?.data??{},create_user:r?.shouldCreateUser??!0,gotrue_meta_security:{captcha_token:r?.captchaToken},code_challenge:i,code_challenge_method:a},redirectTo:this._maybeAppendFlowIdToRedirect(r?.emailRedirectTo,t)});return this._returnResult({data:{user:null,session:null},error:o})}if(`phone`in e){let{phone:t,options:n}=e,{data:r,error:i}=await I(this.fetch,`POST`,`${this.url}/otp`,{headers:this.headers,body:{phone:t,data:n?.data??{},create_user:n?.shouldCreateUser??!0,gotrue_meta_security:{captcha_token:n?.captchaToken},channel:n?.channel??`sms`}});return this._returnResult({data:{user:null,session:null,messageId:r?.message_id},error:i})}throw new hl(`You must provide either an email or phone number.`)}catch(e){if(await cd(this.storage,this.storageKey,t),A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async verifyOtp(e){try{let t,n;`options`in e&&(t=e.options?.redirectTo,n=e.options?.captchaToken);let{data:r,error:i}=await I(this.fetch,`POST`,`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:t,xform:ef});if(i)throw i;if(!r)throw Error(`An error occurred on token verification.`);let a=r.session,o=r.user;return a?.access_token&&(await this._saveSession(a),await this._notifyAllSubscribers(e.type==`recovery`?`PASSWORD_RECOVERY`:`SIGNED_IN`,a)),this._returnResult({data:{user:o,session:a},error:null})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async signInWithSSO(e){let t=null;try{let n=null,r=null;this.flowType===`pkce`&&([n,r,t]=await this._getCodeChallengeAndMethod());let i=await I(this.fetch,`POST`,`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},`providerId`in e?{provider_id:e.providerId}:null),`domain`in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect(e.options?.redirectTo,t)}),e?.options?.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:n,code_challenge_method:r}),headers:this.headers,xform:rf});return i.data?.url&&uu()&&!e.options?.skipBrowserRedirect&&window.location.assign(i.data.url),this._returnResult(i)}catch(e){if(await cd(this.storage,this.storageKey,t),A(e))return this._returnResult({data:null,error:e});throw e}}async reauthenticate(){return await this.initializePromise,this.lock==null?await this._reauthenticate():await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new M;let{error:r}=await I(this.fetch,`GET`,`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:r})})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{let n=`${this.url}/resend`;if(`email`in e){let{email:r,type:i,options:a}=e,o=null,s=null;this.flowType===`pkce`&&([o,s,t]=await this._getCodeChallengeAndMethod());let{error:c}=await I(this.fetch,`POST`,n,{headers:this.headers,body:{email:r,type:i,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:s},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return c&&await cd(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:c})}if(`phone`in e){let{phone:t,type:r,options:i}=e,{data:a,error:o}=await I(this.fetch,`POST`,n,{headers:this.headers,body:{phone:t,type:r,gotrue_meta_security:{captcha_token:i?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:a?.message_id},error:o})}throw new hl(`You must provide either an email or phone number and a type`)}catch(e){if(await cd(this.storage,this.storageKey,t),A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async getSession(){return await this.initializePromise,this.lock==null?await this._useSession(async e=>e):await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e))}async _acquireLock(e,t){this._debug(`#_acquireLock`,`begin`,e);try{if(this.lockAcquired){let e=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await e,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug(`#_acquireLock`,`lock acquired for storage key`,this.storageKey);try{this.lockAcquired=!0;let e=t();for(this.pendingInLock.push((async()=>{try{await e}catch{}})()),await e;this.pendingInLock.length;){let e=[...this.pendingInLock];await Promise.all(e),this.pendingInLock.splice(0,e.length)}return await e}finally{this._debug(`#_acquireLock`,`lock released for storage key`,this.storageKey),this.lockAcquired=!1}})}finally{this._debug(`#_acquireLock`,`end`)}}async _useSession(e){this._debug(`#_useSession`,`begin`);try{return await e(await this.__loadSession())}finally{this._debug(`#_useSession`,`end`)}}async __loadSession(){this._debug(`#__loadSession()`,`begin`),this.lock!=null&&!this.lockAcquired&&this._debug(`#__loadSession()`,`used outside of an acquired lock!`,Error().stack);try{let e=null,t=await _u(this.storage,this.storageKey);if(this._debug(`#getSession()`,`session from storage`,t),t!==null&&(this._isValidSession(t)?e=t:(this._debug(`#getSession()`,`session from storage is not valid`),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at*1e3-Date.now()<nl:!1;if(this._debug(`#__loadSession()`,`session has${n?``:` not`} expired`,`expires_at`,e.expires_at),!n)return{data:{session:await this._hydrateSessionUser(e)},error:null};let{data:r,error:i}=await this._callRefreshToken(e.refresh_token);if(i){let e=await _u(this.storage,this.storageKey);return e&&this._isValidSession(e)&&e.expires_at&&e.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(e)},error:null}):this._returnResult({data:{session:null},error:i})}return this._returnResult({data:{session:r},error:null})}finally{this._debug(`#__loadSession()`,`end`)}}async _hydrateSessionUser(e){if(this.userStorage){let t=await _u(this.userStorage,this.storageKey+`-user`);e.user=t?.user?t.user:yd()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){let t={value:this.suppressGetSessionWarning};e.user=bd(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return(t=this.lock==null?await this._getUser():await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser())).data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await I(this.fetch,`GET`,`${this.url}/user`,{headers:this.headers,jwt:e,xform:nf}):await this._useSession(async e=>{let{data:t,error:n}=e;if(n)throw n;return!t.session?.access_token&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new M}:await I(this.fetch,`GET`,`${this.url}/user`,{headers:this.headers,jwt:t.session?.access_token??void 0,xform:nf})})}catch(e){if(A(e))return pl(e)&&await this._removeSession(),this._returnResult({data:{user:null},error:e});throw e}}async updateUser(e,t={}){return await this.initializePromise,this.lock==null?await this._updateUser(e,t):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){let n=null;try{return await this._useSession(async r=>{let{data:i,error:a}=r;if(a)throw a;if(!i.session)throw new M;let o=i.session,s=null,c=null;this.flowType===`pkce`&&e.email!=null&&([s,c,n]=await this._getCodeChallengeAndMethod());let{data:l,error:u}=await I(this.fetch,`PUT`,`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,n),body:Object.assign(Object.assign({},e),{code_challenge:s,code_challenge_method:c}),jwt:o.access_token,xform:nf});if(u)throw u;return o.user=l.user,await this._saveSession(o),await this._notifyAllSubscribers(`USER_UPDATED`,o),this._returnResult({data:{user:o.user},error:null})})}catch(e){if(await cd(this.storage,this.storageKey,n),A(e))return this._returnResult({data:{user:null},error:e});throw e}}async setSession(e){return await this.initializePromise,this.lock==null?await this._setSession(e):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new M;let t=Date.now()/1e3,n=t,r=!0,i=null,{payload:a}=bu(e.access_token);if(a.exp&&(n=a.exp,r=n<=t),r){let{data:t,error:n}=await this._callRefreshToken(e.refresh_token);if(n)return this._returnResult({data:{user:null,session:null},error:n});if(!t)return{data:{user:null,session:null},error:null};i=t}else{let{data:r,error:a}=await this._getUser(e.access_token);if(a)return this._returnResult({data:{user:null,session:null},error:a});i={access_token:e.access_token,refresh_token:e.refresh_token,user:r.user,token_type:`bearer`,expires_in:n-t,expires_at:n},await this._saveSession(i),await this._notifyAllSubscribers(`SIGNED_IN`,i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(e){if(A(e))return this._returnResult({data:{session:null,user:null},error:e});throw e}}async refreshSession(e){return await this.initializePromise,this.lock==null?await this._refreshSession(e):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{if(!e){let{data:n,error:r}=t;if(r)throw r;e=n.session??void 0}if(!e?.refresh_token)throw new M;let{data:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?this._returnResult({data:{user:null,session:null},error:r}):n?this._returnResult({data:{user:n.user,session:n},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(e){if(A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async _getSessionFromURL(e,t){try{if(!uu())throw new gl(`No browser detected.`);if(e.error||e.error_description||e.error_code)throw new gl(e.error_description||`Error in URL with unspecified error_description`,{error:e.error||`unspecified_error`,code:e.error_code||`unspecified_code`});switch(t){case`implicit`:if(this.flowType===`pkce`)throw new vl(`Not a valid PKCE flow url.`);break;case`pkce`:if(this.flowType===`implicit`)throw new gl(`Not a valid implicit grant flow url.`)}if(t===`pkce`){if(this._debug(`#_initialize()`,`begin`,`is PKCE flow`,!0),!e.code)throw new vl(`No code detected.`);let{data:t,error:n}=await this._exchangeCodeForSession(e.code,{flowId:e[cl]});if(n)throw n;let r=new URL(window.location.href);return r.searchParams.delete(`code`),r.searchParams.delete(cl),window.history.replaceState(window.history.state,``,r.toString()),{data:{session:t.session,redirectType:t.redirectType??null},error:null}}let{provider_token:n,provider_refresh_token:r,access_token:i,refresh_token:a,expires_in:o,expires_at:s,token_type:c}=e;if(!i||!o||!a||!c)throw new gl(`No session defined in URL`);let l=Math.round(Date.now()/1e3),u=parseInt(o),d=l+u;s&&(d=parseInt(s));let f=d-l;f*1e3<=3e4&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${u}s`);let p=d-u;l-p>=120?console.warn(`@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale`,p,d,l):l-p<0&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew`,p,d,l);let{data:m,error:h}=await this._getUser(i);if(h)throw h;let g={provider_token:n,provider_refresh_token:r,access_token:i,expires_in:u,expires_at:d,refresh_token:a,token_type:c,user:m.user};return window.location.hash=``,this._debug(`#_getSessionFromURL()`,`clearing window.location.hash`),this._returnResult({data:{session:g,redirectType:e.type},error:null})}catch(e){if(A(e))return this._returnResult({data:{session:null,redirectType:null},error:e});throw e}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl==`function`?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;let t=td(e[cl]);return t&&await _u(this.storage,rd(this.storageKey,t))?!0:!!await _u(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:`global`}){return await this.initializePromise,this.lock==null?await this._signOut(e):await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e))}async _signOut({scope:e=`global`}={}){return await this._useSession(async t=>{let n=async()=>{await this._removeSession()},{data:r,error:i}=t;if(i&&!pl(i))return e===`local`&&xl(i)&&await n(),this._returnResult({error:i});let a=r.session?.access_token,o=null,s=e=>{if(o)throw o.thrown;return e};if(e===`local`)try{await n()}catch(e){o={thrown:e}}if(a){let{error:t}=await this.admin.signOut(a,e);if(t&&!(dl(t)&&(t.status===404||t.status===401||t.status===403)||pl(t)))return s(this._returnResult({error:t}))}return e===`global`&&await n(),s(this._returnResult({error:null}))})}onAuthStateChange(e){let t=lu(),n={id:t,callback:e,unsubscribe:()=>{this._debug(`#unsubscribe()`,`state change callback with id removed`,t),this.stateChangeEmitters.delete(t)}};return this._debug(`#onAuthStateChange()`,`registered callback with id`,t),this.stateChangeEmitters.set(t,n),(async()=>{await this.initializePromise,this.lock==null?await this._emitInitialSession(t):await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)})})(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{try{let{data:{session:n},error:r}=t;if(r)throw r;await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`,n),this._debug(`INITIAL_SESSION`,`callback id`,e,`session`,n)}catch(t){if(await this.stateChangeEmitters.get(e)?.callback(`INITIAL_SESSION`,null),this._debug(`INITIAL_SESSION`,`callback id`,e,`error`,t),Cl(t))return;pl(t)||xl(t)||dl(t)&&(t.code===`refresh_token_not_found`||t.code===`refresh_token_already_used`||t.code===`session_expired`)?console.warn(t):console.error(t)}})}async resetPasswordForEmail(e,t={}){let n=null,r=null,i=null;this.flowType===`pkce`&&([n,r,i]=await this._getCodeChallengeAndMethod(!0));try{return await I(this.fetch,`POST`,`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,i)})}catch(e){if(await cd(this.storage,this.storageKey,i),A(e))return this._returnResult({data:null,error:e});throw e}}async getUserIdentities(){try{let{data:e,error:t}=await this.getUser();if(t)throw t;return this._returnResult({data:{identities:e.user.identities??[]},error:null})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async linkIdentity(e){return`token`in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){let t=null;try{let{data:n,error:r}=await this._useSession(async n=>{let{data:r,error:i}=n;if(i)throw i;let{url:a,flowId:o}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:e.options?.redirectTo,scopes:e.options?.scopes,queryParams:e.options?.queryParams,skipBrowserRedirect:!0});return t=o,await I(this.fetch,`GET`,a,{headers:this.headers,jwt:r.session?.access_token??void 0})});if(r)throw r;return uu()&&!e.options?.skipBrowserRedirect&&window.location.assign(n?.url),this._returnResult({data:{provider:e.provider,url:n?.url,flowId:t},error:null})}catch(n){if(A(n))return this._returnResult({data:{provider:e.provider,url:null,flowId:t},error:n});throw n}}async linkIdentityIdToken(e){return await this._useSession(async t=>{try{let{error:n,data:{session:r}}=t;if(n)throw n;let{options:i,provider:a,token:o,access_token:s,nonce:c}=e,{data:l,error:u}=await I(this.fetch,`POST`,`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:r?.access_token??void 0,body:{provider:a,id_token:o,access_token:s,nonce:c,link_identity:!0,gotrue_meta_security:{captcha_token:i?.captchaToken}},xform:ef});return u?this._returnResult({data:{user:null,session:null},error:u}):!l||!l.session||!l.user?this._returnResult({data:{user:null,session:null},error:new ml}):(l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(`USER_UPDATED`,l.session)),this._returnResult({data:l,error:u}))}catch(e){if(await cd(this.storage,this.storageKey,null),A(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)throw r;return await I(this.fetch,`DELETE`,`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:n.session?.access_token??void 0})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _refreshAccessToken(e){let t=`#_refreshAccessToken()`;this._debug(t,`begin`);try{let n=Date.now();return await Su(async n=>(n>0&&await xu(200*2**(n-1)),this._debug(t,`refreshing attempt`,n),await I(this.fetch,`POST`,`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:ef})),(e,t)=>{let r=200*2**e;return t&&xl(t)&&Date.now()+r-n<3e4})}catch(e){if(this._debug(t,`error`,e),A(e))return this._returnResult({data:{session:null,user:null},error:e});throw e}finally{this._debug(t,`end`)}}_isValidSession(e){return typeof e==`object`&&!!e&&`access_token`in e&&`refresh_token`in e&&`expires_at`in e}async _handleProviderSignIn(e,t){let{url:n,flowId:r}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug(`#_handleProviderSignIn()`,`provider`,e,`options`,t,`url`,n),uu()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n,flowId:r},error:null}}async _recoverAndRefresh(){let e=`#_recoverAndRefresh()`;this._debug(e,`begin`);try{let t=await _u(this.storage,this.storageKey);if(t&&this.userStorage){let e=await _u(this.userStorage,this.storageKey+`-user`);!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!e&&(e={user:t.user},await gu(this.userStorage,this.storageKey+`-user`,e)),t.user=e?.user??yd()}else if(t&&!t.user&&!t.user){let e=await _u(this.storage,this.storageKey+`-user`);e&&e?.user?(t.user=e.user,await vu(this.storage,this.storageKey+`-user`),await gu(this.storage,this.storageKey,t)):t.user=yd()}if(this._debug(e,`session from storage`,t),!this._isValidSession(t)){this._debug(e,`session is not valid`),t!==null&&await this._removeSession();return}let n=(t.expires_at??1/0)*1e3-Date.now()<nl;if(this._debug(e,`session has${n?``:` not`} expired with margin of ${nl}s`),n){if(this.autoRefreshToken&&t.refresh_token){let{error:n}=await this._callRefreshToken(t.refresh_token);n&&(Cl(n)?this._debug(e,`refresh discarded by commit guard`,n):this._debug(e,`refresh failed`,n))}}else if(t.user&&t.user.__isUserNotAvailableProxy===!0)try{let{data:n,error:r}=await this._getUser(t.access_token);!r&&n?.user?(t.user=n.user,await this._saveSession(t),await this._notifyAllSubscribers(`SIGNED_IN`,t)):this._debug(e,`could not get user data, skipping SIGNED_IN notification`)}catch(t){console.error(`Error getting user data:`,t),this._debug(e,`error getting user data, skipping SIGNED_IN notification`,t)}else await this._notifyAllSubscribers(`SIGNED_IN`,t)}catch(t){this._debug(e,`error`,t),xl(t)?console.warn(t):console.error(t);return}finally{this._debug(e,`end`)}}async _callRefreshToken(e){var t,n;if(!e)throw new M;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug(`#_callRefreshToken()`,`returning cached failure (cooldown active)`),this.lastRefreshFailure.result;let r=`#_callRefreshToken()`;this._debug(r,`begin`);try{this.refreshingDeferred=new yu,this.refreshingDeferred.promise.then(void 0,()=>{});let t=await _u(this.storage,this.storageKey),{data:n,error:i}=await this._refreshAccessToken(e);if(i)throw i;if(!n.session)throw new M;let a=await _u(this.storage,this.storageKey);if(t!==null&&(a===null||a.refresh_token!==t.refresh_token)){this._debug(r,`commit guard: storage changed since refresh started, discarding rotated tokens`,{startedWith:`present`,nowHolds:a?`replaced`:`cleared`});let e={data:null,error:new Sl};return this.refreshingDeferred.resolve(e),e}let o=this._sessionRemovalEpoch;if(await this._saveSession(n.session),this._sessionRemovalEpoch!==o){this._debug(r,`commit guard (post-save): _removeSession ran during _saveSession, undoing write`),await vu(this.storage,this.storageKey),this.userStorage&&await vu(this.userStorage,this.storageKey+`-user`);let e={data:null,error:new Sl};return this.refreshingDeferred.resolve(e),e}await this._notifyAllSubscribers(`TOKEN_REFRESHED`,n.session);let s={data:n.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(s),s}catch(i){if(this._debug(r,`error`,i),A(i)){let n={data:null,error:i};if(!xl(i)){let e=await _u(this.storage,this.storageKey);e?.expires_at&&e.expires_at*1e3>Date.now()?this._debug(r,`proactive refresh failed, access token still valid — preserving session`):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:n,expiresAt:Date.now()+rl},(t=this.refreshingDeferred)==null||t.resolve(n),n}throw(n=this.refreshingDeferred)==null||n.reject(i),i}finally{this.refreshingDeferred=null,this._debug(r,`end`)}}async _notifyAllSubscribers(e,t,n=!0){if(this._pendingInitNotifications!==null&&n){this._pendingInitNotifications.push({event:e,session:t,broadcast:n});return}let r=`#_notifyAllSubscribers(${e})`;this._debug(r,`begin`,t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});let r=[],i=Array.from(this.stateChangeEmitters.values()).map(async n=>{try{await n.callback(e,t)}catch(e){r.push(e)}});if(await Promise.all(i),r.length>0){for(let e=0;e<r.length;e+=1)console.error(r[e]);throw r[0]}}finally{this._debug(r,`end`)}}async _saveSession(e){this._debug(`#_saveSession()`,e),this.suppressGetSessionWarning=!0;let t=Object.assign({},e),n=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!n&&t.user&&await gu(this.userStorage,this.storageKey+`-user`,{user:t.user});let e=Object.assign({},t);delete e.user;let r=xd(e);await gu(this.storage,this.storageKey,r)}else{let e=xd(t);await gu(this.storage,this.storageKey,e)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug(`#_removeSession()`),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await vu(this.storage,this.storageKey),await ld(this.storage,this.storageKey),await vu(this.storage,this.storageKey+`-user`),this.userStorage&&await vu(this.userStorage,this.storageKey+`-user`),await this._notifyAllSubscribers(`SIGNED_OUT`,null)}_removeVisibilityChangedCallback(){this._debug(`#_removeVisibilityChangedCallback()`);let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&uu()&&window!=null&&window.removeEventListener&&window.removeEventListener(`visibilitychange`,e)}catch(e){console.error(`removing visibilitychange callback failed`,e)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug(`#_startAutoRefresh()`);let e=setInterval(()=>this._autoRefreshTokenTick(),tl);this.autoRefreshTicker=e,e&&typeof e==`object`&&typeof e.unref==`function`?e.unref():typeof Deno<`u`&&typeof Deno.unrefTimer==`function`&&Deno.unrefTimer(e);let t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t==`object`&&typeof t.unref==`function`?t.unref():typeof Deno<`u`&&typeof Deno.unrefTimer==`function`&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug(`#_stopAutoRefresh()`);let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);let t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)==null||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug(`#_autoRefreshTokenTick()`,`begin`),this.lock!=null)try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug(`#_autoRefreshTokenTick()`,`no session`);return}let r=Math.floor((n.expires_at*1e3-e)/tl);this._debug(`#_autoRefreshTokenTick()`,`access token expires in ${r} ticks, a tick lasts ${tl}ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(n.refresh_token)})}catch(e){console.error(`Auto refresh tick failed with error. This is likely a transient error.`,e)}}finally{this._debug(`#_autoRefreshTokenTick()`,`end`)}})}catch(e){if(e instanceof uf)this._debug(`auto refresh token tick lock not available`);else throw e}else if(this.refreshingDeferred!==null)this._debug(`#_autoRefreshTokenTick()`,`refresh already in flight, skipping`);else try{let e=Date.now();try{await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug(`#_autoRefreshTokenTick()`,`no session`);return}let r=Math.floor((n.expires_at*1e3-e)/tl);this._debug(`#_autoRefreshTokenTick()`,`access token expires in ${r} ticks, a tick lasts ${tl}ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(n.refresh_token)})}catch(e){console.error(`Auto refresh tick failed with error. This is likely a transient error.`,e)}}finally{this._debug(`#_autoRefreshTokenTick()`,`end`)}}async _handleVisibilityChange(){if(this._debug(`#_handleVisibilityChange()`),!uu()||!(window!=null&&window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug(`#visibilityChangedCallback`,`error`,e)}},window==null||window.addEventListener(`visibilitychange`,this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error(`_handleVisibilityChange`,e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;if(this._debug(t,`visibilityState`,document.visibilityState),document.visibilityState===`visible`){if(this.autoRefreshToken&&this._startAutoRefresh(),!e){if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{document.visibilityState===`visible`?await this._recoverAndRefresh():this._debug(t,`acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting`)});else{if(document.visibilityState!==`visible`){this._debug(t,`visibilityState is no longer visible, skipping recovery`);return}await this._recoverAndRefresh()}}}else document.visibilityState===`hidden`&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){let r=n?.redirectTo,i=null,a=null,o=null;this.flowType===`pkce`&&([i,a,o]=await this._getCodeChallengeAndMethod(),r=this._maybeAppendFlowIdToRedirect(r,o));let s=[`provider=${encodeURIComponent(t)}`];if(r&&s.push(`redirect_to=${encodeURIComponent(r)}`),n?.scopes&&s.push(`scopes=${encodeURIComponent(n.scopes)}`),i!=null&&a!=null){let e=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(a)}`});s.push(e.toString())}if(n?.queryParams){let e=new URLSearchParams(n.queryParams);s.push(e.toString())}return n?.skipBrowserRedirect&&s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),{url:`${e}?${s.join(`&`)}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:ud(e,t)}async _getCodeChallengeAndMethod(e=!1){return dd(this.storage,this.storageKey,e,e=>this._debug(`#_getCodeChallengeAndMethod()`,`evicted oldest pending PKCE verifier slot`,e))}async _unenroll(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;return r?this._returnResult({data:null,error:r}):await I(this.fetch,`DELETE`,`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:n?.session?.access_token})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _enroll(e){try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType===`phone`?{phone:e.phone}:e.factorType===`totp`?{issuer:e.issuer}:{}),{data:a,error:o}=await I(this.fetch,`POST`,`${this.url}/factors`,{body:i,headers:this.headers,jwt:n?.session?.access_token});return o?this._returnResult({data:null,error:o}):(e.factorType===`totp`&&a.type===`totp`&&a?.totp?.qr_code&&(a.totp.qr_code=`data:image/svg+xml;utf-8,${a.totp.qr_code}`),this._returnResult({data:a,error:null}))})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _verify(e){let t=async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=Object.assign({challenge_id:e.challengeId},`webauthn`in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type===`create`?xf(e.webauthn.credential_response):Sf(e.webauthn.credential_response)})}:{code:e.code}),{data:a,error:o}=await I(this.fetch,`POST`,`${this.url}/factors/${e.factorId}/verify`,{body:i,headers:this.headers,jwt:n?.session?.access_token});return o?this._returnResult({data:null,error:o}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+a.expires_in},a)),await this._notifyAllSubscribers(`MFA_CHALLENGE_VERIFIED`,a),this._returnResult({data:a,error:o}))})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}};return this.lock==null?t():this._acquireLock(this.lockAcquireTimeout,t)}async _challenge(e){let t=async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let i=await I(this.fetch,`POST`,`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:n?.session?.access_token});if(i.error)return i;let{data:a}=i;if(a.type!==`webauthn`)return{data:a,error:null};switch(a.webauthn.type){case`create`:return{data:Object.assign(Object.assign({},a),{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_options:Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:yf(a.webauthn.credential_options.publicKey)})})}),error:null};case`request`:return{data:Object.assign(Object.assign({},a),{webauthn:Object.assign(Object.assign({},a.webauthn),{credential_options:Object.assign(Object.assign({},a.webauthn.credential_options),{publicKey:bf(a.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}};return this.lock==null?t():this._acquireLock(this.lockAcquireTimeout,t)}async _challengeAndVerify(e){let{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?this._returnResult({data:null,error:n}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){let{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};let n={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(let t of e?.factors??[])n.all.push(t),t.status===`verified`&&t.factor_type in n&&Array.isArray(n[t.factor_type])&&n[t.factor_type].push(t);return{data:n,error:null}}async _getAuthenticatorAssuranceLevel(e){if(e)try{let{payload:t}=bu(e),n=null;t.aal&&(n=t.aal);let r=n,{data:{user:i},error:a}=await this.getUser(e);if(a)return this._returnResult({data:null,error:a});((i?.factors)?.filter(e=>e.status===`verified`)??[]).length>0&&(r=`aal2`);let o=t.amr||[];return{data:{currentLevel:n,nextLevel:r,currentAuthenticationMethods:o},error:null}}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}let{data:{session:t},error:n}=await this.getSession();if(n)return this._returnResult({data:null,error:n});if(!t)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let{payload:r}=bu(t.access_token),i=null;r.aal&&(i=r.aal);let a=i;(t.user.factors?.filter(e=>e.status===`verified`)??[]).length>0&&(a=`aal2`);let o=r.amr||[];return{data:{currentLevel:i,nextLevel:a,currentAuthenticationMethods:o},error:null}}async _getRecoveryCodesStatus(){vd(this.experimental);try{return await this._useSession(async e=>{let{data:t,error:n}=e;if(n)return this._returnResult({data:null,error:n});let{data:r,error:i}=await I(this.fetch,`GET`,`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:t?.session?.access_token});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){vd(this.experimental);try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let{data:i,error:a}=await I(this.fetch,`POST`,`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:n?.session?.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _verifyRecoveryCode(e){vd(this.experimental);let t=async()=>{try{return await this._useSession(async t=>{let{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});let{data:i,error:a}=await I(this.fetch,`POST`,`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:n?.session?.access_token});if(a)return this._returnResult({data:null,error:a});let o=Object.assign({expires_at:cu(i.expires_in)},i);return await this._saveSession(o),await this._notifyAllSubscribers(`MFA_CHALLENGE_VERIFIED`,o),this._returnResult({data:i,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}};return this.lock==null?t():this._acquireLock(this.lockAcquireTimeout,t)}async _regenerateRecoveryCodes(){vd(this.experimental);try{return await this._useSession(async e=>{let{data:t,error:n}=e;if(n)return this._returnResult({data:null,error:n});let{data:r,error:i}=await I(this.fetch,`POST`,`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:t?.session?.access_token});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){vd(this.experimental);try{return await this._useSession(async e=>{let{data:t,error:n}=e;if(n)return this._returnResult({data:null,error:n});let{data:r,error:i}=await I(this.fetch,`DELETE`,`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:t?.session?.access_token});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;return r?this._returnResult({data:null,error:r}):n?await I(this.fetch,`GET`,`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:n.access_token,xform:e=>({data:e,error:null})}):this._returnResult({data:null,error:new M})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _approveAuthorization(e,t){try{return await this._useSession(async n=>{let{data:{session:r},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new M});let a=await I(this.fetch,`POST`,`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:`approve`},xform:e=>({data:e,error:null})});return a.data&&a.data.redirect_url&&uu()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _denyAuthorization(e,t){try{return await this._useSession(async n=>{let{data:{session:r},error:i}=n;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new M});let a=await I(this.fetch,`POST`,`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:`deny`},xform:e=>({data:e,error:null})});return a.data&&a.data.redirect_url&&uu()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _listOAuthGrants(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;return n?this._returnResult({data:null,error:n}):t?await I(this.fetch,`GET`,`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:e=>({data:e,error:null})}):this._returnResult({data:null,error:new M})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;return r?this._returnResult({data:null,error:r}):n?(await I(this.fetch,`DELETE`,`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:n.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new M})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async fetchJwk(e,t={keys:[]}){let n=t.keys.find(t=>t.kid===e);if(n)return n;let r=Date.now();if((n=this.jwks.keys.find(t=>t.kid===e))&&this.jwks_cached_at+6e5>r)return n;let{data:i,error:a}=await I(this.fetch,`GET`,`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=r,!(n=i.keys.find(t=>t.kid===e)))?null:n}async getClaims(e,t={}){try{let n=e;if(!n){let{data:e,error:t}=await this.getSession();if(t||!e.session)return this._returnResult({data:null,error:t});n=e.session.access_token}let{header:r,payload:i,signature:a,raw:{header:o,payload:s}}=bu(n);if(!t?.allowExpired)try{md(i.exp)}catch(e){throw new Tl(e instanceof Error?e.message:`JWT validation failed`)}let c=!r.alg||r.alg.startsWith(`HS`)||!r.kid||!(`crypto`in globalThis&&`subtle`in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!c){let{error:e}=await this.getUser(n);if(e)throw e;return{data:{claims:i,header:r,signature:a},error:null}}let l=hd(r.alg),u=await crypto.subtle.importKey(`jwk`,c,l,!0,[`verify`]);if(!await crypto.subtle.verify(l,u,a,P(`${o}.${s}`)))throw new Tl(`Invalid JWT signature`);return{data:{claims:i,header:r,signature:a},error:null}}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async signInWithPasskey(e){try{if(!wf())return this._returnResult({data:null,error:new j(`Browser does not support WebAuthn`,null)});let{data:t,error:n}=await this._startPasskeyAuthentication({options:{captchaToken:e?.options?.captchaToken}});if(n||!t)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Ef({publicKey:bf(t.options),signal:e?.options?.signal??vf.createNewAbortSignal(),mediation:e?.options?.mediation});if(i||!r)return this._returnResult({data:null,error:i??new j(`WebAuthn ceremony failed`,null)});let a=Sf(r);return this._verifyPasskeyAuthentication({challengeId:t.challenge_id,credential:a})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async registerPasskey(e){try{if(!wf())return this._returnResult({data:null,error:new j(`Browser does not support WebAuthn`,null)});let{data:t,error:n}=await this._startPasskeyRegistration();if(n||!t)return this._returnResult({data:null,error:n});let{data:r,error:i}=await Tf({publicKey:yf(t.options),signal:e?.options?.signal??vf.createNewAbortSignal()});if(i||!r)return this._returnResult({data:null,error:i??new j(`WebAuthn ceremony failed`,null)});let a=xf(r);return this._verifyPasskeyRegistration({challengeId:t.challenge_id,credential:a})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)return this._returnResult({data:null,error:n});if(!t)return this._returnResult({data:null,error:new M});let{data:r,error:i}=await I(this.fetch,`POST`,`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new M});let{data:i,error:a}=await I(this.fetch,`POST`,`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:n.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _startPasskeyAuthentication(e){try{let{data:t,error:n}=await I(this.fetch,`POST`,`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:e?.options?.captchaToken}}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:t,error:null})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyAuthentication(e){try{let{data:t,error:n}=await I(this.fetch,`POST`,`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:ef});return n?this._returnResult({data:null,error:n}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers(`SIGNED_IN`,t.session)),this._returnResult({data:t,error:null}))}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _listPasskeys(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)return this._returnResult({data:null,error:n});if(!t)return this._returnResult({data:null,error:new M});let{data:r,error:i}=await I(this.fetch,`GET`,`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:e=>({data:e,error:null})});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new M});let{data:i,error:a}=await I(this.fetch,`PATCH`,`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:n.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}async _deletePasskey(e){try{return await this._useSession(async t=>{let{data:{session:n},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new M});let{error:i}=await I(this.fetch,`DELETE`,`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:n.access_token,noResolveJson:!0});return i?this._returnResult({data:null,error:i}):this._returnResult({data:null,error:null})})}catch(e){if(A(e))return this._returnResult({data:null,error:e});throw e}}};lp.nextInstanceID={};var up=lp;function dp(e){"@babel/helpers - typeof";return dp=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},dp(e)}function fp(e,t){if(dp(e)!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(dp(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function pp(e,t,n){return(t=function(e){var t=fp(e,`string`);return dp(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function mp(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function R(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?mp(Object(n),!0).forEach(function(t){pp(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):mp(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function z(e){return typeof e==`string`&&e.length>0?e:void 0}function B(e=globalThis){return e.navigator?.userAgent===`Cloudflare-Workers`}var hp=`X-Client-Info`,gp={headers:{[hp]:[`supabase-js/2.121.0`,...function(e){return[[`platform`,e.platform],[`platform-version`,e.platformVersion],[`runtime`,e.runtime],[`runtime-version`,e.runtimeVersion],[`framework`,e.framework],[`framework-version`,e.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}(function(e=globalThis){let t=z(e.navigator?.userAgent);if(B(e))return{platform:`cloudflare-workers`};if(e.Deno!==void 0)return R(R({},typeof e.EdgeRuntime==`object`&&e.EdgeRuntime!==null?{platform:`edge-runtime`,platformVersion:z(e.SUPABASE_VERSION)}:e.Netlify===void 0?{}:{platform:`netlify-edge`}),{},{runtime:`deno`,runtimeVersion:z(e.Deno.version?.deno)});if(e.Bun!==void 0)return{runtime:`bun`,runtimeVersion:z(e.Bun.version)};if(typeof e.EdgeRuntime==`string`)return{platform:`vercel-edge-runtime`};if(e.navigator?.product===`ReactNative`)return{framework:`react-native`};if(e.document!==void 0||e.WorkerGlobalScope!==void 0)return R({platform:`browser`},function(e){var t;let n=e==null||(t=e.match(/\bElectron\/([\w.-]+)/))==null?void 0:t[1];return n?{framework:`electron`,frameworkVersion:n}:{}}(t));let n=z(e.process?.versions?.electron);return R({runtime:`node`,runtimeVersion:z(e.process?.version)?.replace(/^v/,``)},n?{framework:`electron`,frameworkVersion:n}:{})}())].join(`; `)}},_p={schema:`public`},vp={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:`implicit`},yp={},bp={enabled:!1,respectSamplingDecision:!0};function xp(e){if(!e||typeof e!=`string`)return null;let t=e.split(`-`);if(t.length!==4)return null;let[n,r,i,a]=t;if(n.length!==2||r.length!==32||i.length!==16||a.length!==2)return null;let o=/^[0-9a-f]+$/i;return!o.test(n)||!o.test(r)||!o.test(i)||!o.test(a)||r===`00000000000000000000000000000000`||i===`0000000000000000`?null:{version:n,traceId:r,parentId:i,traceFlags:a,isSampled:(parseInt(a,16)&1)==1}}function Sp(e,t){if(!e||!t||t.length===0)return!1;let n;if(e instanceof URL)n=e;else try{n=new URL(e)}catch{return!1}for(let e of t)try{if(typeof e==`string`){if(Cp(n.hostname,e))return!0}else if(e instanceof RegExp){if(e.test(n.hostname))return!0}else if(typeof e==`function`&&e(n))return!0}catch{}return!1}function Cp(e,t){if(t===e)return!0;if(t.startsWith(`*.`)){let n=t.slice(2);if(e.endsWith(n)&&(e===n||e.endsWith(`.`+n)))return!0}return!1}function wp(e){let t=[];try{let n=new URL(e);t.push(n.hostname)}catch{}return t.push(`*.supabase.co`,`*.supabase.in`),t.push(`localhost`,`127.0.0.1`,`[::1]`),t}var Tp=e=>{let t=e??((...e)=>fetch(...e));return B()?(e,n)=>{let r=new Headers(n?.headers??(e instanceof Request?e.headers:void 0));return r.has(`Accept-Encoding`)||r.set(`Accept-Encoding`,`gzip`),t(e,R(R({},n),{},{headers:r}))}:(...e)=>t(...e)},Ep=()=>Headers,em=e=>e.startsWith(`sb_publishable_`)||e.startsWith(`sb_secret_`),tm=`sb_temp_`,nm=new Set,rm=e=>{if(!e.startsWith(`sb_`)||em(e)||e.startsWith(tm))return;let t=e.match(/^sb_[a-zA-Z0-9]+_/)?.[0]??`unknown`;nm.has(t)||(nm.add(t),console.warn(`@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type.`))},im=(e,t,n,r,i,a)=>{let o=Tp(r),s=Ep(),c=i?.enabled===!0,l=i?.respectSamplingDecision!==!1,u=c?wp(t):null,d=!(a?.omitApiKeyAsBearer&&em(e));return async(t,r)=>{let i=await n(),a=new s(r?.headers);if(a.has(`apikey`)||a.set(`apikey`,e),!a.has(`Authorization`)){let t=i??(d?e:null);t&&a.set(`Authorization`,`Bearer ${t}`)}if(u){let e=sm(t,u,l);e&&(e.traceparent&&!a.has(`traceparent`)&&a.set(`traceparent`,e.traceparent),e.tracestate&&!a.has(`tracestate`)&&a.set(`tracestate`,e.tracestate),e.baggage&&!a.has(`baggage`)&&a.set(`baggage`,e.baggage))}return o(t,R(R({},r),{},{headers:a}))}},am=!1,om=!1;function sm(e,t,n){let r=globalThis[En];if(!r)return am||(am=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!Sp(typeof e==`string`||e instanceof URL?e:e.url,t))return null;let i=r();if(!i||!i.traceparent){var a;if(i!=null&&(a=i.carrierKeys)!=null&&a.length&&!om){om=!0;let e=i.carrierKeys.includes(`sentry-trace`)?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":` Configure your tracing SDK to emit W3C trace context on outgoing requests.`;console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${i.carrierKeys.join(`, `)}] and no W3C traceparent header, so trace headers will not be attached.`+e)}return null}if(n){let e=xp(i.traceparent);if(e&&!e.isSampled)return{traceparent:i.traceparent}}return i}function cm(e){return typeof e==`boolean`?{enabled:e}:e}function lm(e){return e.endsWith(`/`)?e:e+`/`}var um=!1;function dm(e){um||typeof e==`object`&&e&&`schema`in e&&e.schema!==void 0&&(um=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}var fm=e=>e.toLowerCase()===hp.toLowerCase(),pm=new Set([`platform`,`platform-version`,`platform-architecture`,`runtime`,`runtime-version`,`framework`,`framework-version`,`features`]);function mm(e){return e.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),e=>`%`+e.toString(16).toUpperCase().padStart(2,`0`)).join(``))}function hm(e){let t=new Set;for(let n of e.split(`;`).slice(1)){let e=n.split(`=`)[0].trim().toLowerCase();e&&t.add(e)}return t}function gm(e,t,n){let r=Object.entries(n);if(r.length===0)return e;let i=Object.keys(t??{}).reverse().find(fm),a=Object.keys(e).reverse().find(fm),o=String((i===void 0?void 0:t?.[i])??(a===void 0?void 0:e[a])??``),s=hm(o);for(let[e,t]of r){if(!/^[A-Za-z0-9_-]+$/.test(e))throw Error(`Invalid global.clientInfo key "${e}": expected only letters, numbers, underscores or hyphens.`);if(pm.has(e.toLowerCase()))throw Error(`Invalid global.clientInfo key "${e}": this parameter is reserved by the SDK.`);if(s.has(e.toLowerCase()))throw Error(`Invalid global.clientInfo key "${e}": the X-Client-Info header already has this parameter.`);if(typeof t!=`string`||t.trim()===``)throw Error(`Invalid global.clientInfo value for "${e}": must be a non-empty string.`);s.add(e.toLowerCase()),o+=`; ${e}=${mm(t.trim())}`}let c={};for(let[t,n]of Object.entries(e))fm(t)||(c[t]=n);return c[hp]=o,c}function _m(e,t){let{db:n,auth:r,realtime:i,global:a}=e,{db:o,auth:s,realtime:c,global:l}=t,u=cm(e.tracePropagation),d=cm(t.tracePropagation),f={db:R(R({},o),n),auth:R(R({},s),r),realtime:R(R({},c),i),storage:{},global:R(R(R({},l),a),{},{headers:gm(R(R({},l?.headers??{}),a?.headers??{}),a?.headers,a?.clientInfo??{})}),tracePropagation:{enabled:u?.enabled??d?.enabled??!1,respectSamplingDecision:u?.respectSamplingDecision??d?.respectSamplingDecision??!0},accessToken:async()=>``};return e.accessToken?f.accessToken=e.accessToken:delete f.accessToken,f}function vm(e){let t=e?.trim();if(!t)throw Error(`supabaseUrl is required.`);if(!t.match(/^https?:\/\//i))throw Error(`Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.`);try{return new URL(lm(t))}catch{throw Error(`Invalid supabaseUrl: Provided URL is malformed.`)}}var ym=class extends up{constructor(e){super(e)}},bm=class{constructor(e,t,n){this.supabaseUrl=e,this.supabaseKey=t;let r=vm(e);if(!t)throw Error(`supabaseKey is required.`);rm(t),dm(n),this.realtimeUrl=new URL(`realtime/v1`,r),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace(`http`,`ws`),this.authUrl=new URL(`auth/v1`,r),this.storageUrl=new URL(`storage/v1`,r),this.functionsUrl=new URL(`functions/v1`,r);let i=`sb-${r.hostname.split(`.`)[0]}-auth-token`,a={db:_p,realtime:yp,auth:R(R({},vp),{},{storageKey:i}),global:gp,tracePropagation:bp},o=_m(n??{},a);this.settings=o,this.storageKey=o.auth.storageKey??``,this.headers=o.global.headers??{},o.accessToken?(this.accessToken=o.accessToken,this.auth=new Proxy({},{get:(e,t)=>{throw Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`)}})):this.auth=this._initSupabaseAuthClient(o.auth??{},this.headers,Tp(o.global.fetch)),this.fetch=im(t,e,this._getSessionToken.bind(this),o.global.fetch,o.tracePropagation),this.functionsFetch=im(t,e,this._getSessionToken.bind(this),o.global.fetch,o.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(R({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},o.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(e=>this.realtime.setAuth(e)).catch(e=>console.warn(`Failed to set initial Realtime auth token:`,e)),this.rest=new ii(new URL(`rest/v1`,r).href,{headers:this.headers,schema:o.db.schema,fetch:Tp(o.global.fetch),wrapFetch:n=>im(t,e,this._getSessionToken.bind(this),n,o.tracePropagation),timeout:o.db.timeout,urlLengthLimit:o.db.urlLengthLimit,retry:o.db.retry}),this.storage=new Ec(this.storageUrl.href,this.headers,this.fetch,n?.storage),o.accessToken||this._listenForAuthEvents()}get functions(){return new cr(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(e,t){return this.rest.from(e,t)}schema(e){return this.rest.schema(e)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(e,t={},n={head:!1,get:!1,count:void 0}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var e=this;if(e.accessToken)return await e.accessToken();let{data:t}=await e.auth.getSession();return t.session?.access_token??null}async _getAccessToken(){var e=this;return await e._getSessionToken()??e.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,storageKey:a,flowType:o,lock:s,debug:c,throwOnError:l,experimental:u,lockAcquireTimeout:d,skipAutoInitialize:f},p,m){let h={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new ym({url:this.authUrl.href,headers:R(R({},h),p),storageKey:a,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:r,userStorage:i,flowType:o,lock:s,debug:c,throwOnError:l,experimental:u,fetch:m,lockAcquireTimeout:d,skipAutoInitialize:f,hasCustomAuthorizationHeader:Object.keys(this.headers).some(e=>e.toLowerCase()===`authorization`)})}_initRealtimeClient(e){return new To(this.realtimeUrl.href,R(R({},e),{},{params:R(R({},{apikey:this.supabaseKey}),e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((e,t)=>{this._handleTokenChanged(e,`CLIENT`,t?.access_token)})}_handleTokenChanged(e,t,n){(e===`TOKEN_REFRESHED`||e===`SIGNED_IN`||e===`INITIAL_SESSION`)&&this.changedAccessToken!==n?(this.changedAccessToken=n,this.realtime.setAuth(n)):e===`SIGNED_OUT`&&(this.realtime.setAuth(),t==`STORAGE`&&this.auth.signOut(),this.changedAccessToken=void 0)}},xm=(e,t,n)=>new bm(e,t,n);(function(){if(typeof window<`u`||globalThis.Deno!==void 0)return!1;let e=globalThis.process;if(!e)return!1;let t=e.version;if(t==null)return!1;let n=t.match(/^v(\d+)\./);return n?parseInt(n[1],10)<=20:!1})()&&console.warn(`⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715`);var Sm=s({client:()=>Tm}),Cm=`https://eiabggpkptfuoninlfxq.supabase.co`,wm=`sb_publishable_zRRXtjjjMBKQIdbr6AyrOA_akQkgSrI`;Cm.includes(`PROJE`);var Tm=e=>xm(Cm,wm,{auth:{storageKey:`session`,detectSessionInUrl:!1,...e}});(()=>{if(typeof location>`u`||!/[#&]state=(?!drive\.)/.test(location.hash))return null;let e=new URLSearchParams(location.hash.slice(1)),t=null;try{t=JSON.parse(sessionStorage.getItem(`google`)||`null`)}catch{}if(sessionStorage.removeItem(`google`),history.replaceState(null,``,location.pathname+(t?.search||``)),!t||e.get(`state`)!==t.state)return{error:`other`};let n=e.get(`id_token`);return n?{token:n,nonce:t.nonce}:{error:`cancelled`}})();function Em(e,t,n,r){if(n===`a`&&!r)throw TypeError(`Private accessor was defined without a getter`);if(typeof t==`function`?e!==t||!r:!t.has(e))throw TypeError(`Cannot read private member from an object whose class did not declare it`);return n===`m`?r:n===`a`?r.call(e):r?r.value:t.get(e)}function eh(e,t,n,r,i){if(r===`m`)throw TypeError(`Private method is not writable`);if(r===`a`&&!i)throw TypeError(`Private accessor was defined without a setter`);if(typeof t==`function`?e!==t||!i:!t.has(e))throw TypeError(`Cannot write private member to an object whose class did not declare it`);return r===`a`?i.call(e,n):i?i.value=n:t.set(e,n),n}var th,nh=`__TAURI_TO_IPC_KEY__`;function rh(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function V(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}var ih=class{get rid(){return Em(this,th,`f`)}constructor(e){th.set(this,void 0),eh(this,th,e,`f`)}async close(){return V(`plugin:resources|close`,{rid:this.rid})}async[(th=new WeakMap,Symbol.asyncDispose)](){await this.close()}},ah;{let e=ah||={};e.WINDOW_RESIZED=`tauri://resize`,e.WINDOW_MOVED=`tauri://move`,e.WINDOW_CLOSE_REQUESTED=`tauri://close-requested`,e.WINDOW_DESTROYED=`tauri://destroyed`,e.WINDOW_FOCUS=`tauri://focus`,e.WINDOW_BLUR=`tauri://blur`,e.WINDOW_SCALE_FACTOR_CHANGED=`tauri://scale-change`,e.WINDOW_THEME_CHANGED=`tauri://theme-changed`,e.WINDOW_CREATED=`tauri://window-created`,e.WINDOW_SUSPENDED=`tauri://suspended`,e.WINDOW_RESUMED=`tauri://resumed`,e.WEBVIEW_CREATED=`tauri://webview-created`,e.DRAG_ENTER=`tauri://drag-enter`,e.DRAG_OVER=`tauri://drag-over`,e.DRAG_DROP=`tauri://drag-drop`,e.DRAG_LEAVE=`tauri://drag-leave`}async function oh(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await V(`plugin:event|unlisten`,{event:e,eventId:t})}async function sh(e,t,n){return V(`plugin:event|listen`,{event:e,target:typeof n?.target==`string`?{kind:`AnyLabel`,label:n.target}:n?.target??{kind:`Any`},handler:rh(t)}).then(t=>async()=>oh(e,t))}async function ch(e,t,n){return sh(e,n=>{oh(e,n.id),t(n)},n)}async function lh(e,t){await V(`plugin:event|emit`,{event:e,payload:t})}async function uh(e,t,n){await V(`plugin:event|emit_to`,{target:typeof e==`string`?{kind:`AnyLabel`,label:e}:e,event:t,payload:n})}function dh(e){return e<0?-Math.round(-e):Math.round(e)}var fh=class e{constructor(...e){this.type=`Logical`,e.length===1?`Logical`in e[0]?(this.width=e[0].Logical.width,this.height=e[0].Logical.height):(this.width=e[0].width,this.height=e[0].height):(this.width=e[0],this.height=e[1])}toPhysical(e){return new ph(this.width*e,this.height*e)}round(){return new e(dh(this.width),dh(this.height))}[nh](){return{width:this.width,height:this.height}}toJSON(){return this[nh]()}},ph=class e{constructor(...e){this.type=`Physical`,e.length===1?`Physical`in e[0]?(this.width=e[0].Physical.width,this.height=e[0].Physical.height):(this.width=e[0].width,this.height=e[0].height):(this.width=e[0],this.height=e[1])}toLogical(e){return new fh(this.width/e,this.height/e)}round(){return new e(dh(this.width),dh(this.height))}[nh](){return{width:this.width,height:this.height}}toJSON(){return this[nh]()}},mh=class{constructor(e){this.size=e}toLogical(e){return this.size instanceof fh?this.size:this.size.toLogical(e)}toPhysical(e){return this.size instanceof ph?this.size:this.size.toPhysical(e)}[nh](){return{[`${this.size.type}`]:{width:this.size.width,height:this.size.height}}}toJSON(){return this[nh]()}},hh=class e{constructor(...e){this.type=`Logical`,e.length===1?`Logical`in e[0]?(this.x=e[0].Logical.x,this.y=e[0].Logical.y):(this.x=e[0].x,this.y=e[0].y):(this.x=e[0],this.y=e[1])}toPhysical(e){return new gh(this.x*e,this.y*e)}round(){return new e(dh(this.x),dh(this.y))}[nh](){return{x:this.x,y:this.y}}toJSON(){return this[nh]()}},gh=class e{constructor(...e){this.type=`Physical`,e.length===1?`Physical`in e[0]?(this.x=e[0].Physical.x,this.y=e[0].Physical.y):(this.x=e[0].x,this.y=e[0].y):(this.x=e[0],this.y=e[1])}toLogical(e){return new hh(this.x/e,this.y/e)}round(){return new e(dh(this.x),dh(this.y))}[nh](){return{x:this.x,y:this.y}}toJSON(){return this[nh]()}},_h=class{constructor(e){this.position=e}toLogical(e){return this.position instanceof hh?this.position:this.position.toLogical(e)}toPhysical(e){return this.position instanceof gh?this.position:this.position.toPhysical(e)}[nh](){return{[`${this.position.type}`]:{x:this.position.x,y:this.position.y}}}toJSON(){return this[nh]()}},vh=class e extends ih{constructor(e){super(e)}static async new(t,n,r){return V(`plugin:image|new`,{rgba:t,width:n,height:r}).then(t=>new e(t))}static async fromBytes(t){return V(`plugin:image|from_bytes`,{bytes:t}).then(t=>new e(t))}static async fromPath(t){return V(`plugin:image|from_path`,{path:t}).then(t=>new e(t))}async rgba(){return V(`plugin:image|rgba`,{rid:this.rid}).then(e=>new Uint8Array(e))}async size(){return V(`plugin:image|size`,{rid:this.rid})}};function yh(e){return e==null?null:typeof e==`string`?e:e instanceof vh?e.rid:e}var bh;{let e=bh||={};e[e.Critical=1]=`Critical`,e[e.Informational=2]=`Informational`}var xh=class{constructor(e){this._preventDefault=!1,this.event=e.event,this.id=e.id}preventDefault(){this._preventDefault=!0}isPreventDefault(){return this._preventDefault}},Sh;{let e=Sh||={};e.None=`none`,e.Normal=`normal`,e.Indeterminate=`indeterminate`,e.Paused=`paused`,e.Error=`error`}function Ch(){return new Eh(window.__TAURI_INTERNALS__.metadata.currentWindow.label,{skip:!0})}async function wh(){return V(`plugin:window|get_all_windows`).then(e=>e.map(e=>new Eh(e,{skip:!0})))}var Th=[`tauri://created`,`tauri://error`],Eh=class{constructor(e,t={}){this.label=e,this.listeners=Object.create(null),t?.skip||V(`plugin:window|create`,{options:{...t,parent:typeof t.parent==`string`?t.parent:t.parent?.label,label:e}}).then(async()=>this.emit(`tauri://created`)).catch(async e=>this.emit(`tauri://error`,e))}static async getByLabel(e){return(await wh()).find(t=>t.label===e)??null}static getCurrent(){return Ch()}static async getAll(){return wh()}static async getFocusedWindow(){for(let e of await wh())if(await e.isFocused())return e;return null}async listen(e,t){return this._handleTauriEvent(e,t)?()=>{let n=this.listeners[e];n.splice(n.indexOf(t),1)}:sh(e,t,{target:{kind:`Window`,label:this.label}})}async once(e,t){return this._handleTauriEvent(e,t)?()=>{let n=this.listeners[e];n.splice(n.indexOf(t),1)}:ch(e,t,{target:{kind:`Window`,label:this.label}})}async emit(e,t){if(Th.includes(e))for(let n of this.listeners[e]||[])n({event:e,id:-1,payload:t});else return lh(e,t)}async emitTo(e,t,n){if(Th.includes(t))for(let e of this.listeners[t]||[])e({event:t,id:-1,payload:n});else return uh(e,t,n)}_handleTauriEvent(e,t){return Th.includes(e)?(e in this.listeners?this.listeners[e].push(t):this.listeners[e]=[t],!0):!1}async scaleFactor(){return V(`plugin:window|scale_factor`,{label:this.label})}async innerPosition(){return V(`plugin:window|inner_position`,{label:this.label}).then(e=>new gh(e))}async outerPosition(){return V(`plugin:window|outer_position`,{label:this.label}).then(e=>new gh(e))}async innerSize(){return V(`plugin:window|inner_size`,{label:this.label}).then(e=>new ph(e))}async outerSize(){return V(`plugin:window|outer_size`,{label:this.label}).then(e=>new ph(e))}async isFullscreen(){return V(`plugin:window|is_fullscreen`,{label:this.label})}async isMinimized(){return V(`plugin:window|is_minimized`,{label:this.label})}async isMaximized(){return V(`plugin:window|is_maximized`,{label:this.label})}async isFocused(){return V(`plugin:window|is_focused`,{label:this.label})}async isDecorated(){return V(`plugin:window|is_decorated`,{label:this.label})}async isResizable(){return V(`plugin:window|is_resizable`,{label:this.label})}async isMaximizable(){return V(`plugin:window|is_maximizable`,{label:this.label})}async isMinimizable(){return V(`plugin:window|is_minimizable`,{label:this.label})}async isClosable(){return V(`plugin:window|is_closable`,{label:this.label})}async isVisible(){return V(`plugin:window|is_visible`,{label:this.label})}async title(){return V(`plugin:window|title`,{label:this.label})}async theme(){return V(`plugin:window|theme`,{label:this.label})}async isAlwaysOnTop(){return V(`plugin:window|is_always_on_top`,{label:this.label})}async activityName(){return V(`plugin:window|activity_name`,{label:this.label})}async sceneIdentifier(){return V(`plugin:window|scene_identifier`,{label:this.label})}async center(){return V(`plugin:window|center`,{label:this.label})}async requestUserAttention(e){let t=null;return e&&(t=e===bh.Critical?{type:`Critical`}:{type:`Informational`}),V(`plugin:window|request_user_attention`,{label:this.label,value:t})}async setResizable(e){return V(`plugin:window|set_resizable`,{label:this.label,value:e})}async setEnabled(e){return V(`plugin:window|set_enabled`,{label:this.label,value:e})}async isEnabled(){return V(`plugin:window|is_enabled`,{label:this.label})}async setMaximizable(e){return V(`plugin:window|set_maximizable`,{label:this.label,value:e})}async setMinimizable(e){return V(`plugin:window|set_minimizable`,{label:this.label,value:e})}async setClosable(e){return V(`plugin:window|set_closable`,{label:this.label,value:e})}async setTitle(e){return V(`plugin:window|set_title`,{label:this.label,value:e})}async maximize(){return V(`plugin:window|maximize`,{label:this.label})}async unmaximize(){return V(`plugin:window|unmaximize`,{label:this.label})}async toggleMaximize(){return V(`plugin:window|toggle_maximize`,{label:this.label})}async minimize(){return V(`plugin:window|minimize`,{label:this.label})}async unminimize(){return V(`plugin:window|unminimize`,{label:this.label})}async show(){return V(`plugin:window|show`,{label:this.label})}async hide(){return V(`plugin:window|hide`,{label:this.label})}async close(){return V(`plugin:window|close`,{label:this.label})}async destroy(){return V(`plugin:window|destroy`,{label:this.label})}async setDecorations(e){return V(`plugin:window|set_decorations`,{label:this.label,value:e})}async setShadow(e){return V(`plugin:window|set_shadow`,{label:this.label,value:e})}async setEffects(e){return V(`plugin:window|set_effects`,{label:this.label,value:e})}async clearEffects(){return V(`plugin:window|set_effects`,{label:this.label,value:null})}async setAlwaysOnTop(e){return V(`plugin:window|set_always_on_top`,{label:this.label,value:e})}async setAlwaysOnBottom(e){return V(`plugin:window|set_always_on_bottom`,{label:this.label,value:e})}async setContentProtected(e){return V(`plugin:window|set_content_protected`,{label:this.label,value:e})}async setSize(e){return V(`plugin:window|set_size`,{label:this.label,value:e instanceof mh?e:new mh(e)})}async setMinSize(e){return V(`plugin:window|set_min_size`,{label:this.label,value:e instanceof mh?e:e?new mh(e):null})}async setMaxSize(e){return V(`plugin:window|set_max_size`,{label:this.label,value:e instanceof mh?e:e?new mh(e):null})}async setSizeConstraints(e){function t(e){return e?{Logical:e}:null}return V(`plugin:window|set_size_constraints`,{label:this.label,value:{minWidth:t(e?.minWidth),minHeight:t(e?.minHeight),maxWidth:t(e?.maxWidth),maxHeight:t(e?.maxHeight)}})}async setPosition(e){return V(`plugin:window|set_position`,{label:this.label,value:e instanceof _h?e:new _h(e)})}async setFullscreen(e){return V(`plugin:window|set_fullscreen`,{label:this.label,value:e})}async setFullscreenOnMonitor(e){return V(`plugin:window|set_fullscreen_on_monitor`,{label:this.label,value:e})}async setSimpleFullscreen(e){return V(`plugin:window|set_simple_fullscreen`,{label:this.label,value:e})}async setFocus(){return V(`plugin:window|set_focus`,{label:this.label})}async setFocusable(e){return V(`plugin:window|set_focusable`,{label:this.label,value:e})}async setIcon(e){return V(`plugin:window|set_icon`,{label:this.label,value:yh(e)})}async setSkipTaskbar(e){return V(`plugin:window|set_skip_taskbar`,{label:this.label,value:e})}async setCursorGrab(e){return V(`plugin:window|set_cursor_grab`,{label:this.label,value:e})}async setCursorVisible(e){return V(`plugin:window|set_cursor_visible`,{label:this.label,value:e})}async setCursorIcon(e){return V(`plugin:window|set_cursor_icon`,{label:this.label,value:e})}async setBackgroundColor(e){return V(`plugin:window|set_background_color`,{label:this.label,value:e})}async setCursorPosition(e){return V(`plugin:window|set_cursor_position`,{label:this.label,value:e instanceof _h?e:new _h(e)})}async setIgnoreCursorEvents(e){return V(`plugin:window|set_ignore_cursor_events`,{label:this.label,value:e})}async startDragging(){return V(`plugin:window|start_dragging`,{label:this.label})}async startResizeDragging(e){return V(`plugin:window|start_resize_dragging`,{label:this.label,value:e})}async setBadgeCount(e){return V(`plugin:window|set_badge_count`,{label:this.label,value:e})}async setBadgeLabel(e){return V(`plugin:window|set_badge_label`,{label:this.label,value:e})}async setOverlayIcon(e){return V(`plugin:window|set_overlay_icon`,{label:this.label,value:e?yh(e):void 0})}async setProgressBar(e){return V(`plugin:window|set_progress_bar`,{label:this.label,value:e})}async setVisibleOnAllWorkspaces(e){return V(`plugin:window|set_visible_on_all_workspaces`,{label:this.label,value:e})}async setTitleBarStyle(e){return V(`plugin:window|set_title_bar_style`,{label:this.label,value:e})}async setTheme(e){return V(`plugin:window|set_theme`,{label:this.label,value:e})}async onResized(e){return this.listen(ah.WINDOW_RESIZED,t=>{t.payload=new ph(t.payload),e(t)})}async onMoved(e){return this.listen(ah.WINDOW_MOVED,t=>{t.payload=new gh(t.payload),e(t)})}async onCloseRequested(e){return this.listen(ah.WINDOW_CLOSE_REQUESTED,async t=>{let n=new xh(t);await e(n),n.isPreventDefault()||await this.destroy()})}async onDragDropEvent(e){let t=await this.listen(ah.DRAG_ENTER,t=>{e({...t,payload:{type:`enter`,paths:t.payload.paths,position:new gh(t.payload.position)}})}),n=await this.listen(ah.DRAG_OVER,t=>{e({...t,payload:{type:`over`,position:new gh(t.payload.position)}})}),r=await this.listen(ah.DRAG_DROP,t=>{e({...t,payload:{type:`drop`,paths:t.payload.paths,position:new gh(t.payload.position)}})}),i=await this.listen(ah.DRAG_LEAVE,t=>{e({...t,payload:{type:`leave`}})});return async()=>{await Promise.all([t(),r(),n(),i()])}}async onFocusChanged(e){let t=await this.listen(ah.WINDOW_FOCUS,t=>{e({...t,payload:!0})}),n=await this.listen(ah.WINDOW_BLUR,t=>{e({...t,payload:!1})});return async()=>{await Promise.all([t(),n()])}}async onScaleChanged(e){return this.listen(ah.WINDOW_SCALE_FACTOR_CHANGED,t=>{t.payload.size=new ph(t.payload.size),e(t)})}async onThemeChanged(e){return this.listen(ah.WINDOW_THEME_CHANGED,e)}},eg;{let e=eg||={};e.Disabled=`disabled`,e.Throttle=`throttle`,e.Suspend=`suspend`}var tg;{let e=tg||={};e.Default=`default`,e.FluentOverlay=`fluentOverlay`}var ng;{let e=ng||={};e.AppearanceBased=`appearanceBased`,e.Light=`light`,e.Dark=`dark`,e.MediumLight=`mediumLight`,e.UltraDark=`ultraDark`,e.Titlebar=`titlebar`,e.Selection=`selection`,e.Menu=`menu`,e.Popover=`popover`,e.Sidebar=`sidebar`,e.HeaderView=`headerView`,e.Sheet=`sheet`,e.WindowBackground=`windowBackground`,e.HudWindow=`hudWindow`,e.FullScreenUI=`fullScreenUI`,e.Tooltip=`tooltip`,e.ContentBackground=`contentBackground`,e.UnderWindowBackground=`underWindowBackground`,e.UnderPageBackground=`underPageBackground`,e.LiquidGlassRegular=`liquidGlassRegular`,e.LiquidGlassClear=`liquidGlassClear`,e.Mica=`mica`,e.Blur=`blur`,e.Acrylic=`acrylic`,e.Tabbed=`tabbed`,e.TabbedDark=`tabbedDark`,e.TabbedLight=`tabbedLight`}var rg;{let e=rg||={};e.FollowsWindowActiveState=`followsWindowActiveState`,e.Active=`active`,e.Inactive=`inactive`}var ig=e=>e.then(e=>({ok:!0,value:e}),e=>({ok:!1,error:String(e?.message??e)})),ag=e=>t=>{let n=sh(e,e=>t(e.payload));return()=>{n.then(e=>e())}},og=e=>{let t=typeof e==`string`?new TextEncoder().encode(e):e,n=``;for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)},sg=e=>void e.catch(()=>{}),cg=/iPhone|iPad/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1?`ios`:/Android/.test(navigator.userAgent)?`android`:/Mac/.test(navigator.userAgent)?`macos`:/Win/.test(navigator.userAgent)?`windows`:`linux`,lg={platform:cg,secretGet:e=>V(`secret_get`,{key:e}),secretSet:(e,t)=>V(`secret_set`,{key:e,value:t}),backup:{write:(e,t,n)=>V(`backup_write`,{user:e,day:t,data:n}),list:e=>V(`backup_list`,{user:e}),read:(e,t)=>V(`backup_read`,{user:e,day:t})},setTheme:e=>sg(V(`theme_set`,{theme:e})),ready:()=>sg(V(`ready`)),menu:e=>sg(V(`menu_labels`,{labels:e})),openExternal:e=>sg(V(`open_external`,{url:e})),saveFile:(e,t)=>V(`file_save`,{name:e,data:og(t)}),savePdf:async()=>(await V(`print_page`),!0),pickFolder:()=>V(`folder_pick`),notify:(e,t,n)=>sg(V(`notify`,{title:e,body:t,page:n})),linkMeta:e=>V(`link_meta`,{url:e}),folder:{use:e=>ig(V(`folder_use`,{user:e})),get:e=>V(`folder_get`,{user:e}),off:e=>V(`folder_off`,{user:e}),open:e=>sg(V(`folder_open`,{user:e})),scan:e=>V(`folder_scan`,{user:e}),read:(e,t)=>V(`folder_read`,{user:e,path:t}),write:(e,t,n,r)=>V(`folder_write`,{user:e,path:t,data:n,seen:r&&{at:r.at,size:r.size}}),move:(e,t,n)=>V(`folder_move`,{user:e,from:t,to:n}),bin:(e,t)=>V(`folder_bin`,{user:e,path:t}),put:(e,t,n)=>V(`folder_put`,{user:e,path:t,data:og(n)}),file:async(e,t)=>Uint8Array.from(atob(await V(`folder_file`,{user:e,path:t})),e=>e.charCodeAt(0))},hide:()=>sg(V(`hide_main`)),quick:{show:()=>sg(V(`quick_show`)),set:e=>ig(V(`quick_set`,{key:e})),take:()=>V(`quick_take`),onNote:ag(`quick:note`)},clouds:{places:()=>V(`cloud_places`),use:(e,t)=>V(`cloud_use`,{user:e,id:t}),forget:e=>V(`cloud_forget`,{user:e}),list:(e,t)=>V(`cloud_list`,{user:e,prefix:t}),get:(e,t)=>V(`cloud_get`,{user:e,name:t}),put:(e,t,n)=>V(`cloud_put`,n,{headers:{"x-user":e,"x-name":t}}),del:(e,t)=>V(`cloud_del`,{user:e,name:t})},tube:()=>V(`tube_port`),onCommand:ag(`command`),calFetch:e=>ig(V(`cal_fetch`,{url:e})),bridge:{get:()=>V(`bridge_get`),set:e=>V(`bridge_set`,e),onCall:ag(`bridge:call`),reply:(e,t)=>sg(V(`bridge_reply`,{id:e,text:t.text,error:!!t.error}))},ai:{providers:()=>V(`ai_providers`),setKey:(e,t)=>ig(V(`ai_set_key`,{id:e,key:t})),setBase:(e,t)=>ig(V(`ai_set_base`,{id:e,url:t})),models:e=>ig(V(`ai_models`,{id:e})),turn:e=>ig(V(`ai_turn`,{req:e})),stop:e=>sg(V(`ai_stop`,{id:e})),onDelta:ag(`ai:delta`)},apps:{list:()=>V(`apps_list`),set:(e,t)=>ig(V(`apps_set`,{id:e,on:t}))},mind:()=>V(`mind_state`).catch(()=>0),ear:{info:e=>V(`ear_info`,{lang:e}),text:(e,t)=>V(`ear_text`,e,{headers:{lang:t}})},sense:{info:()=>V(`sense_info`),embed:e=>V(`sense_embed`,{texts:e})},local:{models:()=>V(`local_models`),get:e=>ig(V(`local_get`,{id:e})),cancel:e=>sg(V(`local_cancel`,{id:e})),remove:e=>ig(V(`local_remove`,{id:e})),onProgress:ag(`local:progress`)},signin:{web:(e,t)=>ig(V(`web_login`,{site:e,path:t})),google:e=>ig(V(`google_login`,{lang:e})),cancel:()=>sg(V(`signin_cancel`))},drive:{ready:()=>V(`drive_ready`),connect:e=>ig(V(`drive_connect`,{scope:e})),token:e=>V(`drive_token`,{fresh:e}),forget:()=>V(`drive_forget`)},mcp:{list:()=>V(`mcp_list`),save:e=>ig(V(`mcp_save`,{server:e})),auto:(e,t)=>ig(V(`mcp_auto`,{id:e,on:t})),remove:e=>ig(V(`mcp_remove`,{id:e})),connect:e=>ig(V(`mcp_connect`,{id:e})),disconnect:e=>ig(V(`mcp_disconnect`,{id:e})),call:(e,t,n)=>ig(V(`mcp_call`,{id:e,tool:t,args:n})),onChange:ag(`mcp:change`)}},ug=(globalThis||window).isTauri?lg:void 0;if(ug&&cg===`macos`&&addEventListener(`mousedown`,e=>{let t=e.target;e.button||!t.closest(`.side-top, .bar, .tabline, .gate .drag`)||t.closest(`button, .tab, input, a, textarea, [contenteditable], [role=button]`)||(e.preventDefault(),sg(e.detail===2?V(`plugin:window|internal_toggle_maximize`):Ch().startDragging()))}),ug&&addEventListener(`contextmenu`,e=>{!e.target.closest(`input, textarea, [contenteditable=true]`)&&!String(getSelection())&&e.preventDefault()}),ug){let e=e=>{try{let t=new URL(e,location.href);return!/^(https?|mailto|tel):$/.test(t.protocol)||t.host===location.host?!1:(ug.openExternal(t.href),!0)}catch{return!1}};addEventListener(`click`,t=>{let n=t.target.closest?.(`a[href]`);n&&!t.defaultPrevented&&e(n.href)&&t.preventDefault()});let t=window.open.bind(window);window.open=(n,...r)=>n&&e(String(n))?null:t(n,...r)}(function(e,t){return mn[e].add(t),()=>{mn[e].delete(t)}})(`dirty`,()=>{fn.setState(e=>({sync:{...e.sync,pending:Math.max(1,e.sync.pending)}}))}),typeof window<`u`&&(window.addEventListener(`online`,()=>void 0),window.addEventListener(`focus`,()=>{Date.now()-pn().sync.last}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState})),Tm({storage:{getItem:async e=>ug?ug.secretGet(`sb.`+e):localStorage.getItem(`sb.`+e),setItem:async(e,t)=>{ug?await ug.secretSet(`sb.`+e,t):localStorage.setItem(`sb.`+e,t)},removeItem:async e=>{ug?await ug.secretSet(`sb.`+e,null):localStorage.removeItem(`sb.`+e)}},persistSession:!0,autoRefreshToken:!0}),oe(()=>({cloud:null,drive:null,setup:!1,back:null}));var dg=null;oe(()=>({m:null})),oe(()=>({out:!1}));async function fg(e){return await dg?.download?.(e)??null}var pg=new Map,mg=new Map;async function hg(e){if(!e?.startsWith(`note-file:`))return e;let t=e.slice(10);return pg.has(t)?pg.get(t):(mg.has(t)||mg.set(t,(async()=>{let e=await on.get(t);if(!e){let n=await fg(t);if(!n)return``;e={id:t,blob:n,name:t,type:n.type,size:n.size,up:1,at:Date.now()},await on.put(e)}let n=URL.createObjectURL(e.blob);return pg.set(t,n),n})().finally(()=>mg.delete(t))),mg.get(t))}var gg=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),_g=o(((e,t)=>{t.exports=gg()})),H=_g();function vg(e){let[t,n]=v.useState(``);return v.useEffect(()=>{let t=!0;return n(``),e&&hg(e).then(e=>t&&n(e)).catch(()=>{}),()=>{t=!1}},[e]),t}var yg=new Set;function bg({seed:e=0,h:t,h2:n,z:r=1,once:i,scene:a,on:o}){let s=v.useMemo(()=>o?Sn(o):Tn(e,a),[e,a,o]),c=i&&i+(o||e),[l,u]=v.useState(``);v.useLayoutEffect(()=>{if(!c||yg.has(c)||document.hidden||!pn().settings.motion||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;yg.add(c),u(c);let e=setTimeout(()=>u(``),4200);return()=>clearTimeout(e)},[c]);let d=0,f=!!l&&l===c,p=e=>e.map((e,r)=>e.fill?H.jsx(`path`,{className:`f`,d:e.d,"data-h":e.fill===`a`?t:n,style:{"--n":r*2},transform:`translate(${s.shift})`},r):H.jsx(`path`,{d:e.d,pathLength:f?1:void 0,style:{"--n":d++}},r));return H.jsxs(`svg`,{className:E(`art`,f&&`go`,r<1&&`sm`),"data-h":t,viewBox:r<1?`100 12 280 172`:`0 0 480 236`,"aria-hidden":`true`,children:[H.jsx(`path`,{d:s.ground,className:`gr`,pathLength:f?1:void 0}),p(s.still),H.jsx(`g`,{transform:s.flip?`translate(480 0) scale(-1 1)`:void 0,children:H.jsx(`g`,{className:E(`mv`,s.move),children:p(s.main)})}),p(s.extra)]})}var xg=()=>H.jsx(`span`,{className:`tick`,children:H.jsx(`svg`,{viewBox:`0 0 28 28`,children:H.jsx(`path`,{d:`M8.2 15.4c1.7 1.2 3 2.8 4 5 2.4-5.700 6.400-10.900 12.300-15.200`})})}),Sg=({done:e,onClick:t,children:n,end:r})=>H.jsxs(`div`,{className:E(`todo`,e&&`done`),children:[H.jsx(`button`,{role:`checkbox`,"aria-checked":e,"aria-label":w(`Done`),onClick:t,children:H.jsx(xg,{})}),H.jsx(`span`,{className:`grow`,children:H.jsx(`span`,{className:`t`,children:n})}),r]}),Cg=({s:e})=>H.jsxs(`svg`,{width:e,height:e,viewBox:`0 0 100 100`,"aria-hidden":`true`,children:[H.jsx(`rect`,{width:`100`,height:`100`,rx:`24`,fill:`#11585a`}),H.jsx(`path`,{fill:`#9bd0b3`,d:`M40 22 72 21Q81 21 82 31L84 66Q85 78 75 79L41 81Z`}),H.jsx(`path`,{fill:`#ffefd2`,d:`M26 19 70 24Q77 25 76 33L73 56C71 66 54 80 44 81L20 78Q12 77 13.5 68L19 25Q20 18 26 19Z`}),H.jsx(`path`,{fill:`#f2ac42`,d:`M73 56C71 66 54 80 44 81C51 81 51 69 56 65S70 63 73 56Z`}),H.jsxs(`g`,{fill:`#003b3b`,children:[H.jsx(`ellipse`,{cx:`36.5`,cy:`45`,rx:`4.8`,ry:`8`}),H.jsx(`ellipse`,{cx:`55.7`,cy:`45`,rx:`4.8`,ry:`8`})]})]}),wg=({name:e,src:t,size:n=30})=>{let r=vg(t||``);return H.jsx(`span`,{className:`seal`,style:{width:n,height:n,fontSize:n*.43},children:r?H.jsx(`img`,{src:r,alt:``}):(e.trim()[0]||`?`).toLocaleUpperCase()})};oe(()=>({pops:[],dialog:null,toasts:[]})),matchMedia(`(prefers-reduced-motion: reduce)`),v.forwardRef(({className:e,style:t},n)=>fn(e=>e.settings.buddy)?H.jsxs(`svg`,{ref:n,className:E(e,`face`),style:t,width:`1em`,height:`1em`,viewBox:`7 10.500 34 34`,"aria-hidden":`true`,children:[H.jsx(`path`,{className:`body`,d:`M24.300 12.200c8.900-.3 15.500 6.300 15.600 15 .1 9.300-6.300 15.500-15.700 15.600-9.500.1-15.900-5.900-16.100-15.200-.2-8.800 7-15.100 16.200-15.400z`}),H.jsxs(`g`,{className:`eyes`,children:[H.jsx(`ellipse`,{cx:`18.700`,cy:`26`,rx:`2.600`,ry:`3.700`}),H.jsx(`ellipse`,{cx:`29`,cy:`25.800`,rx:`2.600`,ry:`3.700`})]})]}):H.jsx(ne,{ref:n,className:e,style:t}));function Tg({mood:e=`idle`,size:t=44}){return fn(e=>e.settings.buddy)?H.jsxs(`svg`,{className:E(`nokta`,e),width:t,height:t,viewBox:`0 0 48 48`,"aria-hidden":`true`,children:[H.jsx(`path`,{className:`floor`,d:`M13 44.500c6 .9 15 .8 22-.2`}),H.jsxs(`g`,{className:`all`,children:[H.jsx(`path`,{className:`body`,d:`M24.300 12.200c8.900-.3 15.500 6.300 15.600 15 .1 9.300-6.300 15.500-15.700 15.600-9.500.1-15.900-5.900-16.100-15.200-.2-8.800 7-15.100 16.200-15.400z`}),H.jsx(`g`,{className:`eyes`,children:H.jsxs(`g`,{className:`lid`,children:[H.jsx(`ellipse`,{cx:`18.700`,cy:`26`,rx:`2.300`,ry:`3.100`}),H.jsx(`ellipse`,{cx:`29`,cy:`25.800`,rx:`2.300`,ry:`3.100`})]})})]})]}):null}var Eg=matchMedia(`(prefers-color-scheme: dark)`),e_=()=>{let{theme:e,paper:t}=pn().settings;return cn.includes(t)?`dark`:e===`system`?Eg.matches?`dark`:`light`:e};function t_(e){e===`serif`?C(()=>Promise.resolve({}),__vite__mapDeps([0]),import.meta.url):e===`round`?C(()=>Promise.resolve({}),__vite__mapDeps([1]),import.meta.url):e===`hand`&&C(()=>Promise.resolve({}),__vite__mapDeps([2]),import.meta.url)}var n_=([e,t,n])=>{let r=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*r(e)+.7152*r(t)+.0722*r(n)},r_=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),U=e=>`#`+e.map(e=>Math.round(e).toString(16).padStart(2,`0`)).join(``),i_=(e,t)=>{let n=n_(r_(e)),r=n_(r_(t));return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)};function a_(e,t){let n=r_(e),r=n_(r_(t))>.3?0:255;for(let e=0;e<40&&i_(U(n),t)<5;e++)n=n.map(e=>e+(r-e)*.07);return U(n)}function o_(e,t){let n=r_(t),r=r_(e);for(let e=0;e<12;e++){let e=r.map((e,t)=>e+(n[t]-e)*.035);if(i_(U(e),t)<7)break;r=e}return U(r)}var s_=(e=new Date().getHours())=>e>=19||e<7;function c_(e){let t=document.documentElement;for(let e of[`--ink`,`--on-ink`,`--text`])t.style.removeProperty(e);if(pn().settings.soft){let e=getComputedStyle(t),n=t=>e.getPropertyValue(t).trim();/^#[0-9a-f]{6}$/i.test(n(`--text`))&&/^#[0-9a-f]{6}$/i.test(n(`--paper`))&&t.style.setProperty(`--text`,o_(n(`--text`),n(`--paper`)))}if(!/^#[0-9a-f]{6}$/i.test(e))return;let n=a_(e,getComputedStyle(t).getPropertyValue(`--paper`).trim());t.style.setProperty(`--ink`,n),t.style.setProperty(`--on-ink`,i_(n,`#ffffff`)>i_(n,`#17191a`)?`#ffffff`:`#17191a`)}function l_(){let e=pn().settings,t=document.documentElement.dataset,[n,r]=sn[e.paper]||sn.soft;t.theme=e_(),t.ink=e.ink,t.paper=e.paper,t.size=e.textSize,t.lines=e.plain?`plain`:e.lines===`auto`?n:e.lines,t.tex=e.plain?`smooth`:e.tex===`auto`?r:e.tex,t.plain=String(e.plain),t.warm=e.warm===`on`||e.warm===`evening`&&s_()?`on`:`off`,t.font=e.face,t.motion=e.motion?`on`:`off`,t.leading=e.leading,t.measure=e.measure,t.tight=String(e.tight),e.clock===`auto`||e.clock,c_(e.tint),t_(e.face)}fn.subscribe((e,t)=>{e.settings!==t.settings&&(l_(),e.settings.theme!==t.settings.theme&&ug?.setTheme(e.settings.theme))}),Eg.addEventListener(`change`,l_),setInterval(()=>{pn().settings.warm===`evening`&&document.documentElement.dataset.warm===`on`!==s_()&&l_()},6e4),l_();var u_=()=>({real:0,fake:0,mv:0,bend:0,wheel:0,touch:0,keys:0,clicks:0,blind:0,secs:0}),d_=e=>/(bot\b|bot\/|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|embedly|preview|whatsapp|telegram|python|curl|wget|phantom|puppeteer|playwright|selenium)/i.exec(e)?.[1];function f_(e){let t=[],n=[],r=0;return e.ua&&t.push(`Kendini bot olarak tanıttı`),e.wd&&t.push(`Tarayıcıyı bir program yönetiyor`),e.bare&&t.push(`Penceresi olmayan tarayıcı`),e.fake>2&&!e.real&&t.push(`Hareketlerin hepsi kodla üretilmiş`),e.clicks>0&&e.blind===e.clicks&&!e.touch&&!e.keys&&!e.wheel&&t.push(`İmleci hiç oynatmadan tıkladı`),t.length?{who:`bot`,why:t}:(e.touch>2&&(r+=3,n.push(`Parmakla kaydırdı`)),e.mv>=12&&e.bend>.03?(r+=3,n.push(`İmleci el hareketi gibi kıvrılıyor`)):e.mv>=12&&n.push(`İmleci dümdüz gidiyor`),e.wheel>2&&(r+=2,n.push(`Tekerlekle kaydırdı`)),e.keys>0&&(r+=1,n.push(`Klavye kullandı`)),e.clicks>e.blind&&(r+=1,n.push(`İmleci götürüp tıkladı`)),e.secs>=6&&(r+=1,n.push(`Sayfada vakit geçirdi`)),r>=4?{who:`human`,why:n}:{who:`unknown`,why:n.length?n:[`Hiçbir şey yapmadan çıktı`]})}export{_ as A,Se as C,xe as D,w as E,d as M,l as N,C as O,rt as S,Ce as T,st as _,Tg as a,ot as b,Cg as c,_g as d,Sm as f,sn as g,cn as h,e_ as i,h as j,ee as k,xg as l,fn as m,d_ as n,bg as o,Tn as p,f_ as r,wg as s,u_ as t,Sg as u,E as v,be as w,_e as x,at as y};