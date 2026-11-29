"use strict";(()=>{var Vt=Object.defineProperty;var Qt=Object.getOwnPropertyDescriptor;var ee=(r,e,t,i)=>{for(var a=i>1?void 0:i?Qt(e,t):e,n=r.length-1,s;n>=0;n--)(s=r[n])&&(a=(i?s(e,t,a):s(a))||a);return i&&a&&Vt(e,t,a),a};var He=globalThis,Pe=He.ShadowRoot&&(He.ShadyCSS===void 0||He.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Qe=Symbol(),gt=new WeakMap,Ee=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Qe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Pe&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=gt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&gt.set(t,e))}return e}toString(){return this.cssText}},vt=r=>new Ee(typeof r=="string"?r:r+"",void 0,Qe),Ce=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,a,n)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+r[n+1],r[0]);return new Ee(t,r,Qe)},wt=(r,e)=>{if(Pe)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),a=He.litNonce;a!==void 0&&i.setAttribute("nonce",a),i.textContent=t.cssText,r.appendChild(i)}},Ze=Pe?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return vt(t)})(r):r;var{is:Zt,defineProperty:Xt,getOwnPropertyDescriptor:Jt,getOwnPropertyNames:Yt,getOwnPropertySymbols:ei,getPrototypeOf:ti}=Object,Me=globalThis,$t=Me.trustedTypes,ii=$t?$t.emptyScript:"",ri=Me.reactiveElementPolyfillSupport,ke=(r,e)=>r,Ae={toAttribute(r,e){switch(e){case Boolean:r=r?ii:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Te=(r,e)=>!Zt(r,e),xt={attribute:!0,type:String,converter:Ae,reflect:!1,useDefault:!1,hasChanged:Te};Symbol.metadata??=Symbol("metadata"),Me.litPropertyMetadata??=new WeakMap;var ce=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=xt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),a=this.getPropertyDescriptor(e,i,t);a!==void 0&&Xt(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){let{get:a,set:n}=Jt(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:a,set(s){let m=a?.call(this);n?.call(this,s),this.requestUpdate(e,m,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??xt}static _$Ei(){if(this.hasOwnProperty(ke("elementProperties")))return;let e=ti(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ke("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ke("properties"))){let t=this.properties,i=[...Yt(t),...ei(t)];for(let a of i)this.createProperty(a,t[a])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,a]of t)this.elementProperties.set(i,a)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let a=this._$Eu(t,i);a!==void 0&&this._$Eh.set(a,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let a of i)t.unshift(Ze(a))}else e!==void 0&&t.push(Ze(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return wt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(a!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:Ae).toAttribute(t,i.type);this._$Em=e,n==null?this.removeAttribute(a):this.setAttribute(a,n),this._$Em=null}}_$AK(e,t){let i=this.constructor,a=i._$Eh.get(e);if(a!==void 0&&this._$Em!==a){let n=i.getPropertyOptions(a),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Ae;this._$Em=a;let m=s.fromAttribute(t,n.type);this[a]=m??this._$Ej?.get(a)??m,this._$Em=null}}requestUpdate(e,t,i,a=!1,n){if(e!==void 0){let s=this.constructor;if(a===!1&&(n=this[e]),i??=s.getPropertyOptions(e),!((i.hasChanged??Te)(n,t)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:n},s){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),n!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),a===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,n]of this._$Ep)this[a]=n;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[a,n]of i){let{wrapped:s}=n,m=this[a];s!==!0||this._$AL.has(a)||m===void 0||this.C(a,void 0,n,m)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};ce.elementStyles=[],ce.shadowRootOptions={mode:"open"},ce[ke("elementProperties")]=new Map,ce[ke("finalized")]=new Map,ri?.({ReactiveElement:ce}),(Me.reactiveElementVersions??=[]).push("2.1.2");var rt=globalThis,St=r=>r,je=rt.trustedTypes,Et=je?je.createPolicy("lit-html",{createHTML:r=>r}):void 0,Rt="$lit$",_e=`lit$${Math.random().toFixed(9).slice(2)}$`,It="?"+_e,ai=`<${It}>`,be=document,Ne=()=>be.createComment(""),Re=r=>r===null||typeof r!="object"&&typeof r!="function",at=Array.isArray,si=r=>at(r)||typeof r?.[Symbol.iterator]=="function",Xe=`[ 	
\f\r]`,Be=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ct=/-->/g,kt=/>/g,fe=RegExp(`>|${Xe}(?:([^\\s"'>=/]+)(${Xe}*=${Xe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),At=/'/g,Bt=/"/g,Lt=/^(?:script|style|textarea|title)$/i,st=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),k=st(1),wi=st(2),$i=st(3),me=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),Nt=new WeakMap,ye=be.createTreeWalker(be,129);function zt(r,e){if(!at(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Et!==void 0?Et.createHTML(e):e}var ni=(r,e)=>{let t=r.length-1,i=[],a,n=e===2?"<svg>":e===3?"<math>":"",s=Be;for(let m=0;m<t;m++){let f=r[m],p,B,A=-1,I=0;for(;I<f.length&&(s.lastIndex=I,B=s.exec(f),B!==null);)I=s.lastIndex,s===Be?B[1]==="!--"?s=Ct:B[1]!==void 0?s=kt:B[2]!==void 0?(Lt.test(B[2])&&(a=RegExp("</"+B[2],"g")),s=fe):B[3]!==void 0&&(s=fe):s===fe?B[0]===">"?(s=a??Be,A=-1):B[1]===void 0?A=-2:(A=s.lastIndex-B[2].length,p=B[1],s=B[3]===void 0?fe:B[3]==='"'?Bt:At):s===Bt||s===At?s=fe:s===Ct||s===kt?s=Be:(s=fe,a=void 0);let U=s===fe&&r[m+1].startsWith("/>")?" ":"";n+=s===Be?f+ai:A>=0?(i.push(p),f.slice(0,A)+Rt+f.slice(A)+_e+U):f+_e+(A===-2?m:U)}return[zt(r,n+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},Ie=class r{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let n=0,s=0,m=e.length-1,f=this.parts,[p,B]=ni(e,t);if(this.el=r.createElement(p,i),ye.currentNode=this.el.content,t===2||t===3){let A=this.el.content.firstChild;A.replaceWith(...A.childNodes)}for(;(a=ye.nextNode())!==null&&f.length<m;){if(a.nodeType===1){if(a.hasAttributes())for(let A of a.getAttributeNames())if(A.endsWith(Rt)){let I=B[s++],U=a.getAttribute(A).split(_e),$=/([.?@])?(.*)/.exec(I);f.push({type:1,index:n,name:$[2],strings:U,ctor:$[1]==="."?Ye:$[1]==="?"?et:$[1]==="@"?tt:we}),a.removeAttribute(A)}else A.startsWith(_e)&&(f.push({type:6,index:n}),a.removeAttribute(A));if(Lt.test(a.tagName)){let A=a.textContent.split(_e),I=A.length-1;if(I>0){a.textContent=je?je.emptyScript:"";for(let U=0;U<I;U++)a.append(A[U],Ne()),ye.nextNode(),f.push({type:2,index:++n});a.append(A[I],Ne())}}}else if(a.nodeType===8)if(a.data===It)f.push({type:2,index:n});else{let A=-1;for(;(A=a.data.indexOf(_e,A+1))!==-1;)f.push({type:7,index:n}),A+=_e.length-1}n++}}static createElement(e,t){let i=be.createElement("template");return i.innerHTML=e,i}};function ve(r,e,t=r,i){if(e===me)return e;let a=i!==void 0?t._$Co?.[i]:t._$Cl,n=Re(e)?void 0:e._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),n===void 0?a=void 0:(a=new n(r),a._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=a:t._$Cl=a),a!==void 0&&(e=ve(r,a._$AS(r,e.values),a,i)),e}var Je=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??be).importNode(t,!0);ye.currentNode=a;let n=ye.nextNode(),s=0,m=0,f=i[0];for(;f!==void 0;){if(s===f.index){let p;f.type===2?p=new Le(n,n.nextSibling,this,e):f.type===1?p=new f.ctor(n,f.name,f.strings,this,e):f.type===6&&(p=new it(n,this,e)),this._$AV.push(p),f=i[++m]}s!==f?.index&&(n=ye.nextNode(),s++)}return ye.currentNode=be,a}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},Le=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ve(this,e,t),Re(e)?e===G||e==null||e===""?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==me&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):si(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&Re(this._$AH)?this._$AA.nextSibling.data=e:this.T(be.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,a=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=Ie.createElement(zt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{let n=new Je(a,this),s=n.u(this.options);n.p(t),this.T(s),this._$AH=n}}_$AC(e){let t=Nt.get(e.strings);return t===void 0&&Nt.set(e.strings,t=new Ie(e)),t}k(e){at(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,a=0;for(let n of e)a===t.length?t.push(i=new r(this.O(Ne()),this.O(Ne()),this,this.options)):i=t[a],i._$AI(n),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=St(e).nextSibling;St(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},we=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,n){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=G}_$AI(e,t=this,i,a){let n=this.strings,s=!1;if(n===void 0)e=ve(this,e,t,0),s=!Re(e)||e!==this._$AH&&e!==me,s&&(this._$AH=e);else{let m=e,f,p;for(e=n[0],f=0;f<n.length-1;f++)p=ve(this,m[i+f],t,f),p===me&&(p=this._$AH[f]),s||=!Re(p)||p!==this._$AH[f],p===G?e=G:e!==G&&(e+=(p??"")+n[f+1]),this._$AH[f]=p}s&&!a&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ye=class extends we{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}},et=class extends we{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}},tt=class extends we{constructor(e,t,i,a,n){super(e,t,i,a,n),this.type=5}_$AI(e,t=this){if((e=ve(this,e,t,0)??G)===me)return;let i=this._$AH,a=e===G&&i!==G||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==G&&(i===G||a);a&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},it=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ve(this,e)}};var oi=rt.litHtmlPolyfillSupport;oi?.(Ie,Le),(rt.litHtmlVersions??=[]).push("3.3.3");var Dt=(r,e,t)=>{let i=t?.renderBefore??e,a=i._$litPart$;if(a===void 0){let n=t?.renderBefore??null;i._$litPart$=a=new Le(e.insertBefore(Ne(),n),n,void 0,t??{})}return a._$AI(r),a};var nt=globalThis,ne=class extends ce{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Dt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return me}};ne._$litElement$=!0,ne.finalized=!0,nt.litElementHydrateSupport?.({LitElement:ne});var li=nt.litElementPolyfillSupport;li?.({LitElement:ne});(nt.litElementVersions??=[]).push("4.2.2");var ci={attribute:!0,type:String,converter:Ae,reflect:!1,hasChanged:Te},di=(r=ci,e,t)=>{let{kind:i,metadata:a}=t,n=globalThis.litPropertyMetadata.get(a);if(n===void 0&&globalThis.litPropertyMetadata.set(a,n=new Map),i==="setter"&&((r=Object.create(r)).wrapped=!0),n.set(t.name,r),i==="accessor"){let{name:s}=t;return{set(m){let f=e.get.call(this);e.set.call(this,m),this.requestUpdate(s,f,r,!0,m)},init(m){return m!==void 0&&this.C(s,void 0,r,m),m}}}if(i==="setter"){let{name:s}=t;return function(m){let f=this[s];e.call(this,m),this.requestUpdate(s,f,r,!0,m)}}throw Error("Unsupported decorator location: "+i)};function $e(r){return(e,t)=>typeof t=="object"?di(r,e,t):((i,a,n)=>{let s=a.hasOwnProperty(n);return a.constructor.createProperty(n,i),s?Object.getOwnPropertyDescriptor(a,n):void 0})(r,e,t)}function oe(r){return $e({...r,state:!0,attribute:!1})}var Ht=Ce`
  :host {
    display: block;
  }

  ha-card {
    overflow: hidden;
    padding: 16px;
    box-sizing: border-box;
  }

  .card-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }

  /* Header */
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 2px;
  }

  .header-title-container {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .header-icon {
    --mdc-icon-size: 26px;
    color: var(--primary-color);
  }

  .summary-chips {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 8px;
    border-radius: 12px;
    font-weight: 500;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    color: var(--secondary-text-color);
  }

  .chip.total {
    background: var(--divider-color, rgba(127, 127, 127, 0.15));
  }

  .chip.low {
    background: rgba(var(--rgb-error-color, 244, 67, 54), 0.15);
    color: var(--error-color, #f44336);
  }

  .chip.ok {
    background: rgba(var(--rgb-success-color, 76, 175, 80), 0.15);
    color: var(--success-color, #4caf50);
  }

  /* Controls (Search & Quick Filters) */
  .controls-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    flex-wrap: wrap;
  }

  .search-wrapper {
    position: relative;
    flex: 1 1 200px;
    min-width: 160px;
  }

  .search-input {
    width: 100%;
    box-sizing: border-box;
    padding: 8px 32px 8px 32px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    background: var(--card-background-color, transparent);
    color: var(--primary-text-color);
    font-size: 0.875rem;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .search-input:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 0 1px var(--primary-color);
  }

  .search-icon-left {
    position: absolute;
    left: 8px;
    top: 50%;
    transform: translateY(-50%);
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    pointer-events: none;
  }

  .search-clear-btn {
    position: absolute;
    right: 6px;
    top: 50%;
    transform: translateY(-50%);
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
  }

  .search-clear-btn:hover {
    color: var(--primary-text-color);
  }

  .filter-pills {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .filter-btn {
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    background: var(--card-background-color, transparent);
    color: var(--secondary-text-color);
    border-radius: 16px;
    padding: 4px 10px;
    font-size: 0.775rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
  }

  .filter-btn:hover {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    color: var(--primary-text-color);
  }

  .filter-btn.active {
    background: var(--primary-color);
    color: var(--text-primary-color, #ffffff);
    border-color: var(--primary-color);
  }

  /* Table styling */
  .table-wrapper {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.15));
  }

  .battery-table {
    width: 100%;
    min-width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 0.875rem;
    color: var(--primary-text-color);
  }

  .battery-table th {
    background: var(--table-header-background-color, var(--secondary-background-color, rgba(127, 127, 127, 0.08)));
    color: var(--secondary-text-color);
    font-weight: 600;
    padding: 10px 12px;
    white-space: nowrap;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
    user-select: none;
  }

  .battery-table th.sortable {
    cursor: pointer;
  }

  .battery-table th.sortable:hover {
    color: var(--primary-text-color);
  }

  .th-content {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  .sort-icon {
    --mdc-icon-size: 16px;
    color: var(--primary-color);
  }

  .battery-table td {
    padding: 10px 12px;
    border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.1));
    vertical-align: middle;
  }

  .battery-table tr:last-child td {
    border-bottom: none;
  }

  .battery-table tbody tr:hover {
    background: var(--table-row-hover-color, rgba(127, 127, 127, 0.06));
  }

  .battery-table tbody tr.row-low {
    background: rgba(var(--rgb-error-color, 244, 67, 54), 0.04);
  }

  /* Specific column styling */
  .col-name-th,
  .col-name-td {
    min-width: 140px;
    text-align: left;
  }

  .col-battery-th,
  .col-battery-td {
    min-width: 130px;
    text-align: left;
  }

  .col-type-th,
  .col-type-td {
    min-width: 90px;
    text-align: left;
  }

  .col-last-replaced-th,
  .col-last-replaced-td {
    min-width: 120px;
    text-align: left;
  }

  .col-status-th,
  .col-status-td {
    min-width: 75px;
    text-align: center;
  }

  .col-area-th,
  .col-area-td {
    min-width: 100px;
    text-align: left;
  }

  .col-note-th,
  .col-note-td {
    min-width: 100px;
    text-align: left;
  }

  .col-actions-th,
  .col-actions-td {
    min-width: 95px;
    text-align: center;
  }

  /* Cell elements */
  .device-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-width: 260px;
  }

  .device-name-btn {
    background: none;
    border: none;
    padding: 0;
    text-align: left;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--primary-text-color);
    cursor: pointer;
    text-decoration: none;
    line-height: 1.3;
    word-break: break-word;
  }

  .device-name-btn:hover {
    color: var(--primary-color);
    text-decoration: underline;
  }

  .device-subtext {
    font-size: 0.75rem;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .device-area {
    display: inline-flex;
    align-items: center;
    gap: 3px;
  }

  .area-icon {
    --mdc-icon-size: 13px;
    color: var(--secondary-text-color);
    flex-shrink: 0;
  }

  /* Battery level bar and percent */
  .battery-level-cell {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }

  .battery-icon {
    --mdc-icon-size: 20px;
    flex-shrink: 0;
  }

  .battery-bar-container {
    flex: 1;
    min-width: 45px;
    max-width: 80px;
    height: 6px;
    background: var(--divider-color, rgba(127, 127, 127, 0.2));
    border-radius: 3px;
    overflow: hidden;
  }

  .battery-bar-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.3s ease-in-out;
  }

  .battery-percent-text {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
    min-width: 36px;
    text-align: right;
    font-size: 0.85rem;
  }

  /* Dynamic battery colors */
  .level-critical {
    color: var(--error-color, #f44336);
  }
  .bar-critical {
    background-color: var(--error-color, #f44336);
  }

  .level-warning {
    color: var(--warning-color, #ff9800);
  }
  .bar-warning {
    background-color: var(--warning-color, #ff9800);
  }

  .level-medium {
    color: #e6b800;
  }
  .bar-medium {
    background-color: #e6b800;
  }

  .level-good {
    color: var(--success-color, #4caf50);
  }
  .bar-good {
    background-color: var(--success-color, #4caf50);
  }

  .level-unknown {
    color: var(--disabled-text-color, #9e9e9e);
  }
  .bar-unknown {
    background-color: var(--disabled-text-color, #9e9e9e);
  }

  /* Battery Type Badge */
  .type-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--primary-text-color);
    white-space: nowrap;
  }

  .type-badge ha-icon {
    --mdc-icon-size: 14px;
    color: var(--secondary-text-color);
  }

  /* Area Badge */
  .area-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--primary-text-color);
    white-space: nowrap;
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .area-badge-icon {
    --mdc-icon-size: 14px;
    color: var(--secondary-text-color);
    flex-shrink: 0;
  }

  .area-empty {
    color: var(--disabled-text-color, #9e9e9e);
  }

  /* Last Replaced cell */
  .last-replaced-cell {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    color: var(--secondary-text-color);
    font-size: 0.825rem;
  }

  .last-replaced-cell ha-icon {
    --mdc-icon-size: 16px;
    flex-shrink: 0;
  }

  /* Status badge */
  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 10px;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
  }

  .status-badge.low {
    background: rgba(var(--rgb-error-color, 244, 67, 54), 0.15);
    color: var(--error-color, #f44336);
  }

  .status-badge.ok {
    background: rgba(var(--rgb-success-color, 76, 175, 80), 0.15);
    color: var(--success-color, #4caf50);
  }

  .status-badge.unavailable {
    background: rgba(127, 127, 127, 0.15);
    color: var(--disabled-text-color, #9e9e9e);
  }

  /* Action button */
  .action-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    background: var(--primary-color);
    color: var(--text-primary-color, #ffffff);
    border: none;
    border-radius: 6px;
    padding: 5px 10px;
    font-size: 0.775rem;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: opacity 0.2s, transform 0.1s;
  }

  .action-btn:hover {
    opacity: 0.9;
  }

  .action-btn:active {
    transform: scale(0.97);
  }

  .action-btn ha-icon {
    --mdc-icon-size: 15px;
    flex-shrink: 0;
  }

  .action-btn.success {
    background: var(--success-color, #4caf50);
  }

  /* Note tooltip / text */
  .note-text {
    font-size: 0.8rem;
    color: var(--secondary-text-color);
    max-width: 140px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: inline-block;
  }

  /* Empty state */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 16px;
    text-align: center;
    color: var(--secondary-text-color);
    gap: 8px;
  }

  .empty-state ha-icon {
    --mdc-icon-size: 40px;
    color: var(--disabled-text-color, #9e9e9e);
  }

  /* Compact Mode */
  .compact .battery-table td,
  .compact .battery-table th {
    padding: 6px 8px;
    font-size: 0.8rem;
  }

  .compact .battery-bar-container {
    height: 4px;
  }

  /* Pagination / Show more */
  .pagination-container {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    padding: 10px 0 2px 0;
  }

  .pagination-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 6px 14px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));
    color: var(--primary-text-color);
    font-size: 0.8125rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
  }

  .pagination-btn ha-icon {
    --mdc-icon-size: 18px;
  }

  .pagination-btn:hover {
    background: var(--primary-color);
    color: var(--text-primary-color, #ffffff);
    border-color: var(--primary-color);
  }

  .pagination-btn.secondary {
    background: transparent;
    border-color: transparent;
    color: var(--secondary-text-color);
  }

  .pagination-btn.secondary:hover {
    background: rgba(127, 127, 127, 0.15);
    color: var(--primary-text-color);
    border-color: transparent;
  }

  .compact .pagination-btn {
    padding: 4px 10px;
    font-size: 0.75rem;
  }
`;var Pt={en:{card_title:"Battery Notes",col_name:"Device",col_area:"Area",col_battery:"Battery",col_type:"Type",col_last_replaced:"Last Replaced",col_status:"Status",col_note:"Note",col_actions:"Actions",status_low:"Low",status_ok:"OK",status_critical:"Critical",status_unavailable:"Unavailable",action_mark_replaced:"Mark replaced",action_replaced:"Replaced",confirm_replace_title:"Confirm Battery Replacement",confirm_replace_msg:'Mark battery as replaced for "{name}"?',replaced_success:"Battery replacement recorded",search_placeholder:"Search devices, battery type...",filter_all:"All",filter_low:"Low",filter_critical:"Critical",summary_total:"Total",summary_low:"Low",summary_ok:"Good",no_devices:"No Battery Notes devices found.",no_results:"No matching devices found.",time_never:"Never",time_today:"Today",time_yesterday:"Yesterday",time_days_ago:"{n}d ago",time_weeks_ago:"{n}w ago",time_months_ago:"{n}m ago",time_years_ago:"{n}y ago",editor_title:"Title",editor_icon:"Icon",editor_show_header:"Show Header",editor_show_summary:"Show Summary Counters",editor_show_search:"Show Search Bar",editor_show_filters:"Show Quick Filter Pills",editor_compact:"Compact Layout",editor_confirm_replace:"Confirm Before Replacement",editor_sort_by:"Sort By",editor_sort_direction:"Sort Direction",editor_filter_low_only:"Show Low Battery Only",editor_filter_threshold:"Battery Threshold (%)",editor_hide_unavailable:"Hide Unavailable Devices",editor_unavailable_first:"Show unavailable devices at top",editor_battery_plus_only:"Only show devices with Battery+ sensor",editor_columns:"Visible Columns",editor_col_name:"Name",editor_col_area:"Area",editor_col_battery:"Battery Level",editor_col_type:"Battery Type",editor_col_last_replaced:"Last Replaced",editor_col_status:"Status Badge",editor_col_note:"Note",editor_col_actions:"Action Button",editor_show_area:"Show Area Subtitle",editor_always_show_area:"Always Show Area (even if in name)",show_more:"Show {count} more",show_more_remaining:"Show {count} more ({remaining} remaining)",show_less:"Show less",show_all:"Show all ({count})",editor_initial_rows:"Initial rows to show",editor_step_rows:"Rows to add per click"},de:{card_title:"Batteriest\xE4nde",col_name:"Ger\xE4t",col_area:"Bereich",col_battery:"Batterie",col_type:"Typ",col_last_replaced:"Zuletzt gewechselt",col_status:"Status",col_note:"Notiz",col_actions:"Aktionen",status_low:"Niedrig",status_ok:"OK",status_critical:"Kritisch",status_unavailable:"Nicht verf\xFCgbar",action_mark_replaced:"Als gewechselt markieren",action_replaced:"Gewechselt",confirm_replace_title:"Batteriewechsel best\xE4tigen",confirm_replace_msg:'Batterie f\xFCr "{name}" wirklich als gewechselt markieren?',replaced_success:"Batteriewechsel gespeichert",search_placeholder:"Ger\xE4t oder Batterietyp suchen...",filter_all:"Alle",filter_low:"Niedrig",filter_critical:"Kritisch",summary_total:"Gesamt",summary_low:"Niedrig",summary_ok:"In Ordnung",no_devices:"Keine Battery Notes Ger\xE4te gefunden.",no_results:"Keine passenden Ger\xE4te gefunden.",time_never:"Nie",time_today:"Heute",time_yesterday:"Gestern",time_days_ago:"Vor {n} Tagen",time_weeks_ago:"Vor {n} Wochen",time_months_ago:"Vor {n} Monaten",time_years_ago:"Vor {n} Jahren",editor_title:"Titel",editor_icon:"Icon",editor_show_header:"Kopfzeile anzeigen",editor_show_summary:"Zusammenfassung (Z\xE4hler) anzeigen",editor_show_search:"Suchleiste anzeigen",editor_show_filters:"Filter-Buttons anzeigen",editor_compact:"Kompakte Tabelle",editor_confirm_replace:"Best\xE4tigungsdialog vor Wechsel",editor_sort_by:"Sortieren nach",editor_sort_direction:"Sortierrichtung",editor_filter_low_only:"Nur schwache Batterien anzeigen",editor_filter_threshold:"Schwellenwert (%)",editor_hide_unavailable:"Nicht verf\xFCgbare ausblenden",editor_unavailable_first:"Nicht verf\xFCgbare Ger\xE4te ganz oben anzeigen",editor_battery_plus_only:"Nur Ger\xE4te mit Batterie+ Sensor anzeigen",editor_columns:"Sichtbare Spalten",editor_col_name:"Name",editor_col_area:"Bereich",editor_col_battery:"Batteriestand",editor_col_type:"Batterietyp",editor_col_last_replaced:"Zuletzt gewechselt",editor_col_status:"Status",editor_col_note:"Notiz",editor_col_actions:"Aktions-Button",editor_show_area:"Bereichs-Untertitel anzeigen",editor_always_show_area:"Bereich immer anzeigen (auch wenn im Namen)",show_more:"Weitere {count} anzeigen",show_more_remaining:"Weitere {count} anzeigen (noch {remaining})",show_less:"Weniger anzeigen",show_all:"Alle anzeigen ({count})",editor_initial_rows:"Anzahl Zeilen am Anfang",editor_step_rows:"Weitere Zeilen pro Klick"}};function _(r,e="en",t){let i=e.startsWith("de")?"de":"en",a=Pt[i]?.[r]||Pt.en?.[r]||r;if(t)for(let[n,s]of Object.entries(t))a=a.replace(new RegExp(`\\{${n}\\}`,"g"),String(s));return a}var ui=new Set(["batterie fast leer","batterie-typ","batterie - typ","batterietyp","letzter batteriewechsel","batterie zuletzt ersetzt","batterie ersetzt","batterie+","batterie","batterie plus","batterie-plus","battery low","battery type","battery last replaced","battery replaced","battery+","battery","battery plus","battery-plus","battery status","batteriestatus","batterie status","batteri lav","batteri-type","batteri type","batteritype","batteri","batteriniveau","batteristand","batteri udskiftet","sidst udskiftet","batterij bijna leeg","batterij-type","batterij type","batterijtype","batterij","batterijniveau","batterijstand","batterij vervangen","laatst vervangen"]);function q(r){if(r==null||typeof r=="boolean")return null;if(typeof r=="number")return Number.isFinite(r)?r:null;if(typeof r=="string"){let e=r.trim();if(!e||!/^-?\d+(?:\.\d+)?\s*%?$/.test(e))return null;let t=parseFloat(e);return Number.isFinite(t)?t:null}return null}function Mt(r){if(r&&!(r.platform&&r.platform!=="battery_notes")){if(typeof r.config_subentry_id=="string"&&r.config_subentry_id.trim())return`subentry:${r.config_subentry_id.trim()}`;if(typeof r.unique_id=="string"&&r.unique_id.trim()){let e=r.unique_id.trim(),t=e.replace(/(?:_battery_type|_battery_plus|_battery_last_replaced|_battery_plus_low|_battery_low|_battery_replaced_button|_battery_replaced)$/i,"");if(t&&t!==e)return`uid:${t}`}}}function J(r,e){if(!r||!e)return!1;let t=r.toLowerCase(),i=e.toLowerCase();return t===i?!0:t.startsWith(`${i}_`)||t.startsWith(`${i}-`)||t.endsWith(`_${i}`)||t.endsWith(`-${i}`)||i.startsWith(`${t}_`)||i.startsWith(`${t}-`)||i.endsWith(`_${t}`)||i.endsWith(`-${t}`)}function w(r){if(!r)return!0;let e=r.toLowerCase().trim();return!!(ui.has(e)||/^(?:battery|batterie|batteri|batterij)[_\-\s]*(?:type|typ|low|lav|bijna[_\-\s]*leeg|fast[_\-\s]*leer|replaced|ersetzt|udskiftet|vervangen|last[_\-\s]*replaced|plus|\+|status)*(?:[_\-\s]*\d+)?$/i.test(e))}var Tt="(?:Battery[\\s_-]*Type|Batterie[\\s_-]*Typ|Batterietyp|Batteritype|Batteri[\\s_-]*Type|Batterijtype|Batterij[\\s_-]*Type|Battery[\\s_-]*Plus|Batterie[\\s_-]*Plus|Batteri[\\s_-]*Plus|Batterij[\\s_-]*Plus|Battery\\+|Batterie\\+|Batteri\\+|Batterij\\+|Batteriestand|Battery[\\s_-]*Level|Batteriniveau|Batterijniveau|Last[\\s_-]*Replaced|Letzter[\\s_-]*Batteriewechsel|Zuletzt[\\s_-]*gewechselt|Sidst[\\s_-]*udskiftet|Laatst[\\s_-]*vervangen|Battery[\\s_-]*Replaced|Batterie[\\s_-]*ersetzt|Batterie[\\s_-]*ersetzen|Batteri[\\s_-]*udskiftet|Batterij[\\s_-]*vervangen|Battery[\\s_-]*Low|Batterie[\\s_-]*fast[\\s_-]*leer|Batteri[\\s_-]*lav|Batterij[\\s_-]*bijna[\\s_-]*leeg|Batterie[\\s_-]*schwach|Battery[\\s_-]*Status|Batteriestatus|Batterie[\\s_-]*Status|Batteri|Battery|Batterie|Batterij)",pi=new RegExp(`\\s*(?:[-\u2013\u2014:]|\\()\\s*${Tt}(?:[\\s_-]+\\d+)?\\s*\\)?$`,"i"),_i=new RegExp(`(?:\\s+|_+)${Tt}(?:[\\s_-]+\\d+)?$`,"i");function Q(r){if(!r)return"";let e=r.trim();for(;e;){let t=e.replace(pi,"").replace(_i,"").replace(/[\s\-_:–—()]+$/g,"").trim();if(t===e)break;e=t}return e}function hi(r){if(!r)return"";let e=Q(r);if(!e)return"";let t=/(?:\s+|-)(?:Rauchalarm|Rauch|Sabotagekontakt|Sabotage|Status|State|Alarm|Detection)$/i;for(;t.test(e);){let i=e.replace(t,"").trim();if(i.length>=3&&!w(i))e=i;else break}return e}function fi(r){if(!r)return"";let e=r.replace(/([_-])0+([1-9]\d*)\b/g,"$1$2");return e=e.replace(/([_-])(?:sbs\d+[a-f0-9]+|[a-f0-9]*[a-f][a-f0-9]{5,})/gi,""),e=e.replace(/^_+|_+$/g,"").replace(/_+/g," "),e.replace(/\b\w/g,t=>t.toUpperCase()).trim()||r}function te(r){return(r.includes(".")?r.split(".")[1]:r).replace(/(?:_|-)(?:battery_last_replaced|letzter_batteriewechsel|batterie_zuletzt_ersetzt|sidst_udskiftet|laatst_vervangen)((?:_\d+)?)$/i,"$1").replace(/(?:_|-)(?:battery_type|batterie_typ|batterie-typ|batterietyp|batterie_art|batteritype|batterijtype|batteri_type|batterij_type)((?:_\d+)?)$/i,"$1").replace(/(?:_|-)(?:battery_plus_low|battery_low|batterie_fast_leer|batterie_schwach|niedriger_batteriestand|batteri_lav|batterij_bijna_leeg)((?:_\d+)?)$/i,"$1").replace(/(?:_|-)(?:battery_replaced|batterie_ersetzt|batterie_ersetzen|batteri_udskiftet|batterij_vervangen)((?:_\d+)?)$/i,"$1").replace(/(?:_|-)(?:battery_plus|batterie_plus|battery\+|batterie\+|batteri_plus|batterij_plus)((?:_\d+)?)$/i,"$1").replace(/(?:_|-)(?:battery_percentage|battery_percent|battery_level|batteriestand|batterie_stand|batteriniveau|batterijniveau|battery|batterie|batteri|batterij)((?:_\d+)?)$/i,"$1").replace(/(?:_|-)(?:battery|batterie|batteri|batterij)((?:_\d+)?)$/i,"$1")}function ie(r,e){if(!r.entity_id.startsWith("sensor.")||e?.platform&&e.platform!=="battery_notes"||de(r,e)||he(r,e))return!1;if(e?.translation_key==="battery_type")return!0;let t=r.entity_id.toLowerCase();return/(?:_|-)(?:battery_type|batterie_typ|batterie-typ|batterie_art|batterietyp|batteritype|batterijtype|batteri_type|batterij_type)(?:_\d+)?$/i.test(t)||/^sensor\.(?:battery|batterie|batteri|batterij)(?:[_\-])?typ(?:e)?(?:_\d+)?$/i.test(t)||r.attributes.battery_type!==void 0&&!r.attributes.device_class&&(!e?.platform||e.platform==="battery_notes")}function de(r,e){if(!r.entity_id.startsWith("sensor.")||e?.platform&&e.platform!=="battery_notes")return!1;if(e?.translation_key==="battery_plus")return!0;let t=r.entity_id.toLowerCase();return/(?:_|-)(?:battery_plus|batterie_plus|batteri_plus|batterij_plus)(?:_\d+)?$/i.test(t)||/(?:battery|batterie|batteri|batterij)\+(?:_\d+)?$/i.test(t)||/^sensor\.(?:battery|batterie|batteri|batterij)_plus(?:_\d+)?$/i.test(t)}function he(r,e){if(!r.entity_id.startsWith("sensor.")||e?.platform&&e.platform!=="battery_notes")return!1;if(e?.translation_key==="battery_last_replaced")return!0;let t=r.entity_id.toLowerCase();return/(?:_|-)(?:battery_last_replaced|letzter_batteriewechsel|batterie_zuletzt_ersetzt|sidst_udskiftet|laatst_vervangen)(?:_\d+)?$/i.test(t)}function Oe(r,e){if(!r.entity_id.startsWith("binary_sensor.")||e?.platform&&e.platform!=="battery_notes")return!1;if(e?.translation_key==="battery_low"||e?.translation_key==="battery_plus_low"||e?.platform==="battery_notes")return!0;let t=r.entity_id.toLowerCase();return/(?:_|-)(?:battery_low|battery_plus_low|batterie_fast_leer|batterie_schwach|niedriger_batteriestand|batteri_lav|batterij_bijna_leeg)(?:_\d+)?$/i.test(t)}function Ge(r,e){if(!r.entity_id.startsWith("button.")||e?.platform&&e.platform!=="battery_notes")return!1;if(e?.translation_key==="battery_replaced")return!0;let t=r.entity_id.toLowerCase();return/(?:_|-)(?:battery_replaced|batterie_ersetzt|batterie_ersetzen|batteri_udskiftet|batterij_vervangen)(?:_\d+)?$/i.test(t)}function jt(r,e,t){if(!r||!r.states)return[];let i=r.states,a=[],n=new Map,s=new Map,m=new Map,f=new Map,p=l=>t?.entities?.get(l)||r.entities?.[l],B=l=>l?t?.devices?.get(l)||r.devices?.[l]:void 0,A=(l,o)=>{let u=l.attributes?.source_entity_id;if(typeof u=="string"&&u.trim())return u.trim();let d=o?.options?.battery_notes?.entity_id;if(typeof d=="string"&&d.includes("."))return d},I=(l,o)=>{if(typeof o?.device_id=="string"&&o.device_id.trim())return o.device_id.trim();if(typeof l.attributes?.device_id=="string"&&l.attributes.device_id.trim())return l.attributes.device_id.trim();let u=typeof l.attributes?.source_entity_id=="string"?l.attributes.source_entity_id.trim():"";if(u){let c=p(u);if(c?.device_id)return c.device_id;let g=i[u]?.attributes?.device_id;if(typeof g=="string"&&g.trim())return g.trim()}let d=o?.options?.battery_notes?.entity_id;if(typeof d=="string"&&d.includes(".")){let c=p(d);if(c?.device_id)return c.device_id}},U=(l,o,u)=>{let d=B(u)?.area_id||void 0,c=l?.area_id||(o?p(o)?.area_id:void 0);return c&&c!==d?c:void 0},$=l=>{if(l.bnKey&&!n.has(l.bnKey)&&n.set(l.bnKey,l),l.deviceId){f.has(l.deviceId)||f.set(l.deviceId,[]);let o=f.get(l.deviceId);o.includes(l)||o.push(l)}l.baseName&&!w(l.baseName)&&!s.has(l.baseName)&&s.set(l.baseName,l);for(let o of l.entities){let u=A(o,p(o.entity_id));if(u){m.has(u)||m.set(u,l);let d=te(u);d&&!w(d)&&!s.has(d)&&s.set(d,l)}}},Z=l=>{for(let o of l.entities){let u=A(o,p(o.entity_id));if(u)return u}},re=(l,o)=>!!(l.bnKey&&o&&l.bnKey!==o),ge=(l,o,u,d,c)=>{if(re(l,d)||c&&l.entities.some(E=>{let M=A(E,p(E.entity_id));return M&&M!==c}))return!1;let g=de(o,u),h=ie(o,u),N=l.entities.some(x=>de(x,p(x.entity_id))),z=l.entities.some(x=>ie(x,p(x.entity_id)));return!(g&&N||h&&z)},ze=(l,o,u)=>{let d=o.attributes||{},c=te(l);return u&&(w(c)||!c)&&(c=te(u)),d.device_name&&(w(c)||!c)&&(c=te(d.device_name)),c},De=(l,o,u)=>{if(!o)return;let d=l.filter(c=>c.entities.some(g=>{let h=p(g.entity_id),N=A(g,h);return U(h,N,c.deviceId||u)===o}));return d.length===1?d[0]:void 0},ot=[],lt=[];for(let[l,o]of Object.entries(i)){let u=o.attributes||{},d=p(l);if(!(d?.platform==="battery_notes"||ie(o,d)||de(o,d)||he(o,d)||Oe(o,d)||Ge(o,d)||u.battery_type!==void 0||u.battery_type_and_quantity!==void 0))continue;Ge(o,d)||Oe(o,d)||he(o,d)?lt.push({entityId:l,entity:o,reg:d}):ot.push({entityId:l,entity:o,reg:d})}for(let{entityId:l,entity:o,reg:u}of ot){let d=Mt(u),c=I(o,u),g=A(o,u),h=ze(l,o,g),N=g?te(g):"",z=U(u,g,c),x=null;if(d&&n.has(d))x=n.get(d);else if(g&&m.has(g)){let E=m.get(g);ge(E,o,u,d,g)&&(x=E)}else if(h&&!w(h)&&s.has(h)){let E=s.get(h);ge(E,o,u,d,g)&&(x=E)}if(!x&&N&&!w(N)&&s.has(N)){let E=s.get(N);ge(E,o,u,d,g)&&(x=E)}if(!x&&c&&f.has(c)){let E=f.get(c),M=E.filter(C=>ge(C,o,u,d,g));if(M.length>0){let C=M.find(D=>w(D.baseName));if(C)x=C,h&&!w(h)&&(C.baseName=h,s.set(h,C));else if(E.length===1&&M.includes(E[0])){let D=E[0],X=D.entities.some(T=>de(T,p(T.entity_id))),F=D.entities.some(T=>ie(T,p(T.entity_id))),K=de(o,u),V=ie(o,u);(X&&V&&!F||F&&K&&!X||w(h)||w(D.baseName)||J(h,D.baseName)||N&&!w(N)&&J(N,D.baseName))&&(x=D)}else{let D=M.find(X=>h&&!w(h)&&J(h,X.baseName)||N&&!w(N)&&J(N,X.baseName));if(D)x=D;else{let X=De(M,z,c);X&&(x=X)}}}}if(x)d&&!x.bnKey&&(x.bnKey=d),c&&!x.deviceId&&(x.deviceId=c);else{let E=w(h)&&N&&!w(N)?N:h;x={id:d?`bn_${d}`:c&&E&&!w(E)?`dev_${c}_${E}`:c?`dev_${c}`:`base_${E}`,bnKey:d,deviceId:c,baseName:E,entities:[]},a.push(x)}x.entities.push(o),h&&!w(h)&&!s.has(h)&&s.set(h,x),N&&!w(N)&&!s.has(N)&&s.set(N,x),$(x)}for(let{entityId:l,entity:o,reg:u}of lt){let d=Mt(u),c=I(o,u),g=A(o,u),h=ze(l,o,g),N=U(u,g,c),z=null;if(d&&n.has(d))z=n.get(d);else if(g&&m.has(g)){let x=m.get(g);re(x,d)||(z=x)}else if(h&&!w(h)&&s.has(h)){let x=s.get(h);re(x,d)||(z=x)}if(!z&&c&&f.has(c)){let x=f.get(c).filter(E=>!re(E,d));x.length===1?z=x[0]:x.length>1&&(z=x.find(M=>h&&!w(h)&&J(h,M.baseName))||De(x,N,c)||x[0])}if(!z&&h&&!w(h)){let x=a.find(E=>!re(E,d)&&E.baseName&&!w(E.baseName)&&J(h,E.baseName));x&&(z=x)}z?(d&&!z.bnKey&&(z.bnKey=d),c&&!z.deviceId&&(z.deviceId=c)):(z={id:d?`bn_${d}`:c&&h&&!w(h)?`dev_${c}_${h}`:c?`dev_${c}`:`base_${h}`,bnKey:d,deviceId:c,baseName:h,entities:[]},a.push(z)),z.entities.push(o),g&&!m.has(g)&&m.set(g,z),$(z)}let ct=(l,o)=>{l.entities.push(...o.entities),!l.bnKey&&o.bnKey&&(l.bnKey=o.bnKey),!l.deviceId&&o.deviceId&&(l.deviceId=o.deviceId),w(l.baseName)&&!w(o.baseName)&&(l.baseName=o.baseName),a=a.filter(u=>u!==o)},dt=(l,o)=>{let u=l.entities.some(h=>de(h,p(h.entity_id))),d=l.entities.some(h=>ie(h,p(h.entity_id))),c=o.entities.some(h=>de(h,p(h.entity_id))),g=o.entities.some(h=>ie(h,p(h.entity_id)));return u&&!d&&g&&!c||d&&!u&&c&&!g};for(let[,l]of f.entries())if(!(l.length<=1))for(let o=0;o<l.length;o++){let u=l[o];if(a.includes(u))for(let d=o+1;d<l.length;d++){let c=l[d];if(!a.includes(c)||!dt(u,c)||u.bnKey&&c.bnKey&&u.bnKey!==c.bnKey)continue;let g=Z(u),h=Z(c);if(!(!g||!h||g===h))continue;let z=g?te(g):"",x=h?te(h):"",E=u.entities.map(D=>U(p(D.entity_id),A(D,p(D.entity_id)),u.deviceId)).find(Boolean),M=c.entities.map(D=>U(p(D.entity_id),A(D,p(D.entity_id)),c.deviceId)).find(Boolean);(w(u.baseName)||w(c.baseName)||J(u.baseName,c.baseName)||z&&!w(z)&&J(z,c.baseName)||x&&!w(x)&&J(x,u.baseName)||!!(E&&M&&E===M)||l.length===2)&&(ct(u,c),l.splice(d,1),d--)}}for(let l=0;l<a.length;l++){let o=a[l];for(let u=l+1;u<a.length;u++){let d=a[u];if(!dt(o,d)||o.bnKey&&d.bnKey&&o.bnKey!==d.bnKey||o.deviceId&&d.deviceId&&o.deviceId!==d.deviceId)continue;let c=Z(o),g=Z(d);if(c&&g&&c!==g)continue;let h=c?te(c):"",N=g?te(g):"";(h&&!w(h)&&J(h,d.baseName)||N&&!w(N)&&J(N,o.baseName)||!w(o.baseName)&&!w(d.baseName)&&o.baseName===d.baseName)&&(ct(o,d),u--)}}let ut=[],We=new Set(e.exclude_entities||[]),qe=a;if(e.entities&&e.entities.length>0){let l=new Set(e.entities.map(u=>te(u))),o=new Set(e.entities);qe=qe.filter(u=>l.has(u.baseName)||u.deviceId&&o.has(u.deviceId)||u.entities.some(d=>o.has(d.entity_id)))}let pt=(l,o)=>{if(!l)return!1;let u=p(l.entity_id);return ie(l,u)||he(l,u)?!1:o?l.attributes?.device_class==="battery"||l.attributes?.unit_of_measurement==="%"||q(l.attributes?.battery_level)!==null||q(l.attributes?.battery)!==null:!0},_t=l=>q(l.state)!==null||q(l.attributes?.battery_level)!==null||q(l.attributes?.battery)!==null||q(l.attributes?.battery_percentage)!==null,ht=(l,o,u)=>!o||!l.startsWith("sensor.")||u?.platform==="battery_notes"||ie(o,u)||he(o,u)?!1:o.attributes?.device_class==="battery"||o.attributes?.unit_of_measurement==="%"&&/(?:battery|batterie|batteri|batterij)/i.test(l),ft=[],Fe=new Map;for(let l of qe){let o=l.entities,u=l.deviceId,d=l.baseName,c=d.replace(/([_-])0*[0-9a-f]{6,}\b/i,"");if(We.has(d)||u&&We.has(u)||o.some(b=>We.has(b.entity_id)))continue;let g=o.find(b=>ie(b,p(b.entity_id))),h=o.find(b=>de(b,p(b.entity_id))),N=o.find(b=>he(b,p(b.entity_id))),z=o.find(b=>Oe(b,p(b.entity_id))),x=o.find(b=>Ge(b,p(b.entity_id))),E={};for(let b of o)if(b.attributes)for(let[H,R]of Object.entries(b.attributes))R!=null&&R!==""?E[H]=R:H in E||(E[H]=R);if(!E.source_entity_id)for(let b of o){let R=p(b.entity_id)?.options?.battery_notes?.entity_id;if(typeof R=="string"&&R.includes(".")&&i[R]){E.source_entity_id=R;break}}let M=!!(e.entities&&e.entities.length>0),C=!!h,D=h||g||o[0];if(!h&&!g&&!M)continue;let X=p((D||o[0]).entity_id),F=C||!!(g&&(E.battery_type!==void 0||E.battery_type_and_quantity!==void 0||g.attributes?.battery_type!==void 0||X?.platform==="battery_notes"))||E.battery_type!==void 0||E.battery_type_and_quantity!==void 0||X?.platform==="battery_notes";if(!M&&!F)continue;let K=E.source_entity_id?te(E.source_entity_id):"",V=[d];c&&c!==d&&V.push(c),K&&K!==d&&K!==c&&V.push(K);let T,O;for(let b of V){if(!b)continue;let H=[`sensor.${b}_battery`,`sensor.${b}_batterie`,`sensor.${b}_batteri`,`sensor.${b}_batterij`,`sensor.${b}_battery_level`,`sensor.${b}_batteriestand`,`sensor.${b}_batterie_stand`,`sensor.${b}_batteriniveau`,`sensor.${b}_batterijniveau`,`sensor.${b}_battery_percentage`,`sensor.${b}_battery_percent`],R=b.match(/^(.+)_(\d+)$/);R&&H.push(`sensor.${R[1]}_battery_${R[2]}`,`sensor.${R[1]}_batterie_${R[2]}`,`sensor.${R[1]}_batteri_${R[2]}`,`sensor.${R[1]}_battery_level_${R[2]}`);for(let ue of H){let pe=i[ue];if(pt(pe,!1)&&(O||(O=pe),_t(pe))){T=pe;break}}if(T)break;let v=i[`sensor.${b}`];if(pt(v,!0)&&(O||(O=v),_t(v))){T=v;break}}!T&&O&&(T=O);let W=u;if(!W)for(let b of o){let H=p(b.entity_id);if(H?.device_id){W=H.device_id;break}}if(!W&&E.source_entity_id){let b=p(E.source_entity_id);b?.device_id&&(W=b.device_id)}if(!W)for(let b of o){let H=p(b.entity_id)?.options?.battery_notes?.entity_id;if(typeof H=="string"&&H.includes(".")){let R=p(H);if(R?.device_id){W=R.device_id;break}}}if(!W&&T){let b=p(T.entity_id);b?.device_id&&(W=b.device_id)}let le=B(W);ft.push({group:l,entities:o,deviceId:u,baseName:d,baseWithoutSub:c,srcBase:K,typeSensor:g,plusSensor:h,replacedSensor:N,lowSensor:z,buttonEntity:x,allAttrs:E,primaryEntity:D,hasPlusSensor:C,companionBatterySensor:T,resolvedDeviceId:W,devReg:le}),W&&Fe.set(W,(Fe.get(W)??0)+1)}for(let l of ft){let{group:o,entities:u,deviceId:d,baseName:c,baseWithoutSub:g,srcBase:h,typeSensor:N,plusSensor:z,replacedSensor:x,lowSensor:E,buttonEntity:M,allAttrs:C,primaryEntity:D,hasPlusSensor:X,companionBatterySensor:F,resolvedDeviceId:K,devReg:V}=l,T=!!(K&&(Fe.get(K)??0)>1),O;if(D&&(O=p(D.entity_id)?.area_id||void 0),!O)for(let y of u){let S=p(y.entity_id)?.area_id;if(S){O=S;break}}!O&&C.source_entity_id&&(O=p(C.source_entity_id)?.area_id||void 0),!O&&F&&(O=p(F.entity_id)?.area_id||void 0);let W=O||V?.area_id||void 0,le=y=>y?.attributes?q(y.attributes.battery_level)??q(y.attributes.battery)??q(y.attributes.battery_percentage):null,b=z?q(z.state):null;if(b===null&&C.source_entity_id&&i[C.source_entity_id]){let y=i[C.source_entity_id];b=le(y)??q(y.state)}if(b===null)for(let y of u){let S=le(y);if(S!==null){b=S;break}}b===null&&F&&(b=le(F)??q(F.state));let H;if(K&&!T){let y;for(let[S,L]of Object.entries(i)){if(!S.startsWith("sensor."))continue;let P=p(S);if(!(P?.device_id!==K||P?.platform==="battery_notes")&&!(ie(L,P)||he(L,P))&&L?.attributes?.device_class==="battery"&&(y||(y=L),q(L.state)!==null)){H=L;break}}if(!H)for(let[S,L]of Object.entries(i)){let P=p(S);if(!(P?.device_id!==K||P?.platform==="battery_notes")&&ht(S,L,P)&&q(L.state)!==null){H=L;break}}if(!H)for(let[S,L]of Object.entries(i)){let P=p(S);if(!(P?.device_id!==K||P?.platform==="battery_notes")&&le(L)!==null){H=L;break}}!H&&y&&(H=y),b===null&&H&&(b=le(H)??(H.entity_id.startsWith("sensor.")?q(H.state):null))}else if(K&&T&&b===null){let y=[];for(let[P,j]of Object.entries(i)){let Y=p(P);if(Y?.device_id!==K||Y?.platform==="battery_notes"||ie(j,Y)||he(j,Y)||Oe(j,Y)||Ge(j,Y))continue;let mt=ht(P,j,Y)?q(j.state)??le(j):le(j);mt!==null&&y.push({entityId:P,entity:j,level:mt,areaId:Y?.area_id||void 0})}let S=y.filter(P=>{let j=te(P.entityId);return c&&!w(c)&&J(j,c)||h&&!w(h)&&J(j,h)}),L;if(S.length===1)L=S[0];else if(O&&O!==V?.area_id){let P=y.filter(j=>j.areaId===O);P.length===1&&(L=P[0])}L&&(H=L.entity,b=L.level)}b===null&&C.battery_last_reported_level!==void 0&&(b=q(C.battery_last_reported_level));let R=W?t?.areas?.get(W)?.name||r.areas?.[W]?.name:void 0;!R&&(C.area||C.area_name)&&(R=C.area_name||C.area);let v="";if(e.device_names&&(v=e.device_names[c]||(C.source_entity_id?e.device_names[C.source_entity_id]:"")||(!T&&d?e.device_names[d]:"")||""),!v&&C.source_entity_id&&i[C.source_entity_id]?.attributes?.friendly_name){let y=Q(i[C.source_entity_id].attributes.friendly_name);y&&!w(y)&&(v=y)}if(!v&&C.source_entity_id){let y=p(C.source_entity_id);if(y?.name){let S=Q(y.name);S&&!w(S)&&(v=S)}}if(T){if(!v&&D){let S=p(D.entity_id);if(S?.name){let L=Q(S.name);L&&!w(L)&&(v=L)}}if(!v&&D?.attributes?.friendly_name){let S=Q(D.attributes.friendly_name);S&&!w(S)&&(v=S)}if(!v&&F?.attributes?.friendly_name){let S=Q(F.attributes.friendly_name);S&&!w(S)&&(v=S)}if(!v&&H?.attributes?.friendly_name){let S=Q(H.attributes.friendly_name);S&&!w(S)&&(v=S)}if(!v)for(let S of u){let L=S.attributes?.friendly_name;if(L){let P=Q(L);if(P&&!w(P)){v=P;break}}}if(!v&&C.device_name){let S=Q(C.device_name);S&&!w(S)&&(v=S)}let y=V?.name_by_user||V?.name;!v&&y&&!w(y)?R&&!y.toLowerCase().includes(R.toLowerCase())?v=`${y} ${R}`:c&&!w(c)?v=`${y} ${c.replace(/_/g," ").replace(/\b\w/g,S=>S.toUpperCase())}`:v=y:v&&y&&v.toLowerCase()===y.toLowerCase()&&R&&!v.toLowerCase().includes(R.toLowerCase())&&(v=`${v} ${R}`)}else{if(!v&&V?.name_by_user&&!w(V.name_by_user)&&(v=V.name_by_user),!v&&V?.name&&!w(V.name)&&(v=V.name),!v&&C.device_name){let y=Q(C.device_name);y&&!w(y)&&(v=y)}if(!v&&D){let y=p(D.entity_id);if(y?.name){let S=Q(y.name);S&&!w(S)&&(v=S)}}if(!v&&F?.attributes?.friendly_name){let y=Q(F.attributes.friendly_name);y&&!w(y)&&(v=y)}if(!v)for(let y of u){let S=y.attributes?.friendly_name;if(S){let L=Q(S);if(L&&!w(L)){v=L;break}}}if(!v&&C.source_entity_id&&i[C.source_entity_id]?.attributes?.friendly_name){let y=Q(i[C.source_entity_id].attributes.friendly_name);y&&!w(y)&&(v=y)}}if(!v&&c&&!w(c)){let y=c.toLowerCase(),S=g.toLowerCase();for(let[L,P]of Object.entries(i))if(!u.some(j=>j.entity_id===L)&&P.attributes?.friendly_name){let j=L.includes(".")?L.split(".")[1].toLowerCase():L.toLowerCase();if(j.startsWith(y)||S.length>=6&&j.startsWith(S)){let Y=hi(P.attributes.friendly_name);if(Y&&!w(Y)){v=Y;break}}}}if(R&&(v?v.toLowerCase().includes(R.toLowerCase())||/^(?:smoke[_\-\s]*alarm|rauchmelder|sensor|alarm)$/i.test(v.trim())&&(v=`${R} ${v}`):v=`${R} Rauchmelder`),!v&&!w(c)&&(v=fi(c)),w(v))continue;let ue=C.battery_type||"";!ue&&N&&N.state&&N.state!=="unknown"&&N.state!=="unavailable"&&(ue=N.state);let pe=Number(C.battery_quantity)||1,Ve=C.battery_type_and_quantity||"";!Ve&&ue&&(Ve=pe>1?`${pe}x ${ue}`:ue);let yt=null,bt="",Se=x?.state||C.battery_last_replaced;if(Se&&Se!=="unavailable"&&Se!=="unknown"){bt=Se;let y=new Date(Se);isNaN(y.getTime())||(yt=y)}let Kt=e.filter_threshold??20,Wt=E?.state==="on"||C.battery_low===!0||b!==null&&b<=Kt,ae=M?.entity_id;if(!ae&&i[`button.${c}_battery_replaced`])ae=`button.${c}_battery_replaced`;else if(!ae&&i[`button.${c}_batterie_ersetzt`])ae=`button.${c}_batterie_ersetzt`;else if(!ae&&g&&i[`button.${g}_battery_replaced`])ae=`button.${g}_battery_replaced`;else if(!ae&&g&&i[`button.${g}_batterie_ersetzt`])ae=`button.${g}_batterie_ersetzt`;else if(!ae){let y=c.match(/^(.+)_(\d+)$/);y&&i[`button.${y[1]}_battery_replaced_${y[2]}`]&&(ae=`button.${y[1]}_battery_replaced_${y[2]}`)}let qt=z?.state==="unavailable"||D?.state==="unavailable"||N?.state==="unavailable"||!!(C.source_entity_id&&i[C.source_entity_id]?.state==="unavailable")||F?.state==="unavailable"||H?.state==="unavailable",Ft=z?.entity_id||(C.source_entity_id&&i[C.source_entity_id]?C.source_entity_id:void 0)||F?.entity_id||H?.entity_id||D.entity_id;ut.push({id:o.id,deviceId:K||d,sourceEntityId:C.source_entity_id,entityId:Ft,name:v,area:R,batteryLevel:b,batteryType:ue,batteryQuantity:pe,batteryTypeAndQuantity:Ve||"-",lastReplaced:yt,lastReplacedStr:bt,lastReported:C.battery_last_reported?new Date(C.battery_last_reported):null,isLow:Wt,note:C.note,buttonEntityId:ae,isUnavailable:qt,hasPlusSensor:X,state:D.state})}return ut}function Ut(r,e,t="asc",i=!1){let a=n=>n.batteryLevel===null&&!n.isUnavailable&&!n.isLow;return[...r].sort((n,s)=>{if(i){if(n.isUnavailable&&!s.isUnavailable)return-1;if(!n.isUnavailable&&s.isUnavailable)return 1}let m=0;switch(e){case"battery":{let f=a(n),p=a(s);if(f&&p)return n.name.localeCompare(s.name);if(f&&!p)return 1;if(!f&&p)return-1;let B=n.batteryLevel??-1,A=s.batteryLevel??-1;m=B-A,m===0&&(m=n.name.localeCompare(s.name));break}case"name":m=n.name.localeCompare(s.name);break;case"area":{let f=n.area||"",p=s.area||"";if(!f&&p)return 1;if(f&&!p)return-1;let B=f.localeCompare(p)||n.name.localeCompare(s.name);return t==="asc"?B:-B}case"type":m=n.batteryTypeAndQuantity.localeCompare(s.batteryTypeAndQuantity);break;case"last_replaced":{let f=n.lastReplaced?.getTime()??0,p=s.lastReplaced?.getTime()??0;m=f-p;break}case"status":{let f=A=>A.isUnavailable?0:A.isLow?1:2,p=f(n),B=f(s);if(p!==B)m=p-B;else{let A=n.batteryLevel??(p===2?101:-1),I=s.batteryLevel??(B===2?101:-1);m=A!==I?A-I:n.name.localeCompare(s.name)}break}}return t==="asc"?m:-m})}function Ot(r,e,t,i,a){let n=typeof t=="number"?t:Number(t),s=!isNaN(n)&&n>0&&typeof t!="boolean"?Math.floor(n):0,m=typeof i=="number"?i:Number(i),f=!isNaN(m)&&m>0&&typeof i!="boolean"?Math.floor(m):s>0?s:10,p=r;s>0&&(p=e>0?e:s),a&&a>0&&(p=Math.min(p,a)),p=Math.min(r,p);let B=p,A=Math.max(0,r-B),I=Math.min(f,A),U=A>0&&(!a||B<a),$=s>0&&B>s;return{effectiveLimit:p,remainingCount:A,nextStep:I,canShowMore:U,canShowLess:$}}function Ke(r){let e={...r};if(e.initial_rows!==void 0){let t=Number(e.initial_rows);typeof e.initial_rows=="boolean"||isNaN(t)||t<=0?delete e.initial_rows:e.initial_rows=Math.floor(t)}if(e.step_rows!==void 0){let t=Number(e.step_rows);typeof e.step_rows=="boolean"||isNaN(t)||t<=0?delete e.step_rows:e.step_rows=Math.floor(t)}return e.title!==void 0&&typeof e.title!="string"&&delete e.title,e.icon!==void 0&&typeof e.icon!="string"&&delete e.icon,e.sort_by!==void 0&&(["battery","name","type","last_replaced","status","area"].includes(e.sort_by)||(e.sort_by="battery")),e.show_area!==void 0&&typeof e.show_area!="boolean"&&(e.show_area=!!e.show_area),e.always_show_area!==void 0&&typeof e.always_show_area!="boolean"&&(e.always_show_area=!!e.always_show_area),e.unavailable_first!==void 0&&typeof e.unavailable_first!="boolean"&&(e.unavailable_first=!!e.unavailable_first),e.battery_plus_only!==void 0&&typeof e.battery_plus_only!="boolean"&&(e.battery_plus_only=!!e.battery_plus_only),e}function Gt(r){if(r.type==="checkbox"||r.tagName==="HA-SWITCH"||r.tagName==="HA-CHECKBOX")return!!r.checked;if(r.type==="number"){let t=r.value;if(t===""||t===null||t===void 0)return;let i=Number(t);return isNaN(i)||i<=0?void 0:Math.floor(i)}let e=r.value;if(!(typeof e=="string"&&e.trim()===""))return e}var xe=class extends ne{setConfig(e){this._config=Ke(e)}_valueChanged(e,t,i=!1){if(!this._config)return;let a=e.target,n=Gt(a),s;if(i){let f={name:!0,battery:!0,type:!0,last_replaced:!0,status:!0,note:!1,actions:!0,...this._config.columns||{},[t]:!!n};s={...this._config,columns:f}}else s={...this._config},n===void 0?delete s[t]:s[t]=n;s.type||(s.type="custom:battery-notes-card"),this._config=s;let m=new CustomEvent("config-changed",{detail:{config:this._config},bubbles:!0,composed:!0});this.dispatchEvent(m)}render(){if(!this._config)return k``;let e=this.hass?.language||"en",t={name:!0,battery:!0,type:!0,last_replaced:!0,status:!0,area:!1,note:!1,actions:!0,...this._config.columns||{}};return k`
      <div class="card-config">
        <!-- Basic Settings -->
        <div class="config-row">
          <label class="label">${_("editor_title",e)}</label>
          <input
            type="text"
            class="input-text"
            .value=${typeof this._config.title=="string"?this._config.title:""}
            placeholder=${_("card_title",e)}
            @input=${i=>this._valueChanged(i,"title")}
            @change=${i=>this._valueChanged(i,"title")}
          />
        </div>

        <div class="config-row">
          <label class="label">${_("editor_icon",e)}</label>
          <input
            type="text"
            class="input-text"
            .value=${typeof this._config.icon=="string"?this._config.icon:"mdi:battery-heart-variant"}
            placeholder="mdi:battery-heart-variant"
            @input=${i=>this._valueChanged(i,"icon")}
            @change=${i=>this._valueChanged(i,"icon")}
          />
        </div>

        <!-- Sorting -->
        <div class="config-row two-col">
          <div>
            <label class="label">${_("editor_sort_by",e)}</label>
            <select
              class="input-select"
              .value=${this._config.sort_by??"battery"}
              @change=${i=>this._valueChanged(i,"sort_by")}
            >
              <option value="battery">${_("editor_col_battery",e)}</option>
              <option value="name">${_("editor_col_name",e)}</option>
              <option value="area">${_("editor_col_area",e)}</option>
              <option value="type">${_("editor_col_type",e)}</option>
              <option value="last_replaced">${_("editor_col_last_replaced",e)}</option>
              <option value="status">${_("editor_col_status",e)}</option>
            </select>
          </div>

          <div>
            <label class="label">${_("editor_sort_direction",e)}</label>
            <select
              class="input-select"
              .value=${this._config.sort_direction??"asc"}
              @change=${i=>this._valueChanged(i,"sort_direction")}
            >
              <option value="asc">Ascending (0% -> 100% / A -> Z)</option>
              <option value="desc">Descending (100% -> 0% / Z -> A)</option>
            </select>
          </div>
        </div>

        <!-- Row Limits & Pagination -->
        <div class="config-row two-col">
          <div>
            <label class="label">${_("editor_initial_rows",e)}</label>
            <input
              type="number"
              min="1"
              class="input-text"
              .value=${typeof this._config.initial_rows=="number"?String(this._config.initial_rows):""}
              placeholder="All"
              @input=${i=>this._valueChanged(i,"initial_rows")}
              @change=${i=>this._valueChanged(i,"initial_rows")}
            />
          </div>

          <div>
            <label class="label">${_("editor_step_rows",e)}</label>
            <input
              type="number"
              min="1"
              class="input-text"
              .value=${typeof this._config.step_rows=="number"?String(this._config.step_rows):""}
              placeholder="Same as initial"
              @input=${i=>this._valueChanged(i,"step_rows")}
              @change=${i=>this._valueChanged(i,"step_rows")}
            />
          </div>
        </div>

        <!-- Filters & Display Options -->
        <div class="section-title">${_("editor_show_filters",e)} & Options</div>

        <div class="toggle-grid">
          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.show_header??!0}
              @change=${i=>this._valueChanged(i,"show_header")}
            />
            <span>${_("editor_show_header",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.show_summary??!0}
              @change=${i=>this._valueChanged(i,"show_summary")}
            />
            <span>${_("editor_show_summary",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.show_search??!0}
              @change=${i=>this._valueChanged(i,"show_search")}
            />
            <span>${_("editor_show_search",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.show_filters??!0}
              @change=${i=>this._valueChanged(i,"show_filters")}
            />
            <span>${_("editor_show_filters",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.compact??!1}
              @change=${i=>this._valueChanged(i,"compact")}
            />
            <span>${_("editor_compact",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.confirm_replace??!0}
              @change=${i=>this._valueChanged(i,"confirm_replace")}
            />
            <span>${_("editor_confirm_replace",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.filter_low_only??!1}
              @change=${i=>this._valueChanged(i,"filter_low_only")}
            />
            <span>${_("editor_filter_low_only",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.hide_unavailable??!1}
              @change=${i=>this._valueChanged(i,"hide_unavailable")}
            />
            <span>${_("editor_hide_unavailable",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.unavailable_first??!1}
              @change=${i=>this._valueChanged(i,"unavailable_first")}
            />
            <span>${_("editor_unavailable_first",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.battery_plus_only??!1}
              @change=${i=>this._valueChanged(i,"battery_plus_only")}
            />
            <span>${_("editor_battery_plus_only",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.show_area??!0}
              @change=${i=>this._valueChanged(i,"show_area")}
            />
            <span>${_("editor_show_area",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${this._config.always_show_area??!1}
              @change=${i=>this._valueChanged(i,"always_show_area")}
            />
            <span>${_("editor_always_show_area",e)}</span>
          </label>
        </div>

        <!-- Visible Columns -->
        <div class="section-title">${_("editor_columns",e)}</div>

        <div class="toggle-grid">
          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.name}
              @change=${i=>this._valueChanged(i,"name",!0)}
            />
            <span>${_("editor_col_name",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.battery}
              @change=${i=>this._valueChanged(i,"battery",!0)}
            />
            <span>${_("editor_col_battery",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.type}
              @change=${i=>this._valueChanged(i,"type",!0)}
            />
            <span>${_("editor_col_type",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.last_replaced}
              @change=${i=>this._valueChanged(i,"last_replaced",!0)}
            />
            <span>${_("editor_col_last_replaced",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.status}
              @change=${i=>this._valueChanged(i,"status",!0)}
            />
            <span>${_("editor_col_status",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.area}
              @change=${i=>this._valueChanged(i,"area",!0)}
            />
            <span>${_("editor_col_area",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.actions}
              @change=${i=>this._valueChanged(i,"actions",!0)}
            />
            <span>${_("editor_col_actions",e)}</span>
          </label>

          <label class="toggle-label">
            <input
              type="checkbox"
              .checked=${t.note}
              @change=${i=>this._valueChanged(i,"note",!0)}
            />
            <span>${_("editor_col_note",e)}</span>
          </label>
        </div>
      </div>
    `}static{this.styles=Ce`
    .card-config {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 8px 0;
      color: var(--primary-text-color);
    }

    .config-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .config-row.two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .section-title {
      font-weight: 600;
      font-size: 0.95rem;
      margin-top: 8px;
      padding-bottom: 4px;
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.2));
      color: var(--primary-text-color);
    }

    .label {
      font-size: 0.825rem;
      font-weight: 500;
      color: var(--secondary-text-color);
    }

    .input-text,
    .input-select {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font-size: 0.875rem;
      outline: none;
    }

    .input-text:focus,
    .input-select:focus {
      border-color: var(--primary-color);
    }

    .toggle-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 10px;
    }

    .toggle-label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.85rem;
      cursor: pointer;
      user-select: none;
    }

    .toggle-label input[type='checkbox'] {
      cursor: pointer;
      accent-color: var(--primary-color);
      width: 16px;
      height: 16px;
    }
  `}};ee([$e({attribute:!1})],xe.prototype,"hass",2),ee([oe()],xe.prototype,"_config",2);customElements.get("battery-notes-card-editor")||customElements.define("battery-notes-card-editor",xe);var se=class extends ne{constructor(){super(...arguments);this._searchQuery="";this._activeFilter="all";this._sortBy="battery";this._sortDirection="asc";this._recentlyReplaced=new Set;this._displayedRows=0;this._registriesLoaded=!1;this._registries={}}static async getConfigElement(){return document.createElement("battery-notes-card-editor")}static getStubConfig(){return{type:"custom:battery-notes-card",title:"Battery Notes",icon:"mdi:battery-heart-variant",sort_by:"battery",sort_direction:"asc",show_header:!0,show_summary:!0,show_search:!0,show_filters:!0,compact:!1,confirm_replace:!0,columns:{name:!0,area:!1,battery:!0,type:!0,last_replaced:!0,status:!0,note:!1,actions:!0}}}setConfig(t){if(!t)throw new Error("Invalid configuration");let i=Ke(t);this._config={title:"Battery Notes",icon:"mdi:battery-heart-variant",show_header:!0,show_summary:!0,show_search:!0,show_filters:!0,compact:!1,confirm_replace:!0,sort_by:"battery",sort_direction:"asc",...i,columns:{name:!0,area:!1,battery:!0,type:!0,last_replaced:!0,status:!0,note:!1,actions:!0,...i.columns||{}}},this._config.sort_by&&(this._sortBy=this._config.sort_by),this._config.sort_direction&&(this._sortDirection=this._config.sort_direction),this._config.filter_low_only&&(this._activeFilter="low"),this._config.initial_rows&&this._config.initial_rows>0?this._displayedRows=this._config.initial_rows:this._displayedRows=0}getCardSize(){return 6}static{this.styles=Ht}connectedCallback(){super.connectedCallback(),this._fetchRegistries()}updated(t){super.updated(t),t.has("hass")&&!this._registriesLoaded&&this._fetchRegistries()}async _fetchRegistries(){if(!(this._registriesLoaded||!this.hass?.connection)){this._registriesLoaded=!0;try{let[t,i,a]=await Promise.all([this.hass.connection.sendMessagePromise({type:"config/entity_registry/list"}).catch(()=>[]),this.hass.connection.sendMessagePromise({type:"config/device_registry/list"}).catch(()=>[]),this.hass.connection.sendMessagePromise({type:"config/area_registry/list"}).catch(()=>[])]);this._registries={entities:t?.length?new Map(t.map(n=>[n.entity_id,n])):void 0,devices:i?.length?new Map(i.map(n=>[n.id,n])):void 0,areas:a?.length?new Map(a.map(n=>[n.area_id,n])):void 0},this.requestUpdate()}catch{}}}_getBatteryDevices(){return jt(this.hass,this._config,this._registries)}_formatRelativeTime(t,i){if(!t)return _("time_never",i);let n=new Date().getTime()-t.getTime();if(n<0)return _("time_today",i);let s=Math.floor(n/(1e3*60*60*24));return s===0?_("time_today",i):s===1?_("time_yesterday",i):s<14?_("time_days_ago",i,{n:s}):s<60?_("time_weeks_ago",i,{n:Math.floor(s/7)}):s<365?_("time_months_ago",i,{n:Math.floor(s/30)}):_("time_years_ago",i,{n:Math.floor(s/365)})}_getBatteryIcon(t){return t===null||isNaN(t)?"mdi:battery-unknown":t<=5?"mdi:battery-alert":t<=15?"mdi:battery-10":t<=25?"mdi:battery-20":t<=35?"mdi:battery-30":t<=45?"mdi:battery-40":t<=55?"mdi:battery-50":t<=65?"mdi:battery-60":t<=75?"mdi:battery-70":t<=85?"mdi:battery-80":t<=95?"mdi:battery-90":"mdi:battery"}_getLevelClass(t){return t===null||isNaN(t)?"unknown":t<=15?"critical":t<=25?"warning":t<=50?"medium":"good"}_handleSort(t){this._sortBy===t?this._sortDirection=this._sortDirection==="asc"?"desc":"asc":(this._sortBy=t,this._sortDirection="asc")}_handleOpenEntity(t){let i=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});this.dispatchEvent(i)}async _handleReplaceBattery(t){let i=this.hass?.language||"en";if(this._config.confirm_replace){let a=_("confirm_replace_msg",i,{name:t.name});if(!window.confirm(a))return}try{if(t.buttonEntityId&&this.hass.states[t.buttonEntityId])await this.hass.callService("button","press",{entity_id:t.buttonEntityId});else{let a={};t.sourceEntityId?a.source_entity_id=t.sourceEntityId:t.deviceId?a.device_id=t.deviceId:a.source_entity_id=t.entityId,await this.hass.callService("battery_notes","set_battery_replaced",a)}this._recentlyReplaced=new Set(this._recentlyReplaced).add(t.id),this.requestUpdate(),setTimeout(()=>{this._recentlyReplaced.delete(t.id),this._recentlyReplaced=new Set(this._recentlyReplaced),this.requestUpdate()},3e3)}catch(a){console.error("Failed to mark battery as replaced:",a),alert(`Error replacing battery: ${a instanceof Error?a.message:String(a)}`)}}_handleShowMore(t){let i=this._config.initial_rows&&this._config.initial_rows>0?this._config.initial_rows:10,a=this._displayedRows>0?this._displayedRows:i;this._displayedRows=a+t}_handleShowLess(){this._displayedRows=this._config.initial_rows&&this._config.initial_rows>0?this._config.initial_rows:0}_handleShowAll(t){this._displayedRows=t}render(){if(!this.hass)return k``;let t=this.hass.language||"en",i=this._getBatteryDevices(),a=i;this._config.battery_plus_only&&(a=a.filter($=>$.hasPlusSensor));let n=a.length,s=a.filter($=>$.isLow||$.isUnavailable).length,m=n-s,f=i.filter($=>{if(this._config.hide_unavailable&&$.isUnavailable||this._config.battery_plus_only&&!$.hasPlusSensor||this._activeFilter==="low"&&!$.isLow&&!$.isUnavailable||this._activeFilter==="critical"&&!$.isUnavailable&&($.batteryLevel===null||$.batteryLevel>10))return!1;if(this._searchQuery.trim()){let Z=this._searchQuery.toLowerCase(),re=$.name.toLowerCase().includes(Z),ge=$.batteryTypeAndQuantity.toLowerCase().includes(Z),ze=$.note?.toLowerCase().includes(Z)||!1,De=$.area?.toLowerCase().includes(Z)||!1;if(!re&&!ge&&!ze&&!De)return!1}return!0});f=Ut(f,this._sortBy,this._sortDirection,!!this._config.unavailable_first);let p=f.length,B=Ot(p,this._displayedRows,this._config.initial_rows,this._config.step_rows,this._config.max_rows),A=f.slice(0,B.effectiveLimit),I={name:!0,area:!1,battery:!0,type:!0,last_replaced:!0,status:!0,note:!1,actions:!0,...this._config.columns||{}},U=!!this._config.compact;return k`
      <ha-card class="${U?"compact":""}">
        <div class="card-container">
          <!-- Card Header -->
          ${this._config.show_header!==!1?k`
                <div class="card-header">
                  <div class="header-title-container">
                    <ha-icon
                      class="header-icon"
                      icon="${this._config.icon||"mdi:battery-heart-variant"}"
                    ></ha-icon>
                    <span>${this._config.title||_("card_title",t)}</span>
                  </div>

                  ${this._config.show_summary!==!1?k`
                        <div class="summary-chips">
                          <span class="chip total">
                            ${_("summary_total",t)}: ${n}
                          </span>
                          ${s>0?k`
                                <span class="chip low">
                                  ${_("summary_low",t)}: ${s}
                                </span>
                              `:""}
                          <span class="chip ok">
                            ${_("summary_ok",t)}: ${m}
                          </span>
                        </div>
                      `:""}
                </div>
              `:""}

          <!-- Controls: Search bar & Quick Filters -->
          ${this._config.show_search!==!1||this._config.show_filters!==!1?k`
                <div class="controls-row">
                  ${this._config.show_search!==!1?k`
                        <div class="search-wrapper">
                          <ha-icon class="search-icon-left" icon="mdi:magnify"></ha-icon>
                          <input
                            type="text"
                            class="search-input"
                            .value=${this._searchQuery}
                            placeholder=${_("search_placeholder",t)}
                            @input=${$=>{this._searchQuery=$.target.value,this._config.initial_rows&&this._config.initial_rows>0&&(this._displayedRows=this._config.initial_rows)}}
                          />
                          ${this._searchQuery?k`
                                <button
                                  class="search-clear-btn"
                                  @click=${()=>{this._searchQuery="",this._config.initial_rows&&this._config.initial_rows>0&&(this._displayedRows=this._config.initial_rows)}}
                                >
                                  <ha-icon icon="mdi:close-circle"></ha-icon>
                                </button>
                              `:""}
                        </div>
                      `:""}
                  ${this._config.show_filters!==!1?k`
                        <div class="filter-pills">
                          <button
                            class="filter-btn ${this._activeFilter==="all"?"active":""}"
                            @click=${()=>{this._activeFilter="all",this._config.initial_rows&&this._config.initial_rows>0&&(this._displayedRows=this._config.initial_rows)}}
                          >
                            ${_("filter_all",t)}
                          </button>
                          <button
                            class="filter-btn ${this._activeFilter==="low"?"active":""}"
                            @click=${()=>{this._activeFilter="low",this._config.initial_rows&&this._config.initial_rows>0&&(this._displayedRows=this._config.initial_rows)}}
                          >
                            ${_("filter_low",t)} ${s>0?`(${s})`:""}
                          </button>
                          <button
                            class="filter-btn ${this._activeFilter==="critical"?"active":""}"
                            @click=${()=>{this._activeFilter="critical",this._config.initial_rows&&this._config.initial_rows>0&&(this._displayedRows=this._config.initial_rows)}}
                          >
                            ${_("filter_critical",t)}
                          </button>
                        </div>
                      `:""}
                </div>
              `:""}

          <!-- Table Content -->
          ${A.length>0?k`
                <div class="table-wrapper">
                  <table class="battery-table">
                    <thead>
                      <tr>
                        ${I.name?k`
                              <th
                                class="col-name-th sortable"
                                @click=${()=>this._handleSort("name")}
                              >
                                <div class="th-content">
                                  <span>${_("col_name",t)}</span>
                                  ${this._sortBy==="name"?k`<ha-icon
                                        class="sort-icon"
                                        icon="${this._sortDirection==="asc"?"mdi:arrow-up":"mdi:arrow-down"}"
                                      ></ha-icon>`:""}
                                </div>
                              </th>
                            `:""}
                        ${I.area?k`
                              <th
                                class="col-area-th sortable"
                                @click=${()=>this._handleSort("area")}
                              >
                                <div class="th-content">
                                  <span>${_("col_area",t)}</span>
                                  ${this._sortBy==="area"?k`<ha-icon
                                        class="sort-icon"
                                        icon="${this._sortDirection==="asc"?"mdi:arrow-up":"mdi:arrow-down"}"
                                      ></ha-icon>`:""}
                                </div>
                              </th>
                            `:""}
                        ${I.battery?k`
                              <th
                                class="col-battery-th sortable"
                                @click=${()=>this._handleSort("battery")}>
                                <div class="th-content">
                                  <span>${_("col_battery",t)}</span>
                                  ${this._sortBy==="battery"?k`<ha-icon
                                        class="sort-icon"
                                        icon="${this._sortDirection==="asc"?"mdi:arrow-up":"mdi:arrow-down"}"
                                      ></ha-icon>`:""}
                                </div>
                              </th>
                            `:""}
                        ${I.type?k`
                              <th
                                class="col-type-th sortable"
                                @click=${()=>this._handleSort("type")}
                              >
                                <div class="th-content">
                                  <span>${_("col_type",t)}</span>
                                  ${this._sortBy==="type"?k`<ha-icon
                                        class="sort-icon"
                                        icon="${this._sortDirection==="asc"?"mdi:arrow-up":"mdi:arrow-down"}"
                                      ></ha-icon>`:""}
                                </div>
                              </th>
                            `:""}
                        ${I.last_replaced?k`
                              <th
                                class="col-last-replaced-th sortable"
                                @click=${()=>this._handleSort("last_replaced")}
                              >
                                <div class="th-content">
                                  <span>${_("col_last_replaced",t)}</span>
                                  ${this._sortBy==="last_replaced"?k`<ha-icon
                                        class="sort-icon"
                                        icon="${this._sortDirection==="asc"?"mdi:arrow-up":"mdi:arrow-down"}"
                                      ></ha-icon>`:""}
                                </div>
                              </th>
                            `:""}
                        ${I.status?k`
                              <th
                                class="col-status-th sortable"
                                @click=${()=>this._handleSort("status")}
                              >
                                <div class="th-content">
                                  <span>${_("col_status",t)}</span>
                                  ${this._sortBy==="status"?k`<ha-icon
                                        class="sort-icon"
                                        icon="${this._sortDirection==="asc"?"mdi:arrow-up":"mdi:arrow-down"}"
                                      ></ha-icon>`:""}
                                </div>
                              </th>
                            `:""}
                        ${I.note?k`<th class="col-note-th">${_("col_note",t)}</th>`:""}
                        ${I.actions?k`<th class="col-actions-th">${_("col_actions",t)}</th>`:""}
                      </tr>
                    </thead>
                    <tbody>
                      ${A.map($=>{let Z=this._getLevelClass($.batteryLevel),re=this._recentlyReplaced.has($.id);return k`
                          <tr class="${$.isLow?"row-low":""}">
                            <!-- Name -->
                            ${I.name?k`
                                  <td class="col-name-td">
                                    <div class="device-cell">
                                      <button
                                        class="device-name-btn"
                                        @click=${()=>this._handleOpenEntity($.entityId)}
                                        title="${$.name}"
                                      >
                                        ${$.name}
                                      </button>
                                      ${!I.area&&this._config.show_area!==!1&&$.area&&(this._config.always_show_area||!$.name.toLowerCase().includes($.area.toLowerCase()))?k`<span class="device-subtext"><ha-icon icon="mdi:map-marker-outline" style="--mdc-icon-size: 12px; margin-right: 2px;"></ha-icon>${$.area}</span>`:""}
                                      ${$.note&&!I.note?k`<span class="device-subtext">${$.note}</span>`:""}
                                    </div>
                                  </td>
                                `:""}

                            <!-- Area -->
                            ${I.area?k`
                                  <td class="col-area-td">
                                    ${$.area?k`
                                          <span class="area-badge">
                                            <ha-icon icon="mdi:map-marker-outline"></ha-icon>
                                            ${$.area}
                                          </span>
                                        `:k`<span class="text-muted">-</span>`}
                                  </td>
                                `:""}

                            <!-- Battery Level -->
                            ${I.battery?k`
                                  <td class="col-battery-td">
                                    <div class="battery-level-cell">
                                      <ha-icon
                                        class="battery-icon level-${Z}"
                                        icon="${this._getBatteryIcon($.batteryLevel)}"
                                      ></ha-icon>
                                      <div class="battery-bar-container">
                                        <div
                                          class="battery-bar-fill bar-${Z}"
                                          style="width: ${Math.min(Math.max($.batteryLevel??0,0),100)}%;"
                                        ></div>
                                      </div>
                                      <span class="battery-percent-text level-${Z}">
                                        ${$.batteryLevel!==null?`${Math.round($.batteryLevel)}%`:"-"}
                                      </span>
                                    </div>
                                  </td>
                                `:""}

                            <!-- Battery Type -->
                            ${I.type?k`
                                  <td class="col-type-td">
                                    <span class="type-badge">
                                      <ha-icon icon="mdi:battery-charging-outline"></ha-icon>
                                      ${$.batteryTypeAndQuantity}
                                    </span>
                                  </td>
                                `:""}

                            <!-- Last Replaced -->
                            ${I.last_replaced?k`
                                  <td class="col-last-replaced-td">
                                    <div
                                      class="last-replaced-cell"
                                      title="${$.lastReplaced?.toLocaleString()||$.lastReplacedStr||""}"
                                    >
                                      <ha-icon icon="mdi:calendar-clock"></ha-icon>
                                      <span>${this._formatRelativeTime($.lastReplaced,t)}</span>
                                    </div>
                                  </td>
                                `:""}

                            <!-- Status -->
                            ${I.status?k`
                                  <td class="col-status-td">
                                    ${$.isUnavailable?k`<span class="status-badge unavailable"
                                          >${_("status_unavailable",t)}</span
                                        >`:$.isLow?k`<span class="status-badge low"
                                          >${_("status_low",t)}</span
                                        >`:k`<span class="status-badge ok"
                                          >${_("status_ok",t)}</span
                                        >`}
                                  </td>
                                `:""}

                            <!-- Note -->
                            ${I.note?k`
                                  <td class="col-note-td">
                                    <span class="note-text" title="${$.note||""}"
                                      >${$.note||"-"}</span
                                    >
                                  </td>
                                `:""}

                            <!-- Action -->
                            ${I.actions?k`
                                  <td class="col-actions-td">
                                    <button
                                      class="action-btn ${re?"success":""}"
                                      @click=${()=>this._handleReplaceBattery($)}
                                      title="${_("action_mark_replaced",t)}"
                                    >
                                      <ha-icon
                                        icon="${re?"mdi:check-bold":"mdi:battery-sync"}"
                                      ></ha-icon>
                                      <span
                                        >${re?_("action_replaced",t):_("action_mark_replaced",t)}</span
                                      >
                                    </button>
                                  </td>
                                `:""}
                          </tr>
                        `})}
                    </tbody>
                  </table>
                </div>

                ${B.canShowMore||B.canShowLess?k`
                      <div class="pagination-container">
                        ${B.canShowMore?k`
                              <button
                                class="pagination-btn primary"
                                @click=${()=>this._handleShowMore(B.nextStep)}
                              >
                                <ha-icon icon="mdi:chevron-down"></ha-icon>
                                <span>
                                  ${_("show_more_remaining",t,{count:B.nextStep,remaining:B.remainingCount})}
                                </span>
                              </button>
                            `:""}
                        ${B.canShowMore&&B.remainingCount>B.nextStep?k`
                              <button
                                class="pagination-btn secondary"
                                @click=${()=>this._handleShowAll(p)}
                              >
                                <ha-icon icon="mdi:unfold-more-horizontal"></ha-icon>
                                <span>
                                  ${_("show_all",t,{count:p})}
                                </span>
                              </button>
                            `:""}
                        ${B.canShowLess?k`
                              <button
                                class="pagination-btn secondary"
                                @click=${this._handleShowLess}
                              >
                                <ha-icon icon="mdi:chevron-up"></ha-icon>
                                <span>${_("show_less",t)}</span>
                              </button>
                            `:""}
                      </div>
                    `:""}
              `:k`
                <div class="empty-state">
                  <ha-icon icon="mdi:battery-check"></ha-icon>
                  <span>
                    ${i.length===0?_("no_devices",t):_("no_results",t)}
                  </span>
                </div>
              `}
        </div>
      </ha-card>
    `}};ee([$e({attribute:!1})],se.prototype,"hass",2),ee([oe()],se.prototype,"_config",2),ee([oe()],se.prototype,"_searchQuery",2),ee([oe()],se.prototype,"_activeFilter",2),ee([oe()],se.prototype,"_sortBy",2),ee([oe()],se.prototype,"_sortDirection",2),ee([oe()],se.prototype,"_recentlyReplaced",2),ee([oe()],se.prototype,"_displayedRows",2);customElements.get("battery-notes-card")||customElements.define("battery-notes-card",se);window.customCards=window.customCards||[];window.customCards.push({type:"battery-notes-card",name:"Battery Notes Card",description:"A customizable Lovelace table card for Home Assistant Battery Notes integration.",preview:!0,documentationURL:"https://github.com/vitals5/battery-notes-card"});})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
//# sourceMappingURL=battery-notes-card.js.map
