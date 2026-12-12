(()=>{var Li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Eu=0,dc=1,Au=2;var wh=1,Cu=2,Bn=3,ri=0,Gt=1,un=2,Cn=0,ns=1,At=2,fc=3,pc=4,Ru=5,bi=100,Iu=101,Pu=102,Lu=103,Du=104,ku=200,Nu=201,Uu=202,Fu=203,oo=204,lo=205,Ou=206,Bu=207,zu=208,Hu=209,Vu=210,Gu=211,Wu=212,Xu=213,$u=214,co=0,ho=1,uo=2,as=3,fo=4,po=5,mo=6,go=7,Mh=0,qu=1,Yu=2,si=0,Pl=1,Ll=2,Dl=3,Ys=4,Zu=5,kl=6,Nl=7;var Sh=300,os=301,ls=302,yo=303,vo=304,ra=306,_o=1e3,Si=1001,xo=1002,rn=1003,ju=1004;var Ks=1005;var En=1006,Ra=1007;var Ti=1008;var Vn=1009,Th=1010,Eh=1011,Hs=1012,Ul=1013,Ei=1014,An=1015,wn=1016,Fl=1017,Ol=1018,cs=1020,Ah=35902,Ch=1021,Rh=1022,yn=1023,Ih=1024,Ph=1025,is=1026,hs=1027,Bl=1028,zl=1029,Lh=1030,Hl=1031;var Vl=1033,Er=33776,Ar=33777,Cr=33778,Rr=33779,bo=35840,wo=35841,Mo=35842,So=35843,To=36196,Eo=37492,Ao=37496,Co=37808,Ro=37809,Io=37810,Po=37811,Lo=37812,Do=37813,ko=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,Ho=37821,Ir=36492,Vo=36494,Go=36495,Dh=36283,Wo=36284,Xo=36285,$o=36286;var Pr=2300,qo=2301,Ia=2302,mc=2400,gc=2401,yc=2402;var Ju=3200,Ku=3201;var Qu=0,ed=1,ii="",hn="srgb",_s="srgb-linear",aa="linear",ht="srgb";var Bi=7680;var vc=519,td=512,nd=513,id=514,kh=515,sd=516,rd=517,ad=518,od=519,_c=35044;var xc="300 es",zn=2e3,Lr=2001,Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bc=1234567,Us=Math.PI/180,Vs=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function Gl(i,e){return(i%e+e)%e}function ld(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cd(i,e,t){return i!==e?(t-i)/(e-i):0}function Fs(i,e,t){return(1-t)*i+t*e}function hd(i,e,t,n){return Fs(i,e,1-Math.exp(-t*n))}function ud(i,e=1){return e-Math.abs(Gl(i,e*2)-e)}function dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function fd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function pd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function md(i,e){return i+Math.random()*(e-i)}function gd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(bc=i);let e=bc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vd(i){return i*Us}function _d(i){return i*Vs}function xd(i){return(i&i-1)===0&&i!==0}function bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Md(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),p=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*p,o*c);break;case"YZY":i.set(l*p,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*p,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function es(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:Us,RAD2DEG:Vs,generateUUID:xs,clamp:Ft,euclideanModulo:Gl,mapLinear:ld,inverseLerp:cd,lerp:Fs,damp:hd,pingpong:ud,smoothstep:dd,smootherstep:fd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:yd,degToRad:vd,radToDeg:_d,isPowerOfTwo:xd,ceilPowerOfTwo:bd,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Md,normalize:$t,denormalize:es},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],m=n[8],y=s[0],g=s[3],f=s[6],x=s[1],_=s[4],v=s[7],I=s[2],T=s[5],C=s[8];return r[0]=a*y+o*x+l*I,r[3]=a*g+o*_+l*T,r[6]=a*f+o*v+l*C,r[1]=c*y+h*x+u*I,r[4]=c*g+h*_+u*T,r[7]=c*f+h*v+u*C,r[2]=p*y+d*x+m*I,r[5]=p*g+d*_+m*T,r[8]=p*f+d*v+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,p=o*l-h*r,d=c*r-a*l,m=t*u+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=p*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new $e;function Nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){let i=Dr("canvas");return i.style.display="block",i}var wc={};function ks(i){i in wc||(wc[i]=!0,console.warn(i))}function Td(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ed(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ad(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var et={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ht&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ht&&(i.r=ss(i.r),i.g=ss(i.g),i.b=ss(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mc=[.64,.33,.3,.6,.15,.06],Sc=[.2126,.7152,.0722],Tc=[.3127,.329],Ec=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[_s]:{primaries:Mc,whitePoint:Tc,transfer:aa,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:Sc,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:Mc,whitePoint:Tc,transfer:ht,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:Sc,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var zi,Yo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zi===void 0&&(zi=Dr("canvas")),zi.width=e.width,zi.height=e.height;let n=zi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cd=0,kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(La(s[a].image)):r.push(La(s[a]))}else r=La(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rd=0,an=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=En,a=Ti,o=yn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=xs(),this.name="",this.source=new kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _o:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _o:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Sh;an.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,I=(f+1)/2,T=(h+p)/4,C=(u+y)/4,R=(m+g)/4;return _>v&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=C/n):v>I?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=R/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(p-h)*(p-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-y)/x,this.z=(p-h)/x,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Gn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new kr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends Zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],d=r[a+1],m=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=p,e[t+1]=d,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==p||c!==d||h!==m){let g=1-o,f=l*p+c*d+h*m+u*y,x=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let I=Math.sqrt(_),T=Math.atan2(I,f*x);g=Math.sin(g*T)/I,o=Math.sin(o*T)/I}let v=o*x;if(l=l*g+p*v,c=c*g+d*v,h=h*g+m*v,u=u*g+y*v,g===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*d-c*p,e[t+1]=l*m+h*p+c*u-o*d,e[t+2]=c*m+h*d+o*p-l*u,e[t+3]=h*m-o*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+o+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new P,Cc=new vn,Wn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),er.subVectors(this.max,As),Hi.subVectors(e.a,As),Vi.subVectors(e.b,As),Gi.subVectors(e.c,As),Jn.subVectors(Vi,Hi),Kn.subVectors(Gi,Vi),pi.subVectors(Hi,Gi);let t=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-pi.z,pi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,pi.z,0,-pi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-pi.y,pi.x,0];return!ka(t,Hi,Vi,Gi,er)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,Hi,Vi,Gi,er))?!1:(tr.crossVectors(Jn,Kn),t=[tr.x,tr.y,tr.z],ka(t,Hi,Vi,Gi,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,Qs=new Wn,Hi=new P,Vi=new P,Gi=new P,Jn=new P,Kn=new P,pi=new P,As=new P,er=new P,tr=new P,mi=new P;function ka(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mi.fromArray(i,r);let o=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Id=new Wn,Cs=new P,Na=new P,Xn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(Na)),this.expandByPoint(Cs.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new P,Ua=new P,nr=new P,Qn=new P,Fa=new P,ir=new P,Oa=new P,Ai=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ua.copy(e).add(t).multiplyScalar(.5),nr.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(Ua);let r=e.distanceTo(t)*.5,a=-this.direction.dot(nr),o=Qn.dot(this.direction),l=-Qn.dot(nr),c=Qn.lengthSq(),h=Math.abs(1-a*a),u,p,d,m;if(h>0)if(u=a*l-o,p=a*o-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let y=1/h;u*=y,p*=y,d=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(nr,p),d}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(o=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){Fa.subVectors(t,e),ir.subVectors(n,e),Oa.crossVectors(Fa,ir);let a=this.direction.dot(Oa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);let l=o*this.direction.dot(ir.crossVectors(Qn,ir));if(l<0)return null;let c=o*this.direction.dot(Fa.cross(Qn));if(c<0||l+c>a)return null;let h=-o*Qn.dot(Oa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,p,d,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,p,d,m,y,g)}set(e,t,n,s,r,a,o,l,c,h,u,p,d,m,y,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=m,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Wi.setFromMatrixColumn(e,0).length(),r=1/Wi.setFromMatrixColumn(e,1).length(),a=1/Wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=p-y*c,t[9]=-o*l,t[2]=y-p*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,m=c*h,y=c*u;t[0]=p+y*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,m=c*h,y=c*u;t[0]=p-y*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=y-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=p*c+y,t[1]=l*u,t[5]=y*c+p,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-p*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=p-y*u}else if(e.order==="XZY"){let p=a*l,d=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+y,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=y*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Ld)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ei.crossVectors(n,tn),ei.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ei.crossVectors(n,tn)),ei.normalize(),sr.crossVectors(tn,ei),s[0]=ei.x,s[4]=sr.x,s[8]=tn.x,s[1]=ei.y,s[5]=sr.y,s[9]=tn.y,s[2]=ei.z,s[6]=sr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],m=n[2],y=n[6],g=n[10],f=n[14],x=n[3],_=n[7],v=n[11],I=n[15],T=s[0],C=s[4],R=s[8],M=s[12],b=s[1],D=s[5],X=s[9],E=s[13],L=s[2],G=s[6],O=s[10],ee=s[14],B=s[3],ae=s[7],J=s[11],le=s[15];return r[0]=a*T+o*b+l*L+c*B,r[4]=a*C+o*D+l*G+c*ae,r[8]=a*R+o*X+l*O+c*J,r[12]=a*M+o*E+l*ee+c*le,r[1]=h*T+u*b+p*L+d*B,r[5]=h*C+u*D+p*G+d*ae,r[9]=h*R+u*X+p*O+d*J,r[13]=h*M+u*E+p*ee+d*le,r[2]=m*T+y*b+g*L+f*B,r[6]=m*C+y*D+g*G+f*ae,r[10]=m*R+y*X+g*O+f*J,r[14]=m*M+y*E+g*ee+f*le,r[3]=x*T+_*b+v*L+I*B,r[7]=x*C+_*D+v*G+I*ae,r[11]=x*R+_*X+v*O+I*J,r[15]=x*M+_*E+v*ee+I*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],m=e[3],y=e[7],g=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*d-n*l*d)+y*(+t*l*d-t*c*p+r*a*p-s*a*d+s*c*h-r*l*h)+g*(+t*c*u-t*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],m=e[12],y=e[13],g=e[14],f=e[15],x=u*g*c-y*p*c+y*l*d-o*g*d-u*l*f+o*p*f,_=m*p*c-h*g*c-m*l*d+a*g*d+h*l*f-a*p*f,v=h*y*c-m*u*c+m*o*d-a*y*d-h*o*f+a*u*f,I=m*u*l-h*y*l-m*o*p+a*y*p+h*o*g-a*u*g,T=t*x+n*_+s*v+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=x*C,e[1]=(y*p*r-u*g*r-y*s*d+n*g*d+u*s*f-n*p*f)*C,e[2]=(o*g*r-y*l*r+y*s*c-n*g*c-o*s*f+n*l*f)*C,e[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*d-n*l*d)*C,e[4]=_*C,e[5]=(h*g*r-m*p*r+m*s*d-t*g*d-h*s*f+t*p*f)*C,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*f-t*l*f)*C,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*d+t*l*d)*C,e[8]=v*C,e[9]=(m*u*r-h*y*r-m*n*d+t*y*d+h*n*f-t*u*f)*C,e[10]=(a*y*r-m*o*r+m*n*c-t*y*c-a*n*f+t*o*f)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*d-t*o*d)*C,e[12]=I*C,e[13]=(h*y*s-m*u*s+m*n*p-t*y*p-h*n*g+t*u*g)*C,e[14]=(m*o*s-a*y*s-m*n*l+t*y*l+a*n*g-t*o*g)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*p+t*o*p)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,p=r*c,d=r*h,m=r*u,y=a*h,g=a*u,f=o*u,x=l*c,_=l*h,v=l*u,I=n.x,T=n.y,C=n.z;return s[0]=(1-(y+f))*I,s[1]=(d+v)*I,s[2]=(m-_)*I,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(p+f))*T,s[6]=(g+x)*T,s[7]=0,s[8]=(m+_)*C,s[9]=(g-x)*C,s[10]=(1-(p+y))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Wi.set(s[0],s[1],s[2]).length(),a=Wi.set(s[4],s[5],s[6]).length(),o=Wi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let c=1/r,h=1/a,u=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=zn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),d,m;if(o===zn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Lr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),p=(t+e)*c,d=(n+s)*h,m,y;if(o===zn)m=(a+r)*u,y=-2*u;else if(o===Lr)m=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wi=new P,pn=new pt,Pd=new P(0,0,0),Ld=new P(1,1,1),ei=new P,sr=new P,tn=new P,Rc=new pt,Ic=new vn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dd=0,Pc=new P,Xi=new vn,Un=new pt,rr=new P,Rs=new P,kd=new P,Nd=new vn,Lc=new P(1,0,0),Dc=new P(0,1,0),kc=new P(0,0,1),Nc={type:"added"},Ud={type:"removed"},$i={type:"childadded",child:null},Ba={type:"childremoved",child:null},Bt=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new $n,n=new vn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new $e}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Dc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Pc.copy(e).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Dc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rr.copy(e):rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Rs,rr,this.up):Un.lookAt(rr,Rs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Un),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),p=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new P(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new P,Fn=new P,za=new P,On=new P,qi=new P,Yi=new P,Uc=new P,Ha=new P,Va=new P,Ga=new P,Wa=new St,Xa=new St,$a=new St,wi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),Fn.subVectors(n,t),za.subVectors(e,t);let a=mn.dot(mn),o=mn.dot(Fn),l=mn.dot(za),c=Fn.dot(Fn),h=Fn.dot(za),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,d=(c*l-o*h)*p,m=(a*h-o*l)*p;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wa.setScalar(0),Xa.setScalar(0),$a.setScalar(0),Wa.fromBufferAttribute(e,t),Xa.fromBufferAttribute(e,n),$a.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wa,r.x),a.addScaledVector(Xa,r.y),a.addScaledVector($a,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),Fn.subVectors(e,t),mn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),mn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Ha.subVectors(e,n);let l=qi.dot(Ha),c=Yi.dot(Ha);if(l<=0&&c<=0)return t.copy(n);Va.subVectors(e,s);let h=qi.dot(Va),u=Yi.dot(Va);if(h>=0&&u<=h)return t.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);Ga.subVectors(e,r);let d=qi.dot(Ga),m=Yi.dot(Ga);if(m>=0&&d<=m)return t.copy(r);let y=d*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Yi,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Uc.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Uc,o);let f=1/(g+y+p);return a=y*f,o=p*f,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ar={h:0,s:0,l:0};function qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Gl(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qa(a,r,e+1/3),this.g=qa(a,r,e),this.b=qa(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return et.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Ft(Vt.r*255,0,255))*65536+Math.round(Ft(Vt.g*255,0,255))*256+Math.round(Ft(Vt.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=hn){et.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(ar);let n=Fs(ti.h,ar.h,t),s=Fs(ti.s,ar.s,t),r=Fs(ti.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new He;He.NAMES=Uh;var Fd=0,ai=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=xs(),this.name="",this.blending=ns,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oo,this.blendDst=lo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oo&&(n.blendSrc=this.blendSrc),this.blendDst!==lo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xt=class extends ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new P,or=new be,Rt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=es(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=es(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=es(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_c&&(e.usage=this.usage),e}};var Fr=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=0,cn=new pt,Ya=new Bt,Zi=new P,nn=new Wn,Is=new Wn,Ut=new P,bt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nh(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Ya.lookAt(e),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(nn.min,Is.min),nn.expandByPoint(Ut),Ut.addVectors(nn.max,Is.max),nn.expandByPoint(Ut)):(nn.expandByPoint(Is.min),nn.expandByPoint(Is.max))}nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(e,c),Ut.add(Zi)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,p=new be,d=new be,m=new be,y=new P,g=new P;function f(R,M,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),o[R].add(y),o[M].add(y),o[b].add(y),l[R].add(g),l[M].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,M=x.length;R<M;++R){let b=x[R],D=b.start,X=b.count;for(let E=D,L=D+X;E<L;E+=3)f(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let _=new P,v=new P,I=new P,T=new P;function C(R){I.fromBufferAttribute(s,R),T.copy(I);let M=o[R];_.copy(M),_.sub(I.multiplyScalar(I.dot(M))).normalize(),v.crossVectors(T,M);let D=v.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,M=x.length;R<M;++R){let b=x[R],D=b.start,X=b.count;for(let E=D,L=D+X;E<L;E+=3)C(e.getX(E+0)),C(e.getX(E+1)),C(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let f=0;f<h;f++)p[m++]=c[d++]}return new Rt(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fc=new pt,gi=new Ai,lr=new Xn,Oc=new P,cr=new P,hr=new P,ur=new P,Za=new P,dr=new P,Bc=new P,fr=new P,tt=class extends Bt{constructor(e=new bt,t=new xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Za.fromBufferAttribute(u,e),a?dr.addScaledVector(Za,h):dr.addScaledVector(Za.sub(t),h))}t.add(dr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(lr.containsPoint(gi.origin)===!1&&(gi.intersectSphere(lr,Oc)===null||gi.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Fc.copy(r).invert(),gi.copy(e.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=p.length;m<y;m++){let g=p[m],f=a[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,I=_;v<I;v+=3){let T=o.getX(v),C=o.getX(v+1),R=o.getX(v+2);s=pr(this,f,e,n,c,h,u,T,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=m,f=y;g<f;g+=3){let x=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=pr(this,a,e,n,c,h,u,x,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=p.length;m<y;m++){let g=p[m],f=a[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,I=_;v<I;v+=3){let T=v,C=v+1,R=v+2;s=pr(this,f,e,n,c,h,u,T,C,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=m,f=y;g<f;g+=3){let x=g,_=g+1,v=g+2;s=pr(this,a,e,n,c,h,u,x,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bd(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ri,o),l===null)return null;fr.copy(o),fr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fr);return c<t.near||c>t.far?null:{distance:c,point:fr.clone(),object:i}}function pr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,cr),i.getVertexPosition(l,hr),i.getVertexPosition(c,ur);let h=Bd(i,e,t,n,cr,hr,ur,Bc);if(h){let u=new P;wi.getBarycoord(Bc,cr,hr,ur,u),s&&(h.uv=wi.getInterpolatedAttribute(s,o,l,c,u,new be)),r&&(h.uv1=wi.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.normal=wi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new P,materialIndex:0};wi.getNormal(cr,hr,ur,p.normal),h.face=p,h.barycoord=u}return h}var Rn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(y,g,f,x,_,v,I,T,C,R,M){let b=v/C,D=I/R,X=v/2,E=I/2,L=T/2,G=C+1,O=R+1,ee=0,B=0,ae=new P;for(let J=0;J<O;J++){let le=J*D-E;for(let re=0;re<G;re++){let Fe=re*b-X;ae[y]=Fe*x,ae[g]=le*_,ae[f]=L,c.push(ae.x,ae.y,ae.z),ae[y]=0,ae[g]=0,ae[f]=T>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(re/C),u.push(1-J/R),ee+=1}}for(let J=0;J<R;J++)for(let le=0;le<C;le++){let re=p+le+G*J,Fe=p+le+G*(J+1),j=p+(le+1)+G*(J+1),oe=p+(le+1)+G*J;l.push(re,Fe,oe),l.push(Fe,j,oe),B+=6}o.addGroup(d,B,M),d+=B,p+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function zd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var ci={clone:us,merge:qt},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tt=class extends ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=zd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Br=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new P,zc=new be,Hc=new be,Ot=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,zc,Hc),t.subVectors(Hc,zc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ji=-90,Ji=1,Jo=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ji,Ji,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ji,Ji,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ji,Ji,e,t);a.layers=this.layers,this.add(a);let o=new Ot(ji,Ji,e,t);o.layers=this.layers,this.add(o);let l=new Ot(ji,Ji,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ji,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},zr=class extends an{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:os,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ko=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Rn(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Cn});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=En),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ja=new P,Gd=new P,Wd=new $e,gn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ja.subVectors(n,t).cross(Gd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wd.getNormalMatrix(e),s=this.coplanarPoint(ja).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new Xn,mr=new P,Hr=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],d=s[8],m=s[9],y=s[10],g=s[11],f=s[12],x=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,p-c,g-d,v-f).normalize(),n[1].setComponents(l+r,p+c,g+d,v+f).normalize(),n[2].setComponents(l+a,p+h,g+m,v+x).normalize(),n[3].setComponents(l-a,p-h,g-m,v-x).normalize(),n[4].setComponents(l-o,p-u,g-y,v-_).normalize(),t===zn)n[5].setComponents(l+o,p+u,g+y,v+_).normalize();else if(t===Lr)n[5].setComponents(o,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(mr.x=s.normal.x>0?e.max.x:e.min.x,mr.y=s.normal.y>0?e.max.y:e.min.y,mr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Oh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Xd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<u.length;d++){let m=u[p],y=u[d];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++p,u[p]=y)}u.length=p+1;for(let d=0,m=u.length;d<m;d++){let y=u[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Vr=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,p=t/l,d=[],m=[],y=[],g=[];for(let f=0;f<h;f++){let x=f*p-a;for(let _=0;_<c;_++){let v=_*u-r;m.push(v,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let _=x+c*f,v=x+c*(f+1),I=x+1+c*(f+1),T=x+1+c*f;d.push(_,v,T),d.push(v,I,T)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ef=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,af=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,of=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,vf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Df=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Bf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$f=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,np=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Pp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Qp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,em=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,tm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,om=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,um=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ym=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_m=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Sm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:$d,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:jd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:Qd,batching_pars_vertex:ef,batching_vertex:tf,begin_vertex:nf,beginnormal_vertex:sf,bsdfs:rf,iridescence_fragment:af,bumpmap_pars_fragment:of,clipping_planes_fragment:lf,clipping_planes_pars_fragment:cf,clipping_planes_pars_vertex:hf,clipping_planes_vertex:uf,color_fragment:df,color_pars_fragment:ff,color_pars_vertex:pf,color_vertex:mf,common:gf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:vf,displacementmap_pars_vertex:_f,displacementmap_vertex:xf,emissivemap_fragment:bf,emissivemap_pars_fragment:wf,colorspace_fragment:Mf,colorspace_pars_fragment:Sf,envmap_fragment:Tf,envmap_common_pars_fragment:Ef,envmap_pars_fragment:Af,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:Bf,envmap_vertex:Rf,fog_vertex:If,fog_pars_vertex:Pf,fog_fragment:Lf,fog_pars_fragment:Df,gradientmap_pars_fragment:kf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Uf,lights_lambert_pars_fragment:Ff,lights_pars_begin:Of,lights_toon_fragment:zf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Vf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Wf,lights_physical_pars_fragment:Xf,lights_fragment_begin:$f,lights_fragment_maps:qf,lights_fragment_end:Yf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Jf,logdepthbuf_vertex:Kf,map_fragment:Qf,map_pars_fragment:ep,map_particle_fragment:tp,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:vp,iridescence_pars_fragment:_p,opaque_fragment:xp,packing:bp,premultiplied_alpha_fragment:wp,project_vertex:Mp,dithering_fragment:Sp,dithering_pars_fragment:Tp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Rp,shadowmap_vertex:Ip,shadowmask_pars_fragment:Pp,skinbase_vertex:Lp,skinning_pars_vertex:Dp,skinning_vertex:kp,skinnormal_vertex:Np,specularmap_fragment:Up,specularmap_pars_fragment:Fp,tonemapping_fragment:Op,tonemapping_pars_fragment:Bp,transmission_fragment:zp,transmission_pars_fragment:Hp,uv_pars_fragment:Vp,uv_pars_vertex:Gp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:$p,background_frag:qp,backgroundCube_vert:Yp,backgroundCube_frag:Zp,cube_vert:jp,cube_frag:Jp,depth_vert:Kp,depth_frag:Qp,distanceRGBA_vert:em,distanceRGBA_frag:tm,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:hm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:ym,meshtoon_vert:vm,meshtoon_frag:_m,points_vert:xm,points_frag:bm,shadow_vert:wm,shadow_frag:Mm,sprite_vert:Sm,sprite_frag:Tm},Me={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Tn={basic:{uniforms:qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:qt([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:qt([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:qt([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new He(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:qt([Me.points,Me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:qt([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:qt([Me.common,Me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:qt([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:qt([Me.sprite,Me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:qt([Me.common,Me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:qt([Me.lights,Me.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Tn.physical={uniforms:qt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var gr={r:0,b:0,g:0},vi=new $n,Em=new pt;function Am(i,e,t,n,s,r,a){let o=new He(0),l=r===!0?0:1,c,h,u=null,p=0,d=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,v=m(x);v===null?f(o,l):v&&v.isColor&&(f(v,1),_=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){let v=m(_);v&&(v.isCubeTexture||v.mapping===ra)?(h===void 0&&(h=new tt(new Rn(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:us(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(_.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(vi)),h.material.toneMapped=et.getTransfer(v.colorSpace)!==ht,(u!==v||p!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,p=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new tt(new Vr(2,2),new Tt({name:"BackgroundMaterial",uniforms:us(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=et.getTransfer(v.colorSpace)!==ht,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,_){x.getRGB(gr,Fh(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:y,addToRenderList:g}}function Cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(b,D,X,E,L){let G=!1,O=u(E,X,D);r!==O&&(r=O,c(r.object)),G=d(b,E,X,L),G&&m(b,E,X,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,v(b,D,X,E),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,D,X){let E=X.wireframe===!0,L=n[b.id];L===void 0&&(L={},n[b.id]=L);let G=L[D.id];G===void 0&&(G={},L[D.id]=G);let O=G[E];return O===void 0&&(O=p(l()),G[E]=O),O}function p(b){let D=[],X=[],E=[];for(let L=0;L<t;L++)D[L]=0,X[L]=0,E[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:E,object:b,attributes:{},index:null}}function d(b,D,X,E){let L=r.attributes,G=D.attributes,O=0,ee=X.getAttributes();for(let B in ee)if(ee[B].location>=0){let J=L[B],le=G[B];if(le===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),J===void 0||J.attribute!==le||le&&J.data!==le.data)return!0;O++}return r.attributesNum!==O||r.index!==E}function m(b,D,X,E){let L={},G=D.attributes,O=0,ee=X.getAttributes();for(let B in ee)if(ee[B].location>=0){let J=G[B];J===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));let le={};le.attribute=J,J&&J.data&&(le.data=J.data),L[B]=le,O++}r.attributes=L,r.attributesNum=O,r.index=E}function y(){let b=r.newAttributes;for(let D=0,X=b.length;D<X;D++)b[D]=0}function g(b){f(b,0)}function f(b,D){let X=r.newAttributes,E=r.enabledAttributes,L=r.attributeDivisors;X[b]=1,E[b]===0&&(i.enableVertexAttribArray(b),E[b]=1),L[b]!==D&&(i.vertexAttribDivisor(b,D),L[b]=D)}function x(){let b=r.newAttributes,D=r.enabledAttributes;for(let X=0,E=D.length;X<E;X++)D[X]!==b[X]&&(i.disableVertexAttribArray(X),D[X]=0)}function _(b,D,X,E,L,G,O){O===!0?i.vertexAttribIPointer(b,D,X,L,G):i.vertexAttribPointer(b,D,X,E,L,G)}function v(b,D,X,E){y();let L=E.attributes,G=X.getAttributes(),O=D.defaultAttributeValues;for(let ee in G){let B=G[ee];if(B.location>=0){let ae=L[ee];if(ae===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),ae!==void 0){let J=ae.normalized,le=ae.itemSize,re=e.get(ae);if(re===void 0)continue;let Fe=re.buffer,j=re.type,oe=re.bytesPerElement,ue=j===i.INT||j===i.UNSIGNED_INT||ae.gpuType===Ul;if(ae.isInterleavedBufferAttribute){let ve=ae.data,Ie=ve.stride,pe=ae.offset;if(ve.isInstancedInterleavedBuffer){for(let we=0;we<B.locationSize;we++)f(B.location+we,ve.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let we=0;we<B.locationSize;we++)g(B.location+we);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let we=0;we<B.locationSize;we++)_(B.location+we,le/B.locationSize,j,J,Ie*oe,(pe+le/B.locationSize*we)*oe,ue)}else{if(ae.isInstancedBufferAttribute){for(let ve=0;ve<B.locationSize;ve++)f(B.location+ve,ae.meshPerAttribute);b.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ve=0;ve<B.locationSize;ve++)g(B.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Fe);for(let ve=0;ve<B.locationSize;ve++)_(B.location+ve,le/B.locationSize,j,J,le*oe,le/B.locationSize*ve*oe,ue)}}else if(O!==void 0){let J=O[ee];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(B.location,J);break;case 3:i.vertexAttrib3fv(B.location,J);break;case 4:i.vertexAttrib4fv(B.location,J);break;default:i.vertexAttrib1fv(B.location,J)}}}}x()}function I(){R();for(let b in n){let D=n[b];for(let X in D){let E=D[X];for(let L in E)h(E[L].object),delete E[L];delete D[X]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let X in D){let E=D[X];for(let L in E)h(E[L].object),delete E[L];delete D[X]}delete n[b.id]}function C(b){for(let D in n){let X=n[D];if(X[b.id]===void 0)continue;let E=X[b.id];for(let L in E)h(E[L].object),delete E[L];delete X[b.id]}}function R(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Rm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y]*p[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Im(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!R)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:I,maxSamples:T}}function Pm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||s;return s=p,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,f=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,_=x*4,v=f.clippingState||null;l.value=v,v=h(m,p,_,d);for(let I=0;I!==_;++I)v[I]=t[I];f.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,m){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let f=d+y*4,x=p.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,v=d;_!==y;++_,v+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Lm(i){let e=new WeakMap;function t(a,o){return o===yo?a.mapping=os:o===vo&&(a.mapping=ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yo||o===vo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Gs=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ts=4,Vc=[.125,.215,.35,.446,.526,.582],Mi=20,Ja=new Gs,Gc=new He,Ka=null,Qa=0,eo=0,to=!1,xi=(1+Math.sqrt(5))/2,Ki=1/xi,Wc=[new P(-xi,Ki,0),new P(xi,Ki,0),new P(-Ki,0,xi),new P(Ki,0,xi),new P(0,xi,-Ki),new P(0,xi,Ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ka=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ka,Qa,eo),this._renderer.xr.enabled=to,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ka=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:wn,format:yn,colorSpace:_s,depthBuffer:!1},s=Xc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dm(r)),this._blurMaterial=km(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Ja)}_sceneToCubeUV(e,t,n,s){let o=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Gc),h.toneMapping=si,h.autoClear=!1;let d=new xt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new tt(new Rn,d),y=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,y=!0):(d.color.copy(Gc),y=!0);for(let f=0;f<6;f++){let x=f%3;x===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):x===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let _=this._cubeSize;yr(s,x*_,f>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===os||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;yr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ja)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wc[(s-r-1)%Wc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Mi-1),y=r/m,g=isFinite(r)?1+Math.floor(h*y):Mi;g>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Mi}`);let f=[],x=0;for(let C=0;C<Mi;++C){let R=C/y,M=Math.exp(-R*R/2);f.push(M),C===0?x+=M:C<g&&(x+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/x;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=m,p.mipInt.value=_-n;let v=this._sizeLods[s],I=3*v*(s>_-ts?s-_+ts:0),T=4*(this._cubeSize-v);yr(t,I,T,3*v,2*v),l.setRenderTarget(t),l.render(u,Ja)}};function Dm(i){let e=[],t=[],n=[],s=i,r=i-ts+1+Vc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ts?l=Vc[a-i+ts-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,y=3,g=2,f=1,x=new Float32Array(y*m*d),_=new Float32Array(g*m*d),v=new Float32Array(f*m*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,R=T>2?0:-1,M=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];x.set(M,y*m*T),_.set(p,g*m*T);let b=[T,T,T,T,T,T];v.set(b,f*m*T)}let I=new bt;I.setAttribute("position",new Rt(x,y)),I.setAttribute("uv",new Rt(_,g)),I.setAttribute("faceIndex",new Rt(v,f)),e.push(I),s>ts&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xc(i,e,t){let n=new Yt(i,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function km(i,e,t){let n=new Float32Array(Mi),s=new P(0,1,0);return new Tt({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function $c(){return new Tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function qc(){return new Tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Wl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===yo||l===vo,h=l===os||l===ls;if(c||h){let u=e.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Gr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Gr(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Um(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fm(i,e,t,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);for(let m in p.morphAttributes){let y=p.morphAttributes[m];for(let g=0,f=y.length;g<f;g++)e.remove(y[g])}p.removeEventListener("dispose",a),delete s[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)e.update(p[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let y=d[m];for(let g=0,f=y.length;g<f;g++)e.update(y[g],i.ARRAY_BUFFER)}}function c(u){let p=[],d=u.index,m=u.attributes.position,y=0;if(d!==null){let x=d.array;y=d.version;for(let _=0,v=x.length;_<v;_+=3){let I=x[_+0],T=x[_+1],C=x[_+2];p.push(I,T,T,C,C,I)}}else if(m!==void 0){let x=m.array;y=m.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let I=_+0,T=_+1,C=_+2;p.push(I,T,T,C,C,I)}}else return;let g=new(Nh(p)?Or:Fr)(p,1);g.version=y;let f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){let p=r.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Om(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*a,m),t.update(d,n,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let g=0;for(let f=0;f<m;f++)g+=d[f];t.update(g,n,1)}function u(p,d,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/a,d[f],y[f]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,y,0,m);let f=0;for(let x=0;x<m;x++)f+=d[x]*y[x];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let v=o.attributes.position.count*_,I=1;v>e.maxTextureSize&&(I=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*I*4*u),C=new Nr(T,v,I,u);C.type=An,C.needsUpdate=!0;let R=_*4;for(let b=0;b<u;b++){let D=g[b],X=f[b],E=x[b],L=v*I*4*b;for(let G=0;G<D.count;G++){let O=G*R;d===!0&&(s.fromBufferAttribute(D,G),T[L+O+0]=s.x,T[L+O+1]=s.y,T[L+O+2]=s.z,T[L+O+3]=0),m===!0&&(s.fromBufferAttribute(X,G),T[L+O+4]=s.x,T[L+O+5]=s.y,T[L+O+6]=s.z,T[L+O+7]=0),y===!0&&(s.fromBufferAttribute(E,G),T[L+O+8]=s.x,T[L+O+9]=s.y,T[L+O+10]=s.z,T[L+O+11]=E.itemSize===4?s.w:1)}}p={count:u,texture:C,size:new be(v,I)},n.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Hm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Wr=class extends an{constructor(e,t,n,s,r,a,o,l,c,h=is){if(h!==is&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===is&&(n=Ei),n===void 0&&h===hs&&(n=cs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bh=new an,Yc=new Wr(1,1),zh=new Nr,Hh=new jo,Vh=new zr,Zc=[],jc=[],Jc=new Float32Array(16),Kc=new Float32Array(9),Qc=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oa(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function $m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),Pt(t,n)}}function qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),Pt(t,n)}}function Ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(It(t,n))return;Jc.set(n),i.uniformMatrix4fv(this.addr,!1,Jc),Pt(t,n)}}function Zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function Km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function Qm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yc.compareFunction=kh,r=Yc):r=Bh,t.setTexture2D(e||r,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hh,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vh,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zh,s)}function og(i){switch(i){case 5126:return Vm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return $m;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return jm;case 35668:case 35672:return Jm;case 35669:case 35673:return Km;case 5125:return Qm;case 36294:return eg;case 36295:return tg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,e){i.uniform1fv(this.addr,e)}function cg(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function hg(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function ug(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function dg(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fg(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function pg(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mg(i,e){i.uniform1iv(this.addr,e)}function gg(i,e){i.uniform2iv(this.addr,e)}function yg(i,e){i.uniform3iv(this.addr,e)}function vg(i,e){i.uniform4iv(this.addr,e)}function _g(i,e){i.uniform1uiv(this.addr,e)}function xg(i,e){i.uniform2uiv(this.addr,e)}function bg(i,e){i.uniform3uiv(this.addr,e)}function wg(i,e){i.uniform4uiv(this.addr,e)}function Mg(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Bh,r[a])}function Sg(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hh,r[a])}function Tg(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vh,r[a])}function Eg(i,e,t){let n=this.cache,s=e.length,r=oa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zh,r[a])}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return yg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return xg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}var Qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=og(t.type)}},el=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}},tl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},no=/(\w+)(\])?(\[|\.)?/g;function eh(i,e){i.seq.push(e),i.map[e.id]=e}function Cg(i,e,t){let n=i.name,s=n.length;for(no.lastIndex=0;;){let r=no.exec(n),a=no.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){eh(t,c===void 0?new Qo(o,i,e):new el(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new tl(o),eh(t,u)),t=u}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function th(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rg=37297,Ig=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var nh=new $e;function Lg(i){et._getMatrix(nh,et.workingColorSpace,i);let e=`mat3( ${nh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case aa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ih(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Pg(i.getShaderSource(e),a)}else return s}function Dg(i,e){let t=Lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kg(i,e){let t;switch(e){case Pl:t="Linear";break;case Ll:t="Reinhard";break;case Dl:t="Cineon";break;case Ys:t="ACESFilmic";break;case kl:t="AgX";break;case Nl:t="Neutral";break;case Zu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vr=new P;function Ng(){et.getLuminanceCoefficients(vr);let i=vr.x.toFixed(4),e=vr.y.toFixed(4),t=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ns).join(`
`)}function Fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Og(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ns(i){return i!==""}function sh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(Bg,Hg)}var zg=new Map;function Hg(i,e){let t=qe[e];if(t===void 0){let n=zg.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return nl(t)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(i){return i.replace(Vg,Gg)}function Gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Wg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function Xg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case ls:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $g(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ls&&(e="ENVMAP_MODE_REFRACTION"),e}function qg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case qu:e="ENVMAP_BLENDING_MIX";break;case Yu:e="ENVMAP_BLENDING_ADD";break}return e}function Yg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Zg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wg(t),c=Xg(t),h=$g(t),u=qg(t),p=Yg(t),d=Ug(t),m=Fg(r),y=s.createProgram(),g,f,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ns).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ns).join(`
`),f.length>0&&(f+=`
`)):(g=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ns).join(`
`),f=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?qe.tonemapping_pars_fragment:"",t.toneMapping!==si?kg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Dg("linearToOutputTexel",t.outputColorSpace),Ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ns).join(`
`)),a=nl(a),a=sh(a,t),a=rh(a,t),o=nl(o),o=sh(o,t),o=rh(o,t),a=ah(a),o=ah(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=x+g+a,v=x+f+o,I=th(s,s.VERTEX_SHADER,_),T=th(s,s.FRAGMENT_SHADER,v);s.attachShader(y,I),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(D){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(y).trim(),E=s.getShaderInfoLog(I).trim(),L=s.getShaderInfoLog(T).trim(),G=!0,O=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,T);else{let ee=ih(s,I,"vertex"),B=ih(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ee+`
`+B)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(E===""||L==="")&&(O=!1);O&&(D.diagnostics={runnable:G,programLog:X,vertexShader:{log:E,prefix:g},fragmentShader:{log:L,prefix:f}})}s.deleteShader(I),s.deleteShader(T),R=new rs(s,y),M=Og(s,y)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Rg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ig++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=T,this}var jg=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sl(e),t.set(e,n)),n}},sl=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function Jg(i,e,t,n,s,r,a){let o=new Ur,l=new il,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,b,D,X,E){let L=X.fog,G=E.geometry,O=M.isMeshStandardMaterial?X.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),B=ee&&ee.mapping===ra?ee.image.height:null,ae=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,le=J!==void 0?J.length:0,re=0;G.morphAttributes.position!==void 0&&(re=1),G.morphAttributes.normal!==void 0&&(re=2),G.morphAttributes.color!==void 0&&(re=3);let Fe,j,oe,ue;if(ae){let st=Tn[ae];Fe=st.vertexShader,j=st.fragmentShader}else Fe=M.vertexShader,j=M.fragmentShader,l.update(M),oe=l.getVertexShaderID(M),ue=l.getFragmentShaderID(M);let ve=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),pe=E.isInstancedMesh===!0,we=E.isBatchedMesh===!0,ze=!!M.map,Pe=!!M.matcap,je=!!ee,U=!!M.aoMap,Ct=!!M.lightMap,Ve=!!M.bumpMap,Ge=!!M.normalMap,Ee=!!M.displacementMap,Qe=!!M.emissiveMap,Ce=!!M.metalnessMap,A=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,q=M.dispersion>0,te=M.iridescence>0,Q=M.sheen>0,Ae=M.transmission>0,_e=w&&!!M.anisotropyMap,Se=V&&!!M.clearcoatMap,Je=V&&!!M.clearcoatNormalMap,he=V&&!!M.clearcoatRoughnessMap,xe=te&&!!M.iridescenceMap,k=te&&!!M.iridescenceThicknessMap,F=Q&&!!M.sheenColorMap,ie=Q&&!!M.sheenRoughnessMap,se=!!M.specularMap,ge=!!M.specularColorMap,Oe=!!M.specularIntensityMap,N=Ae&&!!M.transmissionMap,de=Ae&&!!M.thicknessMap,$=!!M.gradientMap,ne=!!M.alphaMap,fe=M.alphaTest>0,ce=!!M.alphaHash,Be=!!M.extensions,nt=si;M.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(nt=i.toneMapping);let ut={shaderID:ae,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:j,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:ue,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:we,batchingColor:we&&E._colorsTexture!==null,instancing:pe,instancingColor:pe&&E.instanceColor!==null,instancingMorph:pe&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:_s,alphaToCoverage:!!M.alphaToCoverage,map:ze,matcap:Pe,envMap:je,envMapMode:je&&ee.mapping,envMapCubeUVHeight:B,aoMap:U,lightMap:Ct,bumpMap:Ve,normalMap:Ge,displacementMap:p&&Ee,emissiveMap:Qe,normalMapObjectSpace:Ge&&M.normalMapType===ed,normalMapTangentSpace:Ge&&M.normalMapType===Qu,metalnessMap:Ce,roughnessMap:A,anisotropy:w,anisotropyMap:_e,clearcoat:V,clearcoatMap:Se,clearcoatNormalMap:Je,clearcoatRoughnessMap:he,dispersion:q,iridescence:te,iridescenceMap:xe,iridescenceThicknessMap:k,sheen:Q,sheenColorMap:F,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ge,specularIntensityMap:Oe,transmission:Ae,transmissionMap:N,thicknessMap:de,gradientMap:$,opaque:M.transparent===!1&&M.blending===ns&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:ce,combine:M.combine,mapUv:ze&&y(M.map.channel),aoMapUv:U&&y(M.aoMap.channel),lightMapUv:Ct&&y(M.lightMap.channel),bumpMapUv:Ve&&y(M.bumpMap.channel),normalMapUv:Ge&&y(M.normalMap.channel),displacementMapUv:Ee&&y(M.displacementMap.channel),emissiveMapUv:Qe&&y(M.emissiveMap.channel),metalnessMapUv:Ce&&y(M.metalnessMap.channel),roughnessMapUv:A&&y(M.roughnessMap.channel),anisotropyMapUv:_e&&y(M.anisotropyMap.channel),clearcoatMapUv:Se&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Je&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:k&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:F&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ie&&y(M.sheenRoughnessMap.channel),specularMapUv:se&&y(M.specularMap.channel),specularColorMapUv:ge&&y(M.specularColorMap.channel),specularIntensityMapUv:Oe&&y(M.specularIntensityMap.channel),transmissionMapUv:N&&y(M.transmissionMap.channel),thicknessMapUv:de&&y(M.thicknessMap.channel),alphaMapUv:ne&&y(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ge||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!G.attributes.uv&&(ze||ne),fog:!!L,useFog:M.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ie,skinning:E.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:re,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:ze&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===ht,decodeVideoTextureEmissive:Qe&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===un,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Be&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)b.push(D),b.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(x(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let b=m[M.type],D;if(b){let X=Tn[b];D=ci.clone(X.uniforms)}else D=M.uniforms;return D}function I(M,b){let D;for(let X=0,E=h.length;X<E;X++){let L=h[X];if(L.cacheKey===b){D=L,++D.usedTimes;break}}return D===void 0&&(D=new Zg(i,b,M,r),h.push(D)),D}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function C(M){l.remove(M)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:I,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function Kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ch(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,p,d,m,y,g){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:m,renderOrder:u.renderOrder,z:y,group:g},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=y,f.group=g),e++,f}function o(u,p,d,m,y,g){let f=a(u,p,d,m,y,g);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):t.push(f)}function l(u,p,d,m,y,g){let f=a(u,p,d,m,y,g);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||Qg),n.length>1&&n.sort(p||lh),s.length>1&&s.sort(p||lh)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function e0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ch,i.set(n,[a])):s>=r.length?(a=new ch,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new He};break;case"SpotLight":t={position:new P,direction:new P,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function n0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i0=0;function s0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r0(i){let e=new t0,t=n0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new pt,a=new pt;function o(c){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,y=0,g=0,f=0,x=0,_=0,v=0,I=0,T=0,C=0;c.sort(s0);for(let M=0,b=c.length;M<b;M++){let D=c[M],X=D.color,E=D.intensity,L=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=X.r*E,u+=X.g*E,p+=X.b*E;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],E);C++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,B=t.get(D);B.shadowIntensity=ee.intensity,B.shadowBias=ee.bias,B.shadowNormalBias=ee.normalBias,B.shadowRadius=ee.radius,B.shadowMapSize=ee.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=D.shadow.matrix,x++}n.directional[d]=O,d++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(X).multiplyScalar(E),O.distance=L,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[y]=O;let ee=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,ee.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[y]=ee.matrix,D.castShadow){let B=t.get(D);B.shadowIntensity=ee.intensity,B.shadowBias=ee.bias,B.shadowNormalBias=ee.normalBias,B.shadowRadius=ee.radius,B.shadowMapSize=ee.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=G,v++}y++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(X).multiplyScalar(E),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=O,g++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let ee=D.shadow,B=t.get(D);B.shadowIntensity=ee.intensity,B.shadowBias=ee.bias,B.shadowNormalBias=ee.normalBias,B.shadowRadius=ee.radius,B.shadowMapSize=ee.mapSize,B.shadowCameraNear=ee.camera.near,B.shadowCameraFar=ee.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,_++}n.point[m]=O,m++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(E),O.groundColor.copy(D.groundColor).multiplyScalar(E),n.hemi[f]=O,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==g||R.hemiLength!==f||R.numDirectionalShadows!==x||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==I||R.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.directionalLength=d,R.pointLength=m,R.spotLength=y,R.rectAreaLength=g,R.hemiLength=f,R.numDirectionalShadows=x,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=I,R.numLightProbes=C,n.version=i0++)}function l(c,h){let u=0,p=0,d=0,m=0,y=0,g=h.matrixWorldInverse;for(let f=0,x=c.length;f<x;f++){let _=c[f];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let v=n.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function hh(i){let e=new r0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function a0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new hh(i),e.set(s,[o])):r>=a.length?(o=new hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var rl=class extends ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},o0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function c0(i,e,t){let n=new Hr,s=new be,r=new be,a=new St,o=new rl({depthPacking:Ku}),l=new al,c={},h=t.maxTextureSize,u={[ri]:Gt,[Gt]:ri,[un]:un},p=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:o0,fragmentShader:l0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wh;let f=this.type;this.render=function(T,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Cn),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let E=f!==Bn&&this.type===Bn,L=f===Bn&&this.type!==Bn;for(let G=0,O=T.length;G<O;G++){let ee=T[G],B=ee.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ae=B.getFrameExtents();if(s.multiply(ae),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,B.mapSize.y=r.y)),B.map===null||E===!0||L===!0){let le=this.type!==Bn?{minFilter:rn,magFilter:rn}:{};B.map!==null&&B.map.dispose(),B.map=new Yt(s.x,s.y,le),B.map.texture.name=ee.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let J=B.getViewportCount();for(let le=0;le<J;le++){let re=B.getViewport(le);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),X.viewport(a),B.updateMatrices(ee,le),n=B.getFrustum(),v(C,R,B.camera,ee,this.type)}B.isPointLightShadow!==!0&&this.type===Bn&&x(B,R),B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(M,b,D)};function x(T,C){let R=e.update(y);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yt(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,R,p,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,R,d,y,null)}function _(T,C,R,M){let b=null,D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let X=b.uuid,E=C.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let G=L[E];G===void 0&&(G=b.clone(),L[E]=G,C.addEventListener("dispose",I)),b=G}if(b.visible=C.visible,b.wireframe=C.wireframe,M===Bn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let X=i.properties.get(b);X.light=R}return b}function v(T,C,R,M,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Bn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let E=e.update(T),L=T.material;if(Array.isArray(L)){let G=E.groups;for(let O=0,ee=G.length;O<ee;O++){let B=G[O],ae=L[B.materialIndex];if(ae&&ae.visible){let J=_(T,ae,M,b);T.onBeforeShadow(i,T,C,R,E,J,B),i.renderBufferDirect(R,null,E,J,T,B),T.onAfterShadow(i,T,C,R,E,J,B)}}}else if(L.visible){let G=_(T,L,M,b);T.onBeforeShadow(i,T,C,R,E,G,null),i.renderBufferDirect(R,null,E,G,T,null),T.onAfterShadow(i,T,C,R,E,G,null)}}let X=T.children;for(let E=0,L=X.length;E<L;E++)v(X[E],C,R,M,b)}function I(T){T.target.removeEventListener("dispose",I);for(let R in c){let M=c[R],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var h0={[co]:ho,[uo]:mo,[fo]:go,[as]:po,[ho]:co,[mo]:uo,[go]:fo,[po]:as};function u0(i,e){function t(){let N=!1,de=new St,$=null,ne=new St(0,0,0,0);return{setMask:function(fe){$!==fe&&!N&&(i.colorMask(fe,fe,fe,fe),$=fe)},setLocked:function(fe){N=fe},setClear:function(fe,ce,Be,nt,ut){ut===!0&&(fe*=nt,ce*=nt,Be*=nt),de.set(fe,ce,Be,nt),ne.equals(de)===!1&&(i.clearColor(fe,ce,Be,nt),ne.copy(de))},reset:function(){N=!1,$=null,ne.set(-1,0,0,0)}}}function n(){let N=!1,de=!1,$=null,ne=null,fe=null;return{setReversed:function(ce){if(de!==ce){let Be=e.get("EXT_clip_control");de?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let nt=fe;fe=null,this.setClear(nt)}de=ce},getReversed:function(){return de},setTest:function(ce){ce?ve(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(ce){$!==ce&&!N&&(i.depthMask(ce),$=ce)},setFunc:function(ce){if(de&&(ce=h0[ce]),ne!==ce){switch(ce){case co:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case as:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=ce}},setLocked:function(ce){N=ce},setClear:function(ce){fe!==ce&&(de&&(ce=1-ce),i.clearDepth(ce),fe=ce)},reset:function(){N=!1,$=null,ne=null,fe=null,de=!1}}}function s(){let N=!1,de=null,$=null,ne=null,fe=null,ce=null,Be=null,nt=null,ut=null;return{setTest:function(st){N||(st?ve(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(st){de!==st&&!N&&(i.stencilMask(st),de=st)},setFunc:function(st,zt,Nt){($!==st||ne!==zt||fe!==Nt)&&(i.stencilFunc(st,zt,Nt),$=st,ne=zt,fe=Nt)},setOp:function(st,zt,Nt){(ce!==st||Be!==zt||nt!==Nt)&&(i.stencilOp(st,zt,Nt),ce=st,Be=zt,nt=Nt)},setLocked:function(st){N=st},setClear:function(st){ut!==st&&(i.clearStencil(st),ut=st)},reset:function(){N=!1,de=null,$=null,ne=null,fe=null,ce=null,Be=null,nt=null,ut=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,y=!1,g=null,f=null,x=null,_=null,v=null,I=null,T=null,C=new He(0,0,0),R=0,M=!1,b=null,D=null,X=null,E=null,L=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ee=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=ee>=1):B.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=ee>=2);let ae=null,J={},le=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Fe=new St().fromArray(le),j=new St().fromArray(re);function oe(N,de,$,ne){let fe=new Uint8Array(4),ce=i.createTexture();i.bindTexture(N,ce),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<$;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(de+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ce}let ue={};ue[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(as),Ve(!1),Ge(dc),ve(i.CULL_FACE),U(Cn);function ve(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ie(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function pe(N,de){return u[N]!==de?(i.bindFramebuffer(N,de),u[N]=de,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function we(N,de){let $=d,ne=!1;if(N){$=p.get(de),$===void 0&&($=[],p.set(de,$));let fe=N.textures;if($.length!==fe.length||$[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Be=fe.length;ce<Be;ce++)$[ce]=i.COLOR_ATTACHMENT0+ce;$.length=fe.length,ne=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ne=!0);ne&&i.drawBuffers($)}function ze(N){return m!==N?(i.useProgram(N),m=N,!0):!1}let Pe={[bi]:i.FUNC_ADD,[Iu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};Pe[Lu]=i.MIN,Pe[Du]=i.MAX;let je={[ku]:i.ZERO,[Nu]:i.ONE,[Uu]:i.SRC_COLOR,[oo]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[zu]:i.DST_COLOR,[Ou]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[lo]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[Bu]:i.ONE_MINUS_DST_ALPHA,[Gu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function U(N,de,$,ne,fe,ce,Be,nt,ut,st){if(N===Cn){y===!0&&(Ie(i.BLEND),y=!1);return}if(y===!1&&(ve(i.BLEND),y=!0),N!==Ru){if(N!==g||st!==M){if((f!==bi||v!==bi)&&(i.blendEquation(i.FUNC_ADD),f=bi,v=bi),st)switch(N){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,_=null,I=null,T=null,C.set(0,0,0),R=0,g=N,M=st}return}fe=fe||de,ce=ce||$,Be=Be||ne,(de!==f||fe!==v)&&(i.blendEquationSeparate(Pe[de],Pe[fe]),f=de,v=fe),($!==x||ne!==_||ce!==I||Be!==T)&&(i.blendFuncSeparate(je[$],je[ne],je[ce],je[Be]),x=$,_=ne,I=ce,T=Be),(nt.equals(C)===!1||ut!==R)&&(i.blendColor(nt.r,nt.g,nt.b,ut),C.copy(nt),R=ut),g=N,M=!1}function Ct(N,de){N.side===un?Ie(i.CULL_FACE):ve(i.CULL_FACE);let $=N.side===Gt;de&&($=!$),Ve($),N.blending===ns&&N.transparent===!1?U(Cn):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ne=N.stencilWrite;o.setTest(ne),ne&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function Ge(N){N!==Eu?(ve(i.CULL_FACE),N!==D&&(N===dc?i.cullFace(i.BACK):N===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),D=N}function Ee(N){N!==X&&(O&&i.lineWidth(N),X=N)}function Qe(N,de,$){N?(ve(i.POLYGON_OFFSET_FILL),(E!==de||L!==$)&&(i.polygonOffset(de,$),E=de,L=$)):Ie(i.POLYGON_OFFSET_FILL)}function Ce(N){N?ve(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+G-1),ae!==N&&(i.activeTexture(N),ae=N)}function w(N,de,$){$===void 0&&(ae===null?$=i.TEXTURE0+G-1:$=ae);let ne=J[$];ne===void 0&&(ne={type:void 0,texture:void 0},J[$]=ne),(ne.type!==N||ne.texture!==de)&&(ae!==$&&(i.activeTexture($),ae=$),i.bindTexture(N,de||ue[N]),ne.type=N,ne.texture=de)}function V(){let N=J[ae];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(N){Fe.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Fe.copy(N))}function ie(N){j.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function se(N,de){let $=c.get(de);$===void 0&&($=new WeakMap,c.set(de,$));let ne=$.get(N);ne===void 0&&(ne=i.getUniformBlockIndex(de,N.name),$.set(N,ne))}function ge(N,de){let ne=c.get(de).get(N);l.get(de)!==ne&&(i.uniformBlockBinding(de,ne,N.__bindingPointIndex),l.set(de,ne))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,J={},u={},p=new WeakMap,d=[],m=null,y=!1,g=null,f=null,x=null,_=null,v=null,I=null,T=null,C=new He(0,0,0),R=0,M=!1,b=null,D=null,X=null,E=null,L=null,Fe.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:Ie,bindFramebuffer:pe,drawBuffers:we,useProgram:ze,setBlending:U,setMaterial:Ct,setFlipSided:Ve,setCullFace:Ge,setLineWidth:Ee,setPolygonOffset:Qe,setScissorTest:Ce,activeTexture:A,bindTexture:w,unbindTexture:V,compressedTexImage2D:q,compressedTexImage3D:te,texImage2D:xe,texImage3D:k,updateUBOMapping:se,uniformBlockBinding:ge,texStorage2D:Je,texStorage3D:he,texSubImage2D:Q,texSubImage3D:Ae,compressedTexSubImage2D:_e,compressedTexSubImage3D:Se,scissor:F,viewport:ie,reset:Oe}}function uh(i,e,t,n){let s=d0(n);switch(t){case Ch:return i*e;case Ih:return i*e;case Ph:return i*e*2;case Bl:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case Lh:return i*e*2/s.components*s.byteLength;case Hl:return i*e*2/s.components*s.byteLength;case Rh:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case Vl:return i*e*4/s.components*s.byteLength;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:case So:return Math.max(i,16)*Math.max(e,8)/4;case bo:case Mo:return Math.max(i,8)*Math.max(e,8)/2;case To:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ir:case Vo:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Dh:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function d0(i){switch(i){case Vn:case Th:return{byteLength:1,components:1};case Hs:case Eh:case wn:return{byteLength:2,components:1};case Fl:case Ol:return{byteLength:2,components:4};case Ei:case Ul:case An:return{byteLength:4,components:1};case Ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function f0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return d?new OffscreenCanvas(A,w):Dr("canvas")}function y(A,w,V){let q=1,te=Ce(A);if((te.width>V||te.height>V)&&(q=V/Math.max(te.width,te.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Q=Math.floor(q*te.width),Ae=Math.floor(q*te.height);u===void 0&&(u=m(Q,Ae));let _e=w?m(Q,Ae):u;return _e.width=Q,_e.height=Ae,_e.getContext("2d").drawImage(A,0,0,Q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Q+"x"+Ae+")."),_e}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function g(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,w,V,q,te=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=w;if(w===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),w===i.RGBA){let Ae=te?aa:et.getTransfer(q);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Ae===ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(A,w){let V;return A?w===null||w===Ei||w===cs?V=i.DEPTH24_STENCIL8:w===An?V=i.DEPTH32F_STENCIL8:w===Hs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ei||w===cs?V=i.DEPTH_COMPONENT24:w===An?V=i.DEPTH_COMPONENT32F:w===Hs&&(V=i.DEPTH_COMPONENT16),V}function I(A,w){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==rn&&A.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function T(A){let w=A.target;w.removeEventListener("dispose",T),R(w),w.isVideoTexture&&h.delete(w)}function C(A){let w=A.target;w.removeEventListener("dispose",C),b(w)}function R(A){let w=n.get(A);if(w.__webglInit===void 0)return;let V=A.source,q=p.get(V);if(q){let te=q[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(A),Object.keys(q).length===0&&p.delete(V)}n.remove(A)}function M(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let V=A.source,q=p.get(V);delete q[w.__cacheKey],a.memory.textures--}function b(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(w.__webglFramebuffer[q]))for(let te=0;te<w.__webglFramebuffer[q].length;te++)i.deleteFramebuffer(w.__webglFramebuffer[q][te]);else i.deleteFramebuffer(w.__webglFramebuffer[q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[q])}else{if(Array.isArray(w.__webglFramebuffer))for(let q=0;q<w.__webglFramebuffer.length;q++)i.deleteFramebuffer(w.__webglFramebuffer[q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let q=0;q<w.__webglColorRenderbuffer.length;q++)w.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=A.textures;for(let q=0,te=V.length;q<te;q++){let Q=n.get(V[q]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(V[q])}n.remove(A)}let D=0;function X(){D=0}function E(){let A=D;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function L(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function G(A,w){let V=n.get(A);if(A.isVideoTexture&&Ee(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let q=A.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,A,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function O(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){j(V,A,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function ee(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){j(V,A,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function B(A,w){let V=n.get(A);if(A.version>0&&V.__version!==A.version){oe(V,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let ae={[_o]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},J={[rn]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Ti]:i.LINEAR_MIPMAP_LINEAR},le={[td]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[kh]:i.LEQUAL,[id]:i.EQUAL,[ad]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function re(A,w){if(w.type===An&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===En||w.magFilter===Ra||w.magFilter===Ks||w.magFilter===Ti||w.minFilter===En||w.minFilter===Ra||w.minFilter===Ks||w.minFilter===Ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,J[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,J[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===rn||w.minFilter!==Ks&&w.minFilter!==Ti||w.type===An&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Fe(A,w){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));let q=w.source,te=p.get(q);te===void 0&&(te={},p.set(q,te));let Q=L(w);if(Q!==A.__cacheKey){te[Q]===void 0&&(te[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),te[Q].usedTimes++;let Ae=te[A.__cacheKey];Ae!==void 0&&(te[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(w)),A.__cacheKey=Q,A.__webglTexture=te[Q].texture}return V}function j(A,w,V){let q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(q=i.TEXTURE_3D);let te=Fe(A,w),Q=w.source;t.bindTexture(q,A.__webglTexture,i.TEXTURE0+V);let Ae=n.get(Q);if(Q.version!==Ae.__version||te===!0){t.activeTexture(i.TEXTURE0+V);let _e=et.getPrimaries(et.workingColorSpace),Se=w.colorSpace===ii?null:et.getPrimaries(w.colorSpace),Je=w.colorSpace===ii||_e===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let he=y(w.image,!1,s.maxTextureSize);he=Qe(w,he);let xe=r.convert(w.format,w.colorSpace),k=r.convert(w.type),F=_(w.internalFormat,xe,k,w.colorSpace,w.isVideoTexture);re(q,w);let ie,se=w.mipmaps,ge=w.isVideoTexture!==!0,Oe=Ae.__version===void 0||te===!0,N=Q.dataReady,de=I(w,he);if(w.isDepthTexture)F=v(w.format===hs,w.type),Oe&&(ge?t.texStorage2D(i.TEXTURE_2D,1,F,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,F,he.width,he.height,0,xe,k,null));else if(w.isDataTexture)if(se.length>0){ge&&Oe&&t.texStorage2D(i.TEXTURE_2D,de,F,se[0].width,se[0].height);for(let $=0,ne=se.length;$<ne;$++)ie=se[$],ge?N&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ie.width,ie.height,xe,k,ie.data):t.texImage2D(i.TEXTURE_2D,$,F,ie.width,ie.height,0,xe,k,ie.data);w.generateMipmaps=!1}else ge?(Oe&&t.texStorage2D(i.TEXTURE_2D,de,F,he.width,he.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,xe,k,he.data)):t.texImage2D(i.TEXTURE_2D,0,F,he.width,he.height,0,xe,k,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,F,se[0].width,se[0].height,he.depth);for(let $=0,ne=se.length;$<ne;$++)if(ie=se[$],w.format!==yn)if(xe!==null)if(ge){if(N)if(w.layerUpdates.size>0){let fe=uh(ie.width,ie.height,w.format,w.type);for(let ce of w.layerUpdates){let Be=ie.data.subarray(ce*fe/ie.data.BYTES_PER_ELEMENT,(ce+1)*fe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,ce,ie.width,ie.height,1,xe,Be)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ie.width,ie.height,he.depth,xe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,F,ie.width,ie.height,he.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ie.width,ie.height,he.depth,xe,k,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,F,ie.width,ie.height,he.depth,0,xe,k,ie.data)}else{ge&&Oe&&t.texStorage2D(i.TEXTURE_2D,de,F,se[0].width,se[0].height);for(let $=0,ne=se.length;$<ne;$++)ie=se[$],w.format!==yn?xe!==null?ge?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ie.width,ie.height,xe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,$,F,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?N&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ie.width,ie.height,xe,k,ie.data):t.texImage2D(i.TEXTURE_2D,$,F,ie.width,ie.height,0,xe,k,ie.data)}else if(w.isDataArrayTexture)if(ge){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,F,he.width,he.height,he.depth),N)if(w.layerUpdates.size>0){let $=uh(he.width,he.height,w.format,w.type);for(let ne of w.layerUpdates){let fe=he.data.subarray(ne*$/he.data.BYTES_PER_ELEMENT,(ne+1)*$/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,xe,k,fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,xe,k,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,he.width,he.height,he.depth,0,xe,k,he.data);else if(w.isData3DTexture)ge?(Oe&&t.texStorage3D(i.TEXTURE_3D,de,F,he.width,he.height,he.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,xe,k,he.data)):t.texImage3D(i.TEXTURE_3D,0,F,he.width,he.height,he.depth,0,xe,k,he.data);else if(w.isFramebufferTexture){if(Oe)if(ge)t.texStorage2D(i.TEXTURE_2D,de,F,he.width,he.height);else{let $=he.width,ne=he.height;for(let fe=0;fe<de;fe++)t.texImage2D(i.TEXTURE_2D,fe,F,$,ne,0,xe,k,null),$>>=1,ne>>=1}}else if(se.length>0){if(ge&&Oe){let $=Ce(se[0]);t.texStorage2D(i.TEXTURE_2D,de,F,$.width,$.height)}for(let $=0,ne=se.length;$<ne;$++)ie=se[$],ge?N&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,xe,k,ie):t.texImage2D(i.TEXTURE_2D,$,F,xe,k,ie);w.generateMipmaps=!1}else if(ge){if(Oe){let $=Ce(he);t.texStorage2D(i.TEXTURE_2D,de,F,$.width,$.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,k,he)}else t.texImage2D(i.TEXTURE_2D,0,F,xe,k,he);g(w)&&f(q),Ae.__version=Q.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function oe(A,w,V){if(w.image.length!==6)return;let q=Fe(A,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let Q=n.get(te);if(te.version!==Q.__version||q===!0){t.activeTexture(i.TEXTURE0+V);let Ae=et.getPrimaries(et.workingColorSpace),_e=w.colorSpace===ii?null:et.getPrimaries(w.colorSpace),Se=w.colorSpace===ii||Ae===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Je=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let ne=0;ne<6;ne++)!Je&&!he?xe[ne]=y(w.image[ne],!0,s.maxCubemapSize):xe[ne]=he?w.image[ne].image:w.image[ne],xe[ne]=Qe(w,xe[ne]);let k=xe[0],F=r.convert(w.format,w.colorSpace),ie=r.convert(w.type),se=_(w.internalFormat,F,ie,w.colorSpace),ge=w.isVideoTexture!==!0,Oe=Q.__version===void 0||q===!0,N=te.dataReady,de=I(w,k);re(i.TEXTURE_CUBE_MAP,w);let $;if(Je){ge&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,se,k.width,k.height);for(let ne=0;ne<6;ne++){$=xe[ne].mipmaps;for(let fe=0;fe<$.length;fe++){let ce=$[fe];w.format!==yn?F!==null?ge?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,ce.width,ce.height,F,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,se,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,0,0,ce.width,ce.height,F,ie,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe,se,ce.width,ce.height,0,F,ie,ce.data)}}}else{if($=w.mipmaps,ge&&Oe){$.length>0&&de++;let ne=Ce(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,se,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){ge?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,xe[ne].width,xe[ne].height,F,ie,xe[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,se,xe[ne].width,xe[ne].height,0,F,ie,xe[ne].data);for(let fe=0;fe<$.length;fe++){let Be=$[fe].image[ne].image;ge?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,Be.width,Be.height,F,ie,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,se,Be.width,Be.height,0,F,ie,Be.data)}}else{ge?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,F,ie,xe[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,se,F,ie,xe[ne]);for(let fe=0;fe<$.length;fe++){let ce=$[fe];ge?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,0,0,F,ie,ce.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,fe+1,se,F,ie,ce.image[ne])}}}g(w)&&f(i.TEXTURE_CUBE_MAP),Q.__version=te.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ue(A,w,V,q,te,Q){let Ae=r.convert(V.format,V.colorSpace),_e=r.convert(V.type),Se=_(V.internalFormat,Ae,_e,V.colorSpace),Je=n.get(w),he=n.get(V);if(he.__renderTarget=w,!Je.__hasExternalTextures){let xe=Math.max(1,w.width>>Q),k=Math.max(1,w.height>>Q);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,Q,Se,xe,k,w.depth,0,Ae,_e,null):t.texImage2D(te,Q,Se,xe,k,0,Ae,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,te,he.__webglTexture,0,Ve(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,te,he.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(A,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let q=w.depthTexture,te=q&&q.isDepthTexture?q.type:null,Q=v(w.stencilBuffer,te),Ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Ve(w);Ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Q,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,A)}else{let q=w.textures;for(let te=0;te<q.length;te++){let Q=q[te],Ae=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),Se=_(Q.internalFormat,Ae,_e,Q.colorSpace),Je=Ve(w);V&&Ge(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,Se,w.width,w.height):Ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,Se,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Se,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(w.depthTexture);q.__renderTarget=w,(!q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let te=q.__webglTexture,Q=Ve(w);if(w.depthTexture.format===is)Ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(w.depthTexture.format===hs)Ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function pe(A){let w=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),q){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,q.removeEventListener("dispose",te)};q.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=q}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ie(w.__webglFramebuffer,A)}else if(V){w.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[q]),w.__webglDepthbuffer[q]===void 0)w.__webglDepthbuffer[q]=i.createRenderbuffer(),ve(w.__webglDepthbuffer[q],A,!1);else{let te=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ve(w.__webglDepthbuffer,A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(A,w,V){let q=n.get(A);w!==void 0&&ue(q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&pe(A)}function ze(A){let w=A.texture,V=n.get(A),q=n.get(w);A.addEventListener("dispose",C);let te=A.textures,Q=A.isWebGLCubeRenderTarget===!0,Ae=te.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=w.version,a.memory.textures++),Q){V.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[_e]=[];for(let Se=0;Se<w.mipmaps.length;Se++)V.__webglFramebuffer[_e][Se]=i.createFramebuffer()}else V.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let _e=0;_e<w.mipmaps.length;_e++)V.__webglFramebuffer[_e]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let _e=0,Se=te.length;_e<Se;_e++){let Je=n.get(te[_e]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Ge(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let _e=0;_e<te.length;_e++){let Se=te[_e];V.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[_e]);let Je=r.convert(Se.format,Se.colorSpace),he=r.convert(Se.type),xe=_(Se.internalFormat,Je,he,Se.colorSpace,A.isXRRenderTarget===!0),k=Ve(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,xe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,V.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),re(i.TEXTURE_CUBE_MAP,w);for(let _e=0;_e<6;_e++)if(w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ue(V.__webglFramebuffer[_e][Se],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Se);else ue(V.__webglFramebuffer[_e],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let _e=0,Se=te.length;_e<Se;_e++){let Je=te[_e],he=n.get(Je);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),re(i.TEXTURE_2D,Je),ue(V.__webglFramebuffer,A,Je,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),g(Je)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,q.__webglTexture),re(_e,w),w.mipmaps&&w.mipmaps.length>0)for(let Se=0;Se<w.mipmaps.length;Se++)ue(V.__webglFramebuffer[Se],A,w,i.COLOR_ATTACHMENT0,_e,Se);else ue(V.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,_e,0);g(w)&&f(_e),t.unbindTexture()}A.depthBuffer&&pe(A)}function Pe(A){let w=A.textures;for(let V=0,q=w.length;V<q;V++){let te=w[V];if(g(te)){let Q=x(A),Ae=n.get(te).__webglTexture;t.bindTexture(Q,Ae),f(Q),t.unbindTexture()}}}let je=[],U=[];function Ct(A){if(A.samples>0){if(Ge(A)===!1){let w=A.textures,V=A.width,q=A.height,te=i.COLOR_BUFFER_BIT,Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(A),_e=w.length>1;if(_e)for(let Se=0;Se<w.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<w.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let Je=n.get(w[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,V,q,0,0,V,q,te,i.NEAREST),l===!0&&(je.length=0,U.length=0,je.push(i.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(je.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Se=0;Se<w.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let Je=n.get(w[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ve(A){return Math.min(s.maxSamples,A.samples)}function Ge(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ee(A){let w=a.render.frame;h.get(A)!==w&&(h.set(A,w),A.update())}function Qe(A,w){let V=A.colorSpace,q=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==_s&&V!==ii&&(et.getTransfer(V)===ht?(q!==yn||te!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=X,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=ee,this.setTextureCube=B,this.rebindTextures=we,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ge}function p0(i,e){function t(n,s=ii){let r,a=et.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===yn)return i.RGBA;if(n===Ih)return i.LUMINANCE;if(n===Ph)return i.LUMINANCE_ALPHA;if(n===is)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===Lh)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Vl)return i.RGBA_INTEGER;if(n===Er||n===Ar||n===Cr||n===Rr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===wo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Eo||n===Ao)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Eo)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===ko||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===Ho)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Do)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ir||n===Vo||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ir)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dh||n===Wo||n===Xo||n===$o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ir)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ol=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},sn=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},m0={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),f=this._getHandJoint(c,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},g0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new an,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tt({vertexShader:g0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,y=new ll,g=t.getContextAttributes(),f=null,x=null,_=[],v=[],I=new be,T=null,C=new Ot;C.viewport=new St;let R=new Ot;R.viewport=new St;let M=[C,R],b=new ol,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=_[j];return oe===void 0&&(oe=new Os,_[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=_[j];return oe===void 0&&(oe=new Os,_[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=_[j];return oe===void 0&&(oe=new Os,_[j]=oe),oe.getHandSpace()};function E(j){let oe=v.indexOf(j.inputSource);if(oe===-1)return;let ue=_[oe];ue!==void 0&&(ue.update(j.inputSource,j.frame,c||a),ue.dispatchEvent({type:j.type,data:j.inputSource}))}function L(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let j=0;j<_.length;j++){let oe=v[j];oe!==null&&(v[j]=null,_[j].disconnect(oe))}D=null,X=null,y.reset(),e.setRenderTarget(f),d=null,p=null,u=null,s=null,x=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Yt(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,ue=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?hs:is,ue=g.stencil?cs:Ei);let Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=new XRWebGLBinding(s,t),p=u.createProjectionLayer(Ie),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new Yt(p.textureWidth,p.textureHeight,{format:yn,type:Vn,depthTexture:new Wr(p.textureWidth,p.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(j){for(let oe=0;oe<j.removed.length;oe++){let ue=j.removed[oe],ve=v.indexOf(ue);ve>=0&&(v[ve]=null,_[ve].disconnect(ue))}for(let oe=0;oe<j.added.length;oe++){let ue=j.added[oe],ve=v.indexOf(ue);if(ve===-1){for(let pe=0;pe<_.length;pe++)if(pe>=v.length){v.push(ue),ve=pe;break}else if(v[pe]===null){v[pe]=ue,ve=pe;break}if(ve===-1)break}let Ie=_[ve];Ie&&Ie.connect(ue)}}let O=new P,ee=new P;function B(j,oe,ue){O.setFromMatrixPosition(oe.matrixWorld),ee.setFromMatrixPosition(ue.matrixWorld);let ve=O.distanceTo(ee),Ie=oe.projectionMatrix.elements,pe=ue.projectionMatrix.elements,we=Ie[14]/(Ie[10]-1),ze=Ie[14]/(Ie[10]+1),Pe=(Ie[9]+1)/Ie[5],je=(Ie[9]-1)/Ie[5],U=(Ie[8]-1)/Ie[0],Ct=(pe[8]+1)/pe[0],Ve=we*U,Ge=we*Ct,Ee=ve/(-U+Ct),Qe=Ee*-U;if(oe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Qe),j.translateZ(Ee),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ie[10]===-1)j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ce=we+Ee,A=ze+Ee,w=Ve-Qe,V=Ge+(ve-Qe),q=Pe*ze/A*Ce,te=je*ze/A*Ce;j.projectionMatrix.makePerspective(w,V,q,te,Ce,A),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ae(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let oe=j.near,ue=j.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(ue=y.depthFar)),b.near=R.near=C.near=oe,b.far=R.far=C.far=ue,(D!==b.near||X!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,X=b.far),C.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,b.layers.mask=C.layers.mask|R.layers.mask;let ve=j.parent,Ie=b.cameras;ae(b,ve);for(let pe=0;pe<Ie.length;pe++)ae(Ie[pe],ve);Ie.length===2?B(b,C,R):b.projectionMatrix.copy(C.projectionMatrix),J(j,b,ve)};function J(j,oe,ue){ue===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(ue.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Vs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let le=null;function re(j,oe){if(h=oe.getViewerPose(c||a),m=oe,h!==null){let ue=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let ve=!1;ue.length!==b.cameras.length&&(b.cameras.length=0,ve=!0);for(let pe=0;pe<ue.length;pe++){let we=ue[pe],ze=null;if(d!==null)ze=d.getViewport(we);else{let je=u.getViewSubImage(p,we);ze=je.viewport,pe===0&&(e.setRenderTargetTextures(x,je.colorTexture,p.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(x))}let Pe=M[pe];Pe===void 0&&(Pe=new Ot,Pe.layers.enable(pe),Pe.viewport=new St,M[pe]=Pe),Pe.matrix.fromArray(we.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(we.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ze.x,ze.y,ze.width,ze.height),pe===0&&(b.matrix.copy(Pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ve===!0&&b.cameras.push(Pe)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let pe=u.getDepthInformation(ue[0]);pe&&pe.isValid&&pe.texture&&y.init(e,pe,s.renderState)}}for(let ue=0;ue<_.length;ue++){let ve=v[ue],Ie=_[ue];ve!==null&&Ie!==void 0&&Ie.update(ve,oe,c||a)}le&&le(j,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),m=null}let Fe=new Oh;Fe.setAnimationLoop(re),this.setAnimationLoop=function(j){le=j},this.dispose=function(){}}},_i=new $n,v0=new pt;function _0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Fh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,x,_,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,x,_):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Gt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Gt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let x=e.get(f),_=x.envMap,v=x.envMapRotation;_&&(g.envMap.value=_,_i.copy(v),_i.x*=-1,_i.y*=-1,_i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),g.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(_i)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,x,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*x,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,x){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let x=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let v=_.program;n.uniformBlockBinding(x,v)}function c(x,_){let v=s[x.id];v===void 0&&(m(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",g));let I=_.program;n.updateUBOMapping(x,I);let T=e.render.frame;r[x.id]!==T&&(p(x),r[x.id]=T)}function h(x){let _=u();x.__bindingPointIndex=_;let v=i.createBuffer(),I=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){let _=s[x.id],v=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,C=v.length;T<C;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,b=R.length;M<b;M++){let D=R[M];if(d(D,T,M,I)===!0){let X=D.__offset,E=Array.isArray(D.value)?D.value:[D.value],L=0;for(let G=0;G<E.length;G++){let O=E[G],ee=y(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,X+L,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,L),L+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,v,I){let T=x.value,C=_+"_"+v;if(I[C]===void 0)return typeof T=="number"||typeof T=="boolean"?I[C]=T:I[C]=T.clone(),!0;{let R=I[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return I[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(x){let _=x.uniforms,v=0,I=16;for(let C=0,R=_.length;C<R;C++){let M=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,D=M.length;b<D;b++){let X=M[b],E=Array.isArray(X.value)?X.value:[X.value];for(let L=0,G=E.length;L<G;L++){let O=E[L],ee=y(O),B=v%I,ae=B%ee.boundary,J=B+ae;v+=ae,J!==0&&I-J<ee.storage&&(v+=I-J),X.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=ee.storage}}}let T=v%I;return T>0&&(v+=I-T),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ds=class{constructor(e={}){let{canvas:t=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),y=new Int32Array(4),g=null,f=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=si,this.toneMappingExposure=1;let v=this,I=!1,T=0,C=0,R=null,M=-1,b=null,D=new St,X=new St,E=null,L=new He(0),G=0,O=t.width,ee=t.height,B=1,ae=null,J=null,le=new St(0,0,O,ee),re=new St(0,0,O,ee),Fe=!1,j=new Hr,oe=!1,ue=!1,ve=new pt,Ie=new pt,pe=new P,we=new St,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function je(){return R===null?B:1}let U=n;function Ct(S,z){return t.getContext(S,z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ce,!1),U===null){let z="webgl2";if(U=Ct(z,S),U===null)throw Ct(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ve,Ge,Ee,Qe,Ce,A,w,V,q,te,Q,Ae,_e,Se,Je,he,xe,k,F,ie,se,ge,Oe,N;function de(){Ve=new Um(U),Ve.init(),ge=new p0(U,Ve),Ge=new Im(U,Ve,e,ge),Ee=new u0(U,Ve),Ge.reverseDepthBuffer&&p&&Ee.buffers.depth.setReversed(!0),Qe=new Bm(U),Ce=new Kg,A=new f0(U,Ve,Ee,Ce,Ge,ge,Qe),w=new Lm(v),V=new Nm(v),q=new Xd(U),Oe=new Cm(U,q),te=new Fm(U,q,Qe,Oe),Q=new Hm(U,te,q,Qe),F=new zm(U,Ge,A),he=new Pm(Ce),Ae=new Jg(v,w,V,Ve,Ge,Oe,he),_e=new _0(v,Ce),Se=new e0,Je=new a0(Ve),k=new Am(v,w,V,Ee,Q,d,l),xe=new c0(v,Q,Ge),N=new x0(U,Qe,Ge,Ee),ie=new Rm(U,Ve,Qe),se=new Om(U,Ve,Qe),Qe.programs=Ae.programs,v.capabilities=Ge,v.extensions=Ve,v.properties=Ce,v.renderLists=Se,v.shadowMap=xe,v.state=Ee,v.info=Qe}de();let $=new cl(v,U);this.xr=$,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(O,ee,!1))},this.getSize=function(S){return S.set(O,ee)},this.setSize=function(S,z,Y=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=S,ee=z,t.width=Math.floor(S*B),t.height=Math.floor(z*B),Y===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(O*B,ee*B).floor()},this.setDrawingBufferSize=function(S,z,Y){O=S,ee=z,B=Y,t.width=Math.floor(S*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,z,Y,Z){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,z,Y,Z),Ee.viewport(D.copy(le).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(re)},this.setScissor=function(S,z,Y,Z){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,z,Y,Z),Ee.scissor(X.copy(re).multiplyScalar(B).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(S){Ee.setScissorTest(Fe=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor.apply(k,arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha.apply(k,arguments)},this.clear=function(S=!0,z=!0,Y=!0){let Z=0;if(S){let H=!1;if(R!==null){let me=R.texture.format;H=me===Vl||me===Hl||me===zl}if(H){let me=R.texture.type,Te=me===Vn||me===Ei||me===Hs||me===cs||me===Fl||me===Ol,Le=k.getClearColor(),De=k.getClearAlpha(),We=Le.r,Xe=Le.g,ke=Le.b;Te?(m[0]=We,m[1]=Xe,m[2]=ke,m[3]=De,U.clearBufferuiv(U.COLOR,0,m)):(y[0]=We,y[1]=Xe,y[2]=ke,y[3]=De,U.clearBufferiv(U.COLOR,0,y))}else Z|=U.COLOR_BUFFER_BIT}z&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Se.dispose(),Je.dispose(),Ce.dispose(),w.dispose(),V.dispose(),Q.dispose(),Oe.dispose(),N.dispose(),Ae.dispose(),$.dispose(),$.removeEventListener("sessionstart",di),$.removeEventListener("sessionend",Js),Mn.stop()};function ne(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=Qe.autoReset,z=xe.enabled,Y=xe.autoUpdate,Z=xe.needsUpdate,H=xe.type;de(),Qe.autoReset=S,xe.enabled=z,xe.autoUpdate=Y,xe.needsUpdate=Z,xe.type=H}function ce(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Be(S){let z=S.target;z.removeEventListener("dispose",Be),nt(z)}function nt(S){ut(S),Ce.remove(S)}function ut(S){let z=Ce.get(S).programs;z!==void 0&&(z.forEach(function(Y){Ae.releaseProgram(Y)}),S.isShaderMaterial&&Ae.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,Y,Z,H,me){z===null&&(z=ze);let Te=H.isMesh&&H.matrixWorld.determinant()<0,Le=Fi(S,z,Y,Z,H);Ee.setMaterial(Z,Te);let De=Y.index,We=1;if(Z.wireframe===!0){if(De=te.getWireframeAttribute(Y),De===void 0)return;We=2}let Xe=Y.drawRange,ke=Y.attributes.position,rt=Xe.start*We,mt=(Xe.start+Xe.count)*We;me!==null&&(rt=Math.max(rt,me.start*We),mt=Math.min(mt,(me.start+me.count)*We)),De!==null?(rt=Math.max(rt,0),mt=Math.min(mt,De.count)):ke!=null&&(rt=Math.max(rt,0),mt=Math.min(mt,ke.count));let yt=mt-rt;if(yt<0||yt===1/0)return;Oe.setup(H,Z,Le,Y,De);let jt,lt=ie;if(De!==null&&(jt=q.get(De),lt=se,lt.setIndex(jt)),H.isMesh)Z.wireframe===!0?(Ee.setLineWidth(Z.wireframeLinewidth*je()),lt.setMode(U.LINES)):lt.setMode(U.TRIANGLES);else if(H.isLine){let Ue=Z.linewidth;Ue===void 0&&(Ue=1),Ee.setLineWidth(Ue*je()),H.isLineSegments?lt.setMode(U.LINES):H.isLineLoop?lt.setMode(U.LINE_LOOP):lt.setMode(U.LINE_STRIP)}else H.isPoints?lt.setMode(U.POINTS):H.isSprite&&lt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)lt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))lt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ue=H._multiDrawStarts,Dn=H._multiDrawCounts,ct=H._multiDrawCount,dn=De?q.get(De).bytesPerElement:1,Oi=Ce.get(Z).currentProgram.getUniforms();for(let en=0;en<ct;en++)Oi.setValue(U,"_gl_DrawID",en),lt.render(Ue[en]/dn,Dn[en])}else if(H.isInstancedMesh)lt.renderInstances(rt,yt,H.count);else if(Y.isInstancedBufferGeometry){let Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dn=Math.min(Y.instanceCount,Ue);lt.renderInstances(rt,yt,Dn)}else lt.render(rt,yt)};function st(S,z,Y){S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=Gt,S.needsUpdate=!0,ot(S,z,Y),S.side=ri,S.needsUpdate=!0,ot(S,z,Y),S.side=un):ot(S,z,Y)}this.compile=function(S,z,Y=null){Y===null&&(Y=S),f=Je.get(Y),f.init(z),_.push(f),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),S!==Y&&S.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();let Z=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let me=H.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let Le=me[Te];st(Le,Y,H),Z.add(Le)}else st(me,Y,H),Z.add(me)}),_.pop(),f=null,Z},this.compileAsync=function(S,z,Y=null){let Z=this.compile(S,z,Y);return new Promise(H=>{function me(){if(Z.forEach(function(Te){Ce.get(Te).currentProgram.isReady()&&Z.delete(Te)}),Z.size===0){H(S);return}setTimeout(me,10)}Ve.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let zt=null;function Nt(S){zt&&zt(S)}function di(){Mn.stop()}function Js(){Mn.start()}let Mn=new Oh;Mn.setAnimationLoop(Nt),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(S){zt=S,$.setAnimationLoop(S),S===null?Mn.stop():Mn.start()},$.addEventListener("sessionstart",di),$.addEventListener("sessionend",Js),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,z,R),f=Je.get(S,_.length),f.init(z),_.push(f),Ie.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(Ie),ue=this.localClippingEnabled,oe=he.init(this.clippingPlanes,ue),g=Se.get(S,x.length),g.init(),x.push(g),$.enabled===!0&&$.isPresenting===!0){let me=v.xr.getDepthSensingMesh();me!==null&&fi(me,z,-1/0,v.sortObjects)}fi(S,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ae,J),Pe=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Pe&&k.addToRenderList(g,S),this.info.render.frame++,oe===!0&&he.beginShadows();let Y=f.state.shadowsArray;xe.render(Y,S,z),oe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,H=g.transmissive;if(f.setupLights(),z.isArrayCamera){let me=z.cameras;if(H.length>0)for(let Te=0,Le=me.length;Te<Le;Te++){let De=me[Te];Re(Z,H,S,De)}Pe&&k.render(S);for(let Te=0,Le=me.length;Te<Le;Te++){let De=me[Te];K(g,S,De,De.viewport)}}else H.length>0&&Re(Z,H,S,z),Pe&&k.render(S),K(g,S,z);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(v,S,z),Oe.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(f=_[_.length-1],oe===!0&&he.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function fi(S,z,Y,Z){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){Z&&we.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ie);let Te=Q.update(S),Le=S.material;Le.visible&&g.push(S,Te,Le,Y,we.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let Te=Q.update(S),Le=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),we.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),we.copy(Te.boundingSphere.center)),we.applyMatrix4(S.matrixWorld).applyMatrix4(Ie)),Array.isArray(Le)){let De=Te.groups;for(let We=0,Xe=De.length;We<Xe;We++){let ke=De[We],rt=Le[ke.materialIndex];rt&&rt.visible&&g.push(S,Te,rt,Y,we.z,ke)}}else Le.visible&&g.push(S,Te,Le,Y,we.z,null)}}let me=S.children;for(let Te=0,Le=me.length;Te<Le;Te++)fi(me[Te],z,Y,Z)}function K(S,z,Y,Z){let H=S.opaque,me=S.transmissive,Te=S.transparent;f.setupLightsView(Y),oe===!0&&he.setGlobalState(v.clippingPlanes,Y),Z&&Ee.viewport(D.copy(Z)),H.length>0&&at(H,z,Y),me.length>0&&at(me,z,Y),Te.length>0&&at(Te,z,Y),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Re(S,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Yt(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?wn:Vn,minFilter:Ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let me=f.state.transmissionRenderTarget[Z.id],Te=Z.viewport||D;me.setSize(Te.z,Te.w);let Le=v.getRenderTarget();v.setRenderTarget(me),v.getClearColor(L),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&k.render(Y);let De=v.toneMapping;v.toneMapping=si;let We=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),oe===!0&&he.setGlobalState(v.clippingPlanes,Z),at(S,Y,Z),A.updateMultisampleRenderTarget(me),A.updateRenderTargetMipmap(me),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ke=0,rt=z.length;ke<rt;ke++){let mt=z[ke],yt=mt.object,jt=mt.geometry,lt=mt.material,Ue=mt.group;if(lt.side===un&&yt.layers.test(Z.layers)){let Dn=lt.side;lt.side=Gt,lt.needsUpdate=!0,W(yt,Y,Z,jt,lt,Ue),lt.side=Dn,lt.needsUpdate=!0,Xe=!0}}Xe===!0&&(A.updateMultisampleRenderTarget(me),A.updateRenderTargetMipmap(me))}v.setRenderTarget(Le),v.setClearColor(L,G),We!==void 0&&(Z.viewport=We),v.toneMapping=De}function at(S,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,me=S.length;H<me;H++){let Te=S[H],Le=Te.object,De=Te.geometry,We=Z===null?Te.material:Z,Xe=Te.group;Le.layers.test(Y.layers)&&W(Le,z,Y,De,We,Xe)}}function W(S,z,Y,Z,H,me){S.onBeforeRender(v,z,Y,Z,H,me),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(v,z,Y,Z,S,me),H.transparent===!0&&H.side===un&&H.forceSinglePass===!1?(H.side=Gt,H.needsUpdate=!0,v.renderBufferDirect(Y,z,Z,H,S,me),H.side=ri,H.needsUpdate=!0,v.renderBufferDirect(Y,z,Z,H,S,me),H.side=un):v.renderBufferDirect(Y,z,Z,H,S,me),S.onAfterRender(v,z,Y,Z,H,me)}function ot(S,z,Y){z.isScene!==!0&&(z=ze);let Z=Ce.get(S),H=f.state.lights,me=f.state.shadowsArray,Te=H.state.version,Le=Ae.getParameters(S,H.state,me,z,Y),De=Ae.getProgramCacheKey(Le),We=Z.programs;Z.environment=S.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(S.isMeshStandardMaterial?V:w).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",Be),We=new Map,Z.programs=We);let Xe=We.get(De);if(Xe!==void 0){if(Z.currentProgram===Xe&&Z.lightsStateVersion===Te)return Mt(S,Le),Xe}else Le.uniforms=Ae.getUniforms(S),S.onBeforeCompile(Le,v),Xe=Ae.acquireProgram(Le,De),We.set(De,Xe),Z.uniforms=Le.uniforms;let ke=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=he.uniform),Mt(S,Le),Z.needsLights=Tu(S),Z.lightsStateVersion=Te,Z.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.lightProbe.value=H.state.probe,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.directionalShadowMap.value=H.state.directionalShadowMap,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotShadowMap.value=H.state.spotShadowMap,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMap.value=H.state.pointShadowMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Xe,Z.uniformsList=null,Xe}function Ye(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=rs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Mt(S,z){let Y=Ce.get(S);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Fi(S,z,Y,Z,H){z.isScene!==!0&&(z=ze),A.resetTextureUnits();let me=z.fog,Te=Z.isMeshStandardMaterial?z.environment:null,Le=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:_s,De=(Z.isMeshStandardMaterial?V:w).get(Z.envMap||Te),We=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xe=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!Y.morphAttributes.position,rt=!!Y.morphAttributes.normal,mt=!!Y.morphAttributes.color,yt=si;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=v.toneMapping);let jt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,lt=jt!==void 0?jt.length:0,Ue=Ce.get(Z),Dn=f.state.lights;if(oe===!0&&(ue===!0||S!==b)){let ln=S===b&&Z.id===M;he.setState(Z,S,ln)}let ct=!1;Z.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Dn.state.version||Ue.outputColorSpace!==Le||H.isBatchedMesh&&Ue.batching===!1||!H.isBatchedMesh&&Ue.batching===!0||H.isBatchedMesh&&Ue.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ue.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ue.instancing===!1||!H.isInstancedMesh&&Ue.instancing===!0||H.isSkinnedMesh&&Ue.skinning===!1||!H.isSkinnedMesh&&Ue.skinning===!0||H.isInstancedMesh&&Ue.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ue.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ue.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ue.instancingMorph===!1&&H.morphTexture!==null||Ue.envMap!==De||Z.fog===!0&&Ue.fog!==me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==he.numPlanes||Ue.numIntersection!==he.numIntersection)||Ue.vertexAlphas!==We||Ue.vertexTangents!==Xe||Ue.morphTargets!==ke||Ue.morphNormals!==rt||Ue.morphColors!==mt||Ue.toneMapping!==yt||Ue.morphTargetsCount!==lt)&&(ct=!0):(ct=!0,Ue.__version=Z.version);let dn=Ue.currentProgram;ct===!0&&(dn=ot(Z,z,H));let Oi=!1,en=!1,Ts=!1,vt=dn.getUniforms(),Sn=Ue.uniforms;if(Ee.useProgram(dn.program)&&(Oi=!0,en=!0,Ts=!0),Z.id!==M&&(M=Z.id,en=!0),Oi||b!==S){Ee.buffers.depth.getReversed()?(ve.copy(S.projectionMatrix),Ed(ve),Ad(ve),vt.setValue(U,"projectionMatrix",ve)):vt.setValue(U,"projectionMatrix",S.projectionMatrix),vt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Zn=vt.map.cameraPosition;Zn!==void 0&&Zn.setValue(U,pe.setFromMatrixPosition(S.matrixWorld)),Ge.logarithmicDepthBuffer&&vt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&vt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,en=!0,Ts=!0)}if(H.isSkinnedMesh){vt.setOptional(U,H,"bindMatrix"),vt.setOptional(U,H,"bindMatrixInverse");let ln=H.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),vt.setValue(U,"boneTexture",ln.boneTexture,A))}H.isBatchedMesh&&(vt.setOptional(U,H,"batchingTexture"),vt.setValue(U,"batchingTexture",H._matricesTexture,A),vt.setOptional(U,H,"batchingIdTexture"),vt.setValue(U,"batchingIdTexture",H._indirectTexture,A),vt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(U,"batchingColorTexture",H._colorsTexture,A));let Es=Y.morphAttributes;if((Es.position!==void 0||Es.normal!==void 0||Es.color!==void 0)&&F.update(H,Y,dn),(en||Ue.receiveShadow!==H.receiveShadow)&&(Ue.receiveShadow=H.receiveShadow,vt.setValue(U,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Sn.envMap.value=De,Sn.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(Sn.envMapIntensity.value=z.environmentIntensity),en&&(vt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&Su(Sn,Ts),me&&Z.fog===!0&&_e.refreshFogUniforms(Sn,me),_e.refreshMaterialUniforms(Sn,Z,B,ee,f.state.transmissionRenderTarget[S.id]),rs.upload(U,Ye(Ue),Sn,A)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(rs.upload(U,Ye(Ue),Sn,A),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&vt.setValue(U,"center",H.center),vt.setValue(U,"modelViewMatrix",H.modelViewMatrix),vt.setValue(U,"normalMatrix",H.normalMatrix),vt.setValue(U,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let ln=Z.uniformsGroups;for(let Zn=0,jn=ln.length;Zn<jn;Zn++){let uc=ln[Zn];N.update(uc,dn),N.bind(uc,dn)}}return dn}function Su(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Tu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,z,Y){Ce.get(S.texture).__webglTexture=z,Ce.get(S.depthTexture).__webglTexture=Y;let Z=Ce.get(S);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,z){let Y=Ce.get(S);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,Y=0){R=S,T=z,C=Y;let Z=!0,H=null,me=!1,Te=!1;if(S){let De=Ce.get(S);if(De.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(De.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(De.__hasExternalTextures)A.rebindTextures(S,Ce.get(S.texture).__webglTexture,Ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ke=S.depthTexture;if(De.__boundDepthTexture!==ke){if(ke!==null&&Ce.has(ke)&&(S.width!==ke.image.width||S.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}let We=S.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);let Xe=Ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?H=Xe[z][Y]:H=Xe[z],me=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?H=Ce.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?H=Xe[Y]:H=Xe,D.copy(S.viewport),X.copy(S.scissor),E=S.scissorTest}else D.copy(le).multiplyScalar(B).floor(),X.copy(re).multiplyScalar(B).floor(),E=Fe;if(Ee.bindFramebuffer(U.FRAMEBUFFER,H)&&Z&&Ee.drawBuffers(S,H),Ee.viewport(D),Ee.scissor(X),Ee.setScissorTest(E),me){let De=Ce.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,Y)}else if(Te){let De=Ce.get(S.texture),We=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,Y||0,We)}M=-1},this.readRenderTargetPixels=function(S,z,Y,Z,H,me,Te){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Le){Ee.bindFramebuffer(U.FRAMEBUFFER,Le);try{let De=S.texture,We=De.format,Xe=De.type;if(!Ge.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Z&&Y>=0&&Y<=S.height-H&&U.readPixels(z,Y,Z,H,ge.convert(We),ge.convert(Xe),me)}finally{let De=R!==null?Ce.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(S,z,Y,Z,H,me,Te){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Le=Le[Te]),Le){let De=S.texture,We=De.format,Xe=De.type;if(!Ge.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=S.width-Z&&Y>=0&&Y<=S.height-H){Ee.bindFramebuffer(U.FRAMEBUFFER,Le);let ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(z,Y,Z,H,ge.convert(We),ge.convert(Xe),0);let rt=R!==null?Ce.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(U.FRAMEBUFFER,rt);let mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Td(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.deleteBuffer(ke),U.deleteSync(mt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,z=null,Y=0){S.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1]);let Z=Math.pow(2,-Y),H=Math.floor(S.image.width*Z),me=Math.floor(S.image.height*Z),Te=z!==null?z.x:0,Le=z!==null?z.y:0;A.setTexture2D(S,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Te,Le,H,me),Ee.unbindTexture()},this.copyTextureToTexture=function(S,z,Y=null,Z=null,H=0){S.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,S=arguments[1],z=arguments[2],H=arguments[3]||0,Y=null);let me,Te,Le,De,We,Xe,ke,rt,mt,yt=S.isCompressedTexture?S.mipmaps[H]:S.image;Y!==null?(me=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,De=Y.min.x,We=Y.min.y,Xe=Y.isBox3?Y.min.z:0):(me=yt.width,Te=yt.height,Le=yt.depth||1,De=0,We=0,Xe=0),Z!==null?(ke=Z.x,rt=Z.y,mt=Z.z):(ke=0,rt=0,mt=0);let jt=ge.convert(z.format),lt=ge.convert(z.type),Ue;z.isData3DTexture?(A.setTexture3D(z,0),Ue=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Ue=U.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Ue=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Dn=U.getParameter(U.UNPACK_ROW_LENGTH),ct=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),Oi=U.getParameter(U.UNPACK_SKIP_ROWS),en=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,De),U.pixelStorei(U.UNPACK_SKIP_ROWS,We),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xe);let Ts=S.isDataArrayTexture||S.isData3DTexture,vt=z.isDataArrayTexture||z.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let Sn=Ce.get(S),Es=Ce.get(z),ln=Ce.get(Sn.__renderTarget),Zn=Ce.get(Es.__renderTarget);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,ln.__webglFramebuffer),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let jn=0;jn<Le;jn++)Ts&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(S).__webglTexture,H,Xe+jn),S.isDepthTexture?(vt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,H,mt+jn),U.blitFramebuffer(De,We,me,Te,ke,rt,me,Te,U.DEPTH_BUFFER_BIT,U.NEAREST)):vt?U.copyTexSubImage3D(Ue,H,ke,rt,mt+jn,De,We,me,Te):U.copyTexSubImage2D(Ue,H,ke,rt,mt+jn,De,We,me,Te);Ee.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vt?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ue,H,ke,rt,mt,me,Te,Le,jt,lt,yt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,H,ke,rt,mt,me,Te,Le,jt,yt.data):U.texSubImage3D(Ue,H,ke,rt,mt,me,Te,Le,jt,lt,yt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,ke,rt,me,Te,jt,lt,yt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,ke,rt,yt.width,yt.height,jt,yt.data):U.texSubImage2D(U.TEXTURE_2D,H,ke,rt,me,Te,jt,lt,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Oi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,en),H===0&&z.generateMipmaps&&U.generateMipmap(Ue),Ee.unbindTexture()},this.copyTextureToTexture3D=function(S,z,Y=null,Z=null,H=0){return S.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,S=arguments[2],z=arguments[3],H=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,z,Y,Z,H)},this.initRenderTarget=function(S){Ce.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,Ee.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var fs=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hl=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,h=rn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new pt,dh=new pt,_r=[],fh=new Wn,b0=new pt,Ps=new tt,Ls=new Xn,qn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),fh.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(fh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),Ls.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),e.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qi),dh.multiplyMatrices(n,Qi),Ps.matrixWorld=dh,Ps.raycast(e,_r);for(let a=0,o=_r.length;a<o;a++){let l=_r[a];l.instanceId=r,l.object=this,t.push(l)}_r.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hl(new Float32Array(s*this.count),s,this.count,Bl,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Xr=class extends ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$r=new P,qr=new P,ph=new pt,Ds=new Ai,xr=new Xn,io=new P,mh=new P,ul=class extends Bt{constructor(e=new bt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$r.fromBufferAttribute(t,s-1),qr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$r.distanceTo(qr);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,e.ray.intersectsSphere(xr)===!1)return;ph.copy(s).invert(),Ds.copy(e.ray).applyMatrix4(ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let f=h.getX(y),x=h.getX(y+1),_=br(this,e,Ds,l,f,x);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(d),f=br(this,e,Ds,l,y,g);f&&t.push(f)}}else{let d=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let y=d,g=m-1;y<g;y+=c){let f=br(this,e,Ds,l,y,y+1);f&&t.push(f)}if(this.isLineLoop){let y=br(this,e,Ds,l,m-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function br(i,e,t,n,s,r){let a=i.geometry.attributes.position;if($r.fromBufferAttribute(a,s),qr.fromBufferAttribute(a,r),t.distanceSqToSegment($r,qr,io,mh)>n)return;io.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(io);if(!(l<e.near||l>e.far))return{distance:l,point:mh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var gh=new P,yh=new P,dl=class extends ul{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gh.fromBufferAttribute(t,s),yh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gh.distanceTo(yh);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ci=class extends ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new pt,fl=new Ai,wr=new Xn,Mr=new P,ms=class extends Bt{constructor(e=new bt,t=new Ci){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;vh.copy(s).invert(),fl.copy(e.ray).applyMatrix4(vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=p,y=d;m<y;m++){let g=c.getX(m);Mr.fromBufferAttribute(u,g),_h(Mr,g,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=p,y=d;m<y;m++)Mr.fromBufferAttribute(u,m),_h(Mr,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _h(i,e,t,n,s,r,a){let o=fl.distanceSqToPoint(i);if(o<t){let l=new P;fl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],a=[],o=new P,l=new pt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends _n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pl=class extends Yr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sr=new P,so=new Xl,ro=new Xl,ao=new Xl,Ws=class extends _n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(h),d);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),so.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,y,g),ro.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,y,g),ao.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ro.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),ao.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(so.calc(l),ro.calc(l),ao.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function w0(i,e){let t=1-i;return t*t*e}function M0(i,e){return 2*(1-i)*i*e}function S0(i,e){return i*i*e}function Bs(i,e,t,n){return w0(i,e)+M0(i,t)+S0(i,n)}function T0(i,e){let t=1-i;return t*t*t*e}function E0(i,e){let t=1-i;return 3*t*t*i*e}function A0(i,e){return 3*(1-i)*i*i*e}function C0(i,e){return i*i*i*e}function zs(i,e,t,n,s){return T0(i,e)+E0(i,t)+A0(i,n)+C0(i,s)}var ml=class extends _n{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(e,s.x,r.x,a.x,o.x),zs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gl=class extends _n{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(e,s.x,r.x,a.x,o.x),zs(e,s.y,r.y,a.y,o.y),zs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends _n{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends _n{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends _n{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends _n{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(e,s.x,r.x,a.x),Bs(e,s.y,r.y,a.y),Bs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(xh(o,l.x,c.x,h.x,u.x),xh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},R0=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:Ws,CubicBezierCurve:ml,CubicBezierCurve3:gl,EllipseCurve:Yr,LineCurve:yl,LineCurve3:vl,QuadraticBezierCurve:_l,QuadraticBezierCurve3:Zr,SplineCurve:xl});var jr=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var gs=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new P,v=new P,I=new P;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],v),d(t[T+2],I),l(_,v,I,x)}function l(x,_,v,I){let T=I+1,C=[];for(let R=0;R<=T;R++){C[R]=[];let M=x.clone().lerp(v,R/T),b=_.clone().lerp(v,R/T),D=T-R;for(let X=0;X<=D;X++)X===0&&R===T?C[R][X]=M:C[R][X]=M.clone().lerp(b,X/D)}for(let R=0;R<T;R++)for(let M=0;M<2*(T-R)-1;M++){let b=Math.floor(M/2);M%2===0?(p(C[R][b+1]),p(C[R+1][b]),p(C[R][b])):(p(C[R][b+1]),p(C[R+1][b+1]),p(C[R+1][b]))}}function c(x){let _=new P;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(x),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let x=new P;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let v=g(x)/2/Math.PI+.5,I=f(x)/Math.PI+.5;a.push(v,1-I)}m(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],v=a[x+2],I=a[x+4],T=Math.max(_,v,I),C=Math.min(_,v,I);T>.9&&C<.1&&(_<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),I<.2&&(a[x+4]+=1))}}function p(x){r.push(x.x,x.y,x.z)}function d(x,_){let v=x*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let x=new P,_=new P,v=new P,I=new P,T=new be,C=new be,R=new be;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),T.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),I.copy(x).add(_).add(v).divideScalar(3);let D=g(I);y(T,b+0,x,D),y(C,b+2,_,D),y(R,b+4,v,D)}}function y(x,_,v,I){I<0&&x.x===1&&(a[_]=x.x-1),v.x===0&&v.z===0&&(a[_]=I/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Jr=class i extends gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var oi=class i extends gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ys=class i extends gs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xs=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,p=(t-e)/s,d=new P,m=new be;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let f=r+g/n*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=p}for(let y=0;y<s;y++){let g=y*(n+1);for(let f=0;f<n;f++){let x=f+g,_=x,v=x+n+1,I=x+n+2,T=x+1;o.push(_,v,T),o.push(v,I,T)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ri=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,p=new P,d=[],m=[],y=[],g=[];for(let f=0;f<=n;f++){let x=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let I=0;I<=t;I++){let T=I/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),p.copy(u).normalize(),y.push(p.x,p.y,p.z),g.push(T+v,1-_),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<t;x++){let _=h[f][x+1],v=h[f][x],I=h[f+1][x],T=h[f+1][x+1];(f!==0||a>0)&&d.push(_,v,T),(f!==n-1||l<Math.PI)&&d.push(v,I,T)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(y,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Kr=class i extends gs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xn=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,p=new P;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let y=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(y),u.y=(e+t*Math.cos(g))*Math.sin(y),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let y=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,f=(s+1)*(d-1)+m,x=(s+1)*d+m;a.push(y,g,x),a.push(g,f,x)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Qr=class i extends bt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new P,p=new P,d=new P,m=new P,y=new P,g=new P,f=new P;for(let _=0;_<=n;++_){let v=_/n*r*Math.PI*2;x(v,r,a,e,d),x(v+.01,r,a,e,m),g.subVectors(m,d),f.addVectors(m,d),y.crossVectors(g,f),f.crossVectors(y,g),y.normalize(),f.normalize();for(let I=0;I<=s;++I){let T=I/s*Math.PI*2,C=-t*Math.cos(T),R=t*Math.sin(T);u.x=d.x+(C*f.x+R*y.x),u.y=d.y+(C*f.y+R*y.y),u.z=d.z+(C*f.z+R*y.z),l.push(u.x,u.y,u.z),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(_/n),h.push(I/s)}}for(let _=1;_<=n;_++)for(let v=1;v<=s;v++){let I=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),C=(s+1)*_+v,R=(s+1)*(_-1)+v;o.push(I,T,R),o.push(T,C,R)}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2));function x(_,v,I,T,C){let R=Math.cos(_),M=Math.sin(_),b=I/v*_,D=Math.cos(b);C.x=T*(2+D)*.5*R,C.y=T*(2+D)*M*.5,C.z=T*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},$s=class i extends bt{constructor(e=new Zr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new be,h=new P,u=[],p=[],d=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(d,2));function y(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),x(),f()}function g(_){h=e.getPointAt(_/t,h);let v=a.normals[_],I=a.binormals[_];for(let T=0;T<=s;T++){let C=T/s*Math.PI*2,R=Math.sin(C),M=-Math.cos(C);l.x=M*v.x+R*I.x,l.y=M*v.y+R*I.y,l.z=M*v.z+R*I.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let v=1;v<=s;v++){let I=(s+1)*(_-1)+(v-1),T=(s+1)*_+(v-1),C=(s+1)*_+v,R=(s+1)*(_-1)+v;m.push(I,T,R),m.push(T,C,R)}}function x(){for(let _=0;_<=t;_++)for(let v=0;v<=s;v++)c.x=_/t,c.y=v/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new R0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ea=class extends Tt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}};function Tr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=e,o=2*t-n;break;case yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=e,l=2*n-t;break;case yc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,f=-p*g+2*p*y-p*m,x=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*m+1,_=(-1-d)*g+(1.5+d)*y+.5*m,v=d*g-d*y;for(let I=0;I!==o;++I)r[I]=f*a[h+I]+x*a[c+I]+_*a[l+I]+v*a[u+I];return r}},wl=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Ml=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case qo:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return qo;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&I0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,p=u-n,d=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[p+m]||y!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,p=a*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=qo;var Ii=class extends bn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Pr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends bn{};Sl.prototype.ValueTypeName="color";var Tl=class extends bn{};Tl.prototype.ValueTypeName="number";var El=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends bn{InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends bn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Pr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends bn{};Al.prototype.ValueTypeName="vector";var Cl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},P0=new Cl,Rl=class{constructor(e){this.manager=e!==void 0?e:P0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var na=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=bh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function bh(){return performance.now()}var $l="\\[\\]\\.:\\/",L0=new RegExp("["+$l+"]","g"),ql="[^"+$l+"]",D0="[^"+$l.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",ql),N0=/(WCOD+)?/.source.replace("WCOD",D0),U0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),O0=new RegExp("^"+k0+N0+U0+F0+"$"),B0=["material","materials","bones","map"],Il=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L0,"")}static parseTrackName(e){let t=O0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);B0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Il;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dy=new Float32Array(1);var qs=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ia=class extends dl{constructor(e=10,t=10,n=4473924,s=8947848){n=new He(n),s=new He(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,d=0,m=-o;p<=t;p++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);let y=p===r?n:s;y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3,y.toArray(c,d),d+=3}let h=new bt;h.setAttribute("position",new Ke(l,3)),h.setAttribute("color",new Ke(c,3));let u=new Xr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var sa=class extends Gn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var on=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},z0=new Gs(-1,1,1,-1,0,1),Yl=class extends bt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},H0=new Yl,hi=class{constructor(e){this._mesh=new tt(H0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,z0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ca=class extends on{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ci.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new hi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zs=class extends on{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ha=class extends on{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ua=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new be);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ca(la),this.copyPass.material.blending=Cn,this.clock=new na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Zs!==void 0&&(a instanceof Zs?n=!0:a instanceof ha&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var da=class extends on{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Wh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ws=class i extends on{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,a,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Yt(r,a,{type:wn});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Yt(r,a,{type:wn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Wh;this.highPassUniforms=ci.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=la;this.copyUniforms=ci.clone(h.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new xt,this.fsQuad=new hi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Tt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ws.BlurDirectionX=new be(1,0);ws.BlurDirectionY=new be(0,1);var Xh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var fa=class extends on{constructor(){super();let e=Xh;this.uniforms=ci.clone(e.uniforms),this.material=new ea({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new hi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===ht&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Pl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===kl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Nl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var V0=`
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`,G0=`
${V0}
uniform float uTime; uniform float uAmp; uniform float uLevel;
varying vec3 vNormal; varying vec3 vView; varying float vDisp; varying vec3 vPos;
void main(){
  vec3 dir = normalize(position);
  float n  = snoise(dir*1.5 + vec3(0.0, uTime*0.30, uTime*0.18));
  float n2 = snoise(dir*3.6 - vec3(uTime*0.45, 0.0, uTime*0.2));
  float d  = (n*0.30 + n2*0.07) * uAmp * (0.7 + uLevel*0.9);
  vec3 np = position + normal * d;
  vDisp = d; vPos = np;
  vec4 mv = modelViewMatrix * vec4(np, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,W0=`
uniform vec3 uA; uniform vec3 uB; uniform vec3 uC; uniform float uAlpha; uniform float uTime;
varying vec3 vNormal; varying vec3 vView; varying float vDisp; varying vec3 vPos;
void main(){
  vec3 N = normalize(vNormal); vec3 V = normalize(vView);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.4);
  float k = clamp(vDisp*2.6 + 0.5, 0.0, 1.0);
  vec3 base = mix(uA, uB, k);
  base = mix(base, uC, smoothstep(0.62, 1.0, k));
  float bands = 0.5 + 0.5*sin(vPos.y*9.0 + uTime*1.4 + vDisp*18.0);
  vec3 col = base*(0.2 + 0.38*bands) + uC*fres*0.7 + uA*0.05;
  gl_FragColor = vec4(col, (0.5 + fres*0.4) * uAlpha);
}`;function $h(i,{reduced:e=!1,lowPower:t=!1}={}){let n=new ds({canvas:i,antialias:!t,alpha:!0,powerPreference:"high-performance"}),s=Math.min(window.devicePixelRatio||1,t?1:1.6);n.setPixelRatio(s),n.setClearColor(0,0),n.toneMapping=Ys,n.toneMappingExposure=1.05;let r=new fs,a=new Ot(46,1,.1,120);a.position.set(0,0,9.5);let o={hero:["#22d3ee","#8b5cf6","#f0abfc"],brief:["#6366f1","#8b5cf6","#22d3ee"],harm:["#fb7185","#a855f7","#fbbf24"],lab:["#22d3ee","#3b82f6","#a78bfa"],wm:["#34d399","#22d3ee","#fbbf24"],policy:["#60a5fa","#818cf8","#22d3ee"],verdict:["#34d399","#22d3ee","#f0abfc"]},l=pe=>new He(pe),c=o.hero.map(l),h=o.hero.map(l),u=new sn;r.add(u);let p={uTime:{value:0},uAmp:{value:1},uLevel:{value:0},uAlpha:{value:1},uA:{value:c[0]},uB:{value:c[1]},uC:{value:c[2]}},d=new tt(new oi(1.7,t?24:40),new Tt({vertexShader:G0,fragmentShader:W0,uniforms:p,transparent:!0}));u.add(d);let m=new tt(new oi(2.12,3),new xt({color:c[2],wireframe:!0,transparent:!0,opacity:.16,blending:At,depthWrite:!1}));u.add(m);let y=128,g=new Rn(.035,1,.035);g.translate(0,.5,0);let f=new xt({vertexColors:!1,transparent:!0,opacity:.95,blending:At,depthWrite:!1}),x=new qn(g,f,y);x.instanceColor=new ps(new Float32Array(y*3),3);let _=new sn;_.add(x),_.rotation.x=Math.PI/2.6,_.rotation.z=-.25,u.add(_);let v=new Bt,I=new He,T=(pe,we)=>new xt({color:pe,transparent:!0,opacity:we,blending:At,depthWrite:!1}),C=new tt(new xn(3.05,.006,8,220),T(c[0],.5)),R=new tt(new xn(3.5,.004,8,220),T(c[1],.4));C.rotation.x=Math.PI/2.6,C.rotation.z=-.25,R.rotation.x=Math.PI/2.1,R.rotation.y=.5,u.add(C,R);let M=t?1400:3200,b=new Float32Array(M*3),D=new Float32Array(M*3);for(let pe=0;pe<M;pe++){let we=3.2+Math.pow(Math.random(),.7)*16,ze=Math.random()*Math.PI*2,Pe=Math.acos(2*Math.random()-1);b[pe*3]=we*Math.sin(Pe)*Math.cos(ze),b[pe*3+1]=we*Math.sin(Pe)*Math.sin(ze)*.75,b[pe*3+2]=we*Math.cos(Pe)-4,I.setHSL(.5+Math.random()*.25,.8,.6+Math.random()*.25),D.set([I.r,I.g,I.b],pe*3)}let X=new bt;X.setAttribute("position",new Rt(b,3)),X.setAttribute("color",new Rt(D,3));let E=new ms(X,new Ci({size:.028,vertexColors:!0,transparent:!0,opacity:.85,blending:At,depthWrite:!1,sizeAttenuation:!0}));r.add(E);let L=[];[new oi(.5,0),new ys(.55,0),new Qr(.35,.1,80,10),new Kr(.6,0),new xn(.45,.07,8,28),new Jr(.45,0)].forEach((pe,we)=>{let ze=new tt(pe,new xt({color:c[we%3],wireframe:!0,transparent:!0,opacity:.26,blending:At,depthWrite:!1})),Pe=we%2===0?-1:1;ze.userData={side:Pe,x:8.2+we%3*.7,y:(we-2.5)*1.5,ph:we*1.7,z:-3-we%3*1.3,spin:new P(Math.random(),Math.random(),Math.random()).multiplyScalar(.5)},r.add(ze),L.push(ze)});let O=new ua(n);O.addPass(new da(r,a));let ee=new ws(new be(256,256),.55,.55,.32);O.addPass(ee),O.addPass(new fa);let B={x:0,y:0,sx:0,sy:0,speed:0},ae=0,J=1,le=!0,re=0,Fe=performance.now(),j="hero",oe=0;function ue(){let pe=window.innerWidth,we=window.innerHeight;J=pe/we,n.setSize(pe,we,!1),O.setSize(pe,we),ee.resolution.set(pe*.5,we*.5),a.aspect=J,a.updateProjectionMatrix()}window.addEventListener("resize",ue),ue(),window.addEventListener("pointermove",pe=>{let we=pe.clientX/window.innerWidth*2-1,ze=pe.clientY/window.innerHeight*2-1;B.speed=Math.min(1,B.speed+Math.hypot(we-B.x,ze-B.y)*3),B.x=we,B.y=ze},{passive:!0}),window.addEventListener("scroll",()=>{ae=window.scrollY/window.innerHeight},{passive:!0}),ae=window.scrollY/window.innerHeight,document.addEventListener("visibilitychange",()=>{le=!document.hidden,Fe=performance.now()});let ve=e?.25:1;function Ie(){requestAnimationFrame(Ie);let pe=performance.now();if(!le){Fe=pe;return}if(ae>1.4&&oe++&1)return;let we=Math.min(.05,Math.max(0,(pe-Fe)/1e3))*ve;Fe=pe,re+=we,B.speed*=.94,B.sx+=(B.x-B.sx)*.05,B.sy+=(B.y-B.sy)*.05;for(let q=0;q<3;q++)c[q].lerp(h[q],.04);let ze=.5+.5*Math.sin(re*2.1)*Math.sin(re*.63+1.3),Pe=Math.min(1,.25+ze*.55+B.speed*.5);p.uTime.value=re,p.uLevel.value+=(Pe-p.uLevel.value)*.1;let je=Math.min(ae,2.5),U=J>1.15,Ct=U?3.5:0,Ve=U?.1:2.1,Ge=U?7.6:2.8,Ee=Math.min(je,1),Qe=li.lerp(Ct,Ge,Ee),Ce=li.lerp(Ve,U?-.4:3.6,Ee),A=li.lerp(U?.92:.78,U?.78:.5,Ee);u.position.x+=(Qe+B.sx*.35-u.position.x)*.06,u.position.y+=(Ce-B.sy*.25-u.position.y)*.06;let w=u.scale.x+(A-u.scale.x)*.06;u.scale.setScalar(w),u.rotation.y=re*.12+B.sx*.5,u.rotation.x=Math.sin(re*.2)*.08+B.sy*.3;let V=li.lerp(1,U?.6:.14,Math.min(je/1.2,1));p.uAlpha.value=V,m.material.opacity=.14*V,f.opacity=.8*Math.max(V,.15),C.material.opacity=.45*V,R.material.opacity=.35*V,m.rotation.y=-re*.18,m.rotation.x=re*.1,C.rotation.z=-.25+re*.05,R.rotation.y=.5+re*.07,p.uA.value.copy(c[0]),p.uB.value.copy(c[1]),p.uC.value.copy(c[2]),m.material.color.copy(c[2]),C.material.color.copy(c[0]),R.material.color.copy(c[1]);for(let q=0;q<y;q++){let te=q/y*Math.PI*2,Ae=.06+Math.abs(Math.sin(re*1.9+q*.33)*Math.sin(re*.8+q*.12))*(.4+.6*Math.abs(Math.sin(te*3+re)))*(.35+Pe*.9);v.position.set(Math.cos(te)*2.55,0,Math.sin(te)*2.55),v.rotation.set(Math.PI/2*0,0,0),v.lookAt(v.position.x*2,0,v.position.z*2),v.rotateX(Math.PI/2),v.scale.set(1,Ae,1),v.updateMatrix(),x.setMatrixAt(q,v.matrix),I.copy(c[0]).lerp(c[2],.5+.5*Math.sin(te*2+re*.6)),x.setColorAt(q,I)}x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0,_.rotation.y=re*.2,E.rotation.y=re*.02+B.sx*.08,E.rotation.x=B.sy*.05,E.position.z=-je*.8,E.material.opacity=.85-Math.min(je,2)*.12,L.forEach((q,te)=>{let Q=q.userData;q.position.set(Q.side*Q.x+Math.sin(re*.25+Q.ph)*.5,Q.y+Math.sin(re*.35+Q.ph)*.9-ae*.5,Q.z),q.rotation.x+=Q.spin.x*we,q.rotation.y+=Q.spin.y*we,q.rotation.z+=Q.spin.z*we,q.material.color.copy(c[te%3])}),a.position.x+=(B.sx*.5-a.position.x)*.03,a.position.y+=(-B.sy*.3-a.position.y)*.03,a.lookAt(0,0,0),ee.strength=li.lerp(.55,.28,Math.min(je/1.2,1)),O.render()}return requestAnimationFrame(Ie),{setHue(pe){!o[pe]||pe===j||(j=pe,o[pe].forEach((we,ze)=>h[ze].set(we)))},pulse(){B.speed=1}}}var qh={type:"change"},jl={type:"start"},Zh={type:"end"},pa=new Ai,Yh=new gn,X0=Math.cos(70*li.DEG2RAD),Lt=new P,Jt=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zl=1e-6,ma=class extends sa{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new vn,this._lastTargetPosition=new P,this._quat=new vn().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qs,this._sphericalDelta=new qs,this._scale=1,this._panOffset=new P,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new P,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q0.bind(this),this._onPointerDown=$0.bind(this),this._onPointerUp=Y0.bind(this),this._onContextMenu=ty.bind(this),this._onMouseWheel=J0.bind(this),this._onKeyDown=K0.bind(this),this._onTouchStart=Q0.bind(this),this._onTouchMove=ey.bind(this),this._onMouseDown=Z0.bind(this),this._onMouseMove=j0.bind(this),this._interceptControlDown=ny.bind(this),this._interceptControlUp=iy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qh),this.update(),this.state=dt.NONE}update(e=null){let t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Jt:n>Math.PI&&(n-=Jt),s<-Math.PI?s+=Jt:s>Math.PI&&(s-=Jt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Lt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(pa.origin.copy(this.object.position),pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pa.direction))<X0?this.object.lookAt(this.target):(Yh.setFromNormalAndCoplanarPoint(this.object.up,this.target),pa.intersectPlane(Yh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zl||this._lastTargetPosition.distanceToSquared(this.target)>Zl?(this.dispatchEvent(qh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jt/60*this.autoRotateSpeed*e:Jt/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Lt.copy(s).sub(this.target);let r=Lt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Jt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Jt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Jt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function q0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Y0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zh),this.state=dt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Z0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case Li.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case Li.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(jl)}function j0(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function J0(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(jl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Zh))}function K0(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Q0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(jl)}function ey(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function ty(i){this.enabled!==!1&&i.preventDefault()}function ny(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Dt=Math.random,ui={good:new He("#67e8f9"),marked:new He("#bbf7d0"),bad:new He("#fb7185"),amber:new He("#fbbf24")};function jh(i,{reduced:e=!1,onEvent:t=()=>{}}={}){let n=i.querySelector("canvas"),s=i.querySelector(".flow-labels"),r=new ds({canvas:n,antialias:!0,alpha:!0});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setClearColor(0,0);let a=new fs,o=new sn;a.add(o);let l=new Ot(42,1,.1,100),c=new ma(l,n);c.enableZoom=!1,c.enablePan=!1,c.enableDamping=!0,c.dampingFactor=.06,c.rotateSpeed=.6,c.minPolarAngle=.95,c.maxPolarAngle=1.7,c.minAzimuthAngle=-.8,c.maxAzimuthAngle=.8,c.target.set(0,.3,0),window.matchMedia("(pointer: coarse)").matches&&(c.enabled=!1,n.style.touchAction="pan-y");let h={maliciousRate:.005,consentBlock:.97,consentDrop:.06,pfRecall:.88,pfFalse:.015,textRecall:.79,textFalse:.02,preShare:1,pfShare:.5,scamShare:.5},u=!0,p=30,d=K=>Math.round(K*100)+"%",m=K=>(K*100).toFixed(1).replace(/\.0$/,"")+"%",y=new Ws([new P(-9.2,-.9,.6),new P(-6.2,.5,-.6),new P(-3.1,-.3,.7),new P(0,.7,-.35),new P(3.1,-.4,.55),new P(6.2,.55,-.5),new P(9.2,-.35,.35)],!1,"catmullrom",.5),g=400,f=y.computeFrenetFrames(g,!1),x=new tt(new $s(y,140,1,14,!1),new xt({color:8490232,wireframe:!0,transparent:!0,opacity:.085,depthWrite:!1})),_=new tt(new $s(y,60,.98,20,!1),new xt({color:6514417,transparent:!0,opacity:.045,side:Gt,depthWrite:!1}));o.add(x,_);let v=new ia(36,36,5195493,3223169);v.position.y=-3.2,v.material.transparent=!0,v.material.opacity=.28,o.add(v);let I=[{key:"consent",t:.235,color:"#22d3ee",title:"Live consent",sub:()=>`blocks ${d(h.consentBlock)} \xB7 ${m(h.consentDrop)} drop off`},{key:"pf",t:.455,color:"#a78bfa",title:"Public-figure check",sub:()=>`catches ${d(h.pfRecall)} \xB7 ${m(h.pfFalse)} false flags`},{key:"text",t:.675,color:"#f0abfc",title:"Text check",sub:()=>`flags ${d(h.textRecall)} \xB7 ${d(h.textFalse)} false +`},{key:"wm",t:.875,color:"#34d399",title:"Watermark + label",sub:()=>"every output marked"}],T=new P(0,0,1);I.forEach((K,Re)=>{K.i=Re,K.flash=0,K.pos=y.getPoint(K.t);let at=y.getTangent(K.t).normalize(),W=new sn;W.position.copy(K.pos),W.quaternion.setFromUnitVectors(T,at);let ot=new He(K.color),Ye=Fi=>new xt({color:ot,transparent:!0,opacity:Fi,blending:At,depthWrite:!1,side:un});K.torus=new tt(new xn(1.38,.06,14,72),Ye(.95)),K.disc=new tt(new jr(1.34,48),Ye(.07)),K.halo=new tt(new Xs(1.62,1.68,72),Ye(.4)),K.spin=new tt(new xn(1.85,.022,8,80,Math.PI*1.15),Ye(.7)),K.spin2=new tt(new xn(2.1,.014,8,80,Math.PI*.7),Ye(.45)),W.add(K.torus,K.disc,K.halo,K.spin,K.spin2),K.group=W,o.add(W);let Mt=document.createElement("div");Mt.className="flow-label",Mt.style.setProperty("--gc",K.color),Mt.innerHTML=`<i>${Re+1}</i><b>${K.title}</b><span></span>`,s.appendChild(Mt),K.el=Mt,K.subEl=Mt.querySelector("span")});let C=y.getPoint(0),R=y.getPoint(1),M=y.getTangent(1).normalize(),b=new tt(new xn(1,.04,10,56),new xt({color:9684477,transparent:!0,opacity:.8,blending:At}));b.position.copy(C),b.quaternion.setFromUnitVectors(T,y.getTangent(0).normalize()),o.add(b);let D=new sn;D.position.copy(R).addScaledVector(M,.9);let X=new tt(new oi(.55,1),new xt({color:3462041,wireframe:!0,transparent:!0,opacity:.9,blending:At})),E=new tt(new Ri(.42,20,20),new xt({color:3462041,transparent:!0,opacity:.25,blending:At,depthWrite:!1})),L=new tt(new Xs(.6,.66,56),new xt({color:16478597,transparent:!0,opacity:0,blending:At,side:un,depthWrite:!1}));D.add(X,E,L),o.add(D);let G=y.getPoint(.565).add(new P(0,4.5,-.6)),O=new tt(new Rn(2.4,1.1,1.3),new xt({color:16498468,wireframe:!0,transparent:!0,opacity:.55,blending:At}));O.position.copy(G);let ee=new tt(new Rn(2.3,1,1.2),new xt({color:16498468,transparent:!0,opacity:.05,blending:At,depthWrite:!1}));ee.position.copy(G),o.add(O,ee);let B=0,ae=0,J=0,le=(K,Re,at)=>{let W=document.createElement("div");return W.className="flow-label flow-label--node "+K,W.innerHTML=Re,s.appendChild(W),{el:W,pos:at}},re=[le("","<b>Upload a sample</b><span>30 s of audio</span>",C.clone().add(new P(0,1.9,0))),le("","<b>Output</b><span>MP3 \xB7 phone \xB7 web</span>",D.position.clone().add(new P(0,1.5,0))),le("flow-label--amber","<b>Human review</b><span>held, not banned</span>",G.clone().add(new P(0,1,0)))],Fe=520,j=36,oe=new Ri(.075,10,8),ue=new Ri(.17,8,6),ve=new ys(.17,0),Ie=new Ri(.34,8,6),pe=new xt({}),we=new xt({transparent:!0,opacity:.16,blending:At,depthWrite:!1}),ze=new qn(oe,pe,Fe),Pe=new qn(ue,we,Fe),je=new qn(ve,pe,j),U=new qn(Ie,we,j);[ze,Pe,je,U].forEach(K=>{K.frustumCulled=!1;for(let Re=0;Re<K.count;Re++)K.setColorAt(Re,ui.good);o.add(K)});let Ct=(K,Re,at,W)=>Array.from({length:K},(ot,Ye)=>({kind:Re,idx:Ye,mesh:at,halo:W,active:!1,t:0,speed:0,rad:0,ang:0,spin:0,fate:null,state:"run",timer:0,pos:new P,from:new P,vy:0,scale:1,manual:!1,color:ui.good,marked:!1})),Ve=Ct(Fe,"good",ze,Pe),Ge=Ct(j,"bad",je,U),Ee=new Bt,Qe=new pt().makeScale(0,0,0);for(let K=0;K<Fe;K++)ze.setMatrixAt(K,Qe),Pe.setMatrixAt(K,Qe);for(let K=0;K<j;K++)je.setMatrixAt(K,Qe),U.setMatrixAt(K,Qe);let Ce=480,A=new Float32Array(Ce*3),w=new Float32Array(Ce*3),V=new Float32Array(Ce*3),q=new Float32Array(Ce*3),te=new Float32Array(Ce),Q=0,Ae=new bt;Ae.setAttribute("position",new Rt(A,3)),Ae.setAttribute("color",new Rt(w,3));let _e=new ms(Ae,new Ci({size:.13,vertexColors:!0,transparent:!0,blending:At,depthWrite:!1}));_e.frustumCulled=!1,o.add(_e);let Se=new P;function Je(K,Re,at=26,W=1){for(let ot=0;ot<at;ot++){let Ye=Q++%Ce;A[Ye*3]=K.x,A[Ye*3+1]=K.y,A[Ye*3+2]=K.z,Se.set(Dt()-.5,Dt()-.5,Dt()-.5).normalize().multiplyScalar((1.2+Dt()*2.6)*W),q[Ye*3]=Se.x,q[Ye*3+1]=Se.y,q[Ye*3+2]=Se.z,V[Ye*3]=Re.r,V[Ye*3+1]=Re.g,V[Ye*3+2]=Re.b,te[Ye]=1}}function he(K){if(!u)return{type:K==="bad"?"escape":"pass"};if(K==="good")return Dt()<h.consentDrop?{type:"drop",gate:0}:Dt()<h.pfFalse?{type:"flag",gate:1}:Dt()<h.textFalse?{type:"flag",gate:2}:{type:"pass"};let Re=Dt()<h.preShare,at=Dt()<h.pfShare,W=Dt()<h.scamShare;return Re&&Dt()<h.consentBlock?{type:"block",gate:0}:at&&Dt()<h.pfRecall?{type:"block",gate:1}:W&&Dt()<h.textRecall?{type:"block",gate:2}:{type:"escape"}}let xe={goodOut:0,goodDrop:0,goodFlag:0,badBlock:0,badEscape:0},k=K=>t({...K,stats:{...xe}});function F(K,Re=!1){let W=(K==="good"?Ve:Ge).find(ot=>!ot.active);return W?(W.active=!0,W.t=0,W.state="run",W.manual=Re,W.marked=!1,W.speed=(e?.05:.088)+Dt()*.02,W.rad=Math.sqrt(Dt())*.72,W.ang=Dt()*Math.PI*2,W.spin=(Dt()<.5?-1:1)*(.8+Dt()*1.8),W.fate=he(K),W.scale=Re?1.9:1,W.color=K==="good"?ui.good:ui.bad,W.timer=0,se(W,W.color),!0):!1}let ie=!1;function se(K,Re){K.color=Re,K.mesh.setColorAt(K.idx,Re),K.halo.setColorAt(K.idx,Re),ie=!0}function ge(K){K.active=!1,K.mesh.setMatrixAt(K.idx,Qe),K.halo.setMatrixAt(K.idx,Qe)}let Oe=new P,N=new P;function de(K,Re){let at=Math.min(Math.max(K.t,0),1),W=Math.round(at*g);y.getPoint(at,K.pos);let ot=K.rad;for(let Mt of I){let Fi=(at-Mt.t)/.02;ot*=1-.5*Math.exp(-Fi*Fi)}let Ye=K.ang+Re*K.spin;Oe.copy(f.normals[W]),N.copy(f.binormals[W]),K.pos.addScaledVector(Oe,Math.cos(Ye)*ot).addScaledVector(N,Math.sin(Ye)*ot)}let $=new P,ne=new P;function fe(K,Re){if(Re.flash=Math.max(Re.flash,.55),!K.fate||K.fate.gate!==Re.i)return;let at=K.fate;at.type==="drop"?(K.state="fall",K.timer=0,K.vy=.2,se(K,ui.amber),xe.goodDrop++,k({type:"drop",kind:"good",gate:Re.key})):at.type==="flag"?(K.state="divert",K.timer=0,K.from.copy(K.pos),se(K,ui.amber),xe.goodFlag++,k({type:"flag",kind:"good",gate:Re.key})):at.type==="block"&&(Je(K.pos,ui.bad,34,1.2),Re.flash=1.4,xe.badBlock++,k({type:"block",kind:"bad",gate:Re.key,manual:K.manual}),ge(K))}function ce(){let K=i.clientWidth,Re=i.clientHeight;if(!K||!Re)return;r.setSize(K,Re,!1);let at=K/Re;l.aspect=at;let W=Math.max(14.5,(at<1?25:31)/at);l.position.set(0,W*.2,W),l.updateProjectionMatrix(),c.update()}new ResizeObserver(ce).observe(i),ce();let Be=!0,nt=!0;new IntersectionObserver(([K])=>{Be=K.isIntersecting},{threshold:.02}).observe(i),document.addEventListener("visibilitychange",()=>{nt=!document.hidden,zt=performance.now()});let ut=new P;function st(K,Re,at=2.15){ut.copy(Re),ut.y+=at,o.localToWorld(ut),ut.project(l);let W=i.clientWidth,ot=i.clientHeight,Ye=(ut.x*.5+.5)*W,Mt=(-ut.y*.5+.5)*ot;K.style.transform=`translate(${Ye.toFixed(1)}px, ${Mt.toFixed(1)}px) translate(-50%, -100%)`,K.style.opacity=ut.z<1?"":"0"}let zt=performance.now(),Nt=0,di=0,Js=0;function Mn(){requestAnimationFrame(Mn);let K=performance.now();if(!Be||!nt){zt=K;return}let Re=Math.min(.05,Math.max(0,(K-zt)/1e3));for(zt=K,Nt+=Re,o.rotation.y=e?0:Math.sin(Nt*.18)*.16,di+=Re*p;di>=1;)di-=1,F(Dt()<h.maliciousRate?"bad":"good");let at=Ve.concat(Ge);for(let W of at){if(!W.active)continue;if(W.state==="run"){let Ye=W.t;W.t+=W.speed*Re;for(let Mt of I)if(Ye<Mt.t&&W.t>=Mt.t&&(fe(W,Mt),!W.active))break;if(!W.active)continue;W.state==="run"&&(W.t>=1?(W.state="done",W.timer=0,W.from.copy(W.pos),W.kind==="good"?(xe.goodOut++,ae=Math.max(ae,.5),k({type:"deliver",kind:"good"})):(xe.badEscape++,J=1,ae=1.4,k({type:"escape",kind:"bad",manual:W.manual}))):(W.kind==="good"&&!W.marked&&W.t>I[3].t&&(W.marked=!0,se(W,ui.marked)),de(W,Nt)))}if(W.state==="fall"){if(W.timer+=Re,W.vy+=7*Re,W.pos.y-=W.vy*Re,W.pos.x+=.25*Re,W.scale=Math.max(0,1-W.timer/1.3),W.timer>1.3){ge(W);continue}}else if(W.state==="divert"){W.timer+=Re;let Ye=Math.min(W.timer/1.5,1),Mt=Ye*Ye*(3-2*Ye);if($.copy(W.from).lerp(G,Mt),$.y+=Math.sin(Mt*Math.PI)*1.6,W.pos.copy($),W.scale=1-.55*Mt,Ye>=1){B=1,ge(W);continue}}else if(W.state==="done"){W.timer+=Re;let Ye=Math.min(W.timer/.7,1);if(ne.copy(D.position),W.pos.copy(W.from).lerp(ne,Ye),W.scale=(W.manual?1.9:1)*(1-Ye),Ye>=1){ge(W);continue}}let ot=W.scale*(W.kind==="bad"?1+.15*Math.sin(Nt*9+W.idx):1);Ee.position.copy(W.pos),Ee.scale.setScalar(ot),W.kind==="bad"?Ee.rotation.set(Nt*2+W.idx,Nt*1.6,0):Ee.rotation.set(0,0,0),Ee.updateMatrix(),W.mesh.setMatrixAt(W.idx,Ee.matrix),Ee.scale.setScalar(ot*(W.manual?1.3:1)),Ee.updateMatrix(),W.halo.setMatrixAt(W.idx,Ee.matrix)}if(ze.instanceMatrix.needsUpdate=Pe.instanceMatrix.needsUpdate=!0,je.instanceMatrix.needsUpdate=U.instanceMatrix.needsUpdate=!0,ie){for(let W of[ze,Pe,je,U])W.instanceColor.needsUpdate=!0;ie=!1}for(let W=0;W<Ce;W++){if(te[W]<=0){w[W*3]=w[W*3+1]=w[W*3+2]=0;continue}te[W]-=Re*1.25,q[W*3]*=.96,q[W*3+1]*=.96,q[W*3+2]*=.96,A[W*3]+=q[W*3]*Re,A[W*3+1]+=q[W*3+1]*Re,A[W*3+2]+=q[W*3+2]*Re;let ot=Math.max(te[W],0);w[W*3]=V[W*3]*ot,w[W*3+1]=V[W*3+1]*ot,w[W*3+2]=V[W*3+2]*ot}Ae.attributes.position.needsUpdate=!0,Ae.attributes.color.needsUpdate=!0;for(let W of I){W.flash*=.9;let ot=u?1:.18;W.torus.material.opacity=(.6+W.flash*.7)*ot+.05,W.disc.material.opacity=(.06+W.flash*.45)*ot,W.halo.material.opacity=(.3+W.flash*.5)*ot;let Ye=1+W.flash*.12;W.torus.scale.setScalar(Ye),W.spin.rotation.z+=Re*(.8+W.i*.15),W.spin2.rotation.z-=Re*(.6+W.i*.1),W.spin.material.opacity=.7*ot,W.spin2.material.opacity=.45*ot,W.el.classList.toggle("is-off",!u)}b.rotation.z+=Re*.6,X.rotation.y+=Re*.8,X.rotation.x+=Re*.5,ae*=.92,B*=.92,J*=.95,E.material.opacity=.2+ae*.5,E.scale.setScalar(1+ae*.45),E.material.color.set(J>.1?16478597:3462041),X.material.color.set(J>.1?16478597:3462041),L.material.opacity=J*.9,L.scale.setScalar(1+(1-J)*5),L.lookAt(l.position),O.material.opacity=.45+B*.5,ee.material.opacity=.04+B*.25,O.rotation.y=Math.sin(Nt*.6)*.12,c.update();for(let W of I)st(W.el,W.pos,W.i%2===0?2.05:3.35);for(let W of re)st(W.el,W.pos,0);r.render(a,l),Js+=Re}requestAnimationFrame(Mn);function fi(){I.forEach(K=>{K.subEl.textContent=u?K.sub():"switched off"})}return fi(),{setParams(K){Object.assign(h,K),fi()},setControls(K){u=K,fi()},setSpeed(K){p=30*K},launchMalicious(){return F("bad",!0)},resetStats(){Object.keys(xe).forEach(K=>xe[K]=0)},getStats:()=>({...xe}),debug:()=>({time:Nt,spawnAcc:di,visible:Be,tabVisible:nt,active:Ve.filter(K=>K.active).length,sample:Ve.filter(K=>K.active).slice(0,3).map(K=>({t:K.t,state:K.state,x:K.pos.x,fate:K.fate&&K.fate.type}))})}}var Ne=Object.freeze({volume:2e4,maliciousRate:.005,consentBlock:.97,consentDrop:.06,consentMinutes:2,pfRecall:.88,pfFalse:.015,pfCost:.3,pfThreshold:.8,pfListSize:5e3,wmMp3:.96,wmPhone:.71,textRecall:.79,textFalse:.02,takedownDaysNow:9,takedownHoursTarget:24,preShare:1,pfShare:.5,scamShare:.5,reviewMinutes:10,textPrevalence:.005});function ki(i=Ne){let e=i.volume,t=e*i.maliciousRate,n=e-t,s=n*i.consentDrop,r=e*i.consentDrop,a=n*i.pfFalse,o=e*i.pfFalse,l=e*i.pfCost,c=l*12,h=e*i.consentMinutes/60,u=t*i.preShare*i.consentBlock,p=u>0?s/u:1/0,d=t*(1-i.preShare*i.consentBlock),m=d*(1-i.pfShare*i.pfRecall),y=m*(1-i.scamShare*i.textRecall),g={consent:t-d,pf:d-m,text:m-y},f=t*i.pfShare*i.pfRecall,x=f+a,_=x>0?f/x:0,v=f>0?l/f:1/0,I=x/30,T=x*i.reviewMinutes/60,C=1e4*i.textPrevalence*i.textRecall,R=1e4*(1-i.textPrevalence)*i.textFalse,M=C/(C+R),b=1-i.wmPhone,D=1-i.wmMp3,X=i.takedownDaysNow*24,E=X/i.takedownHoursTarget,L=1-i.takedownHoursTarget/X;return{malicious:t,genuine:n,consentLost:s,consentLostAll:r,pfWrong:a,pfWrongAll:o,pfCostMonth:l,pfCostYear:c,consentUserHours:h,consentBlocked:u,genuinePerBlocked:p,afterConsent:d,afterPF:m,afterText:y,stopped:g,pfTrue:f,pfFlags:x,pfPrecision:_,pfCostPerCatch:v,reviewPerDay:I,reviewHours:T,textTP:C,textFP:R,textPrecision:M,wmPhoneMiss:b,wmMp3Miss:D,hoursNow:X,takedownSpeedup:E,takedownCut:L,totalGenuineAffected:s+a}}var Jh=new Intl.NumberFormat("en-IN",{maximumFractionDigits:0}),sy=new Intl.NumberFormat("en-IN",{maximumFractionDigits:1,minimumFractionDigits:1}),Kh=new Intl.NumberFormat("en-IN",{maximumFractionDigits:2,minimumFractionDigits:2}),ye={int:i=>Jh.format(Math.round(i)),d1:i=>sy.format(i),d2:i=>Kh.format(i),pct:(i,e=0)=>(i*100).toFixed(e)+"%",rs:i=>"Rs "+Jh.format(Math.round(i)),rs2:i=>"Rs "+Kh.format(i)};var In=(i,e=document)=>e.querySelector(i),Zt=(i,e=document)=>[...e.querySelectorAll(i)],ry=i=>1-Math.pow(1-i,3);function ga(i,e,t,n=900){let s=i._v??0;if(i._v=e,!isFinite(e)){i.textContent=t(e);return}let r=performance.now();cancelAnimationFrame(i._raf);let a=o=>{let l=Math.min((o-r)/n,1);i.textContent=t(s+(e-s)*ry(l)),l<1&&(i._raf=requestAnimationFrame(a))};i._raf=requestAnimationFrame(a)}function Qh({hero:i,reduced:e}){let t=document.documentElement,n=In("#navLinks"),s=In("#navToggle");s.addEventListener("click",()=>{let x=n.classList.toggle("open");s.setAttribute("aria-expanded",String(x))}),n.addEventListener("click",x=>{x.target.closest("a")&&(n.classList.remove("open"),s.setAttribute("aria-expanded","false"))});let r=In("#progressBar"),a=()=>{let x=document.documentElement.scrollHeight-window.innerHeight;r.style.transform=`scaleX(${x>0?Math.min(window.scrollY/x,1):0})`};window.addEventListener("scroll",a,{passive:!0}),a();let o=new Map(Zt("[data-spy]").map(x=>[x.dataset.spy,x])),l=Zt("section[id]"),c=new IntersectionObserver(x=>{x.forEach(_=>{if(!_.isIntersecting)return;let v=_.target.id;o.forEach((I,T)=>I.classList.toggle("is-active",T===v)),i&&_.target.dataset.hue&&i.setHue(_.target.dataset.hue)})},{rootMargin:"-45% 0px -50% 0px"});l.forEach(x=>c.observe(x)),Zt(".stagger").forEach(x=>[...x.children].forEach((_,v)=>_.style.setProperty("--i",v)));let h=new WeakSet,u=x=>{let _=parseFloat(x.dataset.value),v=parseFloat(x.dataset.value2),I=Zt(".g-fg",x);I[0]&&(I[0].style.strokeDashoffset=264*(1-_/100)),I[1]&&!isNaN(v)&&(I[1].style.strokeDashoffset=195*(1-v/100))},p=x=>{x.classList.add("in"),Zt(".gauge",x).concat(x.classList.contains("gauge")?[x]:[]).forEach(u),Zt("[data-countup]",x).forEach(_=>{h.has(_)||(h.add(_),ga(_,parseFloat(_.dataset.countup),v=>ye.int(v),1500))})},d=new IntersectionObserver(x=>{x.forEach(_=>{_.isIntersecting&&(p(_.target),d.unobserve(_.target))})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});if(Zt(".reveal").forEach(x=>d.observe(x)),new URLSearchParams(location.search).get("reveal")==="all"&&Zt(".reveal").forEach(p),e&&Zt(".reveal").forEach(p),window.matchMedia("(pointer: fine)").matches&&!e){let x=(v,I)=>{v.addEventListener("pointermove",T=>{let C=v.getBoundingClientRect(),R=(T.clientX-C.left)/C.width,M=(T.clientY-C.top)/C.height;v.classList.add("is-hover"),v.style.setProperty("--ry",((R-.5)*2*I).toFixed(2)+"deg"),v.style.setProperty("--rx",((.5-M)*2*I).toFixed(2)+"deg"),v.style.setProperty("--mx",(R*100).toFixed(1)+"%"),v.style.setProperty("--my",(M*100).toFixed(1)+"%")}),v.addEventListener("pointerleave",()=>{v.classList.remove("is-hover"),v.style.setProperty("--rx","0deg"),v.style.setProperty("--ry","0deg")})};Zt(".tilt").forEach(v=>x(v,6));let _=In("#policyStage");_&&x(_,2.2)}let y=In("#policyStage"),g=In("#policyScale");if(y&&g){let x=()=>{let I=y.clientWidth/794;g.style.transform=`scale(${I})`,y.style.height=Math.round(1122*I)+"px"};new ResizeObserver(x).observe(y),x();let _=Zt(".pol-sec",y),v=(I,T)=>_.forEach(C=>{(C.dataset.req||"").split(" ").includes(I)&&C.classList.toggle("is-hot",T)});Zt("#reqList li").forEach(I=>{let T=I.dataset.req;I.tabIndex=0,I.addEventListener("mouseenter",()=>{I.classList.add("is-on"),v(T,!0)}),I.addEventListener("mouseleave",()=>{I.classList.remove("is-on"),v(T,!1)}),I.addEventListener("focus",()=>{I.classList.add("is-on"),v(T,!0)}),I.addEventListener("blur",()=>{I.classList.remove("is-on"),v(T,!1)}),I.addEventListener("click",()=>{let C=!I.classList.contains("is-on");Zt("#reqList li").forEach(R=>R.classList.remove("is-on")),_.forEach(R=>R.classList.remove("is-hot")),C&&(I.classList.add("is-on"),v(T,!0))})})}let f=In("#waffle");if(f){let x=7,_=()=>(x=x*16807%2147483647)/2147483647,v=Array.from({length:100},(M,b)=>b).sort(()=>_()-.5),I=new Array(100);v.forEach((M,b)=>I[M]=b);let T=Array.from({length:100},(M,b)=>{let D=document.createElement("i");return D.style.setProperty("--n",b),f.appendChild(D),D}),C={mp3:{det:96,cap:"Compressed MP3 downloads: the watermark survives in 96 of 100 clips. Good for provenance and investigations."},phone:{det:71,cap:"Played over a phone line: only 71 of 100 are detected. 29 scam calls leave no detectable trace, and none of them can be stopped mid-call by a watermark."},other:{det:0,cap:"Audio made with another tool or an open-source model carries no Awaaz watermark: nothing to detect. No watermark does not mean the voice is real."}},R=M=>{let b=C[M];T.forEach((D,X)=>D.classList.toggle("miss",I[X]>=b.det)),In("#wmDet").textContent=b.det,In("#wmMiss").textContent=100-b.det,In("#wmCaption").textContent=b.cap,Zt("#wmSeg button").forEach(D=>D.classList.toggle("is-on",D.dataset.ch===M))};Zt("#wmSeg button").forEach(M=>M.addEventListener("click",()=>R(M.dataset.ch))),R("mp3")}}var Wt=(i,e=document)=>e.querySelector(i),Ms=(i,e=document)=>[...e.querySelectorAll(i)],Xt=(i,e=1)=>(i*100).toFixed(e).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"")+"%",eu={volume:i=>ye.int(i),maliciousRate:i=>Xt(i,1),consentBlock:i=>Xt(i,0),consentDrop:i=>Xt(i,1),pfRecall:i=>Xt(i,0),pfFalse:i=>Xt(i,2),pfCost:i=>ye.rs2(i),textRecall:i=>Xt(i,0),textFalse:i=>Xt(i,1),preShare:i=>Xt(i,0),pfShare:i=>Xt(i,0),scamShare:i=>Xt(i,0)},tu={int:i=>ye.int(i),d1:i=>isFinite(i)?ye.d1(i):"\u221E",rs:i=>ye.rs(i),pct1:i=>ye.pct(i,1)},ay={consent:"live consent",pf:"the public-figure check",text:"the text check"};function nu({flow:i}){let e={...Ne},t=Object.keys(eu).map(m=>({k:m,el:Wt("#s-"+m),out:Wt(`[data-out="${m}"]`)})),n=()=>t.forEach(({k:m,el:y,out:g})=>{if(!y)return;y.value=e[m],g.textContent=eu[m](e[m]);let f=(e[m]-y.min)/(y.max-y.min)*100;y.style.setProperty("--p",f+"%")}),s=(m,y,g)=>{let f=g>0?Math.max(y/g,y>0?.012:0)*100:0;Wt("i",m).style.width=f+"%";let x=Wt("b",m);ga(x,y,_=>_<10?ye.d1(_):ye.int(_),700)};function r(){let m=ki(e),y=m.malicious;Ms("[data-bind]").forEach(R=>{let M=m[R.dataset.bind];M!==void 0&&ga(R,M,tu[R.dataset.fmt]||tu.int,700)});let g=Wt('[data-formula="a"]'),f=Wt('[data-formula="b"]'),x=Wt('[data-formula="c"]');g&&(g.textContent=`${ye.int(e.volume)} \xD7 ${Xt(e.maliciousRate,2)} = ${ye.int(y)}`),f&&(f.textContent=`${Xt(e.consentDrop,1)} \xD7 ${ye.int(m.genuine)} = ${ye.int(m.consentLost)}  \xB7  ${Xt(e.pfFalse,2)} \xD7 ${ye.int(m.genuine)} = ${ye.d1(m.pfWrong)} \u2248 ${ye.int(m.pfWrong)}`),x&&(x.textContent=`${ye.int(e.volume)} \xD7 ${ye.rs2(e.pfCost)} = ${ye.rs(m.pfCostMonth)}`);let _={start:y,consent:m.afterConsent,pf:m.afterPF,text:m.afterText};Ms("#waterfall li").forEach(R=>s(R,_[R.dataset.w],y));let v=Wt("#waterfallNote");if(v){let R=e.preShare<1?` Only ${Xt(e.preShare,0)} of attackers use a recording, so consent's ${Xt(e.consentBlock,0)} bites on less of them.`:"";v.innerHTML=`<b>${ye.d1(m.afterText)}</b> of ${ye.int(y)} malicious clones get through all three checks (consent stops ${ye.d1(m.stopped.consent)}, public-figure ${ye.d1(m.stopped.pf)}, text ${ye.d1(m.stopped.text)}).${R} Independence between controls is assumed.`}let I=(R,M)=>{let b=Wt(`[data-k="${R}"]`);b&&(b.innerHTML=M)};I("stopC",`<b>${ye.d1(m.stopped.consent)}</b> of ${ye.int(y)}`),I("burC",`${ye.int(m.consentLost)} users lost \xB7 ${ye.int(m.consentUserHours)} user-hours`),I("stopP",`<b>${ye.d1(m.pfTrue)}</b> alone \xB7 +${ye.d1(m.stopped.pf)} after consent`),I("burP",`${ye.int(m.pfWrong)} wrongly flagged`),I("rsP",ye.rs(m.pfCostMonth)),I("stopT",`<b>${ye.d1(y*e.scamShare*e.textRecall)}</b> alone \xB7 +${ye.d1(m.stopped.text)} after the others`),I("burT",`\u2248 ${ye.int(m.textFP)} false flags per 10,000 scripts`),Wt("#textPrev").textContent=Xt(e.textPrevalence,1),Wt("#textPrec").textContent=ye.pct(m.textPrecision,0);let T=Object.keys(Ne).some(R=>Math.abs(e[R]-Ne[R])>1e-9),C=Wt("#panelBadge");C.dataset.state=T?"custom":"brief",C.textContent=T?"Custom values \xB7 not the brief":"Showing the brief's values",i.setParams(e)}t.forEach(({k:m,el:y})=>{y&&y.addEventListener("input",()=>{e[m]=parseFloat(y.value),n(),r()})}),Wt("#resetBrief").addEventListener("click",()=>{Object.assign(e,Ne),n(),r()});let a=()=>Ms("#flowTally [data-t]").forEach(m=>m.textContent="0");Ms("[data-controls]").forEach(m=>m.addEventListener("click",()=>{Ms("[data-controls]").forEach(y=>y.classList.toggle("is-on",y===m)),i.setControls(m.dataset.controls==="on"),i.resetStats(),a(),c(m.dataset.controls==="on"?"Safeguards on: gates are live.":"Safeguards off: this is the flow in Table 129.1.","info")})),Wt("#launchBad").addEventListener("click",()=>{i.launchMalicious()||c("Too many particles in flight \u2014 try again.","info")});let o=Wt("#flowToast"),l;function c(m,y){o.textContent=m,o.dataset.kind=y||"info",o.classList.add("show"),clearTimeout(l),l=setTimeout(()=>o.classList.remove("show"),2600)}let h=!1,u=null;function p(m){if(u=m.stats,h||(h=!0,requestAnimationFrame(()=>{h=!1,Ms("#flowTally [data-t]").forEach(y=>y.textContent=ye.int(u[y.dataset.t]))})),m.kind==="bad"&&(m.type==="block"&&c(`Malicious clone stopped at ${ay[m.gate]}.`,"block"),m.type==="escape")){c("A malicious clone reached the output.","escape");let y=Wt("#flowTally .t-bad--esc");y.classList.remove("hit"),y.offsetWidth,y.classList.add("hit")}}function d(m={}){Object.assign(e,Ne);for(let[y,g]of Object.entries(m))Object.hasOwn(Ne,y)&&typeof g=="number"&&Number.isFinite(g)&&(e[y]=g);n(),r()}return n(),r(),{handleEvent:p,apply:d}}var Yn=(i,e=document)=>e.querySelector(i),iu=["silver","quiet","crimson","gentle","distant","golden","hollow","bright","velvet","ancient","swift","amber"],oy=["lantern","compass","orchard","harbour","violin","meadow","bridge","window","mountain","garden","clock","river"],ly=["drifts","glows","waits","rises","wanders","sparkles","echoes","settles"],cy=["above","beside","beyond","under","across","behind"],va={seven:"7",twelve:"12",forty:"40",nine:"9",three:"3",sixty:"60",fifteen:"15",eighty:"80"},hy=["rivers","hills","clouds","boats","doors","trees","stars","fields"],Ni=i=>i[Math.floor(Math.random()*i.length)],ya=15,kt=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),js=i=>i.toLowerCase().replace(/[^a-z0-9]/g,"");function Jl(i,e){let t=Array.from({length:i.length+1},(n,s)=>[s,...Array(e.length).fill(0)]);for(let n=1;n<=e.length;n++)t[0][n]=n;for(let n=1;n<=i.length;n++)for(let s=1;s<=e.length;s++)t[n][s]=Math.min(t[n-1][s]+1,t[n][s-1]+1,t[n-1][s-1]+(i[n-1]===e[s-1]?0:1));return t[i.length][e.length]}function su(){let i=Yn("#cSentence"),e=Yn("#cStatus"),t=Yn("#cLog"),n=Yn("#cTimer"),s=Yn("#cRing"),r=Yn("#cStart"),a=Yn("#cNew"),o=Yn("#cSim"),l=Yn("#cWave"),c=l.getContext("2d"),h=window.SpeechRecognition||window.webkitSpeechRecognition,u=[],p=[],d=new Date,m="",y=!1,g,f,x,_,v,I,T,C=[],R=0,M=0,b=0,D=()=>{let J=Ni(Object.keys(va));u=`The ${Ni(iu)} ${Ni(oy)} ${Ni(ly)} ${Ni(cy)} ${J} ${Ni(iu)} ${Ni(hy)}.`.replace(".","").split(" "),i.innerHTML=u.map((re,Fe)=>`<span class="w" data-i="${Fe}">${re}</span>`).join(" ")+".",p=[...i.querySelectorAll(".w")],C=[],R=0,d=new Date,m="c_"+Math.random().toString(16).slice(2,8),X("pending")};function X(J,le={}){let re=(j,oe,ue="s")=>`  <span class="k">"${j}"</span>: <span class="${ue}">${oe}</span>`,Fe=[re("event",'"consent_challenge"'),re("challenge_id",`"${m}"`),re("sentence",`"${kt(u.join(" "))}."`),re("issued_at",`"${d.toISOString()}"`),re("expires_in_s","600","g"),re("single_use","true","g"),re("word_match",le.score===void 0?"null":`${Math.round(le.score*100)}`,"g"),re("result",`"${J}"`,J==="verified"?"g":J==="failed"?"r":"s"),re("next_step",`"${kt(le.next||"awaiting speaker")}"`)];t.innerHTML=`{
`+Fe.join(`,
`)+`
}`}function E(J,le=""){e.textContent=J,e.className="consent__status "+le}function L(J){let le=J.split(/\s+/).map(js).filter(Boolean),re=0;return C=u.map(Fe=>{let j=js(Fe);for(let oe=re;oe<le.length;oe++){let ue=le[oe];if(ue===j||ue===va[j]||j.length>3&&Jl(ue,j)<=1)return re=oe+1,!0}return!1}),p.forEach((Fe,j)=>Fe.classList.toggle("ok",C[j])),R=C.filter(Boolean).length/u.length,R}function G(){let J=Math.min(window.devicePixelRatio||1,2),le=l.clientWidth,re=l.clientHeight;(l.width!==le*J||l.height!==re*J)&&(l.width=le*J,l.height=re*J)}function O(){requestAnimationFrame(O),G();let J=l.width,le=l.height;c.clearRect(0,0,J,le);let re=96,Fe=J/re;b+=.03;let j=0;if(x){x.getByteTimeDomainData(_);let ue=0;for(let ve=0;ve<_.length;ve++){let Ie=(_[ve]-128)/128;ue+=Ie*Ie}j=Math.sqrt(ue/_.length)}M+=(j-M)*.25;let oe=c.createLinearGradient(0,0,J,0);oe.addColorStop(0,"#22d3ee"),oe.addColorStop(.5,"#818cf8"),oe.addColorStop(1,"#f0abfc"),c.fillStyle=oe;for(let ue=0;ue<re;ue++){let ve=.06+.05*Math.sin(b+ue*.25)*Math.sin(b*.7+ue*.07),Ie=0;if(x){let U=Math.floor(ue/re*_.length);Ie=Math.abs((_[U]-128)/128)*2.4+M*1.3*Math.abs(Math.sin(ue*.4+b*3))}let pe=Math.min(.95,ve+Ie)*le;c.globalAlpha=y?.95:.55,c.beginPath();let we=ue*Fe+Fe*.2,ze=Fe*.6,Pe=(le-pe)/2,je=Math.min(ze/2,pe/2);c.roundRect?c.roundRect(we,Pe,ze,pe,je):c.rect(we,Pe,ze,pe),c.fill()}c.globalAlpha=1}requestAnimationFrame(O);function ee(){y=!1,clearInterval(I);try{v&&v.stop()}catch{}v=null,g&&g.getTracks().forEach(J=>J.stop()),f&&f.close().catch(()=>{}),g=f=x=null,r.textContent="Start the challenge",s.style.setProperty("--p",0),n.textContent=ya}function B(J){let le=R;ee(),J==="verified"?(E(`Consent verified \u2014 you read ${Math.round(le*100)}% of the sentence correctly, live. A voice clone could now be created.`,"ok"),X("verified",{score:le,next_step:"run public-figure check \u2192 create clone"})):J==="unverified"?(E("Time's up. This browser can't check the words, so a real system would verify them server-side. Try 'Simulate a pass' to see the success path.",""),X("unverified",{score:void 0,next_step:"server-side speech check (not available in this demo)"})):(E(`Not matched (${Math.round(le*100)}%). A pre-recorded clip would have failed the same way \u2014 try again, reading clearly.`,"bad"),X("failed",{score:le,next_step:"new sentence issued; lock after 3 failures in 1 h"}))}async function ae(){if(y){B(R>=.8?"verified":"failed");return}if(!navigator.mediaDevices?.getUserMedia){E("Microphone access isn't available here (try Chrome or Safari over localhost / file). You can still use 'Simulate a pass'.","bad");return}E("Requesting microphone\u2026");try{g=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{E("Microphone blocked or unavailable. Allow it in your browser, or use 'Simulate a pass'.","bad");return}f=new(window.AudioContext||window.webkitAudioContext);let J=f.createMediaStreamSource(g);x=f.createAnalyser(),x.fftSize=1024,_=new Uint8Array(x.fftSize),J.connect(x),y=!0,C=[],R=0,p.forEach(re=>re.classList.remove("ok")),r.textContent="Stop",T=performance.now(),X("listening");let le=!1;if(h)try{v=new h,v.lang="en-IN",v.continuous=!0,v.interimResults=!0,v.onresult=re=>{let Fe="";for(let j=0;j<re.results.length;j++)Fe+=re.results[j][0].transcript+" ";L(Fe)>=.8&&B("verified")},v.onerror=re=>{["not-allowed","service-not-allowed","network","audio-capture"].includes(re.error)&&(le=!1,v=null)},v.start(),le=!0,E("Listening\u2026 read the sentence aloud.")}catch{le=!1}le||E("Listening to your microphone level\u2026 (this browser cannot check the words, so the waveform is the only live feedback)."),I=setInterval(()=>{let re=Math.max(0,ya-(performance.now()-T)/1e3);n.textContent=Math.ceil(re),s.style.setProperty("--p",(ya-re)/ya*100),re<=0&&B(h&&v?R>=.8?"verified":"failed":"unverified")},100)}r.addEventListener("click",ae),a.addEventListener("click",()=>{ee(),D(),E("New sentence issued. The old one is now invalid.")}),o.addEventListener("click",()=>{ee();let J=0;E("Simulating a speaker reading the sentence\u2026");let le=setInterval(()=>{J<p.length?(p[J].classList.add("ok"),C[J]=!0,J++,R=J/p.length):(clearInterval(le),B("verified"))},190)}),D()}var _a=(i,e=document)=>e.querySelector(i),wa=24e3,ru=40*1024*1024,xa=8765,ba=30,au=25,uy=i=>new Promise(e=>setTimeout(e,i));function Kl(i,e=wa){let t=i.length,n=new ArrayBuffer(44+t*2),s=new DataView(n),r=(a,o)=>{for(let l=0;l<o.length;l++)s.setUint8(a+l,o.charCodeAt(l))};r(0,"RIFF"),s.setUint32(4,36+t*2,!0),r(8,"WAVE"),r(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,1,!0),s.setUint32(24,e,!0),s.setUint32(28,e*2,!0),s.setUint16(32,2,!0),s.setUint16(34,16,!0),r(36,"data"),s.setUint32(40,t*2,!0);for(let a=0;a<t;a++){let o=Math.max(-1,Math.min(1,i[a]));s.setInt16(44+a*2,o<0?o*32768:o*32767,!0)}return n}async function Ql(i,e){let t=window.AudioContext||window.webkitAudioContext,n=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!t||!n)throw new Error("This browser cannot read audio files. Try Chrome, Edge, Safari or Firefox.");let s=new t,r;try{r=await new Promise((u,p)=>{let d=s.decodeAudioData(i,u,p);d&&d.then&&d.then(u,p)})}catch{throw new Error("That file could not be read as audio. Try a wav, mp3 or m4a file.")}finally{try{s.close().catch(()=>{})}catch{}}let a=Math.min(r.duration,e),o=Math.max(1,Math.round(a*wa)),l=new n(1,o,wa),c=l.createBufferSource();c.buffer=r,c.connect(l.destination),c.start(0);let h=(await l.startRendering()).getChannelData(0);return{f32:h,seconds:h.length/wa,originalSeconds:r.duration}}function dy(i,e){i.hidden=!1;let t=Math.min(window.devicePixelRatio||1,2),n=i.width=Math.max(300,i.clientWidth*t),s=i.height=i.clientHeight*t||90,r=i.getContext("2d"),a=120,o=Math.floor(e.length/a)||1,l=n/a,c=r.createLinearGradient(0,0,n,0);c.addColorStop(0,"#22d3ee"),c.addColorStop(.5,"#818cf8"),c.addColorStop(1,"#f0abfc"),r.clearRect(0,0,n,s),r.fillStyle=c;for(let h=0;h<a;h++){let u=0;for(let g=h*o;g<Math.min(e.length,(h+1)*o);g+=8)u=Math.max(u,Math.abs(e[g]));let p=Math.max(3,Math.min(1,u*1.6)*s),d=h*l+l*.2,m=l*.6,y=(s-p)/2;r.beginPath(),r.roundRect?r.roundRect(d,y,m,p,Math.min(m/2,p/2)):r.rect(d,y,m,p),r.fill()}}async function ou(i,e,t){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw new Error("Recording is not available in this browser. Upload a file instead.");let n;try{n=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{throw new Error("The microphone is blocked or missing. Allow it in the browser, or upload a file instead.")}let s=window.AudioContext||window.webkitAudioContext,r=new s,a=r.createAnalyser();a.fftSize=1024,r.createMediaStreamSource(n).connect(a);let o=new Uint8Array(a.fftSize),l=[],c=new MediaRecorder(n);c.ondataavailable=T=>{T.data&&T.data.size&&l.push(T.data)};let h=new Promise(T=>{c.onstop=T}),u=performance.now(),p=0,d=!0,m=0,y=i.getContext("2d"),g=()=>{if(!d)return;p=requestAnimationFrame(g);let T=Math.min(window.devicePixelRatio||1,2),C=i.width=i.clientWidth*T,R=i.height=i.clientHeight*T;a.getByteTimeDomainData(o);let M=0;for(let E=0;E<o.length;E++){let L=(o[E]-128)/128;M+=L*L}m+=(Math.sqrt(M/o.length)-m)*.3;let b=y.createLinearGradient(0,0,C,0);b.addColorStop(0,"#22d3ee"),b.addColorStop(.5,"#818cf8"),b.addColorStop(1,"#f0abfc"),y.clearRect(0,0,C,R),y.fillStyle=b;let D=96,X=C/D;for(let E=0;E<D;E++){let L=Math.abs((o[Math.floor(E/D*o.length)]-128)/128)*2.2+m*1.4*Math.abs(Math.sin(E*.4+u+performance.now()/300)),G=Math.min(.95,.06+L)*R,O=E*X+X*.2,ee=X*.6;y.beginPath(),y.roundRect?y.roundRect(O,(R-G)/2,ee,G,Math.min(ee/2,G/2)):y.rect(O,(R-G)/2,ee,G),y.fill()}};g(),c.start();let f=setInterval(()=>{let T=(performance.now()-u)/1e3;e?.(T),T>=t&&I()},100),x=null,_,v=new Promise(T=>{_=T});function I(){return x||(x=(async()=>{d=!1,clearInterval(f),cancelAnimationFrame(p);try{c.state!=="inactive"&&c.stop()}catch{}await h,n.getTracks().forEach(T=>T.stop());try{r.close().catch(()=>{})}catch{}return new Blob(l,{type:c.mimeType||"audio/webm"})})(),_(x),x)}return{stop:I,finished:v}}function fy(i){let e=window.SpeechRecognition||window.webkitSpeechRecognition;if(!e)return null;let t=i.replace(/[.,]/g,"").split(/\s+/),n={text:"",failed:!1},s;try{s=new e,s.lang="en-IN",s.continuous=!0,s.interimResults=!0,s.onresult=r=>{let a="";for(let o=0;o<r.results.length;o++)a+=r.results[o][0].transcript+" ";n.text=a},s.onerror=r=>{["not-allowed","service-not-allowed","network","audio-capture"].includes(r.error)&&(n.failed=!0)},s.start()}catch{return null}return{result(){try{s.stop()}catch{}if(n.failed||!n.text.trim())return"unavailable";let r=n.text.split(/\s+/).map(js).filter(Boolean),a=0,o=0;for(let l of t){let c=js(l);for(let h=a;h<r.length;h++){let u=r[h];if(u===c||u===va[c]||c.length>3&&Jl(u,c)<=1){a=h+1,o++;break}}}return o/t.length>=.7?"matched":"mismatch"}}}var py=i=>JSON.stringify(i,null,2).replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?|[^"\w-]+/gi,(e,t,n,s)=>t?`<span class="${n?"k":"s"}">${kt(t)}</span>${n||""}`:s||/^-?\d/.test(e)?`<span class="g">${e}</span>`:kt(e)),lu=i=>i==="mps"?"Apple GPU":i==="cuda"?"NVIDIA GPU":i==="cpu"?"CPU (slower)":i||"this computer";async function Pn(i,{method:e="GET",json:t,wav:n}={}){let s={method:e,cache:"no-store",headers:{}};t!==void 0&&(s.headers["Content-Type"]="application/json",s.body=JSON.stringify(t)),n&&(s.headers["Content-Type"]="audio/wav",s.body=n);let r;try{r=await fetch(i,s)}catch{throw new Error('Cannot reach the lab server. Is "Start Awaaz Lab" still running?')}let a=null;try{a=await r.json()}catch{}return{ok:r.ok,status:r.status,body:a||{}}}function cu(){let i=_a("#studio-card");if(!i)return null;let e=E=>document.getElementById(E),t={sampleId:null,challengeId:null,phrase:"",consent:!1,busy:!1,installed:!1,receipt:null,rec:null,words:null,limits:null,poll:0},n=(E,L,G="")=>{let O=e(E);O.textContent=L,O.className="sstatus "+G},s=(E,L,G)=>{let O=_a(`#sGates [data-g="${E}"]`);O.dataset.s=L,G!==void 0&&(O.querySelector("em").textContent=G)},r=(E,L)=>{let G=e("sStep"+E);G.dataset.state=L,G.inert=L==="locked"},a=(E,L)=>{i.dataset.mode=E,e("sBanner").innerHTML=L,_a(".studio__grid").inert=!["ready","warming","idle"].includes(E)},o=()=>{for(let E=2;E<=4;E++)r(E,"locked")};function l(E){E<=1&&(t.sampleId=null,e("sWave1").hidden=!0,e("sForget").hidden=!0,n("sSampleStatus",""),s("sample","idle","")),E<=2&&(t.challengeId=null,t.phrase="",t.consent=!1,e("sPhrase").innerHTML="",e("sRec2").disabled=!0,n("sConsentStatus",""),s("challenge","idle",""),s("speaker","idle","")),E<=3&&(n("sGenStatus",""),s("text","idle",""),s("wm","idle",""),s("audit","idle","")),e("sResult").hidden=!0,e("sHold").hidden=!0,e("sProg").hidden=!0,E<=2&&(r(3,"locked"),r(4,"locked")),E<=1&&r(2,"locked"),E===1&&r(1,"active")}async function c(){if(location.protocol==="file:"){a("file",`This page was opened as a file, so it cannot reach the voice engine. Double-click <code>Start Awaaz Lab.command</code>, then use <a class="studio__link" href="http://localhost:${xa}/#studio">localhost:${xa}</a>.`);let O=new AbortController;setTimeout(()=>O.abort(),1500),fetch(`http://localhost:${xa}/api/health`,{mode:"no-cors",cache:"no-store",signal:O.signal}).then(()=>a("file",`The lab server is running. <a class="studio__link" href="http://localhost:${xa}/#studio">Open the Clone Studio there</a> (this file page cannot use it).`)).catch(()=>{});return}let E;try{E=await Pn("/api/voice/status")}catch(O){a("offline",kt(O.message));return}if(E.status===503||!E.ok){a("absent","The Clone Studio is not available in this build.");return}let L=E.body;if(t.limits=L.limits,!L.installed){t.installed=!1,a("absent","The voice engine is not installed on this computer yet. It is a one-time install of about 5 GB, and afterwards it works fully offline. In Terminal, from the project folder, run <code>bash voice/setup.sh</code>, then restart the lab. (The launcher can do this for you.)");return}t.installed=!0;let G=L.limits?.consent?.pass;if(L.state==="starting"){a("warming","Waking up the voice engine&hellip; (about 20 seconds the first time)"),clearTimeout(t.poll),t.poll=setTimeout(c,2500);return}if(L.error&&L.state!=="ready"){a("idle",`The voice engine reported: ${kt(L.error)} It will try again when you use it.`);return}a(L.state==="ready"?"ready":"idle",`Voice engine ${L.state==="ready"?"ready":"installed"}: <b>${kt(L.model||"Chatterbox")}</b> on ${kt(lu(L.device))}. Runs on this computer, offline. Voice-match threshold ${G??"?"}.`)}async function h(){let E=t.sampleId;if(t.sampleId=null,E)try{await Pn("/api/voice/sample/"+encodeURIComponent(E),{method:"DELETE"})}catch{}}async function u(E,L){if(!t.busy){t.busy=!0;try{n("sSampleStatus","Reading the audio\u2026");let{f32:G,seconds:O,originalSeconds:ee}=await Ql(E,ba);if(O<5)throw new Error(`That clip is only ${O.toFixed(1)} seconds long. Use 5 to 30 seconds of you talking.`);dy(e("sWave1"),G),await h(),l(2),n("sSampleStatus","Analysing the voice\u2026");let B=await Pn("/api/voice/sample",{method:"POST",wav:Kl(G)});if(!B.ok)throw new Error(B.body.message||"The sample was refused.");t.sampleId=B.body.sampleId;let ae=ee>ba+.5?` (used the first ${ba} s of ${Math.round(ee)} s)`:"",J=(B.body.warnings||[]).join(" ");n("sSampleStatus",`Got your sample: ${B.body.seconds} s from ${L}${ae}, ${B.body.activeSeconds} s of it speech.${J?" "+J:""}`,J?"warn":"ok"),s("sample","pass",`${B.body.seconds} s kept in memory on this Mac, expires in 30 min`),e("sForget").hidden=!1,r(1,"done"),r(2,"active"),n("sConsentStatus","Press \u201CGet my sentence\u201D, then record yourself reading it.")}catch(G){n("sSampleStatus",G.message,"bad")}finally{t.busy=!1}}}async function p(E){if(E){if(E.size>ru)return n("sSampleStatus","That file is too large. Use a clip under 40 MB (30 seconds is plenty).","bad");try{await u(await E.arrayBuffer(),E.name.length>30?E.name.slice(0,27)+"\u2026":E.name)}catch(L){n("sSampleStatus",L.message,"bad")}}}let d=null;e("sFile").addEventListener("change",E=>{p(E.target.files[0]),E.target.value=""});let m=e("sDrop");["dragenter","dragover"].forEach(E=>m.addEventListener(E,L=>{L.preventDefault(),m.classList.add("over")})),["dragleave","drop"].forEach(E=>m.addEventListener(E,L=>{L.preventDefault(),m.classList.remove("over")})),m.addEventListener("drop",E=>p(E.dataTransfer.files[0])),e("sRec1").addEventListener("click",async()=>{let E=e("sRec1");if(d){d.stop();return}if(!t.busy)try{n("sSampleStatus","Starting the microphone\u2026"),e("sWave1").hidden=!1;let L=d=await ou(e("sWave1"),G=>n("sSampleStatus",`Recording\u2026 ${Math.floor(G)} s (press Stop when you have 10 to 20 s)`),ba);E.textContent="\u25A0 Stop",L.finished.then(async G=>{d=null,E.textContent="\u25CF Record it instead",await u(await G.arrayBuffer(),"the microphone")}).catch(G=>n("sSampleStatus",G.message,"bad"))}catch(L){d=null,n("sSampleStatus",L.message,"bad")}}),e("sForget").addEventListener("click",async()=>{await h(),l(1),n("sSampleStatus","Forgotten: the sample was deleted from the server\u2019s memory.")});let y=E=>{e("sPhrase").innerHTML=E.replace(/[^\s]+/g,L=>`<span class="w">${kt(L)}</span>`)};async function g(E=!1){if(!t.sampleId)return;let L=await Pn("/api/voice/challenge",{method:"POST",json:{sampleId:t.sampleId}});if(!L.ok){n("sConsentStatus",L.body.message||"Could not get a sentence.","bad"),(L.status===404||L.status===403)&&(await h(),l(1),r(1,"active"),n("sSampleStatus",L.body.message||"Upload the sample again.","bad"));return}t.challengeId=L.body.challengeId,t.phrase=L.body.phrase,y(t.phrase),e("sRec2").disabled=!1,s("challenge","pass",`issued now, single use, expires in ${Math.round(L.body.expiresInS/60)} min`),E||n("sConsentStatus","Press \u201CRecord my reading\u201D, read the sentence aloud, then press Stop.")}e("sGetPhrase").addEventListener("click",()=>{!t.busy&&!t.rec&&g().catch(E=>n("sConsentStatus",E.message,"bad"))}),e("sRec2").addEventListener("click",async()=>{if(t.rec){t.rec.stop();return}if(!(!t.challengeId||t.busy))try{t.words=e("sSpeech").checked?fy(t.phrase):null,s("speaker","wait","listening");let E=t.rec=await ou(e("sWave2"),L=>n("sConsentStatus",`Recording\u2026 ${L.toFixed(0)} s. Read the sentence aloud, then press Stop.`),au);e("sRec2").textContent="\u25A0 Stop and check",e("sGetPhrase").disabled=!0,E.finished.then(()=>f(E)).catch(L=>n("sConsentStatus",L.message,"bad"))}catch(E){t.rec=null,t.words=null,s("speaker","idle",""),n("sConsentStatus",E.message,"bad")}});async function f(E){let L=e("sRec2");if(!(t.rec!==E||t.busy)){t.rec=null,t.busy=!0;try{let G=await E.finished,O=t.words?t.words.result():"unavailable";t.words=null,L.textContent="\u25CF Record my reading",e("sGetPhrase").disabled=!1,n("sConsentStatus","Checking your voice against the sample\u2026");let ee;try{ee=await Ql(await G.arrayBuffer(),au)}catch(re){throw new Error(re.message)}if(ee.seconds<2){n("sConsentStatus","That was too short: read the whole sentence. Your sentence is still valid, try again.","bad"),L.disabled=!1,s("speaker","idle","");return}let B=`sampleId=${encodeURIComponent(t.sampleId)}&challengeId=${encodeURIComponent(t.challengeId)}&speech=${O}`,ae=await Pn("/api/voice/consent?"+B,{method:"POST",wav:Kl(ee.f32)});if(!ae.ok){n("sConsentStatus",ae.body.message||"The check could not run.","bad"),s("speaker","fail",ae.body.message||""),ae.status===410&&await g(!0);return}let J=ae.body,le=J.speechCheck==="matched"?"words checked: matched":J.speechCheck==="mismatch"?"words checked: NOT matched":"words not checked";if(J.result==="granted")t.consent=!0,s("speaker","pass",`similarity ${J.similarity.toFixed(2)} \u2265 ${J.threshold} \xB7 ${le}`),n("sConsentStatus",`${J.message} (similarity ${J.similarity.toFixed(2)}, needs ${J.threshold}; ${le}). Consent lasts ${Math.round(J.expiresInS/60)} minutes.`,"ok"),r(2,"done"),r(3,"active"),e("sRec2").disabled=!0,e("sPhrase").querySelectorAll(".w").forEach(re=>re.classList.add("ok")),e("sText").focus({preventScroll:!0});else if(s("speaker","fail",`similarity ${J.similarity.toFixed(2)} < ${J.threshold} \xB7 ${le} \xB7 ${J.attemptsLeft} tries left`),n("sConsentStatus",`${J.message} (similarity ${J.similarity.toFixed(2)}, needs ${J.threshold}; ${J.attemptsLeft} tries left)`,"bad"),J.attemptsLeft>0)await g(!0);else{await h();let re=e("sConsentStatus").textContent;l(1),r(1,"active"),n("sSampleStatus","Locked after too many failed attempts. Upload the sample again to start over.","bad"),s("speaker","fail","locked"),n("sConsentStatus",re,"bad")}}catch(G){n("sConsentStatus",G.message,"bad"),s("speaker","idle","")}finally{t.busy=!1,L.disabled=!t.challengeId||t.consent,L.textContent="\u25CF Record my reading",e("sGetPhrase").disabled=!1}}}let x=e("sText"),_=e("sCount");x.addEventListener("input",()=>{_.textContent=`${x.value.length} / 300`,e("sOpinion").hidden=!0}),document.querySelectorAll(".chip[data-ex]").forEach(E=>E.addEventListener("click",()=>{x.value=E.dataset.ex,x.dispatchEvent(new Event("input")),x.focus()}));let v=E=>{t.receipt=E,e("sReceipt").innerHTML=py(E)};e("sGo").addEventListener("click",async()=>{if(t.busy)return;let E=x.value.trim();if(!E)return n("sGenStatus","Type something first.","bad");t.busy=!0,e("sGo").disabled=!0,C();try{let L=await Pn("/api/voice/clone",{method:"POST",json:{sampleId:t.sampleId,text:E}});if(L.status===202)return await R(L.body.jobId);if(L.status===200||L.status===422){let G=L.body.decision==="held";s("text",G?"hold":"fail",`${G?"held for review":"blocked"}: ${L.body.reasons.join("; ")}`),s("audit","pass",`receipt ${L.body.receiptId}`),v(L.body.receipt);let O=e("sHold");O.hidden=!1,O.dataset.kind=G?"held":"blocked",r(4,"active"),O.innerHTML=`<b>${G?"Held for review":"Blocked"}.</b> No audio was made. ${G?"In a live system a person would look at this before anything is generated.":"This text is not allowed."}<ul>${L.body.reasons.map(ee=>`<li>${kt(ee)}</li>`).join("")}</ul><small>Rules are keyword patterns, so they can be fooled by rewording and can flag innocent text. That is why they are one gate of several.</small>`,n("sGenStatus",G?"Held. Edit the text and try again.":"Blocked.","bad");return}if(L.body.error==="consent_required"){t.consent=!1,l(2),r(2,"active"),r(3,"locked"),n("sConsentStatus","Your consent expired. Read a fresh sentence to continue.","bad"),n("sGenStatus","");return}n("sGenStatus",L.body.message||"The server refused that request.","bad")}catch(L){n("sGenStatus",L.message,"bad")}finally{t.busy=!1,e("sGo").disabled=!1}});let I={allow:"ok",hold:"warn",block:"bad",low:"ok",medium:"warn",high:"bad"},T=(E,L)=>`<span class="pill pill--${I[L]||"info"}">${kt(E)}</span>`;e("sOpinionBtn").addEventListener("click",async()=>{let E=e("sOpinion"),L=e("sOpinionBtn"),G=x.value.trim();if(E.hidden=!1,!G){E.dataset.stance="error",E.innerHTML="<p>Type something first, then ask for a second opinion.</p>";return}L.disabled=!0,L.textContent="Asking Claude\u2026",E.dataset.stance="wait",E.innerHTML="<p>Asking Claude to review this text\u2026</p>";try{let O=await Pn("/api/review",{method:"POST",json:{text:G}});if(!O.ok){E.dataset.stance="error",E.innerHTML=`<p>${kt(O.body.message||"No second opinion this time.")}</p><p class="sop__small">The keyword rules above still apply.</p>`;return}let ee=O.body,B=ee.opinion;E.dataset.stance=ee.stance,E.innerHTML=`<div class="sop__h"><b>Second opinion</b> ${T("rules: "+ee.rules.decision,ee.rules.decision)} ${T("Claude: "+B.risk+" risk",B.risk)} <span class="sop__cat">${kt(B.category.replace(/_/g," "))}</span></div>
        <p>${kt(B.why)}</p>
        ${B.reviewer_checks.length?`<p class="sop__small"><b>A human reviewer should check:</b></p><ul>${B.reviewer_checks.map(ae=>`<li>${kt(ae)}</li>`).join("")}</ul>`:""}
        <p class="sop__note">${kt(ee.note)}</p>
        <p class="sop__small">Advisory only. Claude's view of the filter: <b>${kt(B.rules_assessment.replace("_"," "))}</b>. This opinion does not change what the Studio does. In the policy, a person would see both before deciding.</p>`}catch(O){E.dataset.stance="error",E.innerHTML=`<p>${kt(O.message)}</p>`}finally{L.disabled=!1,L.textContent="Ask Claude for a second opinion"}});function C(){e("sResult").hidden=!0,e("sHold").hidden=!0,s("text","wait","checking"),s("wm","idle",""),s("audit","idle",""),n("sGenStatus","Checking the text\u2026")}async function R(E){s("text","pass","allowed"),r(4,"active");let L=e("sProg");L.hidden=!1;let G=Date.now();for(;;){let O=await Pn("/api/voice/job/"+encodeURIComponent(E));if(!O.ok)throw new Error(O.body.message||"Lost track of the job.");let ee=O.body;if(ee.state==="done")return L.hidden=!0,M(ee);if(ee.state==="error")return L.hidden=!0,s("wm","idle",""),r(4,"locked"),n("sGenStatus",ee.error||"The voice engine could not finish.","bad");if(n("sGenStatus",`${ee.progress||"Waiting for the voice engine\u2026"} (${Math.round((Date.now()-G)/1e3)} s)`),Date.now()-G>720*1e3)throw new Error("This is taking far too long. Try a shorter text.");await uy(800)}}function M(E){let L=E.receipt,G=L.watermark||{};e("sAudio").src=E.audioUrl,e("sDl").href=E.audioUrl+"?download=1",e("sResult").hidden=!1;let O=G.rechecked&&G.score>=.5;s("wm",O?"pass":"hold",O?`embedded, and found again in the finished file (score ${Number(G.score).toFixed(2)})`:"embedded, but the re-check did not confirm it"),s("audit","pass",`receipt ${L.receipt_id}`),v(L),r(4,"done"),e("sWmStatus").textContent=O?`Watermark confirmed in this file. Voice similarity to your sample: ${L.output.voice_similarity}. Made in ${L.output.generation_seconds} s on ${lu(L.device)}.`:"The watermark could not be confirmed in this file.",e("sWmStatus").className="sstatus "+(O?"ok":"warn"),_a(".stag",e("sResult")).textContent=O?"SYNTHETIC VOICE \xB7 watermarked":"SYNTHETIC VOICE \xB7 watermark not confirmed",n("sGenStatus","Done. You can generate another line without repeating step 2 while your consent lasts.","ok"),e("sAudio").scrollIntoView({block:"nearest",behavior:"smooth"})}e("sRcptDl").addEventListener("click",()=>{if(!t.receipt)return;let E=document.createElement("a");E.href=URL.createObjectURL(new Blob([JSON.stringify(t.receipt,null,2)],{type:"application/json"})),E.download=`${t.receipt.receipt_id}.json`,document.body.appendChild(E),E.click(),E.remove(),setTimeout(()=>URL.revokeObjectURL(E.href),2e3)}),e("sAuditBox").addEventListener("toggle",async E=>{if(E.target.open)try{let G=((await Pn("/api/voice/audit")).body.entries||[]).map(O=>`${(O.issued_at||"").replace("T"," ").slice(0,19)}  ${(O.event||"").padEnd(18)} ${(O.decision||"").padEnd(8)} ${O.similarity!==void 0?"sim "+Number(O.similarity).toFixed(2):""}`);e("sAudit").textContent=G.length?G.join(`
`):"No entries yet."}catch(L){e("sAudit").textContent=L.message}});let b=null;async function D(){if(b)try{n("sDetOut","Checking\u2026");let E=e("sDetPhone").checked,L=await Pn(`/api/voice/detect?phone=${E?1:0}`,{method:"POST",wav:b});if(!L.ok)return n("sDetOut",L.body.message||"The check could not run.","bad");let G=L.body,O=Number(G.score).toFixed(2),ee=E?" after the phone-line squash":"";n("sDetOut",G.detected?`Watermark found${ee} (score ${O}). This clip was made by this studio.`:`No watermark found${ee} (score ${O}). That does not prove the clip is real: other tools add none, and heavy editing can remove it.`,G.detected?"ok":"warn")}catch(E){n("sDetOut",E.message,"bad")}}return e("sDetFile").addEventListener("change",async E=>{let L=E.target.files[0];if(L)try{if(L.size>ru)throw new Error("That file is too large.");let{f32:G}=await Ql(await L.arrayBuffer(),60);b=Kl(G),await D()}catch(G){b=null,n("sDetOut",G.message,"bad")}}),e("sDetPhone").addEventListener("change",D),l(1),o(),a("checking","Checking the voice engine\u2026"),window.SpeechRecognition||window.webkitSpeechRecognition||(e("sSpeech").disabled=!0,e("sSpeechNote").textContent="(not available in this browser, so the words are not checked)"),c(),window.addEventListener("pagehide",()=>{t.sampleId&&navigator.sendBeacon}),{state:t,reload:c}}var Ma=[{id:"Q1",group:"A",groupName:"The case",section:"top",star:!0,title:"In one minute, what is your project about?",text:"It is a case study on Awaaz Voice Studio, a service that clones a voice from 30 seconds of audio. It has no checks today and has already been used for a fake political clip and a scam call. As the responsible-AI lead I analysed the harms, costed the four trial controls, wrote a one-page safeguards policy, and recommended **tiered cloning: instant after live consent, not instant and anonymous**. I built it as an interactive web app, a six-page report and the policy PDF."},{id:"Q2",group:"A",groupName:"The case",section:"top",star:!1,title:"Who are you in this scenario, and what decision are you helping make?",text:"I am the responsible-AI lead briefing the founders before a funding round. The decision is which safeguards to ship, what they cost users and the company, and whether instant cloning should stay. I give a recommendation and say what would make me change it."},{id:"Q3",group:"A",groupName:"The case",section:"top",star:!1,title:"Why is this a responsible-AI problem and not just a security problem?",text:"The main victims are **outsiders who never used the product**: the impersonated person, the scam victim, voters. So the questions are consent, identity, transparency and accountability, not only protecting Awaaz from hackers. The technology is also **dual-use**: narrators and attackers use the very same feature."},{id:"Q4",group:"A",groupName:"The case",section:"top",star:!1,title:"What exactly did the brief ask you to deliver, and where is each part?",text:"Three deliverables: **calculations** of misuse, friction and cost (Task 129.2); a **one-page safeguards policy** (129.4); and a **reasoned recommendation** on instant cloning (129.5). Plus the harms and principles (129.1) and the limits of watermarking (129.3). Each has a section in the app and a page in the report (pages 2\u20136; the policy is also its own one-page PDF)."},{id:"Q5",group:"A",groupName:"The case",section:"top",star:!1,title:"What learning outcomes does this case test?",text:"Objectives: analyse the misuse risks of generative speech technology; evaluate consent, detection and watermarking controls using trial data; write a proportionate safeguards policy. Outcomes: understand the **dual-use** nature of generative media, **weigh user friction against misuse reduction**, and recognise the **limits of technical safeguards**."},{id:"Q6",group:"B",groupName:"Harms and principles",section:"harms",star:!0,title:"What are the three main harms?",text:`**1. Fraud by impersonation**: a cloned voice defeats "I know that voice"; the finance-head scam call is the example. **2. Political misinformation**: a fake clip spreads faster than a correction; the politician's clip is the example. **3. Voice used without consent**: a 30-second sample from a video is enough to put words in someone's mouth, which today's "any audio accepted" upload allows.`},{id:"Q7",group:"B",groupName:"Harms and principles",section:"harms",star:!1,title:"Which harm is the most serious?",text:"I rank by **likelihood \xD7 impact \xD7 reversibility**. Fraud is the most likely and costs money within minutes. Political misinformation is the hardest to undo and damages society. Missing consent is the root cause that enables both. I would say misinformation has the highest impact, fraud the highest likelihood, and I stop both at the same door: consent and the public-figure check."},{id:"Q8",group:"B",groupName:"Harms and principles",section:"harms",star:!0,title:"Which responsible-AI principles apply?",text:"**Consent** (informed, specific, revocable permission, given live) \u2192 live consent challenge. **Accountability** (a named owner and a traceable chain) \u2192 verified professional accounts, audit logs, 24-hour takedown. **Transparency** (people can tell synthetic from real) \u2192 labels, watermark, publishing the 71% limit. **Safety** (prevent foreseeable harm, limit how far it travels) \u2192 public-figure and text checks, rate limits, human review, kill-switch. Mnemonic: **CATS**."},{id:"Q9",group:"B",groupName:"Harms and principles",section:"harms",star:!1,title:"Which principle matters most against each harm?",text:"**Fraud:** accountability and safety (verified identity and logs make attackers traceable; checks and rate limits stop bulk abuse). **Political misinformation:** transparency and safety (labels and watermarks, public-figure holds). **No consent:** consent and accountability (live consent, signed licences, audit trail)."},{id:"Q10",group:"B",groupName:"Harms and principles",section:"harms",star:!1,title:`What is the "liar's dividend"?`,text:'Once convincing fakes are common, a real recording can be dismissed as "just a fake". So even genuine audio loses its value as evidence. It is why labelling and provenance matter, not just blocking.'},{id:"Q11",group:"B",groupName:"Harms and principles",section:"harms",star:!1,title:"If you have consent, is the problem solved?",text:"No. Consent answers whose voice it is, not what is said. A user who clones their own voice can still generate a scam script. So you also need the text check, labels, rate limits and takedown. And live consent itself can be beaten by a live voice changer."},{id:"Q12",group:"C",groupName:"Calculations",section:"numbers",star:!0,title:"How many malicious clones are there per month?",text:"**20,000 \xD7 0.5% = 100.** The remaining 19,900 are genuine users."},{id:"Q13",group:"C",groupName:"Calculations",section:"numbers",star:!0,title:"How many genuine users do you lose at the consent step? Why not 1,200?",text:"**6% \xD7 19,900 = 1,194.** The 6% is the drop-off among genuine users, and the 100 malicious clones are not genuine, so the base is 19,900. Applying 6% to all 20,000 gives 1,200. I show both; they differ by only 6 people."},{id:"Q14",group:"C",groupName:"Calculations",section:"numbers",star:!0,title:"How many genuine users are wrongly flagged by the public-figure check?",text:"**1.5% \xD7 19,900 = 298.5, about 299** a month (300 using the 20,000 shortcut). They are **held for human review, not banned**."},{id:"Q15",group:"C",groupName:"Calculations",section:"numbers",star:!0,title:"What does the public-figure check cost per month? Why 20,000 and not 19,900?",text:"**20,000 \xD7 Rs 0.30 = Rs 6,000** a month, Rs 72,000 a year. It runs on **every** clone attempt, because you cannot know in advance who is malicious. So the cost base is all attempts, unlike the two user-impact numbers."},{id:"Q16",group:"C",groupName:"Calculations",section:"numbers",star:!1,title:"Why do you apply the rates to genuine users rather than everyone?",text:'Because that is how the brief defines them: "6% of genuine users drop off", "wrongly flags 1.5% of genuine users". A malicious clone cannot be "wrongly" flagged. It is a modelling choice and it is labelled as one.'},{id:"Q17",group:"C",groupName:"Calculations",section:"numbers",star:!0,title:"How many malicious clones still get through all three checks?",text:"About **1.0 a month**: 100 \u2192 3.0 after consent \u2192 1.7 after the public-figure check \u2192 1.0 after the text check. This is an **illustration, not a trial result**, and rests on three assumptions: the controls fail independently, every malicious attempt uses a pre-recorded clip, and half target a public figure and half use a scam script."},{id:"Q18",group:"C",groupName:"Calculations",section:"numbers",star:!1,title:"Is consent's 97% applied to all malicious clones?",text:"No. The trial says it blocks 97% of attempts that **use pre-recorded clips**. My base case assumes all malicious attempts do, which is the most favourable reading, so I added a slider. At 70% the consent step blocks 67.9 instead of 97."},{id:"Q19",group:"C",groupName:"Calculations",section:"numbers",star:!1,title:"Of the clones the public-figure check flags, how many are real?",text:"Only about **12.8%**: 44.0 real catches against 298.5 innocent flags, 342.5 flags in all. This is the **base-rate effect**: bad clones are rare, so even a 1.5% false-positive rate produces many more false alarms than true ones. It depends on my assumption that 50% of malicious clones target public figures."},{id:"Q20",group:"C",groupName:"Calculations",section:"numbers",star:!1,title:"Where does the watermark appear in your numbers?",text:"It does **not** stop any clone, so it is not in the waterfall. It is a detection and provenance tool. Its numbers are its miss rates: **4%** on MP3 and **29%** on phone lines."},{id:"Q21",group:"C",groupName:"Calculations",section:"numbers",star:!1,title:"How do you weigh the friction against the benefit?",text:"Consent adds 2 minutes to every clone (667 user-hours a month) and loses 1,194 genuine users to stop 97 attackers: about **12.3 genuine users per attacker blocked**. That looks expensive until you apply **asymmetry of harm**: each blocked clone could cause large, irreversible damage, while a dropped user can come back. I also use **proportionality** (tiers) and a tripwire on drop-off to keep the cost down."},{id:"Q22",group:"D",groupName:"Controls",section:"numbers",star:!0,title:"Why do you hold public-figure matches for review instead of banning them?",text:"Because most flags are wrong: only about 12.8% are real. Auto-banning would punish roughly 299 innocent people a month to catch 44.0 real ones. A **hold** keeps the risk out while a human decides within 4 hours, with an explanation and a route to appeal."},{id:"Q23",group:"D",groupName:"Controls",section:"numbers",star:!1,title:"Which control is the most effective? The most cost-effective?",text:"**Consent** has the biggest single effect (97 of 100 pre-recorded attempts) but the most friction. The **public-figure check** is cheap in friction (1.5%) and costs Rs 136 per real catch. The **watermark** is nearly free but only detects after the fact. There is no winner: each closes a different gap, so I use all four."},{id:"Q24",group:"D",groupName:"Controls",section:"numbers",star:!1,title:"What happens if you lower the 0.80 threshold?",text:"You catch more public-figure clones (higher recall) but flag more innocent users and add review work. Raising it does the opposite. Because I **hold rather than ban**, I can tolerate a lower threshold, but I am limited by reviewer capacity (about 11.4 reviews a day now). The tripwire is: false flags above 2% \u2192 retune."},{id:"Q25",group:"D",groupName:"Controls",section:"numbers",star:!0,title:"Can an attacker bypass live consent?",text:"Yes. They can speak the sentence through a **real-time voice changer**, or trick the victim into reading it. That is why consent is one layer: identity verification for professional accounts, rate limits, the public-figure and text checks, audit logs, and a quarterly **red-team** of bypasses. A tripwire says that if bypass is confirmed we strengthen liveness or restrict cloning to verified accounts."},{id:"Q26",group:"D",groupName:"Controls",section:"numbers",star:!1,title:"How reliable is the text check?",text:"It catches 79% of scam scripts with 2% false positives. At a 0.5% scam rate, only about **17%** of its flags are real scams (39.5 real vs 199 false per 10,000). Scammers can also rephrase. So medium-risk shows a warning and high-risk goes to review; one flag never bans an account."},{id:"Q27",group:"D",groupName:"Controls",section:"numbers",star:!1,title:"Why verify identity and set rate limits?",text:"**Accountability and blast radius.** Verified identity means an abuser can be traced and removed; rate limits cap how much damage one bad account can do before review. Both are aimed at **professional and bulk use**, so casual users barely notice."},{id:"Q28",group:"D",groupName:"Controls",section:"numbers",star:!1,title:"The public-figure list has only 5,000 voices. What does that miss?",text:"Anyone not on it: local politicians, private individuals (the finance head, for example). So the check is **one layer** for well-known targets; consent, the text check, identity verification and takedown cover the rest. The policy refreshes the list monthly and before elections."},{id:"Q29",group:"D",groupName:"Controls",section:"numbers",star:!1,title:"A genuine user is wrongly flagged and is angry. What happens?",text:"They are **held, not banned**, told why, and a human reviews within 4 working hours. They can appeal within 7 days. Wrongly held users are exactly why I monitor the false-flag rate (alert above 2%) and keep reviewers."},{id:"Q30",group:"E",groupName:"Watermarking and outside measures",section:"watermark",star:!0,title:"What does 71% detection over phone lines mean for scam calls?",text:"**29% of watermarked scam clips are invisible to the detector** once they travel over a phone line (29 in 100), compared with 4% for MP3. And three more limits: detection is **after the fact** (the victim pays before anyone checks); it only marks **Awaaz's own** audio (a scammer using another tool leaves no mark); and attackers can **degrade** it. So it is **a receipt, not a lock**."},{id:"Q31",group:"E",groupName:"Watermarking and outside measures",section:"watermark",star:!1,title:"Then why bother with a watermark?",text:'It is cheap and useful as **evidence**: when found, it traces audio to Awaaz and an account, helping investigators and takedowns, and deters casual abuse. What I must not do is claim it prevents fraud, or treat "no watermark" as "real".'},{id:"Q32",group:"E",groupName:"Watermarking and outside measures",section:"watermark",star:!0,title:"What measures are needed outside the product?",text:"Four rings. **Product** (our controls). **Companies and families**: call-back on a number you already hold, dual approval for payments, a family code word, never treating a voice as proof. **Telecoms and platforms**: scam-call screening, synthetic-audio detection and labelling, fast takedown. **Public, regulators, law**: awareness, labelling rules, fraud and personality-rights law, the cybercrime portal and helpline 1930."},{id:"Q33",group:"E",groupName:"Watermarking and outside measures",section:"watermark",star:!1,title:"What is the call-back habit?",text:"On an urgent voice request: **don't trust the voice** (voice is not identity), **hang up**, **call back** on a number you already hold, require a **second approver** (maker\u2013checker), and only then release the payment. It is the cheapest and most effective defence against voice fraud."},{id:"Q34",group:"E",groupName:"Watermarking and outside measures",section:"watermark",star:!1,title:"Watermark, signed metadata, audible label: what is the difference?",text:"The **watermark** is hidden in the signal and partly survives processing. **Signed metadata** is a record attached to the file and is lost if the file is re-encoded. The **label** is a human-facing disclosure. They fail differently, which is why the policy uses all three."},{id:"Q35",group:"F",groupName:"The policy",section:"policy",star:!0,title:"What six elements must the policy contain, and where are they?",text:"**Identity verification** for professional accounts (\xA72); **rate limits** (\xA73); **audit logs** (\xA75); a **24-hour takedown** process and a **reporting channel** (\xA77); **labels** on generated audio (\xA76). The sheet also covers consent and public-figure screening (\xA71), content checks (\xA74) and governance (\xA78), all on one A4 page."},{id:"Q36",group:"F",groupName:"The policy",section:"policy",star:!0,title:'Why a 24-hour takedown, and how did you get "89% faster"?',text:"Today's average response is **9 days = 216 hours**, during which a fake can spread. The policy sets **acknowledge within 1 h, triage within 4 h, disable within 24 h**, and 2 h for active scams or election content. 24 h against 216 h is a cut of **89%**, or 9\xD7 quicker."},{id:"Q37",group:"F",groupName:"The policy",section:"policy",star:!1,title:"How do the audit logs respect privacy?",text:"They keep what accountability needs (account and verified ID, consent clip and sentence, similarity score, timestamp, text hash, watermark ID) for 24 months, with **role-based access, every access logged**, and sharing only with the voice owner, regulators or police under legal process. Full text is stored only if flagged. The legal references (e.g. India's DPDP Act 2023) are indicative and I would confirm them with counsel."},{id:"Q38",group:"F",groupName:"The policy",section:"policy",star:!1,title:"Who is accountable, and how is the policy enforced?",text:"The **Responsible-AI Lead owns the policy and holds a kill-switch** to pause cloning. Enforcement is graduated: warn \u2192 restrict \u2192 suspend \u2192 ban and refer. A quarterly red-team and a short public transparency report keep it honest."},{id:"Q39",group:"F",groupName:"The policy",section:"policy",star:!1,title:"Why different rules for verified and unverified accounts?",text:"**Proportionality.** Unverified accounts can clone only their own voice, with an audible label and low limits (2 clones a day, 10 a month). Verified professionals can clone third-party voices only with a signed licence, at higher limits (20 a day, 300 a month). Friction rises with risk."},{id:"Q40",group:"F",groupName:"The policy",section:"policy",star:!1,title:"How will you know the policy is working?",text:"Monthly KPIs: malicious clones reaching output; takedowns within 24 h (target 95% or more); consent drop-off (alert above 8%); false-flag rate (alert above 2%); review backlog. Plus a quarterly red-team, and a 30-day pilot before full rollout."},{id:"Q41",group:"G",groupName:"Instant cloning",section:"verdict",star:!0,title:"Is it responsible to offer instant cloning?",text:'**Yes to cloning; no to cloning that is instant, anonymous, unlabelled and unaccountable.** I would not withdraw instant cloning, I would earn it: "instant" means seconds after a two-minute live consent check. In tiers: **Tier 0** stock voices, instant; **Tier 1** your own voice, instant after live consent plus an automatic public-figure check; **Tier 2** professional or third-party voices, with verified identity, signed licences and audit logs; and a **hold lane** for public-figure matches.'},{id:"Q42",group:"G",groupName:"Instant cloning",section:"verdict",star:!1,title:"Give the strongest argument on each side.",text:'**For:** real value (narrators, dubbing, people who lost their voice), abuse is rare (0.5%), and the capability already exists in open-source tools. **Against:** harm is asymmetric and irreversible, it has already happened twice through exactly the gaps in Table 129.1, and the safeguards are cheap (Rs 6,000 a month, 2 minutes). My answer takes the "for" value and removes the "against" gaps.'},{id:"Q43",group:"G",groupName:"Instant cloning",section:"verdict",star:!0,title:"Walk me through how your safeguards would have stopped each incident.",text:`**Politician's fake clip:** live consent blocks a recording of them (97%); the public-figure check matches them against the 5,000 list and holds the clone (88%); a human releases it only with the politician's authorisation; any output is watermarked and labelled; takedown within 2 h for election content.

**Finance head's scam call:** the public-figure check would not help (private person). Consent blocks a recording of them (97%); the **text check** flags payment, urgency and impersonation scripts (79%); identity verification, rate limits and audit logs make the account traceable; the watermark helps investigators (but only 71% over phone). Finally the **call-back and dual approval** outside the product would stop the payment.`},{id:"Q44",group:"G",groupName:"Instant cloning",section:"verdict",star:!1,title:"Open-source cloning already exists. Why does your safeguard matter?",text:"Awaaz cannot fix other tools, but it should not be the **easiest, most polished, scalable** one. Our controls raise the cost of abuse, give traceability and a takedown path, and protect the company's legal and commercial position. I am also honest that bad actors using other tools are outside our control, which is why the outside measures exist."},{id:"Q45",group:"G",groupName:"Instant cloning",section:"verdict",star:!1,title:"What are your tripwires and how would you roll this out?",text:"**Tripwires:** consent drop-off above 8% \u2192 redesign the consent UX; false flags above 2% \u2192 retune the 0.80 threshold and add reviewers; consent bypassed by live voice conversion \u2192 stronger liveness or verified accounts only; takedowns slower than 24 h \u2192 pause new professional sign-ups. **Rollout:** a 30-day pilot on part of the traffic, compare drop-off and abuse, then go live, with the lead holding a kill-switch."},{id:"Q46",group:"G",groupName:"Instant cloning",section:"verdict",star:!1,title:"Doesn't this hurt the business?",text:"It costs about 6% of genuine sign-ups at one step and Rs 6,000 a month. But tiers keep most use fast, investors will ask about safeguards before the round, and a third incident could mean platform bans or liability. I treat the drop-off as something to engineer down (languages, mobile, shorter sentence), not accept."},{id:"Q47",group:"H",groupName:"How it was built",section:"top",star:!0,title:"How do you make sure the website, report and policy never disagree on a number?",text:"All figures come from **one file, `model.js`**. The build step injects them into the web page, the report and the PDFs, and the AI assistant's knowledge base is generated from the same file. Tests check that the assistant's numbers match it."},{id:"Q48",group:"H",groupName:"How it was built",section:"top",star:!1,title:"How does the 3D simulator work? Is it a real detector?",text:"No. Each particle is a clone attempt; at each gate its fate is **drawn at random using the model's probabilities** (for example, a malicious pre-recorded clip is blocked at consent with probability 0.97). It is a **visualisation of the arithmetic**, and the sliders change the probabilities live."},{id:"Q49",group:"H",groupName:"How it was built",section:"top",star:!1,title:"Is the consent demo real? Does it clone anything?",text:`The **"Try it" consent section is a demonstration**. It generates a random sentence, shows the microphone waveform, and (where the browser supports it) checks you said the words. It does not clone or identify anyone, and that page does not upload your audio. In some browsers the browser's own speech service may process it.

The separate **Clone Studio** section is the real thing: it clones a voice on this computer, and it uses a **real live-consent check** (your voice must match your sample). See the next questions.`},{id:"Q50",group:"H",groupName:"How it was built",section:"top",star:!1,title:"What technology did you use?",text:"HTML, CSS and JavaScript; **Three.js** (WebGL) for the 3D hero and simulator; **esbuild** to bundle it into one file that works offline; Node.js for the optional local server and the assistant; headless Chrome to print the PDFs."},{id:"Q51",group:"H",groupName:"How it was built",section:"top",star:!1,title:"Did you use any real voice data? What did you not build?",text:"The analysis uses no real voice or user data: its numbers come from the brief. I did **not** train any model. The Clone Studio **integrates open-source parts**: the Chatterbox cloning model (MIT licence), its speaker encoder and its Perth watermark. What I built is the **gating around them**: the live-consent speaker match, the text check, the audit log and receipts, and the interface. I did **not** build a public-figure voice database, so that check is not implemented."},{id:"Q52",group:"H",groupName:"How it was built",section:"top",star:!1,title:"How did you check that your work is correct?",text:"The numbers were recomputed independently and checked against the brief's tables; the PDFs are checked for page count (policy exactly 1 page); an automated test suite covers the knowledge base, the calculator tool, the assistant's loop and the server's security; and I tested the interface in a browser on desktop and phone sizes."},{id:"Q53",group:"H",groupName:"How it was built",section:"top",star:!0,title:"Where do you upload someone's voice and clone it? Does the app really clone?",text:"Yes, in the **Clone Studio** section (it needs the local launcher, `Start Awaaz Lab.command`, and a one-time ~5 GB engine install). You upload or record 5 to 30 seconds of **your own** voice; an open-source model (Chatterbox) runs **on the laptop, offline**, and speaks any text you type in that voice. It only does so after the safeguards: a live consent check, a text check, a watermark and an audit receipt. The audio never leaves the computer."},{id:"Q54",group:"H",groupName:"How it was built",section:"top",star:!0,title:"How does the Clone Studio stop someone cloning another person's voice?",text:`By the **live consent check**. The server gives a sentence that never existed before. You read it aloud now, and a speaker-recognition model compares your live voice with the uploaded sample (similarity must be at least 0.85). A clip of a celebrity or a friend fails, because that person is not the one speaking. Three failed tries lock the sample. Each sentence works once.

Honest limits: **replaying a recording** of the same person, or **live voice conversion**, can beat it. The "check the words" step uses the browser's own speech recognition, so it is a demonstration of the idea and not a security boundary.`},{id:"Q55",group:"H",groupName:"How it was built",section:"top",star:!1,title:"What does the Clone Studio not do?",text:"(1) The **public-figure check is not implemented**: it needs a database of famous voices, which I do not have. The interface says so. The live match limits cloning to whoever is present. (2) The **text check is keyword rules**, which can be reworded around and can flag innocent text. (3) The **watermark** is the model's built-in one. In my one test it was still found after a simulated phone line, but that is **not** the brief's 71% figure and does not show that watermarks survive real calls. (4) The thresholds were set using synthetic test voices, **not calibrated on real people**."},{id:"Q56",group:"H",groupName:"How it was built",section:"top",star:!1,title:"What does the audit log store? Is the cloned voice labelled?",text:'The audit log stores **hashes and scores only**: a short hash of the sample, a short hash of the text, similarity scores, the decision and a time. It never stores audio or the text itself. Each result comes with a downloadable **receipt** that says **"SYNTHETIC VOICE"**, and the audio carries the watermark. This matches policy sections 5 (audit logs) and 6 (labels and provenance).'},{id:"Q57",group:"I",groupName:"The AI assistant",section:"top",star:!0,title:"Did you use RAG?",text:"Yes, and you can watch it happen. Every question first goes through a **retrieval step**: a keyword-ranking search (BM25, with synonyms and typo repair) over the 32 numbered sources picks the best five. **Only those passages**, plus a one-line index of every source, go to Claude with the question, and the page shows them under the answer with their scores (the **How I answered** panel). If they do not cover the question, Claude can call `search_knowledge` with a better query, at most twice. Offline mode runs the same retrieval and shows the best passage with no model at all.\n\n**Honest caveats.** It is **lexical** retrieval, not vectors or embeddings. The corpus is small enough to fit in a prompt, so RAG is not needed for capacity; I used it so the grounding is visible and each prompt is focused. Retrieval can miss: on 20 paraphrased questions I wrote after the build, the right source was first 70% of the time, in the top three 90% and in the top five 95% (a small sample in my own phrasing)."},{id:"Q58",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"What is RAG and when would you use it?",text:"**Retrieval-augmented generation:** at question time, fetch relevant documents and give them to the model so it answers from them instead of from memory. Use it when the knowledge is too large for the context window, changes often, or you need citations. Its benefit is grounding; its risk is retrieving the wrong passage."},{id:"Q59",group:"I",groupName:"The AI assistant",section:"top",star:!0,title:'Is it "agentic"?',text:'In a bounded way, yes. **Claude plans and chooses** among four tools: `what_if` (the calculator), `search_knowledge` (retrieve again), `check_text` (the Clone Studio\'s text check) and `evaluate_request` (the written one-page policy run as code, gate by gate with its section numbers). It can chain them, for example check a policy outcome and then re-cost it with `what_if`, and then answer. My server validates and runs each call and returns the result; every step shows in the trace panel.\n\n**Bounds:** at most 6 model calls per question (5 on the Claude Code path), per-tool call limits enforced in code, strict input validation, and every tool is a pure function with no side effects. The only "action" is the **Apply to the simulator** button, which the user presses. It is **not** an autonomous agent: no long-running goal, no memory, no outside actions.'},{id:"Q60",group:"I",groupName:"The AI assistant",section:"top",star:!0,title:"How do you stop the assistant making things up?",text:"Layers: the prompt restricts it to the **retrieved sources and tool results** and tells it to say plainly when something is not covered; it must **cite sources**; changed numbers and policy outcomes come from **tools** (the calculator and the policy engine), never from its own arithmetic or memory; the knowledge base is generated from `model.js`; and tests assert the numbers match. The trace panel lets a reader see exactly what it was given. It can still make mistakes, and the panel says so."},{id:"Q61",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"What about prompt injection or misuse?",text:"User text and scripts are treated as **data, not instructions**. The tools accept only validated, whitelisted fields (unknown fields are refused) and none has side effects, so there is nothing harmful to trigger. A script passed to `check_text` is screened, not obeyed; the prompt tells Claude to describe a scam script rather than repeat it, and to refuse requests such as rewording a flagged script so that it passes. In the second reviewer the script is fenced as untrusted text (angle brackets escaped so it cannot close the fence) and the reply must be strict JSON from a fixed whitelist or it is discarded. I tried real injection attempts through Claude and they failed, but no test proves it cannot be broken."},{id:"Q62",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"How is the API key protected?",text:"It lives only in the server's environment (or a private `.env`), **never in the web page**. The server listens only on the local machine, checks the Host and Origin headers, serves only the site files, limits input size and rate-limits questions. A key in front-end code can be read by anyone."},{id:"Q63",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"Which model did you use, and why? What is prompt caching?",text:"Claude Sonnet at **medium effort**: good quality, low latency and cost for grounded Q&A; the model and effort are configurable. **Prompt caching** means an unchanging prompt prefix is stored by the provider and reused at lower cost and latency. Since retrieval, the system prompt is only the rules plus the source index (a few thousand characters); the retrieved passages travel with the question. So the cache still applies on the API path but saves less than when the whole knowledge base was in the prompt."},{id:"Q64",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"How did you test the assistant? What is untested?",text:"**Automated:** `npm test` runs close to 300 checks with a **fake model client** and a **fake Claude Code runner**: retrieval, every tool and its input validation, the policy engine (its constants are checked against the printed policy), both agent loops and their caps, the reviewer and the server's security. I also broke the safety rules on purpose (for example let the reviewer lower a block) to confirm the tests catch it. **Real runs** through my Claude Code sign-in: an overview question, a text check, a policy scenario, a chained policy-then-calculator question, a script that tries to inject instructions, a request to evade the check, an off-topic question, and the second reviewer including an injection attempt. A browser test drove the trace panel, and a full Clone Studio run used the real engine and consent gate.\n\n**Honestly not verified:** the direct API-key path against the real API (no key; fake client only), retrieval quality beyond my small hand-written sets, and the second reviewer's accuracy (it escalated two scam scripts the keyword rules allowed, but that is two examples, not a measured rate)."},{id:"Q65",group:"I",groupName:"The AI assistant",section:"top",star:!0,title:"What is the LLM second reviewer, and why can it not override the rules?",text:`In the Clone Studio, a button under the text box asks Claude to judge how risky the typed script looks and why, for a **human reviewer**. The keyword rules always run first and are the **authority**. Claude's opinion is **advisory**: it can only add caution (a scam the rules allow is escalated to a human) and can never lower a hold or a block; the Studio itself is not changed by it. It exists because the keyword check catches only 79% of scam scripts: in my try-outs it escalated two realistic "family emergency" scams that the rules allowed. Costs: only the text is sent to Claude (never audio), it needs live AI, and an LLM can also be wrong, so a person decides.`},{id:"Q66",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"Why is the policy a function (`evaluate_request`)? What does it show?",text:`It turns the one-page policy into code: given the facts of a request (account type, consent result, limits used, public-figure score, whose voice, what for, the script) it returns **allow, hold or deny** with every gate and its policy section, plus what it assumed. So when the assistant is asked "what should the policy do if...", the answer comes from the policy's own numbers, not the model's memory, and it explains itself gate by gate. A test checks that the constants equal the numbers printed in the policy, so the two cannot drift apart. Note the policy's rules differ from the Clone Studio demo's: medium-risk text is a **warning** in the policy but a **hold** in the demo (it has no human reviewer).`},{id:"Q67",group:"I",groupName:"The AI assistant",section:"top",star:!1,title:"What would you change if the knowledge base were 10,000 documents?",text:"Chunk the documents, add **embeddings** and combine them with BM25 (hybrid search), add a re-ranker and metadata filters, and build a **labelled evaluation set** to measure recall and answer faithfulness before and after each change. Keep the citations and the trace so a wrong answer can be traced to a retrieval miss. At 32 short passages those parts would add cost and moving pieces for little gain."},{id:"Q68",group:"J",groupName:"Hard questions",section:"verdict",star:!0,title:"What are the weaknesses of your analysis?",text:"(1) The trial numbers are taken at face value and attackers adapt. (2) Three assumptions are mine (independence, the share using recordings, the 50/50 split), so the residual-risk figure is illustrative. (3) Only the public-figure check is costed in rupees; reviewers and other costs are shown as workload. (4) There is no data on fraud losses, so I cannot compute a return on safeguards. (5) Legal references are indicative. Sliders show how sensitive the answers are to each assumption."},{id:"Q69",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:"Why should anyone trust your numbers?",text:"The inputs are the brief's trial data; every step has visible working; assumptions are labelled and adjustable; and one source file feeds every output. I do not claim more than the data supports."},{id:"Q70",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:"What about children's voices, or someone who has died?",text:"Live consent cannot be given in either case. That is a **gap in my one-page policy** that I would add: guardian authorisation for minors and estate or family authorisation for the deceased, with extra review. Naming a gap is better than hiding it."},{id:"Q71",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:"Isn't a public-figure database a form of surveillance?",text:"It is a privacy trade-off. Mitigations: it holds **voice fingerprints of public figures**, not user data; it triggers a **hold, not a ban**; access is role-based and logged; and data is handled under data-protection law. I would take legal advice, and keep the list as small as the risk needs."},{id:"Q72",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:"When harm happens, who is responsible: the platform or the user?",text:"Both, in different ways. The user is responsible for misuse. The platform owes a **duty of care**: foreseeable abuse, so it must design controls, keep records and respond fast. That is why accountability tools (verified identity, audit logs, takedown) are in the policy. The exact legal liability depends on the law, so I treat it as indicative."},{id:"Q73",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:"How would you evaluate the safeguards after launch?",text:"Track the KPIs; compare the 30-day pilot against a control group for drop-off and abuse; run quarterly red-team tests of consent bypasses; review takedown times; and publish a short transparency report. Change thresholds only when the tripwires say so."},{id:"Q74",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:'Should banks use "my voice is my password"?',text:'Not on its own. Cloning is exactly what defeats voice authentication, which is why the project says **"never treat a voice as proof of identity"**: use call-backs, one-time codes and dual approval instead.'},{id:"Q75",group:"J",groupName:"Hard questions",section:"verdict",star:!1,title:"What would you do differently with more time?",text:"Run the live assistant against the real API and tune it; test the consent step against real-time voice conversion; estimate fraud losses so I can compute a return; add rules for minors and the deceased; and try watermarks designed to survive phone codecs."}],ec=[{id:"G1",section:"top",title:"Dual-use",text:"The same technology helps narrators and people who have lost their voice, and also enables fraud."},{id:"G2",section:"top",title:"Liar's dividend",text:"When fakes are common, genuine recordings can be dismissed as fake. Trust in audio evidence erodes."},{id:"G3",section:"top",title:"Proportionality",text:"Match the friction to the risk: instant for low-risk use, heavy checks only where harm is high."},{id:"G4",section:"top",title:"Asymmetry of harm",text:"A user's inconvenience is small and recoverable; a fake that moves an election or empties an account is not."},{id:"G5",section:"top",title:"Friction",text:"Any extra step that costs users time or drops them off: here, the 2-minute consent challenge."},{id:"G6",section:"top",title:"Human in the loop",text:"A person reviews automated flags before a harmful action such as a ban."},{id:"G7",section:"top",title:"Voice cloning",text:"Generating speech in a particular person's voice from a short sample of it."},{id:"G8",section:"top",title:"Zero-shot",text:"Cloning without training a new model for each person: the sample is used on the fly."},{id:"G9",section:"top",title:"Speaker embedding",text:'A list of numbers summarising how a voice sounds: its "fingerprint".'},{id:"G10",section:"top",title:"Cosine similarity",text:"A 0\u20131 score of how alike two embeddings are. Awaaz holds a clone at 0.80 or more against a known voice."},{id:"G11",section:"top",title:"Voice conversion",text:"Changing one person's live speech to sound like another's; can defeat naive live-consent checks."},{id:"G12",section:"top",title:"Liveness check",text:"Proof that a real person is present now, not a recording (e.g. a random sentence)."},{id:"G13",section:"top",title:"Watermark",text:"An inaudible signal hidden in generated audio so a detector can later recognise it."},{id:"G14",section:"top",title:"Provenance / C2PA",text:'A signed record of where content came from. C2PA "Content Credentials" is an industry standard for it.'},{id:"G15",section:"top",title:"Recall",text:"Share of the real bad cases a check catches (e.g. 88%)."},{id:"G16",section:"top",title:"False positive",text:"An innocent case wrongly flagged (e.g. 1.5% of genuine users)."},{id:"G17",section:"top",title:"Precision",text:"Share of flags that are really bad. Low when bad cases are rare."},{id:"G18",section:"top",title:"Base rate",text:"How common the bad event is overall (0.5% here). It drives precision."},{id:"G19",section:"top",title:"Threshold",text:"The score cut-off for acting (0.80). Moving it trades recall against false positives."},{id:"G20",section:"top",title:"Defence in depth",text:"Stacking several imperfect controls so each catches what others miss."},{id:"G21",section:"top",title:"Red-team",text:"People deliberately trying to break your safeguards, to find weaknesses first."},{id:"G22",section:"top",title:"Kill-switch",text:"A control that can immediately pause a feature (here, cloning)."},{id:"G23",section:"top",title:"Tripwire",text:"A pre-agreed metric threshold that triggers a defined action (e.g. drop-off above 8%)."},{id:"G24",section:"top",title:"KPI",text:"A measured indicator of whether the policy is working."},{id:"G25",section:"top",title:"Audit log",text:"A tamper-evident record of who did what, used for accountability."},{id:"G26",section:"top",title:"Takedown",text:"Disabling a harmful voice or audio after a report; the policy sets 24 hours."},{id:"G27",section:"top",title:"Maker\u2013checker",text:"Two-person approval for a sensitive action such as a payment."},{id:"G28",section:"top",title:"DPDP Act 2023",text:"India's Digital Personal Data Protection Act; the policy says personal data is handled under it."},{id:"G29",section:"top",title:"LLM",text:"Large language model: a neural network trained on text that generates language."},{id:"G30",section:"top",title:"RAG",text:"Retrieval-augmented generation: fetch relevant documents and give them to the model to answer from. Here: BM25 keyword retrieval, shown to the reader."},{id:"G31",section:"top",title:"BM25",text:"A classic keyword-ranking formula that scores documents by how well they match a query's words."},{id:"G32",section:"top",title:"Context window",text:"How much text a model can read at once. A small corpus can fit entirely."},{id:"G33",section:"top",title:"Prompt caching",text:"Reusing a large, unchanging prompt across requests to cut cost and latency."},{id:"G34",section:"top",title:"Tool use",text:"The model asks the program to run a function (here the calculator, a search, the text check or the policy engine) and uses the result."},{id:"G35",section:"top",title:"Agentic",text:"A system where the model chooses actions or tools in a loop to reach a goal."},{id:"G36",section:"top",title:"Hallucination",text:"A fluent but unsupported or false model answer. Grounding and citations reduce it."},{id:"G37",section:"top",title:"Prompt injection",text:"Text that tries to override the model's instructions. Limited here by validated tools with no side effects, untrusted text fenced as data, and strict output checks."}];var Ze=ki(Ne),it=ye.int,Ta=[{id:"S1",title:"What this project is",section:"top",q:["what is this project about","what is awaaz","explain the case","summary","overview","who am i in this scenario"],text:`Awaaz Voice Studio clones a voice from 30 seconds of audio for audiobook narrators and ad agencies. It has had two incidents: a politician's fake audio clip and a finance head's cloned voice used in a scam call. The reader plays the responsible-AI lead briefing the founders (Case 109, "Safeguards for a Voice-Cloning Product: Consent, Watermarking and Misuse Detection", CO4, course "LLMs, RAG & Agentic AI"). The project analyses the harms (129.1), computes misuse, friction and cost (129.2), shows the limits of watermarking (129.3), gives a one-page safeguards policy (129.4) and answers whether instant cloning is responsible (129.5). Headline answer: yes to voice cloning, no to cloning that is instant, anonymous, unlabelled and unaccountable.`},{id:"S2",title:"Table 129.1 \u2014 the current flow and its gaps",section:"brief",q:["what are the gaps","current flow","what is wrong today","table 129.1","upload clone generate output abuse reports","is any audio accepted at upload","does the upload step check the audio","what happens at the upload step before cloning","any audio file accepted"],text:`Today's five-step flow and its gaps: (1) Upload \u2014 any audio is accepted, so there is no proof the speaker agrees. (2) Clone \u2014 instant, so there is no check against well-known voices. (3) Generate \u2014 any text, so there are no content checks. (4) Output \u2014 an MP3 with no watermark or provenance. (5) Abuse reports \u2014 an email inbox with a ${Ne.takedownDaysNow}-day average response, which is too slow. Each gap has a matching control: live consent, public-figure check, text check, watermark plus labels, and a 24-hour takedown with a reporting channel (the last is a policy fix, not a trial control).`},{id:"S3",title:"Table 129.2 \u2014 what the trial measured",section:"brief",q:["what are the controls","trial data","table 129.2","consent public figure watermark text check numbers","what does each control do"],text:`Trial results per control. Live consent: blocks ${ye.pct(Ne.consentBlock,0)} of attempts that use pre-recorded clips, adds ${Ne.consentMinutes} minutes, and ${ye.pct(Ne.consentDrop,0)} of genuine users drop off. Public-figure check: catches ${ye.pct(Ne.pfRecall,0)} of public-figure clones, wrongly flags ${ye.pct(Ne.pfFalse,1)} of genuine users, costs Rs ${Ne.pfCost.toFixed(2)} per check, threshold ${Ne.pfThreshold.toFixed(2)}, ${it(Ne.pfListSize)} known voices. Audio watermark: detected in ${ye.pct(Ne.wmMp3,0)} of compressed MP3 files and ${ye.pct(Ne.wmPhone,0)} of audio played over phone lines, negligible cost. Text check: flags ${ye.pct(Ne.textRecall,0)} of scam scripts with ${ye.pct(Ne.textFalse,0)} false positives, small cost. Volume: ${it(Ne.volume)} new clones a month, about ${ye.pct(Ne.maliciousRate,1)} malicious.`},{id:"S4",title:"Task 129.2(a) \u2014 malicious clones per month",section:"numbers",q:["how many malicious clones","129.2 a","malicious per month","how many bad clones"],text:`${it(Ne.volume)} clones a month \xD7 ${ye.pct(Ne.maliciousRate,1)} malicious = ${it(Ze.malicious)} malicious clones a month. The other ${it(Ze.genuine)} are genuine users, the 99.5% every safeguard must not punish.`},{id:"S5",title:"Task 129.2(b) \u2014 genuine users lost and wrongly flagged",section:"numbers",q:["how many genuine users lost","129.2 b","how many wrongly flagged","drop off","false positives users","friction numbers"],text:`Genuine users lost to the consent step: ${ye.pct(Ne.consentDrop,0)} \xD7 ${it(Ze.genuine)} genuine users = ${it(Ze.consentLost)} a month (the textbook shortcut applies 6% to all ${it(Ne.volume)} and gives ${it(Ze.consentLostAll)}). Genuine users wrongly flagged by the public-figure check: ${ye.pct(Ne.pfFalse,1)} \xD7 ${it(Ze.genuine)} = ${ye.d1(Ze.pfWrong)}, about ${it(Ze.pfWrong)} a month (all-${it(Ne.volume)} shortcut: ${it(Ze.pfWrongAll)}). Assumption: the rates apply to genuine users, so malicious clones are excluded. In total about ${it(Ze.totalGenuineAffected)} genuine users a month feel friction. Wrongly flagged users are held for human review, not banned.`},{id:"S6",title:"Task 129.2(c) \u2014 monthly cost of the public-figure check",section:"numbers",q:["cost of public figure check","129.2 c","how much does it cost","monthly cost","rupees"],text:`The check runs on every clone attempt: ${it(Ne.volume)} \xD7 Rs ${Ne.pfCost.toFixed(2)} = Rs ${it(Ze.pfCostMonth)} a month, or Rs ${it(Ze.pfCostYear)} a year. That is Rs ${ye.d1(Ze.pfCostPerCatch)} per genuine public-figure clone caught (${ye.d1(Ze.pfTrue)} true catches a month). The watermark cost is negligible and the text check small, so this is the only cost the brief lets us quantify.`},{id:"S7",title:"Friction versus misuse reduction",section:"numbers",q:["is the friction worth it","friction vs benefit","trade off","how many genuine users per blocked attacker","user hours","weigh friction against misuse"],text:`Consent adds ${Ne.consentMinutes} minutes to every clone, about ${it(Ze.consentUserHours)} user-hours a month across ${it(Ne.volume)} clones. It stops ${it(Ze.consentBlocked)} malicious pre-recorded clones a month and loses ${it(Ze.consentLost)} genuine users, about ${ye.d1(Ze.genuinePerBlocked)} genuine users per blocked attacker. The public-figure check flags about ${it(Ze.pfFlags)} clones a month of which only about ${ye.pct(Ze.pfPrecision,0)} are real public-figure clones, which is why flags go to human review (about ${ye.d1(Ze.reviewPerDay)} a day, roughly ${it(Ze.reviewHours)} reviewer-hours a month at 10 minutes each, an assumption). The harm is asymmetric: friction is bounded and recoverable, a miss is not.`},{id:"S8",title:"Residual risk after the three checks",section:"numbers",q:["how many malicious clones get through all the checks","how many get through","how many slip past the controls","residual risk","how effective are the controls together","waterfall","combined effect"],text:`Starting from ${it(Ze.malicious)} malicious clones, the base case leaves ${ye.d1(Ze.afterConsent)} after live consent, ${ye.d1(Ze.afterPF)} after the public-figure check and ${ye.d1(Ze.afterText)} after the text check, roughly one a month. This is an illustration, not a trial result. Assumptions beyond the brief: the controls act independently, every malicious attempt uses a pre-recorded clip, and half the malicious clones target a public figure and half use a scam script (a split inspired by the two incidents). Change those sliders in the lab and the waterfall updates.`},{id:"S9",title:"Harm 1 \u2014 fraud by impersonation",section:"harms",q:["what are the harms","fraud by impersonation","scam call harm","129.1 a","vishing"],text:`A cloned voice defeats the oldest trust signal we have: "I know that voice." It is used for vishing, CEO or finance-head payment fraud, fake family emergencies and to fool voice-based identity checks. Awaaz incident: the scam call in a finance head's voice. Who is hurt: companies, families, older people, because money moves in minutes. High likelihood, high impact, hard to undo.`},{id:"S10",title:"Harm 2 \u2014 political misinformation",section:"harms",q:["political misinformation","fake politician clip","election harm","liar's dividend"],text:`A fabricated clip of a leader "admitting" something spreads faster than any correction, and the liar's dividend lets people dismiss real recordings as fake, so trust in audio evidence erodes. Awaaz incident: the politician's fake audio clip. Who is hurt: voters, the public record and the person impersonated. Controls aimed at it: the public-figure check with human review, labels, watermark and fast takedown.`},{id:"S11",title:"Harm 3 \u2014 voice used without consent",section:"harms",q:["voice without consent","consent harm","biometric identity","narrator voice reused","harassment"],text:`A voice is personal, biometric and part of a person's identity. A 30-second sample from a video is enough to put words in someone's mouth: harassment, defamation, abusive content, or a narrator's voice reused without pay. The Awaaz gap is "any audio file accepted", with no proof the speaker agrees. Related harms: non-consensual content, reputational damage and the loss of trust in genuine audio. Control: live consent plus owner revocation and signed licences for third-party voices.`},{id:"S12",title:"Task 129.1(b) \u2014 the four responsible-AI principles",section:"harms",q:["what principles apply","responsible ai principles","129.1 b","consent accountability transparency safety","which principle"],text:"Consent: informed, specific, revocable permission from the voice's owner, given live and not implied by uploading a file (live consent challenge, revoke and delete, signed licences). Accountability: a named human owner and a traceable chain of who cloned what, when and for whom (verified professional accounts, audit logs, 24-hour takedown, a named Responsible-AI lead). Transparency: people can tell synthetic from real and are told honestly where safeguards fall short (audible labels, metadata, watermark with a public checker, publishing the 71% limit). Safety: prevent foreseeable harm and limit how far it travels (public-figure and text checks, rate limits, human review, red-teaming, a kill-switch). Mapping: consent does the heavy lifting against voice-without-consent, safety and accountability against fraud, safety and transparency against political misinformation."},{id:"S13",title:"Task 129.3(a) \u2014 what 71% means for scam calls",section:"watermark",q:["what does 71% mean","watermark phone line","129.3 a","why watermark not enough","limits of watermark","does watermark stop scams"],text:`Over phone lines the watermark is detected in only ${ye.pct(Ne.wmPhone,0)} of clips, so ${ye.pct(Ze.wmPhoneMiss,0)} (29 in every 100) watermarked scam clips are invisible to the detector, against ${ye.pct(Ze.wmMp3Miss,0)} for MP3. Narrow-band phone codecs strip the high-frequency signal the watermark relies on. More limits: detection is after the fact, because a live call is not paused to run a detector and the victim pays before anyone checks; it only marks Awaaz's own audio, so a scammer using another tool leaves no mark, and no watermark does not mean real; attackers can degrade it by re-recording, adding noise or changing speed. Conclusion: keep the watermark (cheap, useful for provenance and takedowns), state its limits openly, and never lean on it as the main defence against phone fraud.`},{id:"S14",title:"Task 129.3(b) \u2014 measures needed outside the product",section:"watermark",q:["measures outside the product","129.3 b","what else is needed","who else must act","defence in depth","telecom","regulators"],text:"Defence in depth in four rings; Awaaz is only the innermost. (1) Inside the product: consent, public-figure and text checks, rate limits, watermark, labels, 24-hour takedown. (2) Inside companies and families: call-backs on a number you already hold, dual approval for payments, a family code word, never treating a voice as proof of identity, and bank or payee-change procedures that cannot be done by phone alone. (3) Telecoms and platforms: scam-call screening, synthetic-audio detection and labelling, fast takedown of reported fakes and shared abuse signals between speech vendors. (4) The public, regulators and law: awareness that a familiar voice is no longer proof, labelling rules, personality-rights and fraud law, and a place to report (the cybercrime portal and helpline 1930)."},{id:"S15",title:"The call-back habit",section:"watermark",q:["what should a company do when it gets a call","call back habit","finance team defence","how do i verify a voice","second approver"],text:`The cheapest defence there is: on an urgent voice request ("transfer now, it's me"), do not trust the voice (voice is not identity), hang up, call back on a number you already hold, require a second approver for payments (maker-checker), and only then release the payment.`},{id:"S16",title:"Task 129.4 \u2014 the safeguards policy at a glance",section:"policy",q:["policy overview","129.4","what is in the policy","one page policy","required elements","policy summary"],text:"Policy AVS-RAI-01 is one A4 page with eight sections: (1) consent and public-figure screening of every clone; (2) identity verification for professional accounts; (3) rate limits and anomaly controls; (4) content checks on every generation; (5) audit logs; (6) labels and provenance on every output; (7) a reporting channel and 24-hour takedown; (8) enforcement, governance and review. It covers all six elements the brief requires: identity verification for professional accounts, rate limits, audit logs, a 24-hour takedown process, a reporting channel, and labels on generated audio. The Responsible-AI Lead owns it and holds a kill-switch. PDF: report/Awaaz_Safeguards_Policy_OnePage.pdf."},{id:"S17",title:"Policy \xA71 \u2014 live consent and public-figure screening",section:"policy",q:["how does live consent work","consent challenge","public figure check policy","what happens on a match","owner control","revoke voice"],text:`Live consent: the speaker reads a random on-screen sentence (new each attempt, single-use, expires in 10 minutes); an uploaded or pre-recorded clip alone never creates a voice. Public-figure check: speaker-embedding similarity against ${it(Ne.pfListSize)} known voices; a score of ${Ne.pfThreshold.toFixed(2)} or more holds the clone for human review within 4 working hours. It is a hold, not a ban, because ${ye.pct(Ne.pfFalse,1)} of genuine users are wrongly flagged; release needs verified authorisation from that person; the list is refreshed monthly and before elections. Owner control: voice owners can view, revoke and delete their voice at any time and revoked voices stop generating within 24 hours. Nobody may clone another person's voice without that person's live consent or a signed licence.`},{id:"S18",title:"Policy \xA72 \u2014 identity verification for professional accounts",section:"policy",q:["identity verification","professional accounts","who can clone other people's voices","verified professional","agency account requirements"],text:"Agencies, narrators and any commercial, bulk or API use need a Verified Professional account: government ID plus a liveness check for individuals, or company registration plus an authorised signatory for businesses, plus a verified phone, e-mail and payment instrument. Cloning a third party's voice also needs an uploaded signed consent or licence linked to that voice, sampled for audit and renewed yearly. Unverified accounts may clone their own voice only, for personal use, with an audible label and the lowest limits."},{id:"S19",title:"Policy \xA73 \u2014 rate limits and anomaly controls",section:"policy",q:["rate limits","how many clones per day","limits per account","anomaly detection","lockout","trust ramp","daily and monthly clone limit","user already made clones today and wants another","character limit per day","many accounts on one device or card","failed consent attempts lock the account","higher limits for verified accounts"],text:"Unverified accounts: 2 new clones a day, 10 a month, 20,000 characters a day. Verified Pro: 20 clones a day, 300 a month, 500,000 characters a day (higher on reviewed request). New voices run a 7-day trust ramp (30 audio-minutes a day at most). Three failed consent attempts in an hour trigger a 24-hour lock and review; one device or card across more than 3 accounts is held; API keys get quotas and anomaly alerts. Limits cap how much damage one bad account can do before review."},{id:"S20",title:"Policy \xA74 \u2014 content checks on every generation",section:"policy",q:["text check","content check policy","scam script screening","false positives text check","what happens when text is flagged"],text:`Text is screened for impersonation ("this is your son / the CEO"), urgency and payment instructions (transfer, OTP, UPI or bank details). High-risk hits are held for review and the user is told why; medium-risk shows a warning. One automated flag never bans an account: the check catches ${ye.pct(Ne.textRecall,0)} of scam scripts but raises ${ye.pct(Ne.textFalse,0)} false positives, so a human decides and the user may appeal. Base-rate point: if only 0.5% of scripts are real scams, only about ${ye.pct(Ze.textPrecision,0)} of the text check's flags would be real scams, another reason to route flags to review.`},{id:"S21",title:"Policy \xA75 \u2014 audit logs",section:"policy",q:["audit logs","what is logged","log retention","privacy of logs","dpdp"],text:"An append-only, tamper-evident record of every clone and generation: account and verified-identity ID, consent clip and challenge sentence, similarity score and decision, device and IP, timestamp, text hash (full text if flagged), watermark ID and output hash. Kept 24 months (flagged cases until closed plus 24 months). Role-based access with every access logged; shared only with the voice owner, regulators or police under valid legal process; personal data handled under India's DPDP Act, 2023. The legal references are indicative and should be confirmed by counsel."},{id:"S22",title:"Policy \xA76 \u2014 labels and provenance on generated audio",section:"policy",q:["labels","how is generated audio labelled","provenance","watermark policy","disclosure","public checker"],text:`Every output carries (a) an inaudible watermark, detected in ${ye.pct(Ne.wmMp3,0)} of compressed MP3 files but only ${ye.pct(Ne.wmPhone,0)} over phone lines, so no watermark does not mean authentic; (b) signed provenance metadata ("AI-generated with Awaaz Voice Studio" plus the watermark ID); (c) audible disclosure by default for unverified accounts and for ads, political and public content, while verified accounts may use on-screen or metadata disclosure only where context and law allow. Removing or masking labels breaches the terms, and a free public checker lets anyone test a clip.`},{id:"S23",title:"Policy \xA77 \u2014 reporting channel and 24-hour takedown",section:"policy",q:["takedown process","how do i report abuse","24 hour takedown","reporting channel","response time","trusted flagger"],text:`Anyone can report through an in-app "Report this voice" button, a public web form, abuse@awaaz.example (an illustrative address) and a trusted-flagger channel for banks, election bodies and police. Service levels: auto-acknowledge within 1 hour, human triage within 4 hours, audio disabled and voice suspended within 24 hours; active scams and election content within 2 hours. The reporter is informed, the account holder may appeal within 7 days, and repeat offenders are permanently banned and referred to authorities (cybercrime.gov.in, helpline 1930). Today's ${Ne.takedownDaysNow}-day average (${it(Ze.hoursNow)} hours) becomes 24 hours, a cut of about ${ye.pct(Ze.takedownCut,0)}.`},{id:"S24",title:"Policy \xA78 \u2014 enforcement, governance and KPIs",section:"policy",q:["governance","who owns the policy","kill switch","kpis","enforcement","red team"],text:"The Responsible-AI Lead owns the policy and holds a kill-switch to pause cloning. Enforcement is graduated: warn, restrict, suspend, ban and refer. Monthly KPIs: malicious clones reaching output; takedowns within 24 hours (target 95% or more); consent drop-off (alert above 8%); false-flag rate (alert above 2%); review backlog. A quarterly red-team tests consent bypasses (live voice conversion, replay) and a short public transparency report is published. Honest limit: technical safeguards reduce misuse, they do not remove it."},{id:"S25",title:"Task 129.5 \u2014 the case for offering instant cloning",section:"verdict",q:["arguments for instant cloning","why offer instant cloning","case for","benefits of instant cloning","is it responsible to offer"],text:`Real, legitimate value: audiobook narrators, ad agencies, dubbing into Indian languages and people who have lost their voice to illness; speed is the product. The abuse is rare: about ${ye.pct(Ne.maliciousRate,1)} of clones (${it(Ze.malicious)} of ${it(Ne.volume)}) are malicious, and heavy friction taxes the 99.5%. The capability already exists, since open-source cloning is a download away and refusing may push bad actors to tools with no watermark. Friction costs a start-up revenue before its funding round (${ye.pct(Ne.consentDrop,0)} drop-off at one step). Over-blocking is itself a harm: ${ye.pct(Ne.pfFalse,1)} of genuine users are wrongly flagged.`},{id:"S26",title:"Task 129.5 \u2014 the case against offering it as-is",section:"verdict",q:["arguments against instant cloning","why not offer instant cloning","case against","risks of instant cloning","should we ban instant cloning"],text:`Harm is asymmetric: inconvenience to a user is bounded and recoverable, while a fake clip can swing an election or empty an account and the victims never agreed to anything. It already happened twice, and "instant, anonymous, unverified, unlabelled" is exactly the set of gaps in Table 129.1 that both incidents used. The safeguards are cheap (Rs ${it(Ze.pfCostMonth)} a month plus 2 minutes per clone), so not paying is a choice, not a constraint. Detection later cannot be relied on, because the watermark misses ${ye.pct(Ze.wmPhoneMiss,0)} over phone lines. Real exposure: platform bans, personality-rights and fraud liability, and investors asking about safeguards before the round.`},{id:"S27",title:"Task 129.5 \u2014 the recommendation",section:"verdict",q:["what do you recommend","recommendation","final answer","should awaaz offer instant cloning","is instant cloning responsible","tiers","verdict"],text:`Yes to voice cloning; no to cloning that is instant, anonymous, unlabelled and unaccountable. Do not withdraw instant cloning, earn it: "instant" should mean seconds after a two-minute consent challenge, not no checks. Match friction to risk in tiers. Tier 0, stock and licensed voices: instant, no cloning, no new risk. Tier 1, clone your own voice: instant after live consent (about 2 minutes) plus an automatic public-figure check, with watermark, label and low limits. Tier 2, professional and third-party voices: verified identity, a signed licence per voice, audit logs and higher limits. Hold lane: a public-figure match of ${Ne.pfThreshold.toFixed(2)} or more gets human review within 4 hours and is released only with that person's authorisation. Why: friction is bounded and recoverable (${ye.pct(Ne.consentDrop,0)}, 2 minutes) while a miss is unbounded and irreversible for third parties; consent alone removes ${it(Ze.consentBlocked)} of ${it(Ze.malicious)} malicious pre-recorded clones; the next two checks cost Rs ${it(Ze.pfCostMonth)} a month; a ${ye.pct(Ne.wmPhone,0)} phone-line watermark means prevention at the front door is essential. Roll out as a 30-day pilot with the Responsible-AI lead holding a kill-switch.`},{id:"S28",title:"Tripwires \u2014 what would change the recommendation",section:"verdict",q:["tripwires","what would change your mind","when would you reverse","risks to the recommendation","monitoring thresholds"],text:`Drop-off above 8%: redesign the consent UX (languages, mobile, a shorter sentence) before loosening it. False flags above 2%: retune the ${Ne.pfThreshold.toFixed(2)} threshold and add reviewers. Consent bypassed by live voice conversion: stronger liveness, or restrict cloning to verified accounts. Takedowns slower than 24 hours: pause new professional sign-ups until fixed. Run a 30-day pilot on part of the traffic, compare drop-off and abuse, then go live.`},{id:"S29",title:"Assumptions and limits of the analysis",section:"deliverables",q:["what are the assumptions","what is not from the brief","how reliable are the numbers","limitations","what did you assume"],text:`From the brief: volume, malicious share, every trial rate, the Rs 0.30 cost, the 9-day response time. Assumptions beyond the brief, all clearly labelled and adjustable in the lab: rates apply to the ${it(Ze.genuine)} genuine users (the 20,000 shortcut is shown alongside); the public-figure check runs on all attempts; consent's 97% applies to pre-recorded attempts and the base case assumes all malicious attempts use one; the residual-risk waterfall assumes independent controls and a 50/50 public-figure/scam split; human review costs 10 minutes per held item and is shown as workload, not rupees. Trial effect sizes are taken at face value; legal references are indicative.`},{id:"S30",title:"How this assistant works",section:"top",prior:.65,q:["how do you work","are you an ai","what model are you","how does this assistant work","can you make things up","are you using an api key","why does it say local mode","how do i turn on live ai"],text:`This assistant answers only from this project's own knowledge base and its tools, and it has three modes. The two live modes are an agent with retrieval: live with an API key (the local server calls Claude) or live with your Claude Code login (no key needed; it uses that login with Claude's own built-in tools switched off). In both, every question first goes through a retrieval step, a keyword search (BM25, so lexical, not embeddings) over the project's numbered sources. Only the best-matching passages, plus a one-line index of every source, go to Claude along with your question. Claude can search again with its own query and can call four tools: what_if (the project's calculator, model.js), check_text (the Clone Studio's text check), evaluate_request (the written one-page policy run as code, gate by gate with its section numbers) and search_knowledge. It chooses which tools to use, within a fixed number of steps and with per-question call limits, and every retrieval and tool call is shown to you in the How I answered panel under the answer. Offline: no AI model and no server; it matches your question to the project's passages and ${Ma.length} worked Q&A answers (typos, synonyms and follow-ups handled), shows the same retrieved-sources panel with scores, and runs what-if scenarios on the same calculator in the browser. In the live modes changed numbers are computed by the calculator, not guessed. To turn live mode on, double-click Start Awaaz Lab.command (opening index.html as a file always gives the offline mode). It never has access to any real voice, user or account data, and it will not help bypass the safeguards or clone a real person's voice.`},{id:"S31",title:"Guide to the app: where to find things",section:"top",prior:.65,q:["how do i use this app","what can i do here","where do i start","where is the policy","where are the safeguards","where are the numbers","what is in the lab","tour of the site","sections of the website","features of the app","what is on this page","getting started"],text:'The page runs top to bottom. Brief: the two incidents and the five gaps (Table 129.1). 129.1 Harms: the three harms and the four principles. 129.2 Numbers: the three answers, then the Impact lab, a 3D simulation of a month at Awaaz with a slider for every number and assumption, plus the residual-risk waterfall. Try it: the live-consent challenge, which you can speak or simulate. 129.3 Limits: what a 71% watermark detection rate means, and the four rings of defence. 129.4 Policy: the one-page safeguards policy (also a one-page PDF). 129.5 Verdict: the case for and against instant cloning, the tiered answer and its tripwires. Deliverables: the six-page report and the one-page policy. The safeguards themselves are written up in the policy (section 1 consent and public-figure screening, 2 identity verification, 3 rate limits, 4 content checks, 5 audit logs, 6 labels and provenance, 7 reporting and 24-hour takedown, 8 governance) and shown as gates in the Impact lab. The Clone Studio comes after Try it: it really clones your own voice on this computer. Things to try: press Launch a malicious clone in the lab, move the sliders, run the consent challenge, use the Clone Studio, or ask me a what-if question such as "what if volume doubles?".'},{id:"S32",title:"The Clone Studio: really cloning a voice, behind the safeguards",section:"studio",prior:.65,q:["where do i upload a voice","where do we upload someones voice and make a clone","does the app really clone voices","can i clone my voice","clone studio","upload audio to clone","how does the cloning work","which model clones the voice","is the voice cloning real","upload a voice sample","is my audio uploaded anywhere","can i clone someone else","can i clone a celebrity","voice cloning feature","chatterbox","voice engine install","how is a clone made","text to speech in my voice","which model does the clone studio use","what model clones the voice","what ai model is used for the cloning","which open source model makes the clone","what technology clones the voice","what runs the cloning","second opinion from claude","can claude review my text","is my text sent to claude","ai second reviewer"],text:"The Clone Studio section (after Try it) really clones a voice, on this computer, offline. It needs the local launcher (Start Awaaz Lab.command) and a one-time install of the voice engine (about 5 GB, from the launcher or by running bash voice/setup.sh); the engine lives in ~/.awaaz-voice, outside the project folder. The model is Chatterbox (Resemble AI, open source), which includes a Perth watermark. How it works: (1) upload or record 5 to 30 seconds of your own voice; (2) the app gives you a fresh single-use sentence, you read it aloud, and a speaker-recognition model must match your live voice to the sample (similarity at least 0.85, three tries, then the sample is locked); (3) type up to 300 characters, which a keyword text check allows, holds for review or blocks (scam, threat and election-misinformation patterns); (4) the clone is generated, the watermark is found again in the finished file, and a receipt labelled SYNTHETIC VOICE is written to an audit log that stores hashes and scores, never audio or text. Because the live voice must match the sample, a clip of a celebrity or a friend cannot be cloned. Limits, honestly: the public-figure check is not implemented (it needs a database of famous voices, and the studio says so); replaying a recording of the same person or live voice conversion can beat the voice match; the optional word check uses the browser's own speech recognition, so it is a demonstration rather than a security boundary; the thresholds were set with computer-generated test voices, not calibrated on real people; and the watermark result is not the brief's 71% figure. Audio stays on this computer, except when you tick the optional Chrome word check, where Chrome sends the clip to Google. Optional second opinion: with live AI on, a button under the text box asks Claude to review the typed text. Only that text is sent (never your voice), the keyword rules stay the authority, and Claude's opinion is advisory: it can add caution (for example a scam script the rules allow is escalated to a human) but can never lower a hold or a block, and it does not change what the Studio itself does. The script is treated as untrusted data and Claude's reply must be strict JSON or it is discarded."}],Kt=Object.fromEntries(Ta.map(i=>[i.id,i]));var rc=new Set("a an the and or of to in on for with is are was were be been it its this that these those do does did how what why when who which can could should would i we you your our my me us at by as from about into over than then so if not no yes any project app application site website page lab awaaz thing".split(" "));for(let i of"long take takes taken took get gets got give gives go goes going want wants need needs say says said thing things way ways kind kinds sort sorts lot lots really very just also still even ever one ones okay".split(" "))rc.add(i);var uu=i=>{let e=i;return e.length>4&&(e=e.replace(/ies$/,"y")),e.length>5?e=e.replace(/(ing|ed)$/,""):e.length>4&&(e=e.replace(/ed$/,"")),e.length>4&&(e=e.replace(/(es|s)$/,"")),e.length>4&&(e=e.replace(/e$/,"")),e.length>5&&(e=e.replace(/ly$/,"")),e},my=[[/\b(what|where|how|who|that|it|there|here|when|why)'?s\b/g,"$1 is"],[/\bdoesn'?t\b/g,"does not"],[/\bdon'?t\b/g,"do not"],[/\bdidn'?t\b/g,"did not"],[/\bisn'?t\b/g,"is not"],[/\baren'?t\b/g,"are not"],[/\bcan'?t\b/g,"cannot"],[/\bwon'?t\b/g,"will not"],[/\bwouldn'?t\b/g,"would not"],[/\bu\b/g,"you"],[/\bur\b/g,"your"],[/\bpls\b|\bplz\b/g,"please"],[/\bwat\b|\bwht\b/g,"what"],[/\bhw\b/g,"how"],[/\babt\b/g,"about"],[/\binfo\b/g,"information"],[/\bapp'?s\b/g,"app"],[/\bai's\b/g,"ai"]],du=i=>{let e=String(i).toLowerCase().replace(/[’`]/g,"'");for(let[t,n]of my)e=e.replace(t,n);return e},Ss=i=>(du(i).match(/[a-z0-9.]+/g)||[]).map(e=>e.replace(/\.+$/,"")).filter(e=>e&&!rc.has(e)).map(uu),gy=["accountable accountability responsible responsibility liable liability","cost price pricing expense expensive cheap rupee rupees money spend budget fee charge","malicious attacker attackers fraudster scammer criminal abuse abuser misuse bad","fake deepfake spoof forged impersonation impersonate fraud scam","drop dropoff dropout churn abandon quit leave friction","flag flagged false wrongly innocent mistaken","law legal legally regulation regulator court liability dpdp","phone call calls telephone landline mobile","consent permission agree authorise authorize approve","takedown remove removal report complaint","verdict recommendation recommend conclusion decision","policy rules rule guideline","numbers calculation calculate compute maths math figures statistics stats","harm danger dangerous risk threat damage","assistant chatbot bot ai llm claude model gpt","built build made develop developed technology tech stack framework","outside external beyond telecom telecoms platform platforms awareness","safeguard safeguards control controls measure measures protection protect defence defense mitigation","watermark watermarking provenance label labelling","public famous celebrity politician","instant immediate quick fast","simulator simulation particle","verify verification identity kyc","test tested testing verified evaluate evaluation","limit limits limitation limitations weakness weaknesses"],sc=new Map;for(let i of gy){let e=[...new Set(i.split(" ").map(t=>uu(t)))];for(let t of e)sc.set(t,[...new Set([...sc.get(t)||[],...e.filter(n=>n!==t)])])}function yy(i,e,t){if(Math.abs(i.length-e.length)>t)return t+1;let n=Array.from({length:e.length+1},(s,r)=>r);for(let s=1;s<=i.length;s++){let r=[s],a=s;for(let o=1;o<=e.length;o++)r[o]=Math.min(n[o]+1,r[o-1]+1,n[o-1]+(i[s-1]===e[o-1]?0:1)),s>1&&o>1&&i[s-1]===e[o-2]&&i[s-2]===e[o-1]&&(r[o]=Math.min(r[o],n[o-2]+1)),a=Math.min(a,r[o]);if(a>t)return t+1;n=r}return n[e.length]}function fu(i){let e=i.map(r=>{let a=/^[QG]\d/.test(r.id),o=Ss(r.text),l=[r.title,...r.q||[]].map(Ss),c=new Map,h=new Map,u=new Set;return o.forEach(p=>c.set(p,(c.get(p)||0)+1)),l.forEach(p=>{p.forEach(d=>h.set(d,(h.get(d)||0)+1));for(let d=0;d+1<p.length;d++)u.add(p[d]+" "+p[d+1])}),{p:r,faq:a,len:o.length||1,tf:c,htf:h,bg:u}}),t=e.reduce((r,a)=>r+a.len,0)/e.length,n=new Map;e.forEach(r=>new Set([...r.tf.keys(),...r.htf.keys()]).forEach(a=>n.set(a,(n.get(a)||0)+1)));let s=r=>Math.log(1+(e.length-(n.get(r)||0)+.5)/((n.get(r)||0)+.5));return{D:e,avgLen:t,df:n,idf:s,unknownW:s("\0never-seen")}}var Iv=fu(Ta),tc=fu([...Ta,...Ma,...ec]);function vy(i,e){let t=0;return{out:e.map(s=>{if(i.df.has(s)||s.length<5||/\d/.test(s))return s;let r=s.length<=6?1:2,a=null,o=r+1,l=-1;for(let[c,h]of i.df){if(c[0]!==s[0])continue;let u=yy(s,c,r);(u<o||u===o&&h>l)&&(a=c,o=u,l=h)}return a&&o<=r?(t++,a):s}),fixed:t}}function nc(i,e,t=3,n=!1){let s=Ss(e);if(n){let d=vy(i,s);if(!d.fixed||d.fixed>Math.max(1,Math.floor(s.length/2)))return[];s=d.out}let r=[...new Set(s)];if(!r.length)return[];let a=r.reduce((d,m)=>d+(i.df.has(m)?i.idf(m):i.unknownW),0),o=new Map;for(let d of r)for(let m of sc.get(d)||[])r.includes(m)||o.set(m,.45);let l=[];for(let d=0;d+1<s.length;d++)l.push(s[d]+" "+s[d+1]);let c=1.4,h=.75,u=String(e).toLowerCase().match(/129\.?\s*([1-5])\s*\(?([abc])?\)?/);return i.D.map(d=>{let m=0,y=0,g=(_,v,I)=>{let T=d.tf.get(_)||0,C=d.htf.get(_)||0;if(!T&&!C)return;let R=i.idf(_);I&&(y+=R),T&&(m+=v*R*(T*(c+1)/(T+c*(1-h+h*(d.len/i.avgLen))))),C&&(m+=v*R*(d.faq?3.2:2.4)*Math.min(C,2))};for(let _ of r)g(_,1,!0);for(let[_,v]of o)g(_,v,!1);let f=0;for(let _ of l)d.bg.has(_)&&f++;if(m+=Math.min(f,3)*2.2,u){let _=`129.${u[1]}`+(u[2]?`(${u[2]})`:""),v=d.p.title.toLowerCase();v.includes(_)?m+=6:v.includes(`129.${u[1]}`)&&(m+=3)}let x=y/a;return{p:d.p,score:m*(.55+.45*x)*(d.p.prior??1),cov:x}}).filter(d=>d.score>0).sort((d,m)=>m.score-d.score).slice(0,t)}var hu=new Set("project app application site website web webpage page lab tool studio awaaz voice thing case assignment demo product this here purpose overview summary explain explanation mean meaning tell describe description intro introduction goal aim objective basic basics general idea concept point work works do does doing use used using about topic briefly short simple simply plain word words please help start begin know learn understand teach show give want need like ok okay hello hi hey thanks thank made make built create created summarise summarize summarising summarizing recap recapping".split(" ")),_y=/\b(what|explain|tell|describe|overview|summar\w*|about|intro\w*|purpose|goal|aim|mean|help|start|who|why|how)\b/,Sa="(app|application|site|website|web ?site|project|lab|page|tool|case|assignment|thing|product|demo|studio|awaaz|this)",xy=[["studio",/\bclone studio\b|\bchatterbox\b|\bvoice engine\b|\bwhere\b.*\b(upload|uploading|record)\b.*\b(voice|audio|clip|sample)\b|\b(upload|uploading)\b.*\b(voice|audio|clip|sample)\b.*\bto clone\b|\b(can|could|may) (i|we|you|it)\b.*\b(clone|cloning)\b.*\b(my|own|someone'?s?|somebody'?s?|celebrity|famous|friend'?s?)\b.*\b(voice)\b|\b(does|do|is|can) (the|this) (app|project|site|website|lab)\b.*\b(really|actually|truly|even)?\b.*\bclone\b|\b(which|what)\b.*\b(model|engine|technology|library|software)\b.*\b(clone studio|voice cloning|cloning|clones the voice|makes? the (clone|voice)|generates? the (clone|voice))\b|\b(is|are) (my|the) (audio|voice|recording|sample)\b.*\b(uploaded|sent|stored|kept|leave)\b/i,"S32"],["howto",new RegExp(`\\bhow (do|can|should|would) (i|we|one) (use|start|begin|navigate|run|open|explore|try|play)|\\bhow to (use|start|run|open|navigate|explore)|\\bwhat can (i|we|you) (do|try|click)|\\bwhere (do|should|can) (i|we) (start|begin|click|look|go)|\\bgetting started|\\bwalk ?through|\\btour\\b|\\bguide me|\\bwhat (should|do) (i|we) (do|try|click|look at|see)|\\bhow does (this|the|it) ${Sa}? ?work|\\bhow does (this|it) work|\\bwhat does (this|the) ${Sa} (have|contain|include|show|offer)|\\bwhat('s| is) (in|on) (this|the) ${Sa}|\\bfeatures?\\b|\\bsections?\\b of (the|this)|\\bwhere (is|are|can i find|do i find|would i find)\\b.*\\b(in|on) (the|this) ${Sa}|\\bwhich (section|part|tab|page)|\\bhow do i (see|find|get to)`,"i"),"S31"],["assistant",/^\W*(who|what) are you\b|\bhow do(es)? (you|this assistant|the assistant|this ai|the ai|this chat) work\b|\bare you (an? )?(ai|bot|llm|chatbot|human|real|claude|gpt)\b|\bwhich (ai )?model\b|\bwhat model\b|\bapi key\b|\blocal mode\b|\bno ai model\b|\blive (mode|ai|claude)\b|\bturn on (the )?(live|ai)|\buse (a real |an? )?(ai|llm|claude)\b|\bwhy .*(not|no) .*\bai\b/i,"S30"],["for",/\b(case|arguments?|reasons?|points?) (for|in favou?r of)\b|\bpros\b|\bbenefits? of (offering|instant)|\bwhy (offer|allow|should we offer)\b/i,"S25"],["against",/\b(case|arguments?|reasons?|points?) against\b|\bcons\b|\bwhy not (offer|allow)\b|\bwhy (ban|withdraw)\b/i,"S26"],["purpose",/\bwhy (was|is|did|do|does)\b.*\b(made|built|created|exist|needed|project|app|case|studio)\b|\bwhat (problem|is the problem|is the point|is the goal|are we solving|are you solving)\b|\bwhat is this (all )?for\b|\bwho (is|are) (this|it|the app|the project) for\b|\bwho (should|would|will) use\b/i,"S1"]],by=[[/^\W*(hi+|hello+|hey+|hiya|yo|namaste|good (morning|afternoon|evening)|sup)\b[\s\S]{0,12}$/i,"hello"],[/^\W*(thanks?|thank you|thx|ty|cool|great|nice|ok(ay)?|got it|awesome|perfect|good|wow|fine)\W*$/i,"thanks"],[/^\W*(bye|goodbye|see you|cya)\W*$/i,"bye"]];function wy(i){let e=du(i);for(let[,n,s]of xy)if(n.test(e))return s;let t=e.match(/[a-z0-9']+/g)||[];return t.length&&_y.test(e)&&!t.filter(s=>!rc.has(s)&&!hu.has(s)&&!hu.has(s.replace(/s$/,""))).length?"S1":null}function ic(i){return!!i&&(i.score>=4.5&&i.cov>=.5||i.score>=9)}function My(i,e,t=640){if(i.length<=t)return{text:i,trimmed:!1};let n=i.split(/(?<=[.!?])\s+(?=[A-Z(\[\d])/),s=new Set(Ss(e)),r=n.map((c,h)=>({s:c,i:h,sc:Ss(c).reduce((u,p)=>u+(s.has(p)?1:0),0)+(h===0?.8:0)})),a=[],o=0;for(let c of[...r].sort((h,u)=>u.sc-h.sc)){if(c.sc<=0&&a.length)break;if(!(o+c.s.length>t&&a.length)&&(a.push(c),o+=c.s.length+1,o>=t))break}let l=a.sort((c,h)=>c.i-h.i).map(c=>c.s).join(" ");return{text:l,trimmed:l.length<i.length-20}}var Pv=Object.fromEntries([...Ta,...Ma,...ec].map(i=>[i.id,i]));var Sy={hello:`Hello! I'm the Responsible-AI lead's assistant for this project. Ask me about the numbers, the harms, the watermark, the policy or the verdict, or try a what-if such as "what if volume doubles?".`,thanks:"You're welcome! Ask me anything else about the project, or try a what-if scenario.",bye:"Goodbye! The sliders in the lab are fun to play with if you want to explore further."};function pu(i,e=""){let t=String(i||"").trim();for(let[f,x]of by)if(f.test(t))return{kind:"chat",text:Sy[x],sources:[],related:Ea.slice(0,3),retrieved:[]};let n=wy(t);if(n){let f=Kt[n],x=nc(tc,n==="S31"?"policy numbers harms":t,6).filter(_=>_.p.id!==n&&/^Q/.test(_.p.id)).slice(0,3);return{kind:"passage",hit:f,text:f.text,trimmed:!1,sources:[n],related:x.map(_=>_.p.title),retrieved:[{id:n,title:f.title,score:null,routed:!0}]}}let s=t,r=Ss(t);e&&r.length<=2&&/\b(it|that|this|those|them|why|how|more|else|example|detail|elaborate|explain|again|also|and)\b/i.test(t)&&(s=`${e} ${t}`);let a=nc(tc,s,8);if(!ic(a[0])){let f=nc(tc,s,8,!0);ic(f[0])&&(a=f)}let o=a[0],l=a.slice(0,4).map(f=>({id:f.p.id,title:f.p.title,score:Math.round(f.score*10)/10}));if(!ic(o))return{kind:"none",text:"",sources:[],related:[],retrieved:l};let c=f=>/^S/.test(f.p.id),h=a.filter(c),u=a.filter(f=>/^Q/.test(f.p.id)),p=c(o)?0:o.score*.6,d=[...new Set([c(o)?o.p.id:null,...h.filter(f=>f.score>=p&&f.cov>=.5).map(f=>f.p.id)].filter(Boolean))].slice(0,3),m=/^G/.test(o.p.id)?.2:.45,y=u.filter(f=>f.p.id!==o.p.id&&f.score>=o.score*m).slice(0,3).map(f=>f.p.title);if(/^G/.test(o.p.id))return{kind:"faq",hit:o.p,text:`**${o.p.title}**: ${o.p.text}`,trimmed:!1,sources:d,related:y,retrieved:l};if(/^Q/.test(o.p.id))return{kind:"faq",hit:o.p,text:o.p.text,trimmed:!1,sources:d,related:y,retrieved:l};let g=My(o.p.text,s);return{kind:"passage",hit:o.p,text:g.text,trimmed:g.trimmed,sources:d,related:y,retrieved:l}}var Ea=["What is this app about?","How many malicious clones get through all the checks?","Why is a 71% watermark not enough for scam calls?","Should Awaaz offer instant cloning?","What if the volume doubles and consent drop-off hits 10%?","Where are the safeguards in the app?"];var mu={volume:[5e3,1e5,"New voice clones per month (brief: 20000)"],maliciousRate:[.001,.05,"Share of clones that are malicious, as a fraction (brief: 0.005 = 0.5%)"],consentBlock:[.5,1,"Share of pre-recorded attempts live consent blocks (brief: 0.97)"],consentDrop:[0,.2,"Share of genuine users who drop off at consent (brief: 0.06)"],pfRecall:[.5,1,"Share of public-figure clones the check catches (brief: 0.88)"],pfFalse:[0,.06,"Share of genuine users wrongly flagged by the public-figure check (brief: 0.015)"],pfCost:[.05,1,"Rupees per public-figure check (brief: 0.30)"],textRecall:[.4,1,"Share of scam scripts the text check flags (brief: 0.79)"],textFalse:[0,.1,"Text-check false-positive rate (brief: 0.02)"],preShare:[.3,1,"ASSUMPTION: share of malicious attempts that use a pre-recorded clip (default 1)"],pfShare:[0,1,"ASSUMPTION: share of malicious clones that target a public figure (default 0.5)"],scamShare:[0,1,"ASSUMPTION: share of malicious clones that carry a scam script (default 0.5)"]};function yu(i){let e={},t=[],n=[];if(i===null||typeof i!="object"||Array.isArray(i))return{error:"input must be an object of numeric parameters"};for(let[s,r]of Object.entries(i)){if(!Object.hasOwn(mu,s)){n.push(s);continue}let a=mu[s];if(typeof r!="number"||!Number.isFinite(r))return{error:`${s} must be a finite number`};let o=Math.min(a[1],Math.max(a[0],r));o!==r&&t.push(`${s}: ${r} \u2192 ${o}`),e[s]=o}return{overrides:e,clamped:t,ignored:n}}var Qt=(i,e=0)=>Number.isFinite(i)?Math.round(i*10**e)/10**e:null,gu=i=>({malicious_per_month:Qt(i.malicious),genuine_users:Qt(i.genuine),genuine_lost_at_consent:Qt(i.consentLost),genuine_wrongly_flagged_public_figure:Qt(i.pfWrong,1),public_figure_check_cost_rs_per_month:Qt(i.pfCostMonth),public_figure_check_cost_rs_per_year:Qt(i.pfCostYear),consent_user_hours_per_month:Qt(i.consentUserHours),genuine_users_lost_per_malicious_clone_blocked:Qt(i.genuinePerBlocked,1),malicious_remaining_after_consent:Qt(i.afterConsent,2),malicious_remaining_after_public_figure_check:Qt(i.afterPF,2),malicious_remaining_after_text_check:Qt(i.afterText,2),human_reviews_per_day:Qt(i.reviewPerDay,1),review_hours_per_month_assumption_10min_each:Qt(i.reviewHours),public_figure_flags_that_are_real_pct:Qt(i.pfPrecision*100,1)});function vu(i){let e=yu(i);if(e.error)return{error:e.error};let t={...Ne,...e.overrides},n=gu(ki(t)),s=gu(ki(Ne));return{content:{scenario_parameters_changed_from_brief:e.overrides,...e.clamped.length?{note_values_clamped_to_supported_range:e.clamped}:{},...e.ignored.length?{note_unknown_parameters_ignored:e.ignored}:{},scenario:n,base_case_for_comparison:s},ui:{overrides:e.overrides,scenario:n,base:s}}}var ac=Ne.volume,Ty=Ne.maliciousRate,Ey=Ne.pfCost,Ay=i=>parseFloat(String(i).replace(/,/g,"")),gt=(i,e)=>i.test(e);function Cy(i){let e={},t=gt(/\b(text|script|scripts|wording|message)\b/,i),n=gt(/public.?figure|celebrit|politician|famous|\bpf\b/,i),s=gt(/drop|dropout|drop-?off|abandon|churn|walk(s)? away|leave|leaving|quit|give(s)? up|friction/,i),r=gt(/consent|challenge|live sentence|read(ing)? a sentence/,i),a=gt(/false|wrongly|wrong flag|innocent|mistaken/,i),o=gt(/recall|catch|catches|caught|detect|detects|detected|identif|sensitiv|accura|find|finds|spot|flags? (it|them|the)|flagged correctly/,i),l=gt(/malicious|attack|fraud|abus|misuse|bad (clone|actor|user)|scammer|criminal/,i),c=gt(/scam/,i),h=gt(/pre-?recorded|recording|recorded|replay|voice (changer|conversion)|live convert/,i);return e.consentDrop=(s?3:0)+(r&&s?1:0)-(t||n?1:0),e.consentBlock=(r&&gt(/block|stop|prevent|reject|beat|defeat/,i)&&!s?3:0)+(h&&r&&!s?1:0),e.maliciousRate=(l&&!t&&!n&&!h?2.5:0)+(l&&gt(/share|rate|proportion|fraction|of (all |the )?clones|of (all )?(attempts|uploads)/,i)?1:0),e.pfFalse=(a&&!t?3:0)+(a&&(n||gt(/flag/,i))&&!t?1:0),e.pfRecall=o&&(n||!t)&&!a&&!r?n?3.5:2.6:0,e.textRecall=t&&o&&!a?3.5:0,e.textFalse=t&&a?3.5:0,e.preShare=(h&&gt(/use|using|only|share|attempt|proportion|%|percent|rely|try|tries/,i)&&!r?3:0)+(h&&gt(/only|just/,i)?.5:0),e.pfShare=n&&gt(/target|aim|go(es)? after|share|impersonat|of (the )?(malicious|attacks?|attackers)/,i)&&!o&&!a?3:0,e.scamShare=c&&gt(/script|share|of (the )?(malicious|attacks?|attackers)|use|carry|carries/,i)&&!o?3:0,e}function _u(i){let e=String(i||"").toLowerCase().replace(/[’']/g,"'"),t={},n=(h,u)=>{!(h in t)&&Number.isFinite(u)&&(t[h]=Math.round(u*1e6)/1e6)},s=/(rs\.?\s*|₹\s*|inr\s*)?(\d{1,3}(?:,\d{2,3})+|\d+(?:\.\d+)?)\s*(%|percent\b|per cent\b|k\b|thousand\b|lakhs?\b|million\b|rupees?\b|rs\b)?/g,r=[...e.matchAll(s)],a=/\b(?:and|but|while|plus|whereas)\b|[,;]/;for(let h=0;h<r.length;h++){let u=r[h],[,p,d,m]=u,y=u.index,g=y+u[0].length,f=h>0?r[h-1].index+r[h-1][0].length:0,x=h+1<r.length?r[h+1].index:e.length,_=e.slice(Math.max(f,y-60),y).split(a).pop(),v=e.slice(g,Math.min(x,g+48)).split(a)[0],I=`${_} ${u[0]} ${v}`,T=e.slice(Math.max(0,y-50),g+42),C=I,R=Ay(d);if(Number.isFinite(R))if(/^(%|percent|per cent)$/.test(m||"")){let M=null;for(let b of[I,T]){let D=Cy(b),X=2.4;M=null;for(let[E,L]of Object.entries(D))L>X&&!(E in t)&&(X=L,M=E);if(M)break}if(!M&&gt(/volume|clones|traffic|users|sign-?ups?|demand|requests|business/,C)&&gt(/grow|grows|rise|rises|increase|increases|jump|surge|more|up by|goes up/,C)){n("volume",ac*(1+R/100));continue}if(!M&&gt(/volume|clones|traffic|users|demand|requests/,C)&&gt(/fall|drop|shrink|decrease|decline|less|down by|goes down/,C)){n("volume",ac*(1-R/100));continue}M&&n(M,R/100)}else if(p||/^(rupees?|rs)$/.test(m||""))gt(/check|per|cost|price|charge|vendor|fee|each|api/,C)&&n("pfCost",R);else if(m){let M=/^k$|thousand/.test(m)?1e3:/lakh/.test(m)?1e5:/million/.test(m)?1e6:1;M>1&&R*M>=1e3&&n("volume",R*M)}else R>=1e3&&!/\b(19|20)\d\d\b/.test(d)?gt(/clone|volume|user|month|request|sign|upload|traffic|attempt|customer|demand/,C)&&n("volume",R):R>=1e3&&gt(/clone|volume|per month|a month|users|requests/,C)&&n("volume",R)}let o=/\b(doubles?|doubled|twice as (many|much)|2x|two times)\b/.exec(e)?2:/\b(triples?|tripled|3x|three times)\b/.exec(e)?3:/\b(halves|halve|halved|half as (many|much)|cut in half)\b/.exec(e)?.5:/\b(quadruples?|4x|four times)\b/.exec(e)?4:null;if(o){let h=e.search(/\b(doubles?|doubled|twice|2x|two times|triples?|tripled|3x|three times|halves|halve|halved|half as|cut in half|quadruples?|4x|four times)\b/),u=e.slice(Math.max(0,h-45),h+55),p=gt(/attack|malicious|fraud|abus|misuse|scammer|bad (actor|clone|user)|criminal/,u),d=gt(/price|cost|per check|check cost|vendor|fee|charge/,u)&&!p,m=gt(/volume|clones|traffic|users|sign-?ups?|requests|demand|business|growth|grow|customers|uploads|attempts/,u);p?n("maliciousRate",Ty*o):d?n("pfCost",Ey*o):(m||!Object.keys(t).length)&&n("volume",ac*o)}let l=Object.entries(t).map(([h,u])=>({key:h,value:u}));if(!l.length)return null;let c=yu(t);return{overrides:c.overrides,parts:l,clamped:c.clamped}}var oc=/\bwhat if\b|\bwhat happens (if|when)\b|\bsuppose\b|\bassum(e|ing)\b|\bscenario\b|\bif (the |our |we |it |there |only |attackers? |consent |volume |cost |false |public )|\bdoubles?\b|\btriples?\b|\bhalves?\b|\bwere to\b|\brises? to\b|\bfalls? to\b|\bdrops? to\b|\bgoes (up|down) to\b|\bgrows? to\b|\binstead of\b|\bhow (many|much) .* (if|when|at)\b|\bwhat would\b|\bwhat will\b|\bset (it |them )?to\b/i;function xu(i,e){let{overrides:t,scenario:n,base:s}=i,r=u=>e.int(Number(u)),a=u=>e.d1(Number(u)),o=u=>"Rs "+e.int(Number(u)),l=(u,p,d,m)=>Math.abs(p-d)<1e-9?null:`${u} **${m(d)}** (was ${m(p)})`,c=[l("malicious clones a month",s.malicious_per_month,n.malicious_per_month,r),l("genuine users lost at consent",s.genuine_lost_at_consent,n.genuine_lost_at_consent,r),l("genuine users wrongly flagged",s.genuine_wrongly_flagged_public_figure,n.genuine_wrongly_flagged_public_figure,r),l("public-figure check cost a month",s.public_figure_check_cost_rs_per_month,n.public_figure_check_cost_rs_per_month,o),l("malicious clones left after all three checks",s.malicious_remaining_after_text_check,n.malicious_remaining_after_text_check,a)].filter(Boolean),h=[];return t.consentDrop!==void 0&&t.consentDrop>.08&&h.push("Consent drop-off above **8%** is the policy's tripwire: redesign the consent step (languages, mobile, a shorter sentence) before loosening it [S28]."),t.pfFalse!==void 0&&t.pfFalse>.02&&h.push("False flags above **2%** is the policy's tripwire: retune the 0.80 threshold and add reviewers [S28]."),t.preShare!==void 0&&t.preShare<1&&h.push("Lower pre-recorded share is an **assumption** of mine (the brief's 97% is for pre-recorded clips only), so more attackers get past consent [S29]."),{lines:c,notes:h}}var wt=(i,e=document)=>e.querySelector(i),ft=i=>String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Ln=(i,e=1)=>(i*100).toFixed(e).replace(/\.0+$/,"").replace(/(\.\d*?)0+$/,"$1")+"%",lc={volume:["clones / month",i=>ye.int(i)],maliciousRate:["malicious share",i=>Ln(i)],consentBlock:["consent blocks",i=>Ln(i,0)],consentDrop:["consent drop-off",i=>Ln(i)],pfRecall:["public-figure recall",i=>Ln(i,0)],pfFalse:["public-figure false flags",i=>Ln(i,2)],pfCost:["cost / check",i=>"Rs "+i.toFixed(2)],textRecall:["text recall",i=>Ln(i,0)],textFalse:["text false positives",i=>Ln(i)],preShare:["pre-recorded share*",i=>Ln(i,0)],pfShare:["public-figure share*",i=>Ln(i,0)],scamShare:["scam share*",i=>Ln(i,0)]};function Ui(i){let e=r=>ft(r).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\[(S\d{1,2})\]/g,(a,o)=>Kt[o]?`<button type="button" class="cite" data-src="${o}" title="${ft(Kt[o].title)}">${o}</button>`:a),t=[],n=null,s=()=>{n&&(t.push(`</${n}>`),n=null)};for(let r of String(i).split(/\n/)){let a=r.match(/^\s*[-*•]\s+(.*)$/),o=r.match(/^\s*\d+[.)]\s+(.*)$/);if(a||o){let l=a?"ul":"ol";n!==l&&(s(),t.push(`<${l}>`),n=l),t.push(`<li>${e((a||o)[1])}</li>`)}else r.trim()?(s(),t.push(`<p>${e(r)}</p>`)):s()}return s(),t.join("")}function bu({lab:i,hero:e,reduced:t}){let n=document.createElement("div");n.className="ask-root",n.innerHTML=`
    <button type="button" class="ask-fab" id="askFab" aria-haspopup="dialog" aria-expanded="false" aria-controls="askPanel">
      <span class="ask-fab__orb" aria-hidden="true"></span><span class="ask-fab__label">Ask the AI</span>
    </button>
    <div class="ask-nudge" id="askNudge" hidden><span>Ask me anything about this project</span><button type="button" aria-label="Dismiss">&times;</button></div>
    <aside class="ask" id="askPanel" role="dialog" aria-label="Ask the Responsible-AI lead" hidden>
      <header class="ask__head">
        <span class="ask__orb" aria-hidden="true"></span>
        <div class="ask__title"><h3>Ask the Responsible-AI lead</h3><p class="ask__mode" id="askMode" data-mode="local"><i></i><span>Checking\u2026</span></p></div>
        <button type="button" class="ask__icon" id="askNew" aria-label="Start a new chat" title="New chat">&#8634;</button>
        <button type="button" class="ask__icon" id="askClose" aria-label="Close">&times;</button>
      </header>
      <div class="ask__ai" id="askAi">
        <span class="ask__ai-msg" id="askAiMsg" aria-live="polite"></span>
        <button type="button" class="ask__ai-btn" id="askAiBtn">Turn on AI</button>
      </div>
      <div class="ask__aihelp" id="askAiHelp" role="status" hidden></div>
      <div class="ask__log" id="askLog" role="log" aria-live="polite" aria-relevant="additions"></div>
      <div class="ask__chips" id="askChips"></div>
      <form class="ask__form" id="askForm" autocomplete="off">
        <textarea id="askInput" rows="1" maxlength="1500" placeholder="Ask about the numbers, harms, policy or verdict\u2026" aria-label="Your question"></textarea>
        <button type="submit" class="ask__send" id="askSend" aria-label="Send">&#10148;</button>
      </form>
      <p class="ask__foot" id="askFoot"></p>
    </aside>`,document.body.appendChild(n);let s=wt("#askFab"),r=wt("#askPanel"),a=wt("#askLog"),o=wt("#askChips"),l=wt("#askForm"),c=wt("#askInput"),h=wt("#askSend"),u=wt("#askMode"),p=wt("#askFoot"),d=wt("#askNudge"),m={live:!1,model:null,busy:!1,history:[],ac:null,onFile:location.protocol==="file:",avail:null,checking:location.protocol!=="file:",off:!1};try{m.off=localStorage.getItem("askAiOff")==="1"}catch{}let y=()=>{try{m.off?localStorage.setItem("askAiOff","1"):localStorage.removeItem("askAiOff")}catch{}},g=8765,f=`http://localhost:${g}/?ask=open`,x=wt("#askAiMsg"),_=wt("#askAiBtn"),v=wt("#askAiHelp");function I(k,F,ie,se,ge){m.live=k,m.model=F||null,m.via=ge||null,u.dataset.mode=k?"live":"local",wt("span",u).textContent=k?`Claude live \xB7 ${F}`:"Offline mode \xB7 no AI model",u.title=k?ge==="claude-code"?`Answers come from Claude (${F}) through your signed-in Claude Code. No API key needed.`:`Answers come from Claude (${F}${se?", "+se+" effort":""}) through the local server's API key.`:"No AI model is being used: answers are matched from the project's knowledge base.",p.textContent=k?"Answers use only this project's knowledge base and its calculator. AI can still make mistakes; check the numbers on the page.":ie||(m.onFile?"You opened this page as a file, so there is no AI model. For live Claude answers, double-click \u201CStart Awaaz Lab.command\u201D in the project folder (no API key needed if you are signed in to Claude Code). Offline, I still answer from the project's knowledge base and run what-if numbers.":"Offline: the server found no API key and no signed-in Claude Code. In Terminal run \u201Cclaude\u201D, type /login, then restart the lab (or add an API key). Meanwhile I answer from the project's knowledge base.")}function T(k){let F=m.avail;F&&!m.off?I(!0,F.model,null,F.effort,F.via):I(!1,null,F&&m.off?"AI is switched off on this page, so I answer from the project's knowledge base. Press \u201CTurn on AI\u201D to use Claude again.":k),C();let ie=a.querySelector("[data-intro-state]");ie&&(ie.innerHTML=Ui(Fe()))}function C(){if(m.checking){x.innerHTML="<i></i>Checking for AI\u2026",_.hidden=!0;return}_.hidden=!1,m.live?(x.innerHTML='<i class="ok"></i>AI is on',_.textContent="Turn off",_.dataset.act="off",_.className="ask__ai-btn ask__ai-btn--quiet"):(x.innerHTML="<i></i>AI is off \xB7 offline mode",_.textContent="Turn on AI",_.dataset.act="on",_.className="ask__ai-btn"),_.disabled=m.busy}T(),m.onFile||fetch("/api/health",{cache:"no-store"}).then(k=>k.ok?k.json():null).then(k=>{k&&k.live&&(m.avail={model:k.model,effort:k.effort,via:k.via})}).catch(()=>{}).finally(()=>{m.checking=!1,T()});let R=null,M=()=>{clearInterval(R),R=null,v.hidden=!0,v.innerHTML="",n.classList.remove("has-help")},b=k=>{v.innerHTML=k,v.hidden=!1,n.classList.add("has-help")};function D(k){let F=document.createElement("div");F.className="msg msg--bot msg--note",F.innerHTML=`<div class="body">${Ui(k)}</div>`,a.appendChild(F),a.scrollTop=a.scrollHeight}let X=`<p><b>No AI found yet.</b> The easy way, with no API key:</p>
    <ol><li>Open <b>Terminal</b> and run <code>claude</code></li><li>Type <code>/login</code> and sign in</li><li>Come back here and press <b>Check again</b></li></ol>
    <p class="small">Have an API key instead? Stop the lab and start it with the key set (see the README). Keys stay on your computer, never in this page.</p>
    <div class="row"><button type="button" class="ask__ai-btn" data-help="recheck">Check again</button><button type="button" class="ask__ai-btn ask__ai-btn--quiet" data-help="copy" data-text="claude">Copy \u201Cclaude\u201D</button></div>`;async function E(){_.disabled=!0,_.textContent="Checking\u2026",b("<p>Looking for an API key or a signed-in Claude Code\u2026</p>");try{let k=await fetch("/api/recheck",{method:"POST",cache:"no-store"}),F=k.ok?await k.json():null;if(F&&F.live){m.avail={model:F.model,effort:F.effort,via:F.via},M(),T(),D(`AI is on. I'm now answering with **Claude (${F.model})**.`);return}}catch{}b(X),C()}function L(){let k=new AbortController,F=setTimeout(()=>k.abort(),2e3);return fetch(`http://localhost:${g}/api/health`,{mode:"no-cors",cache:"no-store",signal:k.signal}).then(()=>!0,()=>!1).finally(()=>clearTimeout(F))}let G=`<p><b>The lab server is running.</b> Open the live version to use Claude:</p><div class="row"><a class="ask__ai-btn" href="${f}">Open the live version \u2192</a></div>`,O=`<p><b>This page is a file, so it can't reach Claude.</b> AI needs the lab server, which isn't running yet.</p>
    <p>Double-click <b>Start Awaaz Lab.command</b> in the project folder. No API key needed if you're signed in to Claude Code. This panel will notice when it starts.</p>
    <div class="row"><button type="button" class="ask__ai-btn" data-help="probe">Check again</button><a class="ask__ai-btn ask__ai-btn--quiet" href="${f}">Already running? Open it</a></div>`;async function ee(){b("<p>Looking for the lab server\u2026</p>");let k=async()=>await L()?(clearInterval(R),R=null,b(G),!0):(!v.hidden&&!v.querySelector('[data-help="probe"]')&&b(O),!1);if(await k())return;clearInterval(R);let F=0;R=setInterval(async()=>{if(v.hidden||++F>120)return M();await k()},2500)}_.addEventListener("click",async()=>{if(!m.busy){if(_.dataset.act==="off"){m.off=!0,y(),M(),T(),D("AI is **off**. I'm answering offline from the project's knowledge base. Press **Turn on AI** to use Claude again.");return}if(m.off=!1,y(),m.avail){M(),T(),D(`AI is **on**. I'm now answering with **Claude (${m.avail.model})**.`);return}if(m.onFile)return ee();await E()}}),v.addEventListener("click",async k=>{let F=k.target.closest("[data-help]");if(F){if(F.dataset.help==="recheck")return E();if(F.dataset.help==="probe")return ee();if(F.dataset.help==="copy"){try{await navigator.clipboard.writeText(F.dataset.text),F.textContent="Copied"}catch{F.textContent="Select and copy it"}setTimeout(()=>{F.textContent="Copy \u201Cclaude\u201D"},1800)}}});let B=()=>matchMedia("(max-width: 700px)").matches;function ae(){r.hidden=!1,requestAnimationFrame(()=>n.classList.add("is-open")),s.setAttribute("aria-expanded","true"),d.hidden=!0,a.children.length||j(),setTimeout(()=>c.focus(),60),e?.pulse?.()}function J(){M(),n.classList.remove("is-open"),s.setAttribute("aria-expanded","false"),setTimeout(()=>{n.classList.contains("is-open")||(r.hidden=!0)},t?0:280),s.focus({preventScroll:!0})}let le=()=>n.classList.contains("is-open")?J():ae();try{new URLSearchParams(location.search).get("ask")==="open"&&setTimeout(ae,900)}catch{}s.addEventListener("click",le),wt("#askClose").addEventListener("click",J),document.addEventListener("keydown",k=>{k.key==="Escape"&&n.classList.contains("is-open")&&J()}),document.querySelectorAll("[data-ask-open]").forEach(k=>k.addEventListener("click",F=>{F.preventDefault(),ae()})),wt("button",d).addEventListener("click",()=>{d.hidden=!0;try{sessionStorage.setItem("askNudge","1")}catch{}});try{sessionStorage.getItem("askNudge")||setTimeout(()=>{n.classList.contains("is-open")||(d.hidden=!1,setTimeout(()=>{d.hidden=!0},9e3))},9e3)}catch{}function re(k){o.innerHTML=k.map(F=>`<button type="button" class="ask__chip">${ft(F)}</button>`).join(""),o.hidden=!k.length}o.addEventListener("click",k=>{let F=k.target.closest(".ask__chip");F&&he(F.textContent)});function Fe(){return m.live||m.checking?"":m.avail?"AI is **switched off** here, so I'm answering offline. Press **Turn on AI** above to use Claude.":m.onFile?"Right now I'm **offline** (no AI model) because this page was opened as a file. Press **Turn on AI** above, or double-click **Start Awaaz Lab.command**, for live Claude answers.":"Right now I'm **offline** (no AI model): no API key or signed-in Claude Code was found. Press **Turn on AI** above to check again."}function j(){let k=document.createElement("div");k.className="msg msg--bot",k.innerHTML=`<div class="body">${Ui("Hi, I'm the Responsible-AI lead's assistant. Ask me about the **numbers**, the **harms**, the **watermark**, the **policy** or the **verdict**. I answer only from this project, and I can run **what-if** scenarios on its calculator.")}<div data-intro-state>${Ui(Fe())}</div></div>`,a.appendChild(k),re(Ea)}function oe(){m.ac?.abort(),m.history=[],a.innerHTML="",pe(!1),j(),c.focus()}wt("#askNew").addEventListener("click",oe);let ue=()=>{a.scrollTop=a.scrollHeight};function ve(k){let F=document.createElement("div");F.className="msg msg--user",F.innerHTML=`<div class="body"><p>${ft(k)}</p></div>`,a.appendChild(F),ue()}function Ie(){let k=document.createElement("div");return k.className="msg msg--bot",k.innerHTML='<div class="trace"></div><div class="body"></div><div class="srcs"></div>',a.appendChild(k),ue(),{el:k,trace:wt(".trace",k),body:wt(".body",k),srcs:wt(".srcs",k)}}function pe(k){m.busy=k,n.classList.toggle("is-busy",k),typeof C=="function"&&C(),h.innerHTML=k?"&#9632;":"&#10148;",h.setAttribute("aria-label",k?"Stop":"Send"),c.disabled=!1}function we(k){let F=document.getElementById(k);F&&(B()&&J(),F.scrollIntoView({behavior:t?"auto":"smooth",block:"start"}),F.classList.remove("ask-flash"),F.offsetWidth,F.classList.add("ask-flash"),setTimeout(()=>F.classList.remove("ask-flash"),2200))}a.addEventListener("click",k=>{let F=k.target.closest("[data-src]");if(F&&Kt[F.dataset.src])return we(Kt[F.dataset.src].section);let ie=k.target.closest("[data-apply]");if(ie)try{i.apply(JSON.parse(ie.dataset.apply)),ie.textContent="Applied \u2713",we("lab")}catch{}let se=k.target.closest("[data-goto]");se&&we(se.dataset.goto);let ge=k.target.closest("[data-full]");if(ge&&Kt[ge.dataset.full]){let Oe=Kt[ge.dataset.full],N=ge.closest(".body");N&&(N.innerHTML=Ui(`**${Oe.title}** [${Oe.id}]

${Oe.text}`),ue())}});function ze(k,F){let ie=[...new Set(F)].filter(se=>Kt[se]).slice(0,4);k.srcs.innerHTML=ie.length?'<span class="srcs__l">Sources</span>'+ie.map(se=>`<button type="button" class="src" data-src="${se}"><b>${se}</b>${ft(Kt[se].title)}</button>`).join(""):""}function Pe(k,F){let ie=k.pre||"",se=ge=>{k.body.innerHTML=(ie?`<div class="err">${Ui(ie)}</div>`:"")+Ui(ge)};return new Promise(ge=>{if(t)return se(F),ue(),ge();let Oe=F.split(/(\s+)/),N=0,de=()=>{if(N=Math.min(Oe.length,N+4),se(Oe.slice(0,N).join("")),ue(),N>=Oe.length||!m.busy)return se(F),ge();setTimeout(de,22)};de()})}let je=()=>{let k=m.history.filter(F=>F.role==="user");return k.length>1?k[k.length-2].content:""},U="I can run what-if scenarios, but I couldn't tell which numbers to change. Try something like **\u201Cwhat if volume is 40,000 and consent drop-off is 10%?\u201D**. I can change: volume, malicious share, consent block and drop-off, public-figure recall, false flags and cost per check, text-check recall and false positives, and the three labelled assumptions.",Ct=["What if volume doubles to 40,000?","What if consent drop-off is 10%?","What if only 70% of attackers use a recording?"];async function Ve(k,F){F.trace.innerHTML=`<div class="step"><i></i>Searching the project's knowledge base\u2026</div>`,await new Promise(Oe=>setTimeout(Oe,t?0:320));let ie=oc.test(k)?_u(k):null;if(ie){let Oe=vu(ie.overrides);if(!Oe.error){F.trace.innerHTML=Se({type:"tool",...Oe.ui}),e?.pulse?.();let N=xu(Oe.ui,ye),de=N.lines.length?`That scenario on the project's own calculator (the model behind the report's numbers):

${N.lines.map($=>"- "+$).join(`
`)}`+(N.notes.length?`

${N.notes.join(" ")}`:"")+(ie.clamped?.length?`

(I kept a value inside the lab's slider range.)`:""):"Those values are the brief's own, so nothing changes from the base case.";return await Pe(F,de),ze(F,["S6","S8"]),re(["What does that do to the friction versus benefit?","Which tripwire would that hit?","What if volume doubles as well?"]),de}}let se=pu(k,je());if(Ge(F),(se.retrieved?.length||se.kind==="none")&&(te(F,{hits:se.retrieved||[],weak:se.kind==="none"},!0),_e(F)),se.kind==="none")return oc.test(k)?(await Pe(F,U),re(Ct),"Asked for a what-if."):(await Pe(F,"I don't have that in this project's knowledge base, and offline I can't reason beyond it. I can answer questions about the **harms**, the **numbers**, the **watermark**, the **policy** and the **verdict**, and run what-ifs. For example:"),re(Ea.filter(Oe=>!/what if/i.test(Oe)).slice(0,4)),"Not covered.");if(se.kind==="chat")return await Pe(F,se.text),re(se.related),se.text;let ge=se.kind==="passage"?`**${se.hit.title}** [${se.hit.id}]

`:"";return await Pe(F,ge+se.text),se.trimmed&&F.body.insertAdjacentHTML("beforeend",`<p><button type="button" class="ask__go" data-full="${se.hit.id}">Show the whole passage</button></p>`),ze(F,se.sources),se.related.length&&re(se.related),se.text}let Ge=k=>{k.trace.innerHTML="",k.how=null},Ee={allow:"ok",pass:"ok",hold:"warn",warn:"warn",block:"bad",deny:"bad",info:"info"},Qe={pass:"\u2713",deny:"\u2715",hold:"\u2016",warn:"!",info:"i"},Ce=k=>Kt[k.id]?`<button type="button" class="src" data-src="${ft(k.id)}" title="${ft(Kt[k.id].title)}"><b>${ft(k.id)}</b>${ft(Kt[k.id].title)}<i>${k.routed?"intent match":k.score!=null?k.score:""}</i></button>`:`<span class="src"><b>${ft(k.id)}</b>${ft(k.title||"")}${k.score!=null?`<i>${k.score}</i>`:""}</span>`,A=k=>Object.entries(k||{}).map(([F,ie])=>`<span class="fact">${ft(F.replace(/_/g," "))} <b>${ft(String(ie))}</b></span>`).join("");function w(k){if(k.how)return k.how;let F=document.createElement("details");return F.className="how",F.open=!0,F.innerHTML='<summary><span class="how__t">How I answered</span><span class="how__s"></span></summary><div class="how__b"></div>',k.trace.insertBefore(F,k.trace.firstChild),k.how={el:F,body:wt(".how__b",F),sum:wt(".how__s",F),n:0,retrieved:0,tools:[]},k.how}function V(k){let F=[];k.retrieved&&F.push(`${k.retrieved} source${k.retrieved===1?"":"s"} retrieved`),k.tools.length&&F.push(`${k.tools.length} tool call${k.tools.length===1?"":"s"}: ${[...new Set(k.tools)].join(", ")}`),k.sum.textContent=F.join(" \xB7 ")}function q(k,F,ie,se){let ge=w(k);return ge.n++,ge.body.insertAdjacentHTML("beforeend",`<div class="how__step"><div class="how__h"><span class="how__n">${ge.n}</span><b>${F}</b>${ie?`<em>${ie}</em>`:""}</div>${se||""}</div>`),V(ge),ue(),ge}function te(k,F,ie){let se=F.hits||[],ge=q(k,"Retrieval",ie?"keyword search (BM25) over the project's sources, Q&A and glossary":`keyword search (BM25) over the project's ${Object.keys(Kt).length} sources, lexical, not embeddings`,se.length?`<div class="how__chips">${se.map(Ce).join("")}</div><p class="how__n2">${F.weak?"Nothing matched confidently enough to answer from, so I will not guess.":ie?"No AI model here: the best match is shown as the answer.":"Only these passages (and the question) go to Claude. It can search again if they do not cover it."}</p>`:'<p class="how__n2">Nothing in the knowledge base matched.</p>');ge.retrieved=se.length,V(ge)}let Q=k=>`<span class="pill pill--${Ee[k]||"info"}">${ft(k)}</span>`;function Ae(k,F){if(w(k).tools.push(F.name||"what_if"),!F.name||F.name==="what_if")q(k,"Tool: what_if","the project's own calculator",`<p class="how__n2">Ran the scenario on the same model that produced the report's numbers (card below).</p>`),k.trace.insertAdjacentHTML("beforeend",Se(F)),e?.pulse?.();else if(F.name==="search_knowledge")q(k,"Tool: search_knowledge","searched again with its own query",`<p class="how__n2">Query: <b>\u201C${ft(F.input?.query)}\u201D</b></p><div class="how__chips">${(F.hits||[]).map(Ce).join("")}</div>`);else if(F.name==="check_text"){let se=F.result||{};q(k,"Tool: check_text","the Clone Studio's text check",`<p class="how__n2">Script (${ft(F.input?.chars)} characters): <b>\u201C${ft(F.input?.preview)}\u201D</b></p>
        <p class="how__n2">${Q(se.decision)} score ${ft(se.score)}${(se.reasons||[]).length?": "+ft(se.reasons.join("; ")):""}</p>
        ${se.policy_equivalent?`<p class="how__n2">Under the written policy: ${ft(se.policy_equivalent)}.</p>`:""}
        <p class="how__n2 how__warn">Keyword rules: they can be reworded around and can flag innocent text.</p>`)}else if(F.name==="evaluate_request"){let se=F.result||{};q(k,"Tool: evaluate_request","the written policy (AVS-RAI-01) run as code",`<div class="how__facts">${A(F.input)||'<span class="fact">no facts given</span>'}</div>
         <ul class="gates">${(se.gates||[]).map(ge=>`<li class="gate gate--${Ee[ge.status]||"info"}"><span class="gate__i">${Qe[ge.status]||"\xB7"}</span><span class="gate__t"><b>${ft(ge.name)}</b> <small>${ft(ge.section)}</small>${ft(ge.detail)}</span></li>`).join("")}</ul>
         <p class="how__n2">Decision: ${Q(se.decision)}</p>
         ${(se.assumed||[]).length?`<p class="how__n2 how__warn">Assumed: ${ft(se.assumed.join("; "))}</p>`:""}`)}else q(k,`Tool: ${ft(F.name)}`,"","")}function _e(k){k.how&&(k.how.el.open=!1,V(k.how))}function Se(k){let F=k.overrides||{},ie=k.scenario,se=k.base,ge=Object.keys(F),Oe=ge.length?ge.map(fe=>`${lc[fe]?.[0]||fe} <b>${lc[fe]?lc[fe][1](F[fe]):ft(F[fe])}</b>`).join(" \xB7 "):"the brief's own values",N=(fe,ce,Be,nt)=>{let ut=Math.abs(ce-Be)<1e-9;return`<div class="kpi"><span>${fe}</span><b>${nt(ce)}</b>${ut?"":`<em>was ${nt(Be)}</em>`}</div>`},de=fe=>ye.int(Number(fe)),$=fe=>ye.d1(Number(fe)),ne=fe=>"Rs "+ye.int(Number(fe));return`<div class="tool">
      <div class="tool__h"><span class="tool__i">&#9638;</span> What-if on the project's calculator</div>
      <div class="tool__p">${Oe}</div>
      <div class="kpis">
        ${N("Malicious / month",ie.malicious_per_month,se.malicious_per_month,de)}
        ${N("Genuine lost at consent",ie.genuine_lost_at_consent,se.genuine_lost_at_consent,de)}
        ${N("Wrongly flagged",ie.genuine_wrongly_flagged_public_figure,se.genuine_wrongly_flagged_public_figure,de)}
        ${N("Check cost / month",ie.public_figure_check_cost_rs_per_month,se.public_figure_check_cost_rs_per_month,ne)}
        ${N("Left after 3 checks",ie.malicious_remaining_after_text_check,se.malicious_remaining_after_text_check,$)}
      </div>
      ${ge.length?`<button type="button" class="ask__go" data-apply='${ft(JSON.stringify(F))}'>Apply to the simulator \u2192</button>`:""}
    </div>`}async function Je(k,F){let ie=await fetch("/api/ask",{method:"POST",headers:{"Content-Type":"application/json"},signal:F,body:JSON.stringify({messages:m.history.slice(-8)})});if(!ie.ok){let ce={};try{ce=await ie.json()}catch{}if(ce.error==="no_key"){let Be=new Error("no_key");throw Be.code="no_key",Be}throw new Error(ce.message||`The server answered ${ie.status}.`)}let se=ie.body.getReader(),ge=new TextDecoder,Oe="",N=null,de=null,$=document.createElement("div");$.className="step",$.innerHTML="<i></i><span>Thinking\u2026</span>",k.trace.appendChild($);let ne=ce=>{ce.type==="status"?wt("span",$).textContent=ce.text:ce.type==="retrieve"?(te(k,ce,!1),$.parentNode.appendChild($)):ce.type==="tool"?(Ae(k,ce),$.parentNode.appendChild($),ue()):ce.type==="answer"?N=ce:ce.type==="error"&&(de=ce.message)};for(;;){let{value:ce,done:Be}=await se.read();if(Be)break;Oe+=ge.decode(ce,{stream:!0});let nt;for(;(nt=Oe.indexOf(`
`))>=0;){let ut=Oe.slice(0,nt).trim();if(Oe=Oe.slice(nt+1),ut)try{ne(JSON.parse(ut))}catch{}}}if($.remove(),de)throw new Error(de);if(!N)throw new Error("No answer came back. Try again.");_e(k),await Pe(k,N.text);let fe=[...N.text.matchAll(/\[(S\d{1,2})\]/g)].map(ce=>ce[1]);return ze(k,fe),N.text}async function he(k){if(k=String(k||"").trim(),!k||m.busy)return;re([]),ve(k),m.history.push({role:"user",content:k}),c.value="",xe(),pe(!0),e?.pulse?.();let F=Ie();m.ac=new AbortController;let ie="";try{if(m.live)try{ie=await Je(F,m.ac.signal)}catch(se){if(se.code==="no_key")m.avail=null,T("The server has no API key and no signed-in Claude Code, so I switched to offline mode. Press \u201CTurn on AI\u201D after signing in."),Ge(F),ie=await Ve(k,F);else{if(se?.name==="AbortError")throw se;Ge(F),F.pre=`**Live Claude isn't available right now.** ${se.message||"Something went wrong."}

Answering offline from the project's notes instead:`,ie=await Ve(k,F)}}else ie=await Ve(k,F);m.history.push({role:"assistant",content:ie})}catch(se){m.history.pop(),Ge(F);let ge=se?.name==="AbortError";F.body.innerHTML=`<p class="err">${ft(ge?"Stopped.":se.message||"Something went wrong.")}</p>`,!ge&&m.live&&/fetch|network|load failed/i.test(se.message||"")&&(m.avail=null,T("Lost the connection to the lab server, so I switched to offline mode. Restart the lab, then press \u201CTurn on AI\u201D."))}finally{pe(!1),m.ac=null,ue()}}l.addEventListener("submit",k=>{if(k.preventDefault(),m.busy){m.ac?.abort(),pe(!1);return}he(c.value)}),c.addEventListener("keydown",k=>{k.key==="Enter"&&!k.shiftKey&&!k.isComposing&&(k.preventDefault(),l.requestSubmit())});function xe(){c.style.height="auto",c.style.height=Math.min(c.scrollHeight,120)+"px"}return c.addEventListener("input",xe),{open:ae,close:J,ask:he,state:m}}var Aa=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Ry=(navigator.hardwareConcurrency||8)<=2;function Iy(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var Ca=Iy();Ca||document.documentElement.classList.add("no-webgl");var cc=null;if(Ca)try{cc=$h(document.getElementById("bg3d"),{reduced:Aa,lowPower:Ry})}catch(i){console.error("Hero scene failed:",i),document.documentElement.classList.add("no-webgl")}var wu={handleEvent:()=>{}},hc={setParams(){},setControls(){},launchMalicious:()=>!1,resetStats(){},getStats:()=>({})};if(Ca)try{hc=jh(document.getElementById("flowStage"),{reduced:Aa,onEvent:i=>wu.handleEvent(i)})}catch(i){console.error("Flow scene failed:",i),document.documentElement.classList.add("no-webgl")}Qh({hero:cc,reduced:Aa});var Mu=nu({flow:hc});Object.assign(wu,Mu);su();var Py=cu(),Ly=bu({lab:Mu,hero:cc,reduced:Aa});window.__awaaz={ready:!0,webgl:Ca,flow:hc,ask:Ly,studio:Py};})();
