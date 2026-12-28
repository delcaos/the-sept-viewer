import{$ as e,$n as t,$r as n,$t as r,A as i,Ai as a,An as o,Ar as s,At as c,B as l,Bn as u,Bt as d,Ci as f,Cn as p,D as m,Di as h,Dn as g,Dt as _,E as v,Ei as y,En as b,Et as x,F as S,Fi as C,Fn as w,Fr as T,Ft as E,G as D,Gn as O,Gr as k,Gt as A,H as j,Hn as M,Ht as N,I as ee,Ii as P,In as te,Ir as F,It as ne,Jn as re,Jr as ie,Jt as I,K as ae,Kn as L,Kr as R,Kt as oe,L as se,Ln as ce,Lr as le,Lt as ue,Mi as de,Mn as fe,Mr as pe,Mt as me,N as he,Ni as ge,Nn as z,Nr as _e,Nt as ve,Oi as ye,On as be,Ot as xe,P as Se,Pi as Ce,Pn as we,Pr as Te,Pt as B,Qn as Ee,Qr as De,Qt as Oe,R as V,Rn as H,Rr as ke,Rt as Ae,S as U,Si as je,Sn as W,St as Me,T as G,Ti as K,Tn as q,Un as Ne,Ur as Pe,Ut as Fe,V as Ie,Vn as Le,Vt as Re,Wn as ze,Wr as Be,Wt as Ve,X as He,Xr as Ue,Xt as We,Y as Ge,Yr as Ke,Zt as qe,_ as Je,_i as Ye,_n as Xe,ai as Ze,an as Qe,at as J,b as $e,bi as Y,bn as et,bt as tt,ci as nt,cn as rt,ct as it,d as at,di as ot,dn as st,dt as ct,en as lt,et as ut,f as dt,ft,g as pt,gi as mt,gn as ht,h as gt,hi as _t,hn as vt,i as yt,ii as bt,in as xt,j as St,ji as Ct,jn as wt,jr as Tt,jt as Et,ki as Dt,kn as Ot,kr as kt,l as At,li as jt,lt as Mt,m as Nt,mn as Pt,mt as Ft,ni as It,nn as Lt,nt as Rt,o as zt,oi as Bt,p as Vt,pi as Ht,pn as Ut,qt as Wt,ri as Gt,rn as Kt,rt as qt,si as Jt,sn as Yt,st as Xt,t as Zt,ti as Qt,tn as $t,tt as en,u as tn,ui as nn,un as rn,ut as an,v as on,vi as sn,vn as cn,vt as ln,w as un,wi as dn,wn as fn,wt as pn,x as mn,xi as hn,xn as gn,xt as _n,y as vn,yi as X,yn,yt as bn,z as xn,zn as Sn,zt as Cn}from"./star-DmFY3SVm.js";import{m as wn,o as Tn,p as En}from"./model-B5AG2Jcy.js";import{_ as Dn,c as On,f as kn,h as An,i as jn,m as Mn,p as Nn,v as Pn,y as Fn}from"./lighting-DzwqSaKf.js";import{t as In}from"./grade-k7aTqbYq.js";function Ln(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Rn(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Q={common:{diffuse:{value:new B(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new B(16777215)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},zn={basic:{uniforms:ge([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:ge([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:ge([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:ge([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:ge([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new B(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:ge([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:ge([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:ge([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:ge([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:ge([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:ge([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:ge([Q.common,Q.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:ge([Q.lights,Q.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};zn.physical={uniforms:ge([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var Bn={r:0,b:0,g:0},Vn=new b,Hn=new q;Hn.set(-1,0,0,0,1,0,0,0,1);function Un(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new g(new x(1,1,1),new R({name:`BackgroundCubeMaterial`,uniforms:K(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vn.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hn),l.material.toneMapped=E.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new g(new Ne(2,2),new R({name:`BackgroundMaterial`,uniforms:K(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=E.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function _(t,r){t.getRGB(Bn,Ct(e)),n.buffers.color.setClear(Bn.r,Bn.g,Bn.b,r,a)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:m,addToRenderList:h,dispose:v}}function Wn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Gn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Kn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(C(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&C(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&C(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function qn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new M,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Jn=class extends f{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new d(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new x(5,5,5),i=new R({name:`CubemapFromEquirect`,uniforms:K(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new g(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=cn),new Ae(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Yn=256,Xn=3,Zn=20,Qn=256,$n=16,er=3,tr=new Y,nr=new B,rr=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ae(1,10,null),this._boxMesh=new g(new x(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tr}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(nr));let h=new Ae(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ur(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yn,Dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Yn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ir(e,!1,!1),n=Math.log2(e)-Xn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ir(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ur()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lr()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=or(),this._integrationMaterial=sr());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/$n);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-er)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Qn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cr());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ir(e,t,n){return new Jn(e,{minFilter:yn,generateMipmaps:t,type:rt,colorSpace:gn,depthBuffer:n})}function ar(e,t,n){return new R({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function or(){return ar(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qn}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sr(){return ar(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$n}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cr(){return ar(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zn}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lr(){return ar(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ur(){return ar(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dr(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Jn(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new rr(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new rr(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fr(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&P(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pr(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?jt:nt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function mr(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function hr(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ye(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gr(e,t,n){let r=new WeakMap,i=new hn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ve(h,p,m,u);g.type=Kt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new X(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function _r(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vr={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yr(e,t,n,r,i,a){let o=new f(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xe;u.setAttribute(`position`,new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Lt([0,2,0,0,2,0],2));let d=new Tt({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new g(u,d),m=new Sn(-1,1,1,-1,0,1),h=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new f(t,n,{type:rt,depthBuffer:!1,stencilBuffer:!1}),c=new f(t,n,{type:rt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new I(t,n),a===!0&&(l.format=Wt,l.type=Ht)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||_!==e.toneMapping){h=e.outputColorSpace,_=e.toneMapping,d.defines={},E.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vr[_];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var br=new bt,xr=new I(1,1),Sr=new Cn(1),Cr=new Ve,wr=new Fe,Tr=new d,Er=[],Dr=[],Or=new Float32Array(16),kr=new Float32Array(9),Ar=new Float32Array(4);function jr(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Er[i];if(a===void 0&&(a=new Float32Array(i),Er[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Mr(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Nr(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Pr(e,t){let n=Dr[t];n===void 0&&(n=new Int32Array(t),Dr[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Fr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mr(n,t))return;e.uniform2fv(this.addr,t),Nr(n,t)}}function Lr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Mr(n,t))return;e.uniform3fv(this.addr,t),Nr(n,t)}}function Rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mr(n,t))return;e.uniform4fv(this.addr,t),Nr(n,t)}}function zr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mr(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nr(n,t)}else{if(Mr(n,r))return;Ar.set(r),e.uniformMatrix2fv(this.addr,!1,Ar),Nr(n,r)}}function Br(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mr(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nr(n,t)}else{if(Mr(n,r))return;kr.set(r),e.uniformMatrix3fv(this.addr,!1,kr),Nr(n,r)}}function Vr(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Mr(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nr(n,t)}else{if(Mr(n,r))return;Or.set(r),e.uniformMatrix4fv(this.addr,!1,Or),Nr(n,r)}}function Hr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ur(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mr(n,t))return;e.uniform2iv(this.addr,t),Nr(n,t)}}function Wr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mr(n,t))return;e.uniform3iv(this.addr,t),Nr(n,t)}}function Gr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mr(n,t))return;e.uniform4iv(this.addr,t),Nr(n,t)}}function Kr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function qr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Mr(n,t))return;e.uniform2uiv(this.addr,t),Nr(n,t)}}function Jr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Mr(n,t))return;e.uniform3uiv(this.addr,t),Nr(n,t)}}function Yr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Mr(n,t))return;e.uniform4uiv(this.addr,t),Nr(n,t)}}function Xr(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Zr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Xr(xr):br,n.setTexture2D(t||a,i)}function Qr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wr,i)}function $r(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Xr(Sr):Tr,n.setTextureCube(t||a,i)}function ei(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cr,i)}function ti(e){switch(e){case 5126:return Fr;case 35664:return Ir;case 35665:return Lr;case 35666:return Rr;case 35674:return zr;case 35675:return Br;case 35676:return Vr;case 5124:case 35670:return Hr;case 35667:case 35671:return Ur;case 35668:case 35672:return Wr;case 35669:case 35673:return Gr;case 5125:return Kr;case 36294:return qr;case 36295:return Jr;case 36296:return Yr;case 35678:case 36198:case 36298:case 36306:case 35682:return Zr;case 35679:case 36299:case 36307:return Qr;case 35680:case 36300:case 36308:case 36293:return $r;case 36289:case 36303:case 36311:case 36292:return ei}}function ni(e,t){e.uniform1fv(this.addr,t)}function ri(e,t){let n=jr(t,this.size,2);e.uniform2fv(this.addr,n)}function ii(e,t){let n=jr(t,this.size,3);e.uniform3fv(this.addr,n)}function ai(e,t){let n=jr(t,this.size,4);e.uniform4fv(this.addr,n)}function oi(e,t){let n=jr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function si(e,t){let n=jr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ci(e,t){let n=jr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function li(e,t){e.uniform1iv(this.addr,t)}function ui(e,t){e.uniform2iv(this.addr,t)}function di(e,t){e.uniform3iv(this.addr,t)}function fi(e,t){e.uniform4iv(this.addr,t)}function pi(e,t){e.uniform1uiv(this.addr,t)}function mi(e,t){e.uniform2uiv(this.addr,t)}function hi(e,t){e.uniform3uiv(this.addr,t)}function gi(e,t){e.uniform4uiv(this.addr,t)}function _i(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Xr(xr):br;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vi(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wr,a[e])}function yi(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Xr(Sr):Tr;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bi(e,t,n){let r=this.cache,i=t.length,a=Pr(n,i);Mr(r,a)||(e.uniform1iv(this.addr,a),Nr(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cr,a[e])}function xi(e){switch(e){case 5126:return ni;case 35664:return ri;case 35665:return ii;case 35666:return ai;case 35674:return oi;case 35675:return si;case 35676:return ci;case 5124:case 35670:return li;case 35667:case 35671:return ui;case 35668:case 35672:return di;case 35669:case 35673:return fi;case 5125:return pi;case 36294:return mi;case 36295:return hi;case 36296:return gi;case 35678:case 36198:case 36298:case 36306:case 35682:return _i;case 35679:case 36299:case 36307:return vi;case 35680:case 36300:case 36308:case 36293:return yi;case 36289:case 36303:case 36311:case 36292:return bi}}var Si=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ti(t.type)}},Ci=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xi(t.type)}},wi=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ti=/(\w+)(\])?(\[|\.)?/g;function Ei(e,t){e.seq.push(t),e.map[t.id]=t}function Di(e,t,n){let r=e.name,i=r.length;for(Ti.lastIndex=0;;){let a=Ti.exec(r),o=Ti.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ei(n,l===void 0?new Si(s,e,t):new Ci(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wi(s),Ei(n,e)),n=e}}}var Oi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Di(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ki(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ai=37297,ji=0;function Mi(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ni=new q;function Pi(e){E._getMatrix(Ni,E.workingColorSpace,e);let t=`mat3( ${Ni.elements.map(e=>e.toFixed(4))} )`;switch(E.getTransfer(e)){case W:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return C(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fi(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Mi(e.getShaderSource(t),r)}return i}function Ii(e,t){let n=Pi(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Li={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ri(e,t){let n=Li[t];return n===void 0?(C(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zi=new Y;function Bi(){return E.getLuminanceCoefficients(zi),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zi.x.toFixed(4)}, ${zi.y.toFixed(4)}, ${zi.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vi(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wi).join(`
`)}function Hi(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ui(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wi(e){return e!==``}function Gi(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ki(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qi=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ji(e){return e.replace(qi,Yi)}function Yi(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ji(n)}var Xi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zi(e){return e.replace(Xi,Qi)}function Qi(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $i(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ea={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ta(e){return ea[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var na={302:`ENVMAP_MODE_REFRACTION`};function ra(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:na[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ia={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function aa(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ia[e.combine]||`ENVMAP_BLENDING_NONE`}function oa(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ta(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ra(n),d=aa(n),f=Vi(n),p=Hi(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wi).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wi).join(`
`),g.length>0&&(g+=`
`)):(h=[$i(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wi).join(`
`),g=[$i(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:Ri(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Ii(`linearToOutputTexel`,n.outputColorSpace),Bi(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wi).join(`
`)),o=Ji(o),o=Gi(o,n),o=Ki(o,n),s=Ji(s),s=Gi(s,n),s=Ki(s,n),o=Zi(o),s=Zi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ki(i,i.VERTEX_SHADER,v),x=ki(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Fi(i,b,`vertex`),n=Fi(i,x,`fragment`);ye(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):C(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),w=new Oi(i,m),T=Ui(i,m)}let w;this.getUniforms=function(){return w===void 0&&S(this),w};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,Ai)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ji++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sa=0,ca=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new la(e),t.set(e,n)),n}},la=class{constructor(e){this.id=sa++,this.code=e,this.usedTimes=0}};function ua(e){return e===1030||e===37490||e===36285}function da(e,t,n,r,i,a){let o=new Pt,s=new ca,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&C(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let w=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,T=w===void 0?0:w.length,D=0;_.morphAttributes.position!==void 0&&(D=1),_.morphAttributes.normal!==void 0&&(D=2),_.morphAttributes.color!==void 0&&(D=3);let O,k,A,j;if(x){let e=zn[x];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,te=!!i.map,F=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,ie=!!i.aoMap,I=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,R=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,z=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,Te=!!i.specularMap,B=!!i.specularColorMap,Ee=!!i.specularIntensityMap,De=ge&&!!i.transmissionMap,Oe=ge&&!!i.thicknessMap,V=!!i.gradientMap,H=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,U=!!i.extensions,je=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(je=e.toneMapping);let W=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:E.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:F,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?W.length-1:null,envMapSize:re?W[0].width:null,aoMap:ie,lightMap:I,bumpMap:ae,normalMap:L,displacementMap:R,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&ua(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:z,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:de,diffuseRoughnessMap:be,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:B,specularIntensityMap:Ee,transmission:ge,transmissionMap:De,thicknessMap:Oe,gradientMap:V,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:H,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:R&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:z&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:De&&p(i.transmissionMap.channel),thicknessMapUv:Oe&&p(i.thicknessMap.channel),alphaMapUv:H&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(L||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||H),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&E.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&E.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:U&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(U&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=zn[t];n=nn.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new oa(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fa(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pa(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ma(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ha(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pa),r.length>1&&r.sort(t||ma),i.length>1&&i.sort(t||ma)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function ga(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ha,e.set(t,[i])):n>=r.length?(i=new ha,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _a(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new B};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function va(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ya=0;function ba(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xa(e){let t=new _a,n=va(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new b,o=new b;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ba);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ya++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Sa(e){let t=new xa(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ca(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sa(e),t.set(n,[a])):r>=i.length?(a=new Sa(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wa=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ta=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ea=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Da=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Oa=new b,ka=new Y,Aa=new Y;function ja(e,t,n){let r=new xt,i=new X,a=new X,s=new hn,c=new Ot,l=new o,u={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new R({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:wa,fragmentShader:Ta}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let v=new xe;v.setAttribute(`position`,new _(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new g(v,m),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,o){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(C(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=x!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){C(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let h=u.getFrameExtents();i.multiply(h),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,u.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||m===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){C(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new f(i.x,i.y,{format:kt,type:rt,minFilter:cn,magFilter:cn,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new I(i.x,i.y,Kt),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=oe,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=w,u.map.depthTexture.magFilter=w}else l.isPointLight?(u.map=new Jn(i.x),u.map.depthTexture=new Cn(i.x,_t)):(u.map=new f(i.x,i.y),u.map.depthTexture=new I(i.x,i.y,_t)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=oe,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=cn,u.map.depthTexture.magFilter=cn):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=w,u.map.depthTexture.magFilter=w);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,o);let v=u.camera.layers.mask&4294967294?u.camera.layers:o.layers;for(let t=0;t<_;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ka.setFromMatrixPosition(l.matrixWorld),e.position.copy(ka),Aa.copy(e.position),Aa.add(Ea[t]),e.up.copy(Da[t]),e.lookAt(Aa),e.updateMatrixWorld(),n.makeTranslation(-ka.x,-ka.y,-ka.z),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Oa,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=u.getFrustum(t),E(n,o,i,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&S(u,o),u.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(c,l,u)};function S(n,r){let a=t.update(y);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new f(i.x,i.y,{format:kt,type:rt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,y,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,y,null)}function T(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=T(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=T(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ma(e,t){function n(){let t=!1,n=new hn,r=null,i=new hn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?R(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=le[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?R(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,ee=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),N=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(P)[1]),N=ee>=1);let te=null,F={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new hn().fromArray(ne),I=new hn().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),R(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),R(e.CULL_FACE),pe(0);function R(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(R(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ye(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ye(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ye(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ye(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?oe(e.CULL_FACE):R(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?R(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?oe(e.CULL_FACE):(R(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function z(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(R(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ve(t){t?R(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function xe(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function Se(){let t=F[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function V(){try{e.texStorage2D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function H(){try{e.texStorage3D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){ye(`WebGLState:`,e)}}function U(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function W(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Me(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function G(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function K(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function q(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:R,disable:oe,bindFramebuffer:se,drawBuffers:ce,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:z,setPolygonOffset:_e,setScissorTest:ve,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:ke,texImage3D:Ae,pixelStorei:je,getParameter:U,updateUBOMapping:G,uniformBlockBinding:K,texStorage2D:V,texStorage3D:H,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:W,viewport:Me,reset:q}}function Na(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new X,d=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):h(`canvas`)}function b(e,t,n){let r=1,i=K(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=y(n,a));let o=t?y(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),C(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&C(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function D(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];C(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||C(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?W:E.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function O(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,C(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function M(e){ee(e.target)}function N(e){P(e.target)}function ee(e){e.removeEventListener(`dispose`,M),j(e),re(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function P(e){e.removeEventListener(`dispose`,N),j(e),I(e)}function ne(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?P(t):ee(t))}g.clear(),f.clear()}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],s.memory.textures--}function I(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function L(){ae=0}function R(){return ae}function oe(e){ae=e}function se(){let e=ae;return e>=i.maxTextures&&C(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)C(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)C(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function fe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[F]:e.REPEAT,[ve]:e.CLAMP_TO_EDGE,[we]:e.MIRRORED_REPEAT},he={[w]:e.NEAREST,[ce]:e.NEAREST_MIPMAP_NEAREST,[te]:e.NEAREST_MIPMAP_LINEAR,[cn]:e.LINEAR,[et]:e.LINEAR_MIPMAP_NEAREST,[yn]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&C(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),A(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=_e(t,s),d=s.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=r.get(d);if(d.version!==p.__version||u===!0){if(n.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=E.getPrimaries(E.workingColorSpace),r=s.colorSpace===``?null:E.getPrimaries(s.colorSpace),i=s.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=b(s.image,!1,i.maxTextureSize);t=G(s,t);let r=o.convert(s.format,s.colorSpace),m=o.convert(s.type),h=D(s.internalFormat,r,m,s.normalized,s.colorSpace,s.isVideoTexture);z(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,y=p.__version===void 0||u===!0,w=d.dataReady,T=k(s,t);if(s.isDepthTexture)h=O(s.format===Wt,s.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(s.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);s.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height),w&&xe(s,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,t.depth);for(let i=0,o=_.length;i<o;i++)if(g=_[i],s.format!==1023){if(r!==null){if(v){if(w){if(s.layerUpdates.size>0){let t=a(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],s.format===1023?v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,t.width,t.height,t.depth),w){if(s.layerUpdates.size>0){let i=a(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}s.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(s.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,T,h,t.width,t.height,t.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(s.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<T;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=K(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);s.generateMipmaps=!1}else if(v){if(y){let r=K(t);n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);x(s)&&s.mipmapsAutoUpdate===!0&&S(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function Ce(t,a,s){if(a.image.length!==6)return;let c=_e(t,a),l=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=E.getPrimaries(E.workingColorSpace),r=a.colorSpace===``?null:E.getPrimaries(a.colorSpace),d=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=a.isCompressedTexture||a.image[0].isCompressedTexture,p=a.image[0]&&a.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(a.image[e],!0,i.maxCubemapSize):m[e]=p?a.image[e].image:a.image[e],m[e]=G(a,m[e]);let h=m[0],g=o.convert(a.format,a.colorSpace),_=o.convert(a.type),v=D(a.internalFormat,g,_,a.normalized,a.colorSpace),y=a.isVideoTexture!==!0,w=u.__version===void 0||c===!0,T=l.dataReady,A=k(a,h);z(e.TEXTURE_CUBE_MAP,a);let j;if(a.isDepthTexture){if(v=O(a.format===Wt,a.type),w){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,A,v,h.width,h.height);for(let t=0;t<6;t++){j=m[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];a.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?C(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(j=a.mipmaps,y&&w){j.length>0&&A++;let t=K(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,A,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<j.length;r++){let i=j[r];y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(a)&&a.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function Te(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=D(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),je(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,U(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function B(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=O(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;je(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,U(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,U(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=D(a.internalFormat,s,l,a.normalized,a.colorSpace);je(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,U(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,U(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):ue(i.depthTexture,0);let u=s.__webglTexture,d=U(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)je(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)je(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),B(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),B(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,i){let a=r.get(t);n!==void 0&&Te(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)}function V(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N),A(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&je(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=D(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=U(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),B(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Te(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Te(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),z(c,o),Te(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),x(o)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Te(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Te(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&De(t)}function H(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let ke=[];function Ae(t){if(t.samples>0){if(je(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(ke.length=0,ke.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ke.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ke))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function U(e){return Math.min(i.maxSamples,e.samples)}function je(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Me(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function G(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(E.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&C(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ye(`WebGLTextures: Unsupported texture color space:`,n)),t}function K(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=se,this.resetTextureUnits=L,this.getTextureUnits=R,this.setTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Oe,this.setupRenderTarget=V,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=je,this.dispose=ne}function Pa(e,t){function n(n,r=``){let i,a=E.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fa=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ia=`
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

}`,La=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lt(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new R({vertexShader:Fa,fragmentShader:Ia,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new g(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ra=class extends r{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new La,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new X,T=null,E=null,D=new Le;D.viewport=new hn;let O=new Le;O.viewport=new hn;let k=[D,O],A=new pn,j=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new dn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new dn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new dn,x[e]=t),t.getHandSpace()};function N(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}j=null,M=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,d=null,u=null,r=null,b=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&C(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,P),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?Wt:oe,a=v.stencil?Ht:_t);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new f(d.textureWidth,d.textureHeight,{format:Ee,type:ot,depthTexture:new I(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new f(p.framebufferWidth,p.framebufferHeight,{format:Ee,type:ot,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(j!==A.near||M!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,M=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;te(A,i);for(let e=0;e<a.length;e++)te(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),F(e,A,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=re*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let ne=null;function ie(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new Le,o.layers.enable(n),o.viewport=new hn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new lt,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ae=new Ln;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},za=new b,Ba=new q;Ba.set(-1,0,0,0,1,0,0,0,1);function Va(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ct(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(za.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ba),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ha(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?C(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):C(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ua=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wa=null;function Ga(){return Wa===null&&(Wa=new A(Ua,16,16,kt,rt),Wa.name=`DFG_LUT`,Wa.minFilter=cn,Wa.magFilter=cn,Wa.wrapS=ve,Wa.wrapT=ve,Wa.generateMipmaps=!1,Wa.needsUpdate=!0),Wa}var Ka=class{constructor(e={}){let{canvas:n=y(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=ot}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=r.getContextAttributes().alpha}else g=o;let _=h,v=new Set([t,s,T]),x=new Set([ot,_t,sn,Ht,mt,Ye]),S=new Uint32Array(4),w=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,te=null,F=null,ne=null;this._outputColorSpace=Pe;let re=0,ie=0,I=null,ae=-1,L=null,R=new hn,oe=new hn,se=null,ce=new B(0),le=0,ue=n.width,fe=n.height,pe=1,me=null,he=null,ge=new hn(0,0,ue,fe),z=new hn(0,0,ue,fe),_e=!1,ve=new xt,be=new Qe,xe=!1,Se=!1,we=new b,Te=new Y,Ee=new hn,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function V(){return I===null?pe:1}let H=r;function ke(e,t){return n.getContext(e,t)}let Ae,U,W,Me,G,K,q,Ne,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Xe;try{let e={alpha:!0,depth:i,stencil:a,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,$e,!1),n.addEventListener(`webglcontextrestored`,et,!1),n.addEventListener(`webglcontextcreationerror`,tt,!1),H===null){let t=`webgl2`;if(H=ke(t,e),H===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ze()}catch(e){throw n.removeEventListener(`webglcontextlost`,$e,!1),n.removeEventListener(`webglcontextrestored`,et,!1),n.removeEventListener(`webglcontextcreationerror`,tt,!1),ye(`WebGLRenderer: `+e.message),e}function Ze(){Ae=new fr(H),Ae.init(),qe=new Pa(H,Ae),U=new Kn(H,Ae,e,qe),W=new Ma(H,Ae),U.reversedDepthBuffer&&m&&W.buffers.depth.setReversed(!0),te=H.createFramebuffer(),F=H.createFramebuffer(),ne=H.createFramebuffer(),Me=new hr(H),G=new fa,K=new Na(H,Ae,W,G,U,qe,Me),q=new dr(N),Ne=new Rn(H),Je=new Wn(H,Ne),Fe=new pr(H,Ne,Me,Je),Ie=new _r(H,Fe,Ne,Je,Me),We=new gr(H,U,K),Ve=new qn(G),Le=new da(N,q,Ae,U,Je,Ve),Re=new Va(N,G),ze=new ga,Be=new Ca(Ae),Ue=new Un(N,q,W,Ie,g,l),He=new ja(N,Ie,U),Xe=new Ha(H,Me,U,W),Ge=new Gn(H,Ae,Me),Ke=new mr(H,Ae,Me),Me.programs=Le.programs,N.capabilities=U,N.extensions=Ae,N.properties=G,N.renderLists=ze,N.shadowMap=He,N.state=W,N.info=Me}_!==1009&&(M=new yr(_,n.width,n.height,c,i,a));let J=new Ra(N,H);this.xr=J,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(ue,fe,!1))},this.getSize=function(e){return e.set(ue,fe)},this.setSize=function(e,t,r=!0){J.isPresenting?C(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,fe=t,n.width=Math.floor(e*pe),n.height=Math.floor(t*pe),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),M!==null&&M.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(ue*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,t,r){ue=e,fe=t,pe=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(_===1009)ye(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){C(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(R)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),W.viewport(R.copy(ge).multiplyScalar(V()).round())},this.getScissor=function(e){return e.copy(z)},this.setScissor=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),W.scissor(oe.copy(z).multiplyScalar(V()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){W.setScissorTest(_e=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=v.has(t)}if(e){let e=I.texture.type,t=x.has(e),n=Ue.getClearColor(),r=Ue.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,H.clearBufferuiv(H.COLOR,0,S)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,H.clearBufferiv(H.COLOR,0,w))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,$e,!1),n.removeEventListener(`webglcontextrestored`,et,!1),n.removeEventListener(`webglcontextcreationerror`,tt,!1),Ue.dispose(),ze.dispose(),Be.dispose(),K.dispose(),G.dispose(),q.dispose(),Ie.dispose(),Fe.dispose(),Je.dispose(),Xe.dispose(),Le.dispose(),J.dispose(),J.removeEventListener(`sessionstart`,ut),J.removeEventListener(`sessionend`,dt),ft.stop()};function $e(e){e.preventDefault(),de(`WebGLRenderer: Context Lost.`),ee=!0}function et(){de(`WebGLRenderer: Context Restored.`),ee=!1;let e=Me.autoReset,t=He.enabled,n=He.autoUpdate,r=He.needsUpdate,i=He.type;Ze(),Me.autoReset=e,He.enabled=t,He.autoUpdate=n,He.needsUpdate=r,He.type=i}function tt(e){ye(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nt(e){let t=e.target;t.removeEventListener(`dispose`,nt),it(t)}function it(e){at(e),G.remove(e)}function at(e){let t=G.get(e).programs;t!==void 0&&(t.forEach(function(e){Le.releaseProgram(e)}),e.isShaderMaterial&&Le.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=De);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);W.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Fe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Je.setup(i,r,s,n,c);let h,g=Ge;if(c!==null&&(h=Ne.get(c),g=Ke,g.setIndex(h)),i.isMesh)r.wireframe===!0?(W.setLineWidth(r.wireframeLinewidth*V()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),W.setLineWidth(e*V()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ne.get(c).bytesPerElement:1,o=G.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function st(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),xe===!0&&Ve.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=Be.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),Se=this.localClippingEnabled,xe=Ve.init(this.clippingPlanes,Se),xe===!0&&Ve.setGlobalState(this.clippingPlanes,t),P!==null&&He.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];st(o,n,t,e),r.add(o)}else st(i,n,t,e),r.add(i)}}),k=j.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=G.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function ut(){ft.stop()}function dt(){ft.start()}let ft=new Ln;ft.setAnimationLoop(lt),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){ct=e,J.setAnimationLoop(e),e===null?ft.stop():ft.start()},J.addEventListener(`sessionstart`,ut),J.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ye(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=J.enabled===!0&&J.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(N,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(t),t=J.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,I),k=Be.get(e,j.length),k.init(t),k.state.textureUnits=K.getTextureUnits(),j.push(k),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ve.setFromProjectionMatrix(we,je,t.reversedDepth),Se=this.localClippingEnabled,xe=Ve.init(this.clippingPlanes,Se),O=ze.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,N.sortObjects)}pt(e,t,0,N.sortObjects),O.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(me,he),Oe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Oe&&Ue.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Ve.beginShadows();let i=k.state.shadowsArray;if(He.render(i,e,t),xe===!0&&Ve.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];gt(n,r,e,a)}Oe&&Ue.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];ht(O,e,n,n.viewport)}}else r.length>0&&gt(n,r,e,t),Oe&&Ue.render(e),ht(O,e,t)}I!==null&&ie===0&&(K.updateMultisampleRenderTarget(I),K.updateRenderTargetMipmap(I)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),Je.resetDefaultState(),ae=-1,L=null,j.pop(),j.length>0?(k=j[j.length-1],K.setTextureUnits(k.state.textureUnits),xe===!0&&Ve.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,P!==null&&P.renderEnd()};function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=Ie.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ve;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ie.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function ht(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),xe===!0&&Ve.setGlobalState(N.clippingPlanes,n),r&&W.viewport(R.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function gt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new f(1,1,{generateMipmaps:!0,type:e?rt:ot,minFilter:yn,samples:Math.max(4,U.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:E.workingColorSpace})}let i=k.state.transmissionRenderTarget[r.id],o=r.viewport||R;i.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(i),N.getClearColor(ce),le=N.getClearAlpha(),le<1&&N.setClearColor(16777215,.5),N.clear(),Oe&&Ue.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),xe===!0&&Ve.setGlobalState(N.clippingPlanes,r),vt(e,n,r),K.updateMultisampleRenderTarget(i),K.updateRenderTargetMipmap(i),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(K.updateMultisampleRenderTarget(i),K.updateRenderTargetMipmap(i))}N.setRenderTarget(s,c,l),N.setClearColor(ce,le),d!==void 0&&(r.viewport=d),N.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yt(o,t,n,s,l,c)}}function yt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function bt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=De);let r=G.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Le.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Le.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=q.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=Le.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Le.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ve.uniform),Tt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=G.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Oi.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=G.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=De),K.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:E.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=q.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=G.get(r),y=k.state.lights;if(xe===!0&&(Se===!0||e!==L)){let t=e===L&&r.id===ae;Ve.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ve.numPlanes||v.numIntersection!==Ve.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):St(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,O=S.getUniforms(),A=v.uniforms;if(W.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ae&&(ae=r.id,w=!0),C||L!==e){W.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(H,`projectionMatrix`,e.projectionMatrix),O.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(H,Te.setFromMatrixPosition(e.matrixWorld)),U.logarithmicDepthBuffer&&O.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),L!==e&&(L=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(H,`sunShadowMap`,y.state.sunShadowMap,K),y.state.directionalShadowMap.length>0&&O.setValue(H,`directionalShadowMap`,y.state.directionalShadowMap,K),y.state.spotShadowMap.length>0&&O.setValue(H,`spotShadowMap`,y.state.spotShadowMap,K),y.state.pointShadowMap.length>0&&O.setValue(H,`pointShadowMap`,y.state.pointShadowMap,K)),i.isSkinnedMesh){O.setOptional(H,i,`bindMatrix`),O.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(H,`boneTexture`,e.boneTexture,K))}i.isBatchedMesh&&(O.setOptional(H,i,`batchingTexture`),O.setValue(H,`batchingTexture`,i._matricesTexture,K),O.setOptional(H,i,`batchingIdTexture`),O.setValue(H,`batchingIdTexture`,i._indirectTexture,K),O.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(H,`batchingColorTexture`,i._colorsTexture,K));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&We.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Ga()),w){if(O.setValue(H,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Dt(A,T),a&&r.fog===!0&&Re.refreshFogUniforms(A,a),Re.refreshMaterialUniforms(A,r,pe,fe,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}Oi.upload(H,wt(v),A,K)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Oi.upload(H,wt(v),A,K),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(H,`center`,i.center),O.setValue(H,`modelViewMatrix`,i.modelViewMatrix),O.setValue(H,`normalMatrix`,i.normalMatrix),O.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Xe.update(n,S),Xe.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=G.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),G.get(e.texture).__webglTexture=t,G.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=G.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=G.get(e);if(o.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),R.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest,W.viewport(R),W.scissor(oe),W.setScissorTest(se),ae=-1;return}if(o.__webglFramebuffer===void 0)K.setupRenderTarget(e);else if(o.__hasExternalTextures)K.rebindTextures(e,G.get(e.texture).__webglTexture,G.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&G.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);K.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=G.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&K.useMultisampledRTT(e)===!1?G.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,R.copy(e.viewport),oe.copy(e.scissor),se=e.scissorTest}else R.copy(ge).multiplyScalar(pe).floor(),oe.copy(z).multiplyScalar(pe).floor(),se=_e;if(n!==0&&(r=te),W.bindFramebuffer(H.FRAMEBUFFER,r)&&W.drawBuffers(e,r),W.viewport(R),W.scissor(oe),W.setScissorTest(se),i){let r=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=G.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=G.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function kt(e){let t=G.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=U.textureFormatReadable(e.format),t.__typeReadable=U.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){W.bindFramebuffer(H.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ye(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,qe.convert(c),qe.convert(l),a)}finally{let e=I===null?null:G.get(I).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=G.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){W.bindFramebuffer(H.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let d=kt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,qe.convert(l),qe.convert(u),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let p=I===null?null:G.get(I).__webglFramebuffer;W.bindFramebuffer(H.FRAMEBUFFER,p);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ce(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,f),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(f),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;K.setTexture2D(e,0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),W.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=qe.convert(t.format),_=qe.convert(t.type),v;t.isData3DTexture?(K.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(K.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(K.setTexture2D(t,0),v=H.TEXTURE_2D),W.activeTexture(H.TEXTURE0),W.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),W.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),W.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=W.getParameter(H.UNPACK_ROW_LENGTH),b=W.getParameter(H.UNPACK_IMAGE_HEIGHT),x=W.getParameter(H.UNPACK_SKIP_PIXELS),S=W.getParameter(H.UNPACK_SKIP_ROWS),C=W.getParameter(H.UNPACK_SKIP_IMAGES);W.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),W.pixelStorei(H.UNPACK_SKIP_PIXELS,l),W.pixelStorei(H.UNPACK_SKIP_ROWS,u),W.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=G.get(e),r=G.get(t),h=G.get(n.__renderTarget),g=G.get(r.__renderTarget);W.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,G.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||G.has(e)){let n=G.get(e),r=G.get(t);W.bindFramebuffer(H.READ_FRAMEBUFFER,F),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);W.bindFramebuffer(H.READ_FRAMEBUFFER,null),W.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);W.pixelStorei(H.UNPACK_ROW_LENGTH,y),W.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),W.pixelStorei(H.UNPACK_SKIP_PIXELS,x),W.pixelStorei(H.UNPACK_SKIP_ROWS,S),W.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),W.unbindTexture()},this.initRenderTarget=function(e){G.get(e).__webglFramebuffer===void 0&&K.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?K.setTextureCube(e,0):e.isData3DTexture?K.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?K.setTexture2DArray(e,0):K.setTexture2D(e,0),W.unbindTexture()},this.resetState=function(){re=0,ie=0,I=null,W.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=E._getDrawingBufferColorSpace(e),t.unpackColorSpace=E._getUnpackColorSpace()}},qa={type:`change`},Ja={type:`start`},Ya={type:`end`},Xa=new pe,Za=new M,Qa=Math.cos(70*fn.DEG2RAD),$a=new Y,eo=2*Math.PI,to={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},no=1e-6,ro=class extends ue{constructor(e,t=null){super(e,t),this.state=to.NONE,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:p.ROTATE,MIDDLE:p.DOLLY,RIGHT:p.PAN},this.touches={ONE:Gt.ROTATE,TWO:Gt.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new L,this._lastTargetPosition=new Y,this._quat=new L().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new n,this._sphericalDelta=new n,this._scale=1,this._panOffset=new Y,this._rotateStart=new X,this._rotateEnd=new X,this._rotateDelta=new X,this._panStart=new X,this._panEnd=new X,this._panDelta=new X,this._dollyStart=new X,this._dollyEnd=new X,this._dollyDelta=new X,this._dollyDirection=new Y,this._mouse=new X,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ao.bind(this),this._onPointerDown=io.bind(this),this._onPointerUp=oo.bind(this),this._onContextMenu=mo.bind(this),this._onMouseWheel=lo.bind(this),this._onKeyDown=uo.bind(this),this._onTouchStart=fo.bind(this),this._onTouchMove=po.bind(this),this._onMouseDown=so.bind(this),this._onMouseMove=co.bind(this),this._interceptControlDown=ho.bind(this),this._interceptControlUp=go.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=to.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(qa),this.update(),this.state=to.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;$a.copy(t).sub(this.target),$a.applyQuaternion(this._quat),this._spherical.setFromVector3($a),this.autoRotate&&this.state===to.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=eo:n>Math.PI&&(n-=eo),r<-Math.PI?r+=eo:r>Math.PI&&(r-=eo),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if($a.setFromSpherical(this._spherical),$a.applyQuaternion(this._quatInverse),t.copy(this.target).add($a),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=$a.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Y(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Y(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=$a.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<Qa?this.object.lookAt(this.target):(Za.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(Za,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>no||8*(1-this._lastQuaternion.dot(this.object.quaternion))>no||this._lastTargetPosition.distanceToSquared(this.target)>no?(this.dispatchEvent(qa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?eo/60/60*this.autoRotateSpeed:eo/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){$a.setFromMatrixColumn(t,0),$a.multiplyScalar(-e),this._panOffset.add($a)}_panUp(e,t){this.screenSpacePanning===!0?$a.setFromMatrixColumn(t,1):($a.setFromMatrixColumn(t,0),$a.crossVectors(this.object.up,$a)),$a.multiplyScalar(e),this._panOffset.add($a)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;$a.copy(r).sub(this.target);let i=$a.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(eo*this._rotateDelta.x/t.clientHeight),this._rotateUp(eo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(eo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-eo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(eo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-eo*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(eo*this._rotateDelta.x/t.clientHeight),this._rotateUp(eo*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new X,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function io(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ao(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function oo(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Ya),this.state=to.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function so(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case p.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=to.DOLLY;break;case p.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=to.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=to.ROTATE}break;case p.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=to.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=to.PAN}break;default:this.state=to.NONE}this.state!==to.NONE&&this.dispatchEvent(Ja)}function co(e){switch(this.state){case to.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case to.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case to.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function lo(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===to.NONE&&(e.preventDefault(),this.dispatchEvent(Ja),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Ya))}function uo(e){this.enabled!==!1&&this._handleKeyDown(e)}function fo(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Gt.ROTATE:if(this.enableRotate===!1){this.state=to.NONE;break}this._handleTouchStartRotate(e),this.state=to.TOUCH_ROTATE;break;case Gt.PAN:if(this.enablePan===!1){this.state=to.NONE;break}this._handleTouchStartPan(e),this.state=to.TOUCH_PAN;break;default:this.state=to.NONE}break;case 2:switch(this.touches.TWO){case Gt.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=to.TOUCH_DOLLY_PAN;break;case Gt.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=to.TOUCH_DOLLY_ROTATE;break;default:this.state=to.NONE}break;default:this.state=to.NONE}this.state!==to.NONE&&this.dispatchEvent(Ja)}function po(e){switch(this._trackPointer(e),this.state){case to.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case to.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case to.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case to.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=to.NONE}}function mo(e){this.enabled!==!1&&e.preventDefault()}function ho(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function go(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var _o=class extends k{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new x;e.deleteAttribute(`uv`);let t=new z({side:1}),n=new z,r=new ze(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new g(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new st(e,n,6),o=new H;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new g(e,vo(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new g(e,vo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new g(e,vo(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new g(e,vo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new g(e,vo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new g(e,vo(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function vo(e){return new wt({color:0,emissive:16777215,emissiveIntensity:e})}function yo(e,t,n){let r=new Ka({canvas:e,antialias:!0,alpha:!0});r.setPixelRatio(Math.min(devicePixelRatio,2)),r.toneMapping=4;let i=new k,a=new Yt,o=new ro(t,e);a.scale.setScalar(.001),i.add(a);let s=new _o,c=new rr(r);i.environment=c.fromScene(s,.04).texture,s.dispose(),c.dispose();let l;function u(){l??=requestAnimationFrame(e=>{l=void 0,n(e)})}function d(t){function n(){let{clientWidth:n,clientHeight:i}=e;n&&i&&(r.setSize(n,i,!1),t(n/i))}n(),new ResizeObserver(n).observe(e)}return{renderer:r,scene:i,world:a,orbit:o,render:u,watchSize:d}}function bo(e){return e.patches.map(e=>e.flatMap(e=>[[e[0],e[1],0],e]))}function xo(e,t,n){let r=[];function i(e,i){let a=t(e),o=t(i);a<0!=o<0&&r.push(n(e.map((e,t)=>e+(i[t]-e)*a/(a-o))))}for(let t=0;t<e.length;t+=2){let n=(t+2)%e.length;i(e[t],e[t+1]),i(e[t],e[n]),i(e[t+1],e[n+1])}return Mn(r)}var So={tileCharcoal:`#595451`,tileBronze:`#9b603a`,tileGold:`#dda85e`,grout:`#2d2825`};function Co(){let e=new Uint8Array(262144),t=71,n=Float32Array.from({length:65536},()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296);for(let t=0;t<n.length;t++){let r=t%256,i=Math.floor(t/256),a=e=>n[Math.floor(r/e)+256*Math.floor(i/e)],o=Math.round(195+35*n[t]+16*a(3)+9*a(8));e.set([o,o,o,255],t*4)}let r=new A(e,256,256);return r.wrapS=r.wrapT=F,r.repeat.set(1/180,1/180),r.generateMipmaps=!0,r.minFilter=yn,r.magFilter=cn,r.needsUpdate=!0,Object.fromEntries(Object.entries(So).map(([e,t])=>[e,new z({color:t,side:2,...e===`grout`?{roughness:1}:{map:r,roughness:.82}})]))}function wo(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`)}function To(e){let t=new c(e.canvas);return t.colorSpace=Pe,t.anisotropy=8,t}function Eo(e,t,n,r=0,i=0){let a=To(e);return a.wrapS=a.wrapT=F,a.repeat.set(1/t,1/n),a.offset.set(-r/t,-i/n),new z({map:a,roughness:.82,side:2})}function Do(e,t,n){let r=wo(1024,1024),i=1024/e,a=r.createLinearGradient(0,0,i,0);a.addColorStop(0,n),a.addColorStop(.05,t),a.addColorStop(.96,n),a.addColorStop(1,`#2a180e`),r.fillStyle=a;for(let t=0;t<e;t++)r.fillRect(0,0,i,1024),r.translate(i,0);r.resetTransform();for(let e=0;e<1024;e++){r.strokeStyle=Math.sin(e*17.2)<0?`#3618082b`:`#ffe7b31a`,r.beginPath();for(let t=0;t<=1024;t+=8)r.lineTo(e+3*Math.sin(t/90+e/17)+Math.cos(t/31-e/7),t);r.stroke()}return r}function Oo(e){let t=1536,n=wo(768,t),r=n.createImageData(768,t),i=r.data,a=31,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296-.5,s=Float32Array.from({length:808},()=>o()*12),c=Array.from({length:e},()=>o()*24);for(let n=0;n<768;n++){let r=n/768*e,a=Math.floor(r),l=r-a,u=Math.min(l,1-l),d=c[a]-87*Math.max(0,1-u*34);for(let e=0;e<t;e++){let t=n+16+5*Math.sin(.006*e+.05*n)+2.2*Math.sin(.014*e+n/21),r=Math.floor(t),a=t-r,c=d+(s[r]*(1-a)+s[r+1]*a)+3*Math.sin(t*.31)+2*Math.cos(t*.71+e*.007)+o()*14,l=(e*768+n)*4;i[l]=103+c,i[l+1]=62+.73*c,i[l+2]=37+.55*c,i[l+3]=255}}n.putImageData(r,0,0);let l=To(n);return new z({map:l,roughness:.77,bumpMap:l,bumpScale:6e-4})}function ko(e){let{WALL:t}=e.d(`building/sauna`),{ROOM:n}=e.d(`building/room`),r=Do(16,`#a06134`,`#784023`);r.scale(1024/t.w,1024/t.h);for(let e of[n.winSill-130,n.winSill+n.winH+120]){let n=t.h-e;r.fillStyle=`#442314`,r.fillRect(0,n-51,t.w,102),r.strokeStyle=`#d4994f`,r.lineWidth=5,r.strokeRect(-5,n-40,t.w+10,80);let i=t.w/14;r.beginPath();for(let e=0;e<14;e++){let t=e*i;r.moveTo(t,n),r.lineTo(t+i/2,n-36),r.lineTo(t+i,n),r.lineTo(t+i/2,n+36),r.closePath()}r.stroke()}return Eo(r,t.w,t.h,-t.w/2)}function Ao(e,t){let n=ko(t),{boards:r}=t.d(`building/room`).ROOM.door,i=Oo(r),a=Eo(Do(r,`#ebca98`,`#cca477`),1,1),o=Eo(Do(1,`#bc7944`,`#90451e`),1,1),{tiers:s,board:c}=t.d(`building/sauna`).BENCH,l=c.w+c.gap,u=Object.fromEntries(Object.values(s).map(e=>[e.no,Eo(Do(1,`#cc9151`,`#a96936`),l,2250,e.front)])),d=Eo(Do(8,`#cc9151`,`#a96936`),960,2250),f=Eo(Do(1,`#d99e60`,`#99532a`),50,1900),p=new z({color:3156258,roughness:.78,metalness:.3});for(let t of e){let e=t.userData,{no:r}=e.inst;e.inst.path.includes(`acoustic-ring`)&&(e.material=r===`BD-105`?p:f),r===`BD-121A`&&(e.material=i),r===`BD-121C`&&(e.material=a),r===`BD-122`&&(e.material=o),/^BD-11[123]A$/.test(r)&&(e.material=n),r===`BD-103A`&&(e.material=d),/^BD-14[357][A-F]$/.test(r)&&(e.material=u[r.slice(0,-1)]),/^BD-(14[68][A-F]?|151[A-C]?|185)$/.test(r)&&(e.material=f)}}function jo(e,{width:t,height:n}){let r=t+16,i=n+16,a=t/(2*r),o=n/(3*i);return{left:(e%2+.5)/2-a/2,bottom:1-(Math.floor(e/2)+.5)/3-o/2,w:a,h:o}}function Mo(){return{daylight:{value:1},wash:{value:0},lantern:{value:.35},swing:{value:0}}}var No=`
  #include <map_fragment>
  float inkLight = texture2D(lightMap, vMapUv).r;
  vec3 pigment = diffuseColor.rgb;
  // Preserve the ink keylines and the modelling in the faces. Let the
  // real scene behind the sheet show through water, cloud and pale glass.
  float clearArea = smoothstep(.10, .78, inkLight);
  float source = daylight;
  // Thin ripples cross the broader curved streaks drawn in each piece.
  // Work in millimetres, including the higher-resolution door texture.
  vec2 mm = vMapUv * vec2(textureSize(map,0));
  #ifdef BEACON
    mm *= .5;
  #endif
  float fold = sin(mm.x*.027 + 1.7*sin(mm.y*.019)) + .64*sin(mm.y*.043 - mm.x*.013);
  float grain = mm.x*.122 + mm.y*.058 + 2.35*fold + .62*cos(mm.y*.123);
  float ripple = sin(grain) + .42*sin(grain*1.93 + mm.y*.067);
  // Fade the fine structure as the window recedes across the room.
  float detail = 1. - smoothstep(2.,10.,length(fwidth(mm)));
  pigment *= 1. + (.048*fold + .078*ripple*detail) * smoothstep(.04,.64,inkLight);
  #ifdef BEACON
    vec2 p = vMapUv * vec2(360., 800.);
    vec2 star = p - vec2(180., 442.);
    vec2 boat = p - vec2(215., 158.);
    float distanceToStar = length(star);
    float warmth = lantern * pow(max(0., cos(swing * 1.571)), 2.);
    float facets = smoothstep(.84,.98,inkLight);
    float halo = exp(-distanceToStar * .014);
    float flame = exp(-length(boat) * .09);
    // A narrow trail across the water joins the star to the boat lamp.
    float trail = exp(-abs(star.x) * .036) * smoothstep(5.,100.,p.y)
      * (1. - smoothstep(155.,315.,p.y)) * (.55 + .45*sin(p.y*.54));
    source = daylight * .61 + .046 + warmth * (.18 + halo * 1.3 + facets * 2.6 + flame * 2.4);
    pigment *= mix(vec3(.63,.77,1.18), vec3(1.,.92,.74), min(1.,facets+flame));
    pigment += vec3(1.,.44,.072) * warmth * (halo*.28 + flame*.46 + trail*.46);
    // One sliver of the lantern catches successive facets as the door turns.
    float catchLight = exp(-abs(star.x + star.y*.28 - 600.*(swing-.24))*.046);
    pigment += vec3(1.,.8,.39) * facets * warmth * catchLight;
    clearArea *= .55;
  #else
    // Clearer pale areas in daylight, with the outlines and dusk wash unchanged.
    clearArea += .25 * smoothstep(.45,1.,daylight) * smoothstep(.18,.76,inkLight);
    vec2 pane = fract(vMapUv * vec2(2., 3.));
    // Broad throw from the shielded linear optic above the head.
    float beam = (.62 + .65 * pane.y + .36 * pow(pane.y, 6.))
      * (1. - .32 * pow(abs(2.*pane.x - 1.), 6.));
    source += wash * beam * (.74 + 1.75*inkLight);
    source += sqrt(wash) * smoothstep(.84,.96,inkLight) * .92;
    pigment *= mix(vec3(1.), vec3(1.08,1.,.87), wash);
  #endif
  diffuseColor.rgb = pigment * source;
  diffuseColor.a *= 1. - clearArea * (.13 + .32 * daylight) - inkLight * .05;
`;function Po(e,t,n,r=`window`){t.colorSpace=``,t.anisotropy=e.anisotropy;let i=new be({map:e,transparent:!0,depthWrite:!0,toneMapped:!1});return i.defines=r===`door`?{BEACON:1}:{},i.onBeforeCompile=e=>{Object.assign(e.uniforms,n,{lightMap:{value:t}}),e.fragmentShader=`
      uniform sampler2D lightMap;
      uniform float daylight, wash, lantern, swing;
    `+e.fragmentShader.replace(`#include <map_fragment>`,No)},i}var Fo=e=>new b().fromArray(wn(e)),Io=([e,t])=>new X(e,t);function Lo(e,t=[]){let n=new ie(e.map(Io));for(let e of t)n.holes.push(new u(Nn(e).map(Io)));return n}function Ro(e,t=Mo()){let n=e=>new z({side:2,...e}),r=new fe({color:16777215,transparent:!0,opacity:.048,roughness:.04,envMapIntensity:.65,depthWrite:!1}),i=new Ze().load(new URL(new URL(`schist-ZGyaFoQL.webp`,import.meta.url).href,``+import.meta.url).href,e);i.colorSpace=Pe,i.anisotropy=8,i.wrapS=i.wrapT=F;function a(n,r,i){let a=new Ze().load(n.href,e);return a.colorSpace=Pe,a.anisotropy=8,Po(a,new Ze().load(r.href,e),t,i)}return{glass:new fe({color:16770756,transparent:!0,opacity:.14,roughness:.03,metalness:0,envMapIntensity:1.8,side:2,depthWrite:!1}),frame:n({color:2829616,metalness:.85,roughness:.48}),stainless:n({color:11843773,metalness:.95,roughness:.32}),ceramic:n({color:16774878,roughness:.26}),steel:n({color:5593954,metalness:.8,roughness:.55}),castiron:n({color:1776412,metalness:.55,roughness:.85}),brass:n({color:11570506,metalness:.9,roughness:.4}),stone:n({color:16777215,metalness:0,roughness:.95,flatShading:!0,side:0}),refractory:n({color:13221030,metalness:0,roughness:.9}),insulation:n({color:15130568,metalness:0,roughness:1}),rubber:n({color:1381653,metalness:0,roughness:.9}),concrete:n({color:9145480,metalness:0,roughness:.9}),firebrick:n({color:11773332,metalness:0,roughness:.95}),...Co(),wall:n({color:7370106,metalness:0,roughness:.9}),lining:n({color:11566930,metalness:0,roughness:.85}),benchBlack:n({color:1052947,metalness:.04,roughness:.82}),bench:n({color:13211491,metalness:0,roughness:.85}),timber:n({color:9068346,metalness:0,roughness:.85}),cladding:n({map:i,bumpMap:i,bumpScale:.01,roughness:.93}),trim:n({color:6635562,metalness:0,roughness:.64}),roofing:n({color:3422268,metalness:.45,roughness:.55}),bronzeSteel:n({color:5718328,metalness:.19,roughness:.77}),wrap:n({color:14278112,metalness:.1,roughness:.8}),window:r,doorglass:r,artGlass:a(new URL(new URL(`windows-BOckMrCx.webp`,import.meta.url).href,``+import.meta.url),new URL(new URL(`windows-light-DzQAvyse.webp`,import.meta.url).href,``+import.meta.url)),doorArt:a(new URL(new URL(`stranger-C54nIk2J.webp`,import.meta.url).href,``+import.meta.url),new URL(new URL(`stranger-light-7mHVJkLl.webp`,import.meta.url).href,``+import.meta.url),`door`)}}function zo(e,t=[]){if(e.length<=4&&!t.length)return[e];let n=t.map(Nn),r=e.concat(...n);return Ue.triangulateShape(e.map(Io),n.map(e=>e.map(Io))).map(e=>e.map(e=>r[e]))}function Bo(e,t){let n=e.userData,r=n.uncutBrick??=e.geometry;t&&e.updateWorldMatrix(!0,!1);let i=t?.clone().applyMatrix4(e.matrixWorld.clone().invert());if((i?n.brickPlane&&i.equals(n.brickPlane):!n.brickPlane)||(n.brickPlane=i,e.geometry!==r&&e.geometry.dispose(),e.geometry=r,!i))return;let a=new L().setFromUnitVectors(i.normal,new Y(0,0,1)),o=.01-i.constant,s=n.inst.part.shape.flatMap(({slab:e,t,at:n=En,bevel:r,holes:i})=>{let s=new b().makeRotationFromQuaternion(a).multiply(Fo(n));return(r?bo(r):zo(e,i).map(e=>e.flatMap(([e,n])=>[[e,n,0],[e,n,-t]]))).map(e=>xo(e.map(e=>new Y(...e).applyMatrix4(s).toArray()),e=>e[2]-o,([e,t])=>[e,t])).filter(e=>e.length>=3).map(e=>Lo(e))});if(!s.length)return;let c=new Ke(s).toNonIndexed().translate(0,0,o).applyQuaternion(a.invert());e.geometry=Me([r,c],!1)}function Vo(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ho(e,t,n=0){let{slab:r,holes:i,t:a,size:o=[50,40],count:s=420}=e.shape[0],c=e.shape[1],l=a+(c?.t??0),u=i[0].pts,d=Vo(7),f=new rn(.5,1),p=f.attributes.position;for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getY(e),r=p.getZ(e),i=1+.16*Math.sin(t*9.1+n*5.3+r*7.7)+.1*Math.sin(t*17-r*13);p.setXYZ(e,t*i,n*i,r*i)}f.computeVertexNormals();let m=(e,t,n)=>Math.min(...e.map((r,i)=>{let a=e[(i+1)%e.length],o=Math.hypot(a[0]-r[0],a[1]-r[1]);return((a[0]-r[0])*(n-r[1])-(a[1]-r[1])*(t-r[0]))/o})),h=Math.max(...r.map(([e,t])=>Math.max(Math.abs(e),Math.abs(t)))),g=new st(f,t,s),_=new b,v=new L,y=new Oe,x=new B,S=0;for(let e=0;S<s&&e<s*60;e++){let e=o[0]+d()*o[1],t=(d()*2-1)*h,i=(d()*2-1)*h,a=e*.4+d()*(l-e*.6);if(m(r,t,i)<e*.45||m(u,t,i)>-e*.45)continue;y.set(d()*6.28,d()*6.28,d()*6.28),_.compose(new Y(t,i,n&&(!c||m(c.slab,t,i)<e*.8)?-Math.max(a,n+.8*e):-a),v.setFromEuler(y),new Y(e*(.85+d()*.4),e*(.85+d()*.4),e*(.7+d()*.3))),g.setMatrixAt(S,_);let s=.2+d()*.16;g.setColorAt(S,x.setRGB(s,s*.98,s*.95)),S++}return g.count=S,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),g}var Uo=new WeakMap;function Wo(e,t,n){let r=e.look||t.model.materials[e.material].look,i=e.render===`liftGlass`?n[r].clone():n[r],a;if(e.render===`stones`)a=Ho(e,i,e.clearance);else{Uo.has(e)||Uo.set(e,un(e));let t=Uo.get(e);if(!t)return null;if(a=new g(t,i),e.render===`liftGlass`){i.color.setHex(9884892),i.opacity=.25;let e=new Xe(new qe(t,45),new vt({color:2253675,transparent:!0,opacity:.86,depthWrite:!1}));e.renderOrder=3,a.add(e)}}return a.userData.material=i,r===`glass`&&(a.renderOrder=2),a}function Go(e,t){e.geometry=e.geometry.clone();let{position:n,uv:r,normal:i}=e.geometry.attributes,a=e.userData.inst.path.includes(`porch`)?1600:2600,o=.5+.15*t.x[0];for(let e=0;e<n.count;e++){let s=Math.abs(i.getX(e))>.9?n.getZ(e):n.getX(e);r.setXY(e,o+s/a,(t.o[1]+n.getY(e)+60)/a)}}function Ko(e,t,[n,r]){let{left:i,bottom:a,w:o,h:s}=jo(t,{width:n,height:r});e.geometry=e.geometry.clone();let{position:c,uv:l}=e.geometry.attributes;for(let e=0;e<l.count;e++)l.setXY(e,i+o*(.5+c.getX(e)/n),a+s*(.5+c.getY(e)/r))}function qo(e,t,n){let r=fn.degToRad(t.direction*t.max*n);for(let n of t.nodes){let t=e.get(n);t.quaternion.copy(t.userData.baseQ),t.rotateY(r)}}function Jo(e,t){let n=new Map,r=[],i=new Map;for(let t of e.nodes){let e=new Yt;e.name=t.id;let r=Fo(t.at);i.set(t.id,r.clone().invert()),(t.parent?i.get(t.parent).clone().multiply(r):r).decompose(e.position,e.quaternion,e.scale),e.userData={node:t,base:e.position.clone(),baseQ:e.quaternion.clone()},n.set(t.id,e),t.parent&&n.get(t.parent).add(e)}for(let i of e.instances){let a=Wo(i.part,e,t);if(a){if(a.userData.inst=i,a.material===t.cladding&&Go(a,i.at),a.material===t.artGlass){let t=Number(i.node.split(`-`)[1]);Ko(a,e.model.d(`building/room`).ROOM.windowWalls.indexOf(t),i.part.shape[0].box)}else if(a.material===t.doorArt||[`BD-121A`,`BD-121C`].includes(i.no)){let{ROOM:t}=e.model.d(`building/room`),{width:n,height:r}=e.model.d(`building/sauna`).ENTRY,{light:o}=t.door,s=i.no===`BD-124`,c=s?o.w:n,l=s?o.h:r,u=s?o.sill:t.doorGap;a.geometry=a.geometry.clone();let{position:d,uv:f}=a.geometry.attributes;for(let e=0;e<f.count;e++)f.setXY(e,.5+(d.getX(e)-n/2)/c,(d.getY(e)-u)/l)}Fo(i.local).decompose(a.position,a.quaternion,a.scale),n.get(i.node).add(a),r.push(a)}}return{root:n.get(e.nodes[0].id),groups:n,meshes:r}}function Yo({canvas:e,camera:t,meshes:n,clipped:r,onPick:i,enabled:a=()=>!0}){let o=new _e,s,c;e.addEventListener(`pointerdown`,e=>{s=a()&&e.isPrimary&&e.button===0?[e.clientX,e.clientY]:null}),e.addEventListener(`pointerup`,a=>{if(!s||!a.isPrimary||Math.hypot(a.clientX-s[0],a.clientY-s[1])>4){c=null;return}s=null;let l=e.getBoundingClientRect(),u=(a.clientX-l.left)/l.width,d=(a.clientY-l.top)/l.height;o.setFromCamera(new X(2*u-1,1-2*d),t);let f=o.intersectObjects(n.filter(e=>e.visible),!1),p=[...new Set(f.filter(e=>!r?.(e.point)).map(e=>e.object))];if(!p.length){c=null,i(null);return}let m=c?.first===p[0]&&Math.hypot(a.clientX-c.x,a.clientY-c.y)<6?(c.n+1)%p.length:0;c={first:p[0],x:a.clientX,y:a.clientY,n:m},i(p[m],a)})}var Xo=(e,t)=>-.014*Math.max(0,-t);function Zo(e,t,n){let r=new Yt,i=new g(new me(n,96).rotateX(-Math.PI/2),e),{position:a,uv:o}=i.geometry.attributes;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getZ(e);a.setY(e,Xo(t,n)),o.setXY(e,t,n)}i.geometry.computeVertexNormals(),i.receiveShadow=!0,i.position.y=-1,r.add(i);let s=new g(new Ne(2140,24e3).rotateX(-Math.PI/2),e),c=s.geometry.attributes.position;for(let e=0;e<c.count;e++)s.geometry.attributes.uv.setXY(e,c.getX(e),c.getZ(e)+16200);s.position.set(0,-1.5,16200),s.receiveShadow=!0,r.add(s);let l=e=>n+2600+460*Math.sin(7*e)+680*Math.cos(3*e)+18e3*Math.max(0,Math.cos(e))**6+3600*Math.max(0,Math.cos(e-3*tt))**14,u=new g(new me(28500,96).rotateX(-Math.PI/2),new z({map:e.map,color:7492668,roughness:1})),d=u.geometry.attributes.position;for(let e=1;e<d.count;e++){let t=Math.atan2(d.getX(e),d.getZ(e)),n=l(t),r=n*Math.sin(t),i=n*Math.cos(t);d.setXYZ(e,r,Xo(r,i),i)}for(let e=0;e<d.count;e++)u.geometry.attributes.uv.setXY(e,d.getX(e)*.82,d.getZ(e)*.82);u.geometry.computeVertexNormals(),u.position.y=-2,u.receiveShadow=!0,r.add(u);let f=487,p=()=>(f=Math.imul(16807,f)>>>0)/4294967296,m=()=>{let e=p()*Math.PI*2,t=n+75+p()*(l(e)-n-75);return[t*Math.sin(e),t*Math.cos(e)]},h=(e,t)=>Math.abs(e*Math.cos(3*tt)-t*Math.sin(3*tt)+720)<2150&&e*Math.sin(3*tt)+t*Math.cos(3*tt)>0,_=new H,v=new st(new We(1,0),t,1500);for(let e=0;e<v.count;e++){let[t,n]=m(),r=75+p()**2.5*(n>0?348:655);h(t,n)||n>0&&Math.abs(t)<960+r?e--:(_.scale.set(r,r*(.35+p()*.52),r*1.18),_.position.set(t,Xo(t,n)+7,n),_.rotation.set(p()*.5,p()*6,p()*.3),_.updateMatrix(),v.setMatrixAt(e,_.matrix),v.setColorAt(e,new B().setScalar(.48+p()*.48)))}v.receiveShadow=v.castShadow=!0,r.add(v);let y=[],b=[];for(let e=0;e<80;e++){let e=p()*Math.PI*2,t=24+p()*227,n=138+p()*267,r=Math.sin(e)*t,i=Math.cos(e)*t,a=1+p()*5,o=[1.44*r,n-t*.45,1.44*i],s=[r*.24,-2,i*.24],c=[r*.79,n*.74,i*.79],l=e=>[e[0]+a,e[1],e[2]+a];y.push(...s,...l(s),...c,...c,...l(s),...l(c),...c,...l(c),...o);let u=p()*.5+.45,d=[.035,.018,.008],f=[.28*u,.152*u,.055*u];b.push(...d,...d,...f,...f,...d,...f,...f,...f,.52*u,.329*u,.131*u)}let x=new xe;x.setAttribute(`position`,new Lt(y,3)),x.setAttribute(`color`,new Lt(b,3)),x.computeVertexNormals();let S=new st(x,new z({vertexColors:!0,side:2,roughness:1}),940);for(let e=0;e<S.count;e++){let[t,n]=m();h(t,n)||n>0&&Math.abs(t)<1200?e--:(_.position.set(t,Xo(t,n)-2,n),_.scale.setScalar(.24+p()**1.5*1.02),_.rotation.set(0,p()*6,0),_.updateMatrix(),S.setMatrixAt(e,_.matrix))}return S.receiveShadow=!0,r.add(S),r}var Qo=new URL(`gilding-uhyBgQyX.webp`,import.meta.url).href,$o=new URL(`slate-8hpxjeQM.webp`,import.meta.url).href,es=new URL(`horizon-DqhlFFnf.svg`,import.meta.url).href,ts=(...e)=>new Y(...e),ns=ts(0,1,0),rs=Math.tan(tt/2),is=(e,t)=>new z({color:e,metalness:.48,roughness:.52,...t}),as=(e,t)=>new z({map:To(Do(3,e,t)),roughness:.79}),os=e=>new be({color:e,toneMapped:!1});function ss(e){let t=new Map,n=new x,r=new Ne,i=new H,a=new b;function o(e,n,r,o,s,c,l,u,d){i.position.set(r,o,s),i.scale.set(c,l,u),d?i.quaternion.copy(d):i.quaternion.identity(),i.updateMatrix(),t.has(e)||t.set(e,new Map);let f=t.get(e);f.has(n)||f.set(n,[]),f.get(n).push(i.matrix.clone().premultiply(a))}return{face(e,t=0){a.makeRotationY(Math.PI/2-e*tt),a.setPosition(t*Math.cos(e*tt),0,t*Math.sin(e*tt))},box:(e,...t)=>o(n,e,...t),panel:(...e)=>o(r,...e,1),beam(e,t,r,i,a=i){let s=ts(...r).sub(ts(...t)),c=ts(...t).lerp(ts(...r),.5);o(n,e,...c.toArray(),i,s.length(),a,new L().setFromUnitVectors(ns,s.normalize()))},finish(){for(let[n,i]of t)for(let[t,a]of i){let i=new st(n,t,a.length);a.forEach((e,t)=>i.setMatrixAt(t,e)),i.castShadow=i.receiveShadow=n!==r,e.add(i)}}}}function cs(){let e=wo(2048,128);e.fillStyle=`#291c14`,e.fillRect(0,0,2048,128),e.lineWidth=4,e.strokeStyle=`#ce9a53`,e.strokeRect(-10,6,2068,116);for(let t=0;t<=16;t++){let n=t*128;e.beginPath(),e.ellipse(n,64,88,43,0,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(n-64,64),e.lineTo(n,13),e.lineTo(n+64,64),e.lineTo(n,115),e.closePath(),e.stroke(),e.beginPath(),e.arc(n,64,8,0,Math.PI*2),e.stroke()}return new z({map:To(e),emissive:2626307,roughness:.65,side:2})}function ls(e,t,n,r,i,a){t.box(i,n,r,47,110,450,98),t.box(i,n,r+215,147,38,38,245);let o=new Yt;o.position.set(n,r,232),e.add(o);function s(e,t,n,r,i){let a=new g(new N(e,t,n,6),i);a.position.y=r,o.add(a)}s(98,86,268,0,os(16767609)),s(24,137,94,181,i),s(139,139,16,136,a),s(112,36,67,-168,i),s(112,112,16,-132,a),s(30,9,68,-219,a);for(let e=0;e<6;e++){let a=e*Math.PI/3,o=(e,t)=>[n+Math.sin(a)*e,r+t,232+Math.cos(a)*e];t.beam(i,o(90,-132),o(102,132),14)}let c=new ze(16749362,1.13,1.45);c.position.z=84,o.add(c);let l=wo(128,128),u=l.createRadialGradient(64,64,0,64,64,64);u.addColorStop(0,`#fff7bfef`),u.addColorStop(.29,`#ffab2c80`),u.addColorStop(1,`#ff680000`),l.fillStyle=u,l.fillRect(0,0,128,128);let d=new Qt(new It({map:To(l),blending:2,depthWrite:!1,toneMapped:!1}));d.position.z=125,d.scale.set(610,680,1),o.add(d)}function us(e,t,n,r,i,a){let{ROOF:o}=e.d(`building/roof`),{JACKET:s}=i.d(`stove/flue`),c=s.capZ+a,l=s.od/2,{bronze:u,seam:d,gold:f,timber:p,star:m}=r,h=cs(),_=o.edge,v=o.low-12,y=2*o.fascia*rs;for(let e of _n){n.face(e);let r=e===o.entry.wall,i=r?o.entry.edge:_,a=r?o.entry.width/2/i:rs;for(let e=-3;e<=3;e++){let t=t=>[e/4*t*a,o.yTop(t)+14,t];n.beam(d,t(448),t(i),21,27)}n.face(e+.5);let s=e=>[0,o.yTop(e)+19,e/Math.cos(tt/2)];if(n.beam(u,s(395),s(_),54,46),r){n.face(e);let r=new Yt;r.rotation.y=Math.PI/2-e*tt,t.add(r);for(let e of[-1,1]){let t=[e*_*rs,o.yTop(_)+8,_],a=[e*o.entry.width/2,o.yTop(i)+8,i];n.beam(u,t,a,46,39);let s=[e*y/2,v,o.fascia+8],c=[a[0],o.entry.low-12,o.entry.fascia+8],l=new Ne,{position:d,uv:f}=l.attributes,p=ts(...s).distanceTo(ts(...c))/y;for(let e=0;e<d.count;e++){let[t,n,r]=f.getX(e)?c:s;d.setXYZ(e,t,n+(f.getY(e)-.5)*136,r),f.setX(e,f.getX(e)*p)}l.computeVertexNormals(),r.add(new g(l,h)),n.beam(u,[s[0],s[1]-79,s[2]],[c[0],c[1]-79,c[2]],26)}}else{n.face(e,o.fascia),n.box(p,0,v-7,-34,y,158,76),n.panel(h,0,v,7,y,144),n.box(u,0,v-86,-28,y,36,95),n.box(f,0,v-74,23,y,10,10);for(let e of[-y*.47,0,y*.47])n.box(u,e,v,14,169,179,26),n.panel(m,e,v,29,158,158)}}function b(e,n,r,i,a,o=48){let s=new g(new N(n,e,i-r,o,1,!0),a);s.position.y=(i+r)/2,s.castShadow=s.receiveShadow=!0,t.add(s)}let x=o.yTop(560);b(613,l+28,x-32,o.top+184,u,28),b(l+29,l+29,o.top+148,o.top+187,f),b(l+29,l+1,o.top+187,o.top+220,u);for(let e of[o.top+267,c-150,c-50])b(l+13,l+13,e-18,e+18,u),b(l+15,l+15,e-10,e+4,f);for(let e=c-960;e>o.top+400;e-=960)b(l+7,l+7,e,e+27,d);b(l+2,l+37,c-83,c-38,u),b(l+37,l+1,c-38,c,u)}function ds(e,t,n,r){let{ROOM:i}=e.d(`building/room`),{head:a}=e.d(`building/sauna`).ENTRY,{portal:o,out:s}=e.d(`building/porch`).PORCH,{entry:c}=e.d(`building/roof`).ROOF,{timber:l,dark:u,gold:d,bronze:f}=n,p=i.doorSill+i.doorH,m=ss(t),h=c.fascia-s,_=c.low-12,v=o.postZ+o.post/2,{entryDrop:y}=e.d(`building/gutters`).GUTTER,b=o.postZ-o.post/2-y.z-y.od/2;for(let e of[o.baseH+270,1650]){m.box(f,y.x,e,y.z+(y.od+b)/2,26,30,b);let n=new g(new N(y.od/2+4,y.od/2+4,25,32,!0),f);n.position.set(y.x,e,y.z),t.add(n)}let x=r(Qo);x.repeat.set(.185,.97),x.offset.set(.418,.015);let S=new z({map:x,roughness:.7,color:9659969,bumpMap:x,bumpScale:.008});m.box(u,0,_,h-26,o.width,150,61),m.panel(cs(),0,_,h+7,o.width,135),m.box(f,0,_+76,h,o.width+25,25,64),m.box(f,0,_-78,h,o.width,24,50),m.box(d,0,_-64,h+23,o.width,7,9);for(let e of[0,-o.width/2+55,o.width/2-55])m.panel(n.star,e,_,h+33,124,124);for(let e of[-1,1]){let n=e*o.postX,r=o.baseH;m.box(f,n,r+9,o.postZ,278,18,278),m.box(u,n,r+51,o.postZ,222,66,222),m.box(f,n,r+90,o.postZ,234,12,234),m.box(d,n,r+98,o.postZ,218,4,218),m.box(u,n,o.beamY-49,o.postZ,248,100,245),m.box(l,n,o.beamY-106,o.postZ,222,24,222),m.panel(S,n,o.beamY-426,v+2,118,587);for(let t of[-1,1]){let r=t===e?263:476,i=(e,i,a)=>{let s=e*Math.PI/28;return[n+t*(r-(r-60+i)*Math.cos(s)),o.beamY-474+(433+i)*Math.sin(s),a]};for(let e=0;e<14;e++)m.beam(u,i(e,0,o.postZ),i(e+1,0,o.postZ),94,128),m.beam(l,i(e,4,v-12),i(e+1,4,v-12),46,26),m.beam(f,i(e,35,v-11),i(e+1,35,v-11),11,25)}let a=e*(i.doorW/2+85);m.box(u,a,p/2,32,130,p,84),m.box(l,a+e*69,p/2,48,26,p,93),m.box(f,a-e*51,p/2,65,17,p,33),m.box(u,e*(i.doorW/2+10),p/2,6,20,p,12),m.box(u,e*(i.doorW/2+7),p/2,-i.wallDepth/2,14,p,i.wallDepth);let c=s*rs-i.doorW/2;m.box(f,e*(i.doorW+c)/2,i.stoneBase/2,-56,c,i.stoneBase,12),ls(t,m,e*793,1700,f,d)}m.box(u,0,(p+a.y)/2,6,i.doorW+40,a.y-p,12),m.box(l,0,a.y+a.h+15,45,a.w+60,30,90),m.box(u,0,a.y+6,38,a.w+18,18,76),m.finish()}function fs(e,t,n,r,i){let{PORCH:a}=e.d(`building/porch`),{ROOM:o}=e.d(`building/room`),{ROOF:s}=e.d(`building/roof`),{GUTTER:c}=e.d(`building/gutters`),{timber:l,dark:u,gold:d}=r,f=a.out,p=s.low-104,m=f/Math.cos(tt/2),h=o.winW,g=new Yt;g.rotation.y=Math.PI/2-o.doorWalls[0]*tt,g.translateZ(f),t.add(g),ds(e,g,r,i);for(let t of _n){if(n.face(t+.5,m),!c.outlets.includes(t)){let e=s.eaves-34;n.box(u,0,p-43,e/2,163,91,e),n.box(l,0,p-172,35,148,337,96);let t=(t,n)=>{let r=t*Math.PI/24;return[0,p-363+(260+n)*Math.sin(r),e-(e-70+n)*Math.cos(r)]};for(let e=0;e<12;e++)n.beam(l,t(e,0),t(e+1,0),133,84),n.beam(d,t(e,-43),t(e+1,-43),17,12)}n.face(t,f);let r=t===e.d(`building`).louvre.wall;function i(e,t,r,i,a,o){n.box(e,0,t,r,i,a,o)}if(i(u,2485,40,2*f*rs,175,105),i(l,2410,63,2*f*rs,50,117),i(d,2415,124,2*f*rs,12,10),o.doorWalls.includes(t))continue;for(let e of[-h/2,0,h/2])r&&e>0||(n.box(u,e,p-51,245,104,108,515),n.beam(l,[e,p-240,75],[e,p-84,391],84,82));let a=o.winSill+o.winH,g=o.winSill-o.winFrame.face-41;i(l,g,9,h+296,82,18),i(d,g,21,h+275,12,6),i(l,a+65,57,h+296,82,119),i(d,a+65,118,h+275,12,13);for(let e of[-1,1]){let t=e*(o.winFrame.w/2+o.winFrame.facing+24);n.box(u,t,(a+o.winSill)/2,49,48,o.winFrame.h,106),n.box(d,t,(a+o.winSill)/2,108,12,o.winFrame.h,14)}}}function ps(e){let t=new Ze().load(es,e);t.colorSpace=Pe,t.wrapS=we;let n=new g(new De(170,128,64),new be({map:t,side:1,depthWrite:!1,toneMapped:!1}));return n.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <clipping_planes_fragment>`,``)},n.renderOrder=-10,n}function ms(e,t,n,{stack:r,stackBase:i,apron:a}){let o=new Ze,s=new Map;function c(e){s.has(e)||s.set(e,o.loadAsync(e));let t=new bt;return s.get(e).then(e=>{t.source=e.source,t.needsUpdate=!0,n()}).catch(t=>console.warn(`Could not load exterior finish`,e,t)),t.colorSpace=Pe,t.anisotropy=8,t}let l={timber:as(`#704326`,`#391f13`),dark:as(`#492a19`,`#231712`),bronze:is(4008995),seam:is(2370098),gold:is(12880969,{emissive:3150592})},u=c($o);u.wrapS=u.wrapT=we,u.repeat.setScalar(1/2800);let d=new z({map:u,roughness:.78,bumpMap:u,bumpScale:.012}),f=is(4277840,{roughness:.44,metalness:.56}),p=new z({color:5786691,roughness:.95,side:2}),m={"BD-784":p,"BD-786":l.timber,"BD-787":l.dark,"BD-789":f,"BD-792":f,"BD-795":l.seam,"BD-771":l.seam,"BD-772":l.bronze,"BD-773":l.seam,"BD-775":l.bronze,"BD-794":l.dark,"BD-797":l.dark,"BD-121":l.dark,"BD-122A":l.gold,"BD-125":l.gold,"BD-126":l.dark,"BD-123":l.dark,"BD-161":p,"BD-162":p,"BD-163":p,"BD-782":d,"BD-783":d,"BD-131":l.dark,"BD-134":l.timber},h=new be({map:c(Zt),transparent:!0,depthWrite:!1,toneMapped:!1});for(let e of t){let t=e.userData,n=m[t.inst.no];n&&(t.material=n)}let g=new Yt,_=ss(g);l.star=h;let v=a&&Zo(d,new z({map:c($o),roughness:.86,flatShading:!0}),a);return us(e,g,_,l,r,i),fs(e,g,_,l,c),_.finish(),{facade:g,landscape:v}}var hs=new Y;function gs(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;hs.copy(t),hs[r]=0,hs.normalize();let l=.5*o/(o+s),u=1-hs.angleTo(e)/c;return Math.sign(hs[n])===1?u*l:s/(o+s)+l+l*(1-u)}var _s=class e extends x{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new Y,c=new Y,l=new Y(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new Y,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=gs(m,c,`z`,`y`,i,n),f[a+1]=1-gs(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-gs(m,c,`z`,`y`,i,n),f[a+1]=1-gs(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-gs(m,c,`x`,`z`,i,e),f[a+1]=gs(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-gs(m,c,`x`,`z`,i,e),f[a+1]=1-gs(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-gs(m,c,`x`,`y`,i,e),f[a+1]=1-gs(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=gs(m,c,`x`,`y`,i,e),f[a+1]=1-gs(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},vs=new URL(`schist-ZGyaFoQL.webp`,import.meta.url).href,ys=new URL(`seven-D65K5UHg.webp`,import.meta.url).href;function $(e,t,n,r,i,a=[],o=0){let s=e=>e.map(([e,t])=>new X(e,-t)),c=new ie(s(i));c.holes=a.map(e=>{let t=s(e);return new u(Ue.isClockWise(t)?t.reverse():t)});let l=new g(new $t(c,{depth:r-n-2*o,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelOffset:-o}),t);return l.rotation.x=-Math.PI/2,l.position.y=n+o,l.castShadow=l.receiveShadow=!0,e.add(l),l}function bs(e,t,n,r,i,a,o,s){let c=Xt.stone;t.block(e,t.concrete,n,r,i,a-2*c,o,s-2*c);for(let l of[-1,1])t.block(e,t.stone,n,r,i+l*(s-c)/2,a,o,c).name=`Schist veneer`,t.block(e,t.stone,n+l*(a-c)/2,r,i,c,o,s-2*c).name=`Schist veneer`}function xs(){let e=wo(512,512),t=e.createImageData(512,512),n=49,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let e=0;e<512;e++)for(let n=0;n<512;n++){let i=n*Math.PI/256,a=e*Math.PI/256,o=5*a+1.4*Math.sin(2*i+Math.sin(a))+.21*Math.sin(13*i-6*a),s=7*Math.sin(o)+3*Math.sin(4*o+Math.sin(5*i+2*a))+21*r()-(r()<.014?r()*74:0);t.data.set([204+s,195+s,173+s,255],(e*512+n)*4)}e.putImageData(t,0,0);let i=To(e);return i.wrapS=i.wrapT=F,i.repeat.setScalar(1/780),new z({map:i,bumpMap:i,bumpScale:.005,roughness:.71})}function Ss(e){let t=new Ze,n=new Map,r=(e,t)=>new z({color:e,roughness:.77,...t});function i(r){n.has(r)||n.set(r,t.loadAsync(r));let i=new bt;return n.get(r).then(t=>{i.source=t.source,i.needsUpdate=!0,e()}),i.colorSpace=Pe,i.anisotropy=8,i.wrapS=i.wrapT=F,i.repeat.set(.996,.992),i.offset.set(.002,.004),i}let a=(e,t,n)=>r(16777215,{map:To(Do(n,e,t))}),o=(e,t)=>{let n=i(e);return n.repeat.setScalar(1/t),r(16777215,{map:n,bumpMap:n,bumpScale:.009})},s={insulation:r(3753798,{roughness:.92}),stone:o(vs,2180),slate:o($o,2840),concrete:r(11117207,{roughness:.92}),fc:r(12891810,{roughness:.85}),wool:r(12168324,{roughness:1}),studSteel:r(10067875,{metalness:.63}),slat:a(`#bd844c`,`#90512d`,1),oak:a(`#b87c46`,`#784022`,6),walnut:a(`#723f24`,`#3e2319`,4),ash:a(`#e7bc7e`,`#b07c47`,5),iron:r(3157291,{metalness:.44}),brass:r(15642977,{metalness:.45,roughness:.46}),plaster:r(11967876),copper:r(11824195),steel:r(10267309,{metalness:.53}),limestone:xs(),bronze:r(11366724,{metalness:.64,roughness:.39}),teal:new fe({color:805968,roughness:.94,sheen:.7,sheenColor:6989981}),seafoam:r(7249042),ivory:r(15259836),green:r(2970964),linen:r(15916476),glow:new be({color:16768920,toneMapped:!1}),star:new be({map:i(Zt),transparent:!0,toneMapped:!1}),glass:new fe({transparent:!0,depthWrite:!1,opacity:.16,color:16766120,emissive:16749101,emissiveIntensity:.55,roughness:.18,side:2}),frieze:r(16777215,{map:i(ys)})},c=wo(512,256);for(let e=0;e<32;e++){let t=c.createLinearGradient(16*e,0,16*e+16,0);for(let[e,n]of[[0,`#a3b8af`],[.16,`#d3e4de`],[.45,`#f7fffc`],[.88,`#c4d9d2`],[1,`#9cb7af`]])t.addColorStop(e,n);c.fillStyle=t,c.fillRect(16*e,0,16,256)}let l=To(c);s.reeded=r(14872296,{map:l,bumpMap:l,bumpScale:.003,roughness:.39,transparent:!0,opacity:.95,emissive:14544895,emissiveMap:l});let u=wo(384,384);u.fillStyle=`#c7bfb0`,u.fillRect(0,0,384,384);let d=u.getImageData(0,0,384,384),f=167;for(let e=0;e<d.data.length;e+=4){let t=((f=Math.imul(f,1664525)+1013904223>>>0)/4294967296-.5)*22;for(let n=0;n<3;n++)d.data[e+n]+=t}u.putImageData(d,0,0);let p=To(u);p.wrapS=p.wrapT=F,p.repeat.setScalar(1/600),s.paving=r(16777215,{map:p,bumpMap:p,bumpScale:.15,roughness:.89}),s.ceiling=r(16116175);let m=new x,h=new Ne,_=(e,t,n,r,i,a)=>{let o=new g(t,n);return o.position.set(r,i,a),o.receiveShadow=!0,o.castShadow=(n===s.reeded||!n.transparent)&&t!==h,e.add(o),o};function v(e,t=0,n=0,r=0,i=0){let a=new Yt;return e.add(a),a.position.set(t,n,r),a.rotation.y=i,a}function y(e,t,n,r,i,a,o,c,l=0){if(t===s.stone||t===s.slate){let s=new x(a,o,c),{position:l,normal:u,uv:d}=s.attributes;for(let e=0;e<d.count;e++)d.setXY(e,Math.abs(u.getX(e))>.5?l.getZ(e)+i:l.getX(e)+n,Math.abs(u.getY(e))>.5?l.getZ(e)+i:l.getY(e)+r);return _(e,s,t,n,r,i)}if(l)return _(e,new _s(a,o,c,2,l),t,n,r,i);let u=_(e,m,t,n,r,i);return u.scale.set(a,o,c),u}function b(e,t,n,r,i,a,o,s=0){let c=_(e,h,t,n,r,i);return c.scale.set(a,o,1),c.rotation.y=s,c}function S(e,t,n,r,i,a){let o=wo(768,176);o.fillStyle=`#31201a`,o.fillRect(0,0,768,176),o.strokeStyle=`#d5a15e`,o.lineWidth=6,o.strokeRect(9,9,750,158),o.fillStyle=`#ffe0a4`,o.textAlign=`center`,o.font=`bold 83px Georgia, serif`,o.fillText(t,384,117,710),b(e,new be({map:To(o),toneMapped:!1}),n,r,i,a,a*176/768,i<0?Math.PI:0)}function C(e,t,n,r,i,a=i){let o=new Y(...r).sub(new Y(...n)),s=y(e,t,...new Y(...n).lerp(new Y(...r),.5).toArray(),i,o.length(),a);return s.quaternion.setFromUnitVectors(new Y(0,1,0),o.normalize()),s}function w(e,t,n,r,i,a,o,s=a,c=32){return _(e,new N(s,a,o,c),t,n,r,i)}function T(e,t,n,r){let{brass:i,iron:a,glow:o}=s,c=v(e,t,n,r);w(c,o,0,0,0,87,260,98,6);for(let e of[-1,1]){w(c,i,0,e*130,0,123,20,123,6);for(let t of[-1,1])y(c,a,e*87,0,t*50,14,260,14)}return w(c,a,0,182,0,149,94,22,6),w(c,a,0,-175,0,28,85,114,6),c}return{...s,block:y,panel:b,sign:S,drum:w,beam:C,group:v,lantern:T,mat:r}}function Cs(e,t){let{landing:n,entryDoor:r,drain:i,pad:a}=Rt,{width:o,offset:s,span:c}=i,{angle:l}=r,[u,d]=a.centre,f=t.group(e,u,0,d,l),p=i.level-i.depth;$(e,t.slate,-mn,i.level,n,[i.outline]),t.block(f,t.slate,0,i.level/2-12,s/2,a.width,24,s).rotation.x=Math.atan(-i.level/s),t.block(f,t.iron,0,p+(i.depth-16)/2,s+c/2,o,i.depth-16,c);let m=Math.ceil(o/25);for(let e=0;e<m;e++)t.block(f,t.steel,o*((e+.5)/m-.5),i.level-8,s+c/2,13,16,c)}function ws(e,t){let{width:n,going:r,turn:i,angle:a,depth:o,middle:s}=Rt;Cs(e,t);for(let i of Rt.runs){let a=t.group(e,i.origin[0],0,i.origin[1],Math.atan2(-i.dir[1],i.dir[0]));for(let{along:e,top:o}of i.treads){for(let i of[-1,1])t.block(a,t.oak,e+i*r/4,o-27,0,r/2-7,54,n,4);t.block(a,t.brass,e-r/2+12,o-4,0,14,9,n-36),t.block(a,t.iron,e,o-75,0,90,42,n)}for(let e of[65-n/2,n/2-65])t.beam(a,t.iron,[0,i.base-45,e],[i.length,i.base+i.climb-45,e],100,194)}let c=t.group(e);c.name=`Intermediate landing`,$(c,t.iron,s.level-188,s.level-50,s.outline);for(let e of s.boards)$(c,t.oak,s.level-50,s.level,e);$(e,t.iron,Rt.level-188,Rt.level-50,i);let l=t.group(e,i[0][0],0,i[0][1],a);l.name=`Sauna landing`;for(let e=0;e<10;e++)t.block(l,t.oak,n/2,Rt.level-25,(e+.5)*o/10,n,50,o/10-6,4);let u=mn+100;function d(e,n,r,i){t.block(e,t.iron,n,(i-188)/2,r,96,i-188,96),bs(e,t,n,(200-u)/2,r,206,200+u,206),t.block(e,t.brass,n,210,r,112,24,112)}for(let e of[115,n-115])for(let t of[120,o-120])d(l,e,t,Rt.level);for(let[e,t]of s.supports)d(c,e,t,s.level);let f=new Set;for(let{from:n,to:r,height:i,length:a}of Rt.rail){let o=i(0),s=i(a),c=(e,t)=>[n[0]+e*(r[0]-n[0]),t,n[1]+e*(r[1]-n[1])];t.beam(e,t.brass,c(0,o),c(1,s),36,36),t.beam(e,t.iron,c(0,o-G.height+10),c(1,s-G.height+10),36,45);for(let{at:n,post:r}of ft(a)){let[o,s,l]=c(n/a,i(n)),u=r?G.post:G.wire,d=[o,s,l].map(Math.round).join();f.has(d)||(f.add(d),t.block(e,t.iron,o,s-G.height/2,l,u,G.height,u))}}}function Ts(e,t,n){let{x:r,z:i,wall:a,jamb:o,head:s,sill:c,hinge:l,leaf:u,left:d,right:f}=Rt.entryDoor,p=n.group(e,r,0,i,Rt.entryDoor.angle),m=n.group(t,r,0,i,Rt.entryDoor.angle);p.name=`Stair exit`;let h=f-d,g=s-70;for(let e of[-1,1]){let t=e*(h/2-o);n.block(p,n.walnut,t+e*o/2,g/2,-a/2,o,g,a+20),n.block(p,n.iron,t-e*9,g/2,-82,18,g,20),n.block(p,n.green,t-e*9,g/2,-70,18,g,4).name=`Jamb compression seal`}n.block(m,n.walnut,0,(s+g)/2,-a/2,h,s-g,a+20),n.block(m,n.iron,0,g-9,-82,h-2*o,18,20),n.block(m,n.green,0,g-9,-70,h-2*o,18,4).name=`Head compression seal`,n.block(m,n.brass,0,s-3,26,h+22,9,74).rotation.x=.12,n.block(p,n.steel,0,c/2-15,-a/2,h-2*o,c+30,a+12).name=`Raised sill`,n.block(p,n.iron,0,c+2,-30,u,5,15),n.block(p,n.steel,0,c-9,26,h-2*o,6,54).rotation.x=.22;let _=n.group(p,l[0],0,l[1]),v=n.group(_,-u/2,0,-l[1]-34),y=c+5,b=g-4;n.block(v,n.walnut,0,(b+y)/2,0,u,b-y,68,3);for(let e of[260,1070,1850])n.drum(_,n.brass,0,e,0,11,128);for(let e of[-1,1]){let t=e*68/2;n.block(v,n.green,0,1080,t,u-178,1740,8,3);for(let r=-3;r<=3;r++)n.block(v,n.iron,r*106,1080,t+e*5,5,1734,3);n.block(v,n.iron,0,118,t,u-32,130,8,4);let r=114-u/2;n.block(v,n.iron,r,1e3,t+e*10,52,182,20,7),n.block(v,n.brass,r,1035,t+e*36,22,22,62,6),n.block(v,n.brass,r+56,1035,t+e*68,138,24,25,9),n.sign(v,e<0?`STAIR`:`CHANGING`,0,1700,t+e*9,494)}return n.block(v,n.brass,0,y+19,49,u-10,10,37).rotation.x=.28,e=>{_.rotation.y=e*Math.PI/2}}var Es=m-45,[Ds,Os]=Rt.pad.lamp,ks=[Ds,Es-18,Os];function As(e,t){let n={T:[[[0,1],[1,1]],[[.5,1],[.5,0]]],H:[[[0,1],[0,0]],[[0,.5],[1,.5]],[[1,1],[1,0]]],E:[[[1,1],[0,1],[0,0],[1,0]],[[0,.5],[.83,.5]]],S:[[[1,1],[.14,1],[0,.88],[0,.62],[.14,.5],[.86,.5],[1,.38],[1,.12],[.86,0],[0,0]]],P:[[[0,0],[0,1],[.84,1],[1,.87],[1,.6],[.84,.47],[0,.47]]]},r=t.group(e);r.name=`THE SEPT`,[...`THE SEPT`].forEach((e,i)=>{let a=([e,t])=>[(i-3.5)*194+(e-.5)*100,(t-.5)*168,10];for(let i of n[e]??[])for(let e=1;e<i.length;e++)t.beam(r,t.brass,a(i[e-1]),a(i[e]),16,16)})}function js(t,n){let{eave:r,outline:i,overhang:a}=S,o=n.mat(2633008,{metalness:.42,roughness:.52}),{span:s,projection:c}=r;n.block(t,n.oak,gt.entryX,m-92.5,e.apothem+a/2,s-70,95,a);let l=.17,u=a+12,d=(c-u-35)/Math.cos(l),f=n.group(t,gt.entryX,m+12,e.apothem+u);f.rotation.x=l,n.block(f,o,0,0,d/2,s,127,d),n.block(f,n.oak,0,-81,(d-40)/2,s-70,43,d-40);for(let e=-5;e<=5;e++)n.block(f,n.iron,e*293,70,d/2,14,30,d-10);n.block(f,n.walnut,0,-89,d,s-70,220,69),n.block(f,n.brass,0,-184,d+38,s-60,11,12),As(n.group(f,0,-64,d+52),n);let p=An(i,2),h=An(i,-25);$(t,o,Es,$e.membraneLow-$e.membrane,h,[p]),$(t,n.brass,Es-10,Es,h,[p])}function Ms(t,n){$(t,n.ceiling,Es,Es+20,S.outline,[e.outline]).name=`Wraparound terrace soffit`,n.drum(t,n.brass,Ds,Es-6,Os,93,12),n.drum(t,n.glow,Ds,Es-15,Os,75,6),js(t,n)}function Ns(e,t,n,r){let{gutter:i,foot:a,head:o,length:s}=V,c=t.group(e);c.name=`Shallow infinity gutter`;let l={...t,glass:n,water:r};for(let{key:e,outline:t,holes:n}of i.slices){let{x1:r,y0:i,y1:o,w:u}=kn(t),d=$(c,l[e],i,o,Pn(s,u,[a,-r]),n);d.name=e===`glass`?`Level glass crest`:`Infinity gutter · `+e,d.castShadow=e!==`glass`&&e!==`water`}let{at:u,radius:d}=i.outlet;$(c,t.steel,i.bed-4,i.bed,Dn(32,2*(d+8),u),[Dn(32,2*d,u)]).name=`Gutter outlet collar`;for(let e of[-1,1]){let n=e<0?a:o,r=t.panel(c,t.steel,n,(i.bottom+V.lip.base)/2,i.face+V.wall/2,V.wall,V.lip.base-i.bottom,-e*Math.PI/2);r.position.x-=e*.5,r.name=`Gutter end flashing`}let f=s/i.grates,p=f-4,m=i.face+i.glass+i.clear/2;for(let e=0;e<i.grates;e++){let n=t.group(c,a+(e+.5)*f,i.rim-i.grateHeight/2,m);n.name=`Removable inlet grate `+(e+1);for(let e of[-1,1]){t.block(n,t.steel,e*(p/2-6),0,0,12,i.grateHeight,i.clear-2);for(let r of[-1,1])t.drum(n,t.iron,e*(p/2-6),i.grateHeight/2,r*32,3,2)}for(let e=-5;e<=5;e++)t.block(n,t.steel,0,0,e*11,p-24,i.grateHeight,5)}}function Ps(t,n,r){let{group:i,drum:a,block:o,steel:s,iron:c,brass:l}=n,{run:u,depth:d,height:f,width:p,base:m,bottom:h,top:g,roof:_,skin:v,wall:y,insulation:b,drain:x,pickup:S,waste:C}=J,w=i(t,J.centre[0],0,J.centre[1],J.angle),T=i(w);w.name=`Insulated surge tank`,T.name=`Front wall and lift-off lids`;let E=p/2,D=d/2+y,O=(h+g)/2,k=n.mat(14915641),A=n.mat(9743017,{metalness:.25,roughness:.38});o(w,n.slate,0,15,0,p+50,120,2*D+50);for(let e of[-E+92,0,E-92])o(w,c,e,(m+75)/2,0,130,m-75,2*D-80,5);let j=i(w),M=i(w),N=J.reserve.u-J.along;j.rotation.z=-Math.PI/2,M.rotation.x=Math.PI/2;let{inletY:ee,inletZ:P}=x;for(let[e,t,n]of[[A,0,v],[k,v,v+b],[c,y-v,y]]){$(w,e,h-n,h-t,Fn([0,0],p,2*D),[Dn(32,2*C.radius,[C.x,C.z])]),$(j,e,-u/2-n,-u/2-t,Pn(f,2*D,[-g,-D]),[Dn(32,2*(x.radius+4),[-ee-3,P])]),$(M,e,-d/2-n,-d/2-t,Pn(u,f,[-u/2,-g]),[Dn(32,2*(S.radius+V.thermal.lagging),[N,-J.reserve.y])]),o(w,e,u/2+(t+n)/2,O,0,n-t,f,2*D),o(T,e,0,O,d/2+(t+n)/2,u,f,n-t);for(let r of[-1,1])o(T,e,0,g+(t+n)/2,r*D/2,p,n-t,D-2)}for(let e of[-1,1]){o(T,c,e*(E+2),m+y/2,0,4,y,2*D),o(T,c,0,m+y/2,e*(D+2),p,y,4);for(let t of[-1,1])o(T,c,t*(E-y/2),O,e*(D+2),y,f,4)}for(let e of[-1,1]){let t=e*D/2;for(let n of[-1,1]){o(T,c,n*(E+2),g+y/2,t,4,y,D-2),o(T,c,0,g+y/2,t+n*D/2,p,y,2);let r=n*u*.32;for(let e of[-1,1])a(T,l,r+e*73,_+19,t,8,38);a(T,l,r,_+38,t,8,162).rotation.z=Math.PI/2,o(T,s,r,g,e*(D+7),47,77,14,4),o(T,c,r,g-12,e*(D+17),24,46,10,3)}}for(let e=-9;e<=9;e++)o(T,n.slat,e*70,O-24,D+12,59,f-60,24,3);for(let e of[h,g-51])o(T,c,0,e,D+12,p,30,26);n.sign(T,`SURGE   /   `+J.litres.toLocaleString(`en`)+` L`,0,O,D+26,480);let te=n.mat(1280405,{transparent:!0,opacity:.6,depthWrite:!1,roughness:.16});o(w,te,0,(J.level+h)/2,0,u-1,J.level-h,d-1).castShadow=!1;let F=i(w,-u/2+120,0,-d/2+3);o(F,c,0,O,0,45,f-66,5);for(let e=1;e<f/50;e++)o(F,n.linen,-6,h+e*50,4,e%2?15:28,4,3);for(let e of[J.level,J.high])o(F,l,0,e,5,62,11,4);r(t,n,x.path,V.gutter.outlet.radius,`Gravity drop from infinity gutter`);let ne=V.gutter.outlet.at[0]-J.along;for(let e of[1410,2410])a(w,s,ne,e,P,x.radius+4,25);let re=[-ee-3,P],ie=[-ee,P];for(let e of[-E-6,-u/2+6])$(j,s,e-6,e+6,Dn(32,124,re),[Dn(32,2*x.radius,re)]);$(j,s,-u/2+34,-u/2+40,Dn(32,90,ie),[Dn(32,2*V.gutter.outlet.radius,ie)]),r(t,n,S.path,S.radius,`Surge tank to filtration pump`);let I=[N,-J.reserve.y];$(M,n.insulation,-J.mid-e.wall,-J.mid,Fn(I,J.reserve.width,J.reserve.height),[Dn(32,2*(S.radius+V.thermal.lagging),I)]).name=`Draw-off wall sleeve`;let ae=i(w,N,J.reserve.y,-d/2);ae.name=`Screened tank draw-off`,a(ae,s,0,0,6,72,12).rotation.x=Math.PI/2,a(ae,c,0,0,13,60,4).rotation.x=Math.PI/2;for(let e=-4;e<=4;e++)o(ae,s,0,e*12,16,116-10*Math.abs(e),5,5);let L=i(w,C.x,C.y,C.z);L.name=`Low-point cleaning drain`,a(L,s,0,(h-C.y)/2,0,C.radius,h-C.y),a(L,c,0,h-C.y+1,0,35,3);let R=D-C.z+45;return a(L,s,0,0,R/2,C.radius,R).rotation.x=Math.PI/2,a(L,l,0,0,R-60,37,86).rotation.x=Math.PI/2,a(L,c,0,0,R,30,25).rotation.x=Math.PI/2,o(L,n.green,48,43,R-60,130,17,32,4),T}function Fs(e,t,n,r){let i=new Re,a=n.map(e=>new Y(...e)),o=a[0];for(let e=1;e<a.length-1;e++){let t=a[e-1],n=a[e],s=a[e+1],c=Math.min(2*r,n.distanceTo(t)*.45,n.distanceTo(s)*.45),l=n.clone().lerp(t,c/n.distanceTo(t)),u=n.clone().lerp(s,c/n.distanceTo(s));i.add(new ht(o,l)),i.add(new O(l,n,u)),o=u}i.add(new ht(o,a.at(-1)));let s=new g(new Jt(i,n.length*16,r,12),t);return s.castShadow=!0,e.add(s),s}function Is(e,t,n,r,i){let a=t.group(e);a.name=i;let o=V.thermal.lagging,s=Fs(a,t.insulation,n,r+o);s.name=`Vapour-sealed closed-cell insulation · `+o+` mm`;let c=new g(new Jt(s.geometry.parameters.path,n.length*16,r,12),t.steel);c.name=`Insulated water pipe`,a.add(c)}function Ls(e,t){let{block:n,group:r,drum:a,brass:o,steel:s,green:c,iron:l}=t,{x:u,z:d,pump:[f,p,m]}=Ft.cupboard,h=t.insulation,g=r(e,f,p,m);g.name=`Plunge filtration pump`,n(g,l,145,-145,0,448,42,300,8);for(let e of[0,305]){n(g,s,e,-110,0,65,44,220);let t=i.pumpPad;for(let r of[-1,1])n(g,h,e,-166-t/2,r*92,72,t,72,4).name=`Pump isolation mount`}for(let[e,t,n,r]of[[0,135,109,c],[-61,104,18,o],[75,78,45,s],[218,104,242,c],[356,102,40,l]])a(g,r,e,0,0,t,n).rotation.z=Math.PI/2;for(let e=0;e<14;e++){let t=r(g,213);t.rotation.x=e*Math.PI/7,n(t,c,0,106,0,214,17,10)}n(g,l,250,115,0,127,62,127,6);let _=r(e,-265,0,470);_.name=`Plunge filter`,a(_,l,0,152,0,174,68),a(_,s,0,468,0,158,568),a(_,s,0,785,0,158,66,103);for(let e of[235,703])a(_,o,0,e,0,165,33);a(_,l,0,832,0,100,34),n(_,c,0,481,157,199,90,12),t.sign(_,`FILTER`,0,481,165,185);let v=r(e,160,1030,405);v.name=`Reversible pool heat exchanger`,n(v,l,0,-22,-20,760,44,710);for(let e of[-230,230])t.beam(v,l,[e,-280,-374],[e,-60,132],44);n(v,s,0,405,0,710,810,610,19),n(v,c,0,415,308,657,757,15,7),t.sign(v,`HEAT / COOL`,0,612,317,550);for(let e of[-140,140]){a(v,l,e,416,330,91,32).rotation.x=Math.PI/2,a(v,t.linen,e,416,348,76,6).rotation.x=Math.PI/2;for(let t=-4;t<=4;t++){let r=t*.51;n(v,l,e+59*Math.sin(r),416+59*Math.cos(r),352,5,13,2).rotation.z=-r}n(v,t.copper,e-10,436,355,7,58,4).rotation.z=.47,a(v,l,e,416,360,10,7).rotation.x=Math.PI/2}let y=V.heatPump.presets.map(({c:e,label:n})=>{let i=r(v,0,182,319);return t.sign(i,n.toUpperCase()+`  ·  `+e+`°C`,0,0,1,432),{c:e,display:i}}),[b]=J.pickup.entry;for(let t of[106,322])a(e,o,b,p,t,45,16).rotation.x=Math.PI/2;a(e,o,b,p,207,49,104).rotation.x=Math.PI/2,a(e,o,b,p+63,207,16,52),n(e,c,b,p+92,250,33,23,142,6).name=`Surge tank isolation valve`;let[x]=xn,{u:S,v:C}=x,w=([e,t],n=x.y)=>[e-u,n,t-d];Is(e,t,[[-195,1600,C],[S,1600,C],w(x.joint),w(x.turn),w(x.turn,x.port)],x.tailRadius,`Pool supply to pool returns`);let T=a(e,o,-262,1600,C,46,78);T.name=`Pool supply check valve`,T.rotation.z=Math.PI/2;let E=1750;a(e,o,S,E,C,54,136);for(let t of[-100,100])a(e,s,S,E+t,C,48,35);a(e,o,S,E,C+67,19,60).rotation.x=Math.PI/2,n(e,c,S,1801,C+104,33,163,24,6).name=`Pool supply isolation valve`,Is(e,t,[[f,p+105,m],[f,630,m],[-120,630,470]],22,`Pump to filter`),Is(e,t,[[-265,650,330],[-265,650,196],[-265,1250,196],[-195,1250,196]],20,`Filter to exchanger`);for(let t of[505,568])a(e,o,f,t,m,47,22);return e=>y.forEach(({c:t,display:n})=>n.visible=t===e)}function Rs(e,t){let{block:n,group:r,brass:i,iron:a,steel:o,green:s}=t,{x:c,z:l,width:u,depth:d,height:f}=Ft.cupboard,p=r(e,c,0,l),m=u/2;p.name=`Plunge equipment cupboard`;let h=r(p);h.rotation.x=Math.PI/2;let[g,_]=J.pickup.entry;$(h,a,0,30,Fn([0,-f/2],u,f),[Dn(32,2*(J.pickup.radius+V.thermal.lagging+8),[g,-_])]);let[v]=xn;$(p,a,f-38,f,Fn([0,d/2],u,d),[Dn(32,2*(v.radius+8),[v.u,v.v])]);let y=d-118;$(p,a,0,96,Fn([0,d/2],u,d),[Fn([0,y],490,70)]),$(p,o,96,118,Fn([0,d/2],u-68,d-74),[Fn([0,y],490,70)]),n(p,o,0,125,d-49,u-68,14,22);for(let e=-9;e<=9;e++)n(p,o,e*25,118,y,10,4,74);n(p,a,0,f-87,d-35,u,112,70),t.sign(p,`POOL PLANT`,0,f-87,d+2,450);let b=[];for(let e of[-1,1]){n(p,a,e*(m-17),f/2,d/2,34,f,d);let t=r(p,e*(m-36),0,d);b.push(t);let o=-e*(m-36)/2;n(t,s,o,980,-15,m-44,1690,30,5),e<0&&n(t,a,2*o,980,-34,32,1680,8);for(let e of[195,1770])n(t,i,o,e,3,m-82,9,6);for(let e of[1010,1250])n(t,i,o*1.75,e,17,18,18,34);n(t,i,o*1.75,1130,39,19,275,17,6);for(let e=0;e<6;e++)n(t,a,o,302+e*32,3,m-194,14,6)}let x=Ls(p,t);return x(V.displayC),{doors:e=>b.forEach((t,n)=>t.rotation.y=e?(n?1:-1)*Math.PI/2:0),setTarget:x}}function zs(t,n){let{face:r,lines:i,reserve:a}=tn,[o,s]=bn(r,0,e.apothem),c=n.group(t,o,0,s,r*tt);c.name=`Refrigerant lines`;let l=n.group(c,a.u,a.y,0);l.rotation.x=Math.PI/2,$(l,n.iron,-e.wall,0,Fn([0,0],a.width,a.height),i.map(({sleeve:e,radius:t})=>Dn(24,t*2,[e-a.u,0]))).name=`Paired pipe insert`;for(let[e,{path:t,radius:r}]of i.entries())Fs(c,e?n.iron:n.copper,t.slice(0,-1),r),Fs(c,n.steel,t.slice(-2),r).name=`Compressor vibration eliminator`}function Bs(e,t){let{face:n,along:r,out:a,width:o,depth:s,height:c,base:l,screen:u}=tn,{block:d,group:f,drum:p,iron:m,steel:h,slat:_}=t,[v,y]=bn(n,r,a),b=f(e,v,0,y,n*tt);b.name=`Reversible split heat pump`,d(b,t.slate,0,20,0,o+200,125,s+200);let x=i.condenserPad,S=l-x,C=82.5;for(let e of[-315,315]){d(b,m,e,(S+C)/2,0,90,S-C,s);for(let n of[-1,1])d(b,t.green,e,l-x/2,n*(s/2-125),88,x,108,4).name=`Heat pump isolation mount`}d(b,m,0,l+c/2,0,o-36,c-50,s-36,16);for(let e of[l+28,l+c-28])d(b,h,0,e,0,o,56,s,12);for(let e=0;e<4;e++){let t=f(b,0,l,0,e*Math.PI/2),n=e%2?s:o,r=e%2?o:s;d(t,h,n/2-27,c/2,r/2-18,54,c-95,36);let i=Math.floor((n-84)/64);for(let e=0;e<i;e++)d(t,h,(e-(i-1)/2)*64,c/2,r/2-14,8,c-110,10);for(let e=1;e<=10;e++)d(t,h,0,30+e*(c-60)/11,r/2-9,n-84,10,9)}for(let e of tn.fans){let t=f(b,0,l+c,e),n=tn.fanRadius;p(t,m,0,3,0,n,12);for(let e=0;e<5;e++){let n=f(t,0,0,0,e*2*Math.PI/5);d(n,h,0,15,210,127,10,275,5).rotation.y=.22}p(t,h,0,18,0,82,25);for(let e=130;e<n;e+=60){let n=new g(new Bt(e,5,6,56),h);n.rotation.x=Math.PI/2,n.position.y=30,t.add(n)}for(let e=0;e<4;e++)d(t,m,0,tn.fanGuard-6,0,2*n,12,12).rotation.y=e*Math.PI/4}let w=f(b);w.name=`Open-top heat pump screen`;let{post:T,height:E}=u,D=(u.width-T)/2,O=u.back-a+T/2,k=u.front-a-T/2;function A(e,t){for(let n of[166,E-93])d(e,m,0,n,-21,t,51,42);let n=Math.floor(t/92);for(let r=0;r<n;r++)d(e,_,((r+.5)/n-.5)*t,(E+70)/2,14,44,E-135,28,4)}for(let e of[-1,1]){for(let n of[O,k])d(w,t.walnut,e*D,E/2,n,T,E,T),d(w,t.brass,e*D,E-10,n,T+6,20,T+6),d(w,m,e*D,65,n,T+7,130,T+7);A(f(w,e*D,0,(O+k)/2,e*Math.PI/2),k-O-T)}let j=f(w,0,0,k);return j.name=`Removable front screen`,A(j,2*D-T),j}function Vs(e,t){let{doors:n,setTarget:r}=Rs(e,t),i=Bs(e,t);return zs(e,t),{doors:n,setTarget:r,screen:i,surgeFront:Ps(e,t,Is)}}function Hs(e){let t=0;return{press(n){n>=t&&(t=n+e*1e3)},remaining(n){return Math.min(e,Math.max(0,(t-n)/1e3))}}}function Us(e,t,{height:n,seconds:r,mechanism:i,operation:a}){let o=t.group(e,0,n,0);o.name=`Cold water · `+i+` valve · `+a;let s=(e,n,r,i,a,o=i)=>{t.drum(e,n,0,0,r,i,a,o,64).rotation.x=Math.PI/2};s(o,t.brass,6,54,12,50),s(o,t.brass,75,38,130),s(o,t.brass,142,46,12,43),s(o,t.iron,149,39,2),s(o,t.brass,151,37,2),s(o,t.iron,152,33,2);let c=t.group(o,0,0,153);s(c,t.brass,2,31,16,30),s(c,t.brass,11,30,2,28);let l=wo(512,512);l.fillStyle=`#123840`,l.fillRect(0,0,512,512),l.fillStyle=`#fff0c9`,l.beginPath(),l.moveTo(256,58),l.bezierCurveTo(238,100,174,162,174,210),l.arc(256,210,82,Math.PI,0,!0),l.bezierCurveTo(338,162,274,100,256,58),l.fill(),l.textAlign=`center`,l.font=`bold 106px sans-serif`,l.fillText(r+` s`,256,411);let u=new g(new me(25,64),t.mat(16777215,{map:To(l),roughness:.5}));u.position.z=12.2,c.add(u);let d=new be({transparent:!0,depthWrite:!1,colorWrite:!1});return{hit:t.block(o,d,0,0,150,165,165,44),set(e){c.position.z=153-6*e}}}function Ws(e,t,{height:n,length:r,diameter:i,litresPerMinute:a},o){let s=t.group(e,0,n,o),c=i/2;s.name=a+` L/min flow restrictor`,t.drum(s,t.brass,0,0,0,c-2,r);for(let e of[-1,1])t.drum(s,t.brass,0,e*(r/2-5),0,c,10,c,6),t.drum(s,t.iron,0,e*(r/2-11),0,c-1,2);let l=wo(1024,224);l.fillStyle=`#123840`,l.fillRect(0,0,1024,224),l.fillStyle=`#fff0c9`,l.textAlign=`center`,l.font=`bold 118px sans-serif`,l.fillText(a,512,115),l.font=`bold 68px sans-serif`,l.fillText(`L/min`,512,194);let u=new g(new N(c-1,c-1,r-28,64,1,!0),t.mat(16777215,{map:To(l),roughness:.5}));u.rotation.y=Math.PI,s.add(u)}function Gs(e,t,{height:n,reach:r,radius:i}){let a=[];for(let e=1;e<=4;e++){let t=(i-18)*e/4;for(let n=0;n<6*e;n++){let r=(n+e*.37)*Math.PI/(3*e);a.push([t*Math.cos(r),t*Math.sin(r)])}}let o=n-7,s=new st(new N(2.8,3.8,4,8),t.steel,a.length);a.forEach(([e,t],n)=>s.setMatrixAt(n,new b().makeTranslation(e,o+1,t+r))),e.add(s);let c=new xe,l=new _(new Float32Array(a.length*18*6),3);c.setAttribute(`position`,l);let u=new Xe(c,new vt({color:11921407,transparent:!0,opacity:.58,depthWrite:!1,toneMapped:!1}));u.name=`Cold rain`,u.position.set(0,o,r),u.visible=!1,e.add(u);function d(e,t,n,r){let i=Math.min(o,1150*r+4905*r*r),a=1+2.45*r;l.setXYZ(e,t*a,-i,n*a)}return function(e,t){if(u.visible=e,!e)return;let n=0;for(let e=0;e<a.length;e++){let[r,i]=a[e],o=(t*1.8+e*.618)%1;for(let t=0;t<18;t++){let a=(t/18+o)%1*.56;d(n++,r,i,a),d(n++,r,i,a+.011+e%5*.002)}}l.needsUpdate=!0}}function Ks(e,t,n,r){let i=new Et(n.map(e=>new Y(...e))),a=new g(new Jt(i,32,r,12),t);a.castShadow=!0,e.add(a)}function qs(e,t,n,r,i,a,o){let{block:s}=t;$(e,t.mat(2642513,{roughness:.34}),0,a,r);let c=t.mat(9016717),l=Math.round(i/125),u=Math.round(a/290);for(let e=1;e<l;e++)s(n,c,i*(e/l-.5),a/2,o+1,3,a,2);for(let e=1;e<u;e++)s(n,c,0,e*a/u,o+1,i,3,2);s(n,t.brass,0,a,o/2,i,15,o+4)}function Js(e,t,n){let{opening:{width:r,mid:i},back:a,front:o,curtainSide:s,outline:c,tile:l,boards:u,drain:d,seat:f}=n,{block:p,drum:m,group:h,brass:g}=t,_=h(e);_.name=`Changing room shower`;let[v,y]=a.point(a.length/2),b=h(_,v,0,y,a.angle);b.name=`Tiled shower wall`;let{sill:x}=n.window;qs(_,t,b,l,a.length-36,x-15,30),p(b,t.slate,i-v,x-9,31,r-10,18,90),Xs(h(b,n.side*a.length/2,0,n.head[1]-y,-n.side*Math.PI/2),t,62,390,149);let S=h(_);S.name=`Slatted mat and drain`,$(S,t.slate,0,30,c);for(let e of u)$(S,t.oak,30,62,e,[],3);$(S,t.iron,30,37,d);for(let e of n.grating)$(S,t.steel,37,41,e);if(f){let[e,n]=f[0],r=f[1][0]-e,i=f[2][1]-n,a=h(_,e,0,n);a.name=`Shower seat`;for(let e of[62,i-62])p(a,t.walnut,r/2,452,e,r,50,54),p(a,t.walnut,42,245,e,54,364,54),p(a,t.walnut,r-42,245,e,54,364,54);for(let e=0;e<5;e++)p(a,t.oak,r*(e+.5)/5,495,i/2,r/5-7,36,i,5)}let C=h(_,-s*(r/2-225)+i,0,o-32);p(C,t.reeded,0,1068,0,450,1980,22).name=`Fixed shower screen`;for(let e of[-1,1])p(C,t.brass,e*217,1068,0,16,1988,32);let w=h(_,i,0,o-164);w.name=`Privacy curtain`,m(w,g,0,2070,0,14,r).rotation.z=Math.PI/2;for(let e=0;e<16;e++){let n=s*(r/2-34-48*e);p(w,t.linen,n,1058,e%2*45,60,1930,90,25),m(w,g,n,2044,0,6,64)}}function Ys(e,t,n,r){let{x:i,z:a,angle:o,reach:s,height:c,valve:l,radius:u,post:d,restrictor:f,riserOffset:p,stays:m}=n,{group:h,drum:g,block:_,brass:v,iron:y}=t,b=h(e,i,In(r,i,a).level,a,o);b.name=`Cold rain shower`;let{width:x,depth:S,height:C}=d;_(b,t.walnut,0,C/2,-S/2,x,C,S,5).name=`Shower post`,_(b,y,0,69,-S/2,x+8,138,S+8,3),_(b,v,0,C,-S/2,x+6,10,S+6,2);let w=Us(b,t,l),T=f.height-f.length/2,E=T+f.length;g(b,v,0,(l.height+T)/2,p,13,T-l.height),Ws(b,t,f,p);let D=c+70;Ks(b,v,[[0,E,p],[0,D-90,p],[0,D-22,p+18],[0,D,p+80],[0,D,s-60],[0,D-16,s-12],[0,c+16,s]],13);for(let e of m)g(b,v,0,e,p/2,9,p).rotation.x=Math.PI/2,g(b,v,0,e,4,30,8).rotation.x=Math.PI/2;g(b,v,0,c+8,s,u,16,u*.5),g(b,y,0,c-2,s,u-8,5);let O=Gs(b,t,n);return{hit:w.hit,update(e,t){w.set(e),O(e>0,t)}}}function Xs(e,t,n,r,i){let{group:a,drum:o,block:s,brass:c,iron:l,walnut:u}=t,d=a(e,0,0,n);d.name=`Rain head and mixer`,Ks(d,c,[[0,1020,0],[0,2040,0],[0,2120,0],[8,2164,0],[8,2180,45],[0,2180,409],[0,2168,460],[0,2125,468]],19);for(let e of[1190,1930])o(d,c,0,e,-n/2,32,n).rotation.x=Math.PI/2;o(d,c,0,2113,468,151,35,101,48),o(d,l,0,2093,468,142,7,142,48);for(let e of[-1,1])o(d,c,e*107,1045,-n/2,46,n).rotation.x=Math.PI/2;o(d,c,0,1045,4,40,345).rotation.z=Math.PI/2,s(d,l,127,1045,40,12,10,70);let f=a(e,r,0,i);for(let e of[-82,82])s(f,c,e,1060,-i/2,19,26,i);s(f,u,0,1090,0,240,38,175,6);for(let e of[-1,1])o(f,e<0?t.green:t.copper,48*e,1191,0,35,164,32),o(f,c,48*e,1290,0,17,35)}function Zs(e,t,n=yt){let{block:r,group:i,drum:a,oak:o,walnut:s,brass:c,linen:l,iron:u,mat:d}=t,f=d(15986144,{roughness:.23}),p=d(12637919,{metalness:.9,roughness:.16}),m=i(e,n.right,0,n.front,-Math.PI/2),h=n.back-n.front,_=n.basinZ-n.front,v=n.toiletZ-n.front;qs(m,t,i(m,h/2,0,0),Pn(h,26,[0,0]),h,1190,26);let y=i(m,_,0,0),b=n.vanityWidth,x=(b-86)/2;y.name=`Basin and vanity`,r(y,s,0,443,294,b-48,526,507,10);for(let e of[-1,1]){let t=e*(x+6)/2;r(y,o,t,442,552,x,496,36,7),r(y,c,t,576,581,176,20,26,6)}r(y,t.slate,0,736,309,b,60,560);let S=(e,t,n,r,i=1)=>{let a=r.map(([e,t])=>new X(e,t)),o=new g(new Ut(a,48),f);o.position.set(0,t,n),o.scale.z=i,o.castShadow=o.receiveShadow=!0,e.add(o)};S(y,766,341,[[0,0],[138,0],[196,46],[221,126],[220,144],[202,144],[192,103],[153,49],[50,22],[0,22]]),a(y,c,0,790,341,24,6),Ks(y,c,[[0,766,85],[0,1020,85],[0,1094,114],[0,1106,223],[0,1066,250]],17),a(y,c,0,806,85,30,80),r(y,c,58,841,85,118,11,19);let C=-(b/2-55),w=b/2-75;a(y,t.green,C,845,312,34,158),a(y,c,C,943,312,15,38),a(y,c,0,1620,38,w,44,w,64).rotation.x=Math.PI/2,a(y,p,0,1620,64,w-24,14,w-24,64).rotation.x=Math.PI/2,t.lantern(y,b/2-40,1660,154);let T=i(m,v,0,0);T.name=`WC`,r(T,f,0,473,157,410,812,216,40),r(T,f,0,883,157,420,38,225,15),a(T,c,0,906,157,29,10),S(T,0,455,[[0,0],[128,0],[128,171],[167,247],[193,317],[193,409],[153,409],[146,343],[103,238],[0,203]],1.37),S(T,409,455,[[146,0],[191,0],[195,18],[188,33],[146,33],[139,21],[146,0]],1.37),a(T,t.green,0,245,455,101,3).scale.z=1.35;let E=i(m,v+290,0,580);r(E,u,0,357,0,26,714,30),r(E,u,0,10,0,180,20,160),r(E,u,-39,700,0,89,26,30),a(E,l,-85,700,0,66,117).rotation.x=Math.PI/2,r(E,l,-151,651,0,5,107,113);let D=n===yt?i(m,0,0,1070):i(m,490,0,n.right-n.left,Math.PI/2);r(D,c,80,1254,0,25,25,425);for(let e of[-200,200])r(D,c,40,1254,e,80,25,25);r(D,t.green,92,1e3,0,55,530,300,24)}function Qs(e,t,{width:n,depth:r,columns:i,rows:a},o,s){let c=(n-22)/i,l=(o-22)/a;for(let o=0;o<=a;o++){let u=11+o*l;if(t.block(e,t.oak,0,u,(r+22)/2,n,22,r-22,4),o===a)break;for(let n=0;n<=i;n++){let a=(n-i/2)*c;t.block(e,t.oak,a,u+l/2,(r+22)/2,22,l-22,r-22),n<i&&t.sign(e,String(s+o*i+n).padStart(2,`0`),a+c/2,u,r+1,86)}}}function $s(e,t){let{x:n,z:r,width:i,depth:a,height:o,side:s}=ct,c=t.group(e,n,0,r,ct.angle);c.name=`Window seat and open shoe cubbies`;let l=t.group(c,0,0,a/2,Math.PI);t.block(l,t.walnut,0,171,11,i,342,22),Qs(l,t,ct,342,1),t.block(c,t.oak,0,362,0,i,40,a,9);let u=t.group(e,s.x,0,s.z,s.angle);u.name=`Shoe cubbies and coat pegs`,t.block(u,t.walnut,0,960,11,s.width,1920,22),Qs(u,t,s,990,ct.places+1);for(let e=-1;e<=1;e++)t.block(u,t.brass,e*225,1710,93,20,22,126),t.block(u,t.brass,e*225,1728,147,20,54,22,4);t.block(c,t.oak,0,1610,a/2-24,i,138,48,5);for(let e=0;e<9;e++){let n=i*((e+.5)/9-.5);t.block(c,t.brass,n,1610,a/2-96,22,22,105,4),t.block(c,t.brass,n,1627,a/2-139,22,54,22,4)}let d=Math.round(i/700),f=i/d;for(let e=0;e<d;e++)t.block(c,t.green,(e-(d-1)/2)*f,(382+o)/2,0,f-12,o-382,a-36,32)}function ec(e,t){let{banks:n,depth:r,handle:i,tiers:a,height:o}=At,s=1;for(let c of n){let{pitch:n,columns:l}=c,u=t.group(e,c.x,0,c.z,c.angle);u.name=`Lockers `+s+`–`+(s+c.lockers-1);for(let{x:e,bottom:c,hinge:d}of l){let l=c?1:a,f=c||40,p=(o-f-20)/l;t.block(u,t.walnut,e,(o+c)/2,(r-36)/2,n,o-c,r-36);for(let a=l-1;a>=0;a--){let o=f+(a+.5)*p;t.block(u,t.oak,e,o,r-18,n-12,p-14,36,5),t.block(u,t.brass,e-d*(n/2-52),o,r+i/2,22,148,i,6),t.sign(u,String(s++).padStart(2,`0`),e,o+123,r+2,215);for(let n of[245,281,317])t.block(u,t.iron,e,o+n,r,193,12,6)}}}}function tc(e,t){let{laundry:n,sink:r,store:i}=Ft,{block:a,drum:o,steel:s,iron:c,walnut:l,brass:u,green:d,oak:f}=t;function p({x:n,z:r,angle:i},a){let o=t.group(e,n,0,r,i);return o.name=a,o}let m=p(n,`Laundry stack in the delivery aisle`);for(let e of[-1,1])a(m,l,e*(n.width/2-7),966,338,14,1932,676);a(m,f,0,1950,340,n.width,36,n.depth);for(let[e,n]of[493,1415].entries()){a(m,s,0,n,332,618,897,627,12).name=e?`Dryer`:`Washer`,a(m,c,0,n+277,650,548,114,21,8);for(let[e,t,r]of[[245,650,c],[212,667,s],[173,676,d]])o(m,r,0,n-60,t,e,22,e,48).rotation.x=Math.PI/2;o(m,u,193,n+277,667,32,13).rotation.x=Math.PI/2,t.sign(m,e?`DRY`:`WASH`,-82,n+277,663,267)}let h=p(r,`Utility sink and soiled linen`),{width:g,depth:_}=r;a(h,l,0,431,(_-40)/2,g-6,862,_-40);for(let e of[-1,1])a(h,d,e*g/4,460,_-24,g/2-10,798,32,4),a(h,u,e*58,624,_-3,20,182,26,4);a(h,t.slate,0,892,_/2,g,60,_),a(h,s,0,927,352,g-80,16,412,7),a(h,c,0,937,352,g-125,12,349,5),Ks(h,u,[[0,918,103],[0,1235,103],[0,1298,159],[0,1298,327],[0,1245,327]],17),a(h,f,0,1520,165,g,47,330);for(let e of[-230,-90,85,220])o(h,e<0?d:t.copper,e,1638,169,53,183);a(h,c,g/4,763,_-2,220,94,22,8),t.sign(h,`SOILED`,g/4,540,_-6,232);let v=p(Ft.linen,`Clean linen beside housekeeping`),{width:y,depth:b}=Ft.linen,{height:x}=At;a(v,l,0,x/2,(b-20)/2,y,x,b-20),a(v,f,0,x/2,b-10,y-7,x-8,20,4),a(v,u,y/2-45,1040,b+22,18,210,45,5),t.sign(v,`CLEAN LINEN`,0,1500,b+1,470);let S=p(i,`Staff and housekeeping store`);a(S,l,0,985,i.depth/2,i.width,1970,i.depth);for(let e of[-1,1])a(S,d,e*i.width/4,985,i.depth-8,i.width/2-18,1900,34,6),a(S,u,e*46,1010,i.depth+25,22,246,42,5);t.panel(S,t.star,0,1540,i.depth+11,355,355);let C=p(Ft.towels,`Fresh towels at check-in`),{width:w,depth:T,backHeight:E}=Ft.towels;a(C,l,0,E/2,15,w,E,30);for(let e of[-1,1])a(C,f,e*(w/2-12),985,T/2+15,24,1970,T-30);a(C,d,0,443,T/2+15,w-48,886,T-30);for(let e of[-1,1])a(C,d,e*(w-48)/4,455,T,(w-56)/2,820,20,4),a(C,u,e*42,611,T+22,16,187,32,4);t.sign(C,`CLEAN LINEN`,0,350,T+12,396);for(let e=0;e<=3;e++){let n=900+e*352;if(a(C,f,0,n,T/2+15,w-48,28,T-30),e===3)break;for(let e of[-1,1])for(let r=0;r<4;r++)a(C,t.linen,e*w/4,n+54+r*78,T/2+15,w/2-60,78,T-42,27)}}function nc(e,t){let{x:n,z:r,angle:i,width:a,depth:o}=Ft.station,s=t.group(e,n,0,r,i);s.name=`Workshop switches`,t.block(s,t.walnut,0,1300,12,a,452,24),t.block(s,t.iron,0,1300,31,a-24,428,18,5);for(let[e,n]of[`AIR`,`PUMP`,`LIGHTS`].entries()){let r=1430-e*130;t.sign(s,n,-16,r+20,41,118),t.drum(s,e===1?t.glow:t.green,63,r+20,47,9,14).rotation.x=Math.PI/2,t.block(s,t.steel,-16,r-32,o-9,85,18,18,3)}}function rc(e,t,n){let{x:r,z:i,width:a,depth:o,angle:s}=Ie,{block:c,group:l,walnut:u,brass:d,oak:f,green:p,iron:h}=n,_=l(e,r,0,i,s);_.name=`Workshop check-in counter`;let v=l(t,r,-m,i,s);v.name=`Check-in head and shutter housing`,c(_,u,0,495,0,a-10,990,o-70),c(_,f,0,1018,0,a,56,o,10),c(_,d,0,973,0,a-12,15,o-38);for(let e=0;e<24;e++)c(_,f,(e-11.5)*48,512,o/2-26,34,856,22,4);for(let e of[75,953])c(_,d,0,e,o/2-21,a-16,14,18);n.panel(_,n.star,0,526,o/2-12,345,345);for(let e of[303,754])c(_,p,0,e,-o/2+25,a-70,424,34,5),c(_,d,0,e+140,-o/2-5,205,18,30,6);let y=l(_,255,1046,-136,Math.PI);c(y,h,0,12,0,215,24,128,6),c(y,d,0,86,0,35,150,27);let b=l(y,0,192,0);b.rotation.x=-.24,c(b,h,0,0,0,287,194,20,10),c(b,p,0,0,11,264,170,4,3),n.panel(b,n.star,0,0,14,104,104),c(_,p,-500,1634,0,96,1176,o-62);for(let e of[-574,-426,574])c(_,u,e,1634,0,52,1176,o-42);for(let e of[-390,538])c(_,d,e,1583,0,16,1074,36);c(v,u,0,2310,145,a,180,190),c(v,h,74,2152,0,942,136,164,5),c(v,d,74,2081,0,936,14,26),c(v,n.glow,74,2205,172,920,14,26),n.sign(v,`CHECK IN`,0,2306,o/2-9,662);let x=l(_,-601,0,0,-Math.PI/2);n.sign(x,`CHECK IN`,0,1560,1,404),n.panel(x,n.star,0,1810,2,240,240),n.lantern(_,424,1202,126).scale.setScalar(.71);let S=l(_,-211,1046,143);S.name=`Brass check-in bell`,n.drum(S,u,0,8,0,79,16),n.drum(S,d,0,19,0,68,7);let C=new g(new De(61,24,12,0,2*Math.PI,0,Math.PI/2),d);C.position.y=24,C.scale.y=.78,S.add(C),n.drum(S,h,0,83,0,6,31),n.drum(S,d,0,100,0,19,9)}function ic(e,t,n,r,i){let{block:a,group:o,drum:s,oak:c,walnut:l,brass:u,linen:d,steel:f,iron:p}=i;function h(e,t,n,r,i,o){a(e,c,t,o-34,n,r,68,i,12);for(let s of[-1,1])for(let c of[-1,1])a(e,l,t+s*(r/2-98),(o-68)/2,n+c*(i/2-98),88,o-68,88)}let g=o(e,0,m,0);g.name=`Ceiling`;let _=o(r,0,0,0,At.wcAngle);Zs(_,i),Zs(_,i,an);let v=o(t,0,0,0,At.showerAngle);for(let e of ut)Js(v,i,e);rc(e,g,i);let y=[];ec(t,i);function b(e,t){a(e,c,0,1540,37,t,164,74);for(let n=-2;n<=2;n++){let r=n*t/5;a(e,u,r,1550,120,28,28,108),n%2==0&&a(e,d,r,1178,129,255,759,91,30)}}let x=o(t,0,0,0,At.bayAngle);for(let[e,{back:t,seat:n,door:r,centre:s,width:f,shelf:p}]of zt.entries()){let[m,g]=n.at,_=o(x,m,0,g,t.angle);_.name=`Private changing bay `+(e+1),h(_,0,n.inset+n.depth/2,n.width,n.depth,456);let v=e===0?1:-1;if(b(o(_,v*f/2,0,640,-v*Math.PI/2),810),p){let[e,t]=p.towels;for(let e of[210,820])$(x,i.oak,e-38,e,p.outline,[],4).name=`Fitted corner shelf`;a(o(x,e,0,t,p.angle),d,0,852,0,325,64,270,20)}let S=o(x,r.x,0,s[1],-Math.PI/2);S.name=`Timber changing door `+(e+1);let C=(f-r.width)/2-8;for(let e of[-1,1])a(S,l,e*(f-C)/2,985,0,C,1970,90);a(S,l,0,1978,0,f,56,90);let w=r.width,T=o(S,-w/2,0,0),E=o(T,w/2,0,0);for(let e of[T,E]){a(e,l,w/4,1025,0,w/2-11,1820,26,4);for(let t=0;t<5;t++)a(e,c,w*(t+.5)/10,1025,19,w/10-8,1780,14,4)}a(E,u,w/2-63,1e3,42,19,242,32,4),a(E,u,w/2-63,1e3,-16,26,192,6,2),i.sign(T,`0`+(e+1),w/4,1520,29,214),y.push(e=>{T.rotation.y=e*1.446,E.rotation.y=-2*T.rotation.y})}tc(n,i),nc(n,i);let{bench:S,equipment:C,tank:w}=Ft,T=o(n,S.x,0,S.z,S.angle-Math.PI/2);T.name=`Workshop bench and shelves`,a(T,f,S.depth/2,449,0,S.depth-30,898,S.width-40),a(T,l,S.depth/2,927,0,S.depth,58,S.width);for(let e=0;e<3;e++)a(T,p,S.depth-6,203+e*270,0,18,254,S.width-66),a(T,u,S.depth+12,270+e*270,0,22,26,159);for(let e of[1390,1830]){a(T,c,150,e,0,300,44,S.width-40);for(let t of[-1,1])a(T,t<0?i.copper:f,142,e+134,t*114,210,220,194)}let E=o(n,C.x,0,C.z,C.angle);E.name=`Workshop ventilation cabinet`,a(E,f,0,1180,C.depth/2,C.width,1040,C.depth);for(let e of[-295,295]){s(E,f,e,2045,253,158,710);for(let t of[1740,2200])s(E,p,e,t,253,170,49);s(E,p,e,1170,525,174,56).rotation.x=Math.PI/2;for(let t=-2;t<=2;t++)a(E,f,e,1170+t*51,C.grille,256,13,C.grilleDepth)}let D=o(n,w.x,0,w.z);s(D,i.copper,0,818,0,w.radius,1636);for(let e of[198,1390])s(D,p,0,e,0,w.radius+12,65);return s(D,i.copper,0,2018,0,36,764),ac(n,i),$s(e,i),{ceiling:g,plunge:Vs(n,i),openBays(e){for(let t of y)t(e)}}}function ac(e,t){let{x:n,z:r,width:i,depth:a,height:o,angle:s}=Ft.rack,c=t.group(e,n,0,r,s);c.name=`Firewood store`;for(let e of[-1,1])t.block(c,t.glow,e*i/4,o-65,a-20,i/2-76,14,18);for(let e of[-i/2+23,0,i/2-23]){for(let n of[26,a-26])t.block(c,t.iron,e,o/2,n,46,o,46);for(let n of[115,o-32])t.block(c,t.iron,e,n,a/2,46,48,a)}for(let e of[115,o-32])t.block(c,t.iron,0,e,a/2,i,52,a);let l=new N(1,1,1,7).rotateX(Math.PI/2),u=t.mat(6570025,{flatShading:!0}),d=t.mat(14988914),f=Math.floor((i/2-60)/173),p=new st(l,[u,d,d],18*f),m=new st(new ke(.54,.58,10),t.mat(10644024,{side:2}),2*p.count),h=new H,g=0;for(let e of[-1,1])for(let t=0;t<9;t++)for(let n=0;n<f;n++){let r=89+2*Math.sin(g*37),o=492+28*Math.cos(g*11);h.position.set(e*i/4+(n-(f-1)/2)*173+(t%2?27:-27),227+t*157,a/2),h.rotation.z=g*1.63,h.scale.set(r,r,o),h.updateMatrix(),p.setMatrixAt(g,h.matrix),p.setColorAt(g,new B().setScalar(.76+.22*Math.sin(g*19))),h.position.z+=o/2+1,h.updateMatrix(),m.setMatrixAt(2*g,h.matrix),h.position.z-=o+2,h.updateMatrix(),m.setMatrixAt(2*g+1,h.matrix),g++}p.castShadow=p.receiveShadow=!0,c.add(p,m)}function oc(e,t,{a:n,b:r,sill:i,top:a},o){let s=a-45-i;for(let a of[n+18,r-18])t.block(e,t.iron,a,i+s/2,0,36,s,o+32).name=`Entry jamb`;let c=t.block(e,t.iron,(n+r)/2,a-45/2,0,r-n,45,o+32);return c.name=`Entry head`,{rail:c,left:n+36,width:r-n-72}}function sc(e,t){let{left:n,right:r,jamb:i,height:a,face:o,hingeX:s,hingeZ:c,width:l,leafHeight:u,thickness:d,bottom:f,targetMinutes:p}=on,m=t.group(e);m.name=`Maintenance fire and smoke doorset · `+p+` min target`;let h=t.group(m),g=Ge.partition,_=(n+r)/2,v=o+d;for(let e of[-1,1]){let o=_+e*((r-n)/2-i);t.block(m,t.iron,o+e*i/2,(a-i)/2,Ge.front,i,a-i,g).name=`Steel jamb`,t.block(m,t.steel,o-e*9,(a-i)/2,v+14,18,a-i,20).name=`Frame stop`,t.block(m,t.iron,o-e*9,(a-i)/2,v+2,18,a-i,4).name=`Fire and smoke seal`}t.block(h,t.iron,_,a-i/2,Ge.front,r-n,i,g).name=`Steel frame head`,t.block(h,t.steel,_,a-i-9,v+14,l-30,18,20).name=`Head stop`,t.block(h,t.iron,_,a-i-9,v+2,l-30,18,4).name=`Head seal`;let y=t.group(m,s,0,c);y.name=`Internal service door`;let b=t.group(y,-l/2,0,o-c+d/2),x=t.mat(2510928,{metalness:.28,roughness:.52});t.block(b,x,0,f+u/2,0,l,u,d,2).name=`Steel-faced fire door leaf`;let S=t.block(b,t.iron,0,f/2,0,l-4,f,12);S.name=`Retracting bottom smoke seal`;for(let e of[230,1070,1840])t.drum(y,t.steel,0,e,0,8,124).name=`Hinge barrel`;for(let e of[-1,1]){let n=e*d/2,r=102-l/2;t.block(b,t.steel,0,152,n+e,l-36,252,2).name=`Kick plate`,t.block(b,t.iron,r,1020,n+e*4,54,153,8,4).name=`Latch plate`,t.block(b,t.brass,r,1045,n+e*33,22,22,58,5).name=`Lever spindle`,t.block(b,t.brass,r+57,1045,n+e*63,138,23,24,8).name=`Latch lever`,t.sign(b,`SERVICE`,0,1580,n+e,500),t.sign(b,`FIRE DOOR · KEEP SHUT`,0,1435,n+e,472)}let C=o-25;t.block(h,t.iron,s-320,a-20,C,560,30,50,3).name=`Closer slide channel`,t.block(y,t.steel,-175,1990,-20,282,66,54,5).name=`Self-closing door mechanism`,t.drum(y,t.iron,-175,2035,-30,12,24).name=`Closer spindle`;let w=t.block(h,t.steel,0,2053,0,300,12,18,3);w.name=`Closer arm`;let T=t.drum(h,t.brass,0,2060,C,11,24);return T.name=`Sliding shoe`,function(e,t=!1){h.visible=!t,S.position.y=f*(.5+Math.min(1,20*e));let n=y.rotation.y=-e*Math.PI/2,r=s-175*Math.cos(n)-30*Math.sin(n),i=c+175*Math.sin(n)-30*Math.cos(n),a=Math.sqrt(300**2-(C-i)**2);T.position.x=r-a,w.position.set(r-a/2,2053,(i+C)/2),w.rotation.y=Math.atan2(C-i,a)}}var cc=e=>Math.abs(e)<1e-8?0:e,lc=([e,t],n)=>[cc(e),n,cc(t)],uc=([e,t],[n,r])=>Math.hypot(e-n,t-r),dc=1e-4;function fc(e,t){let n=[];return e.forEach((r,i)=>{let a=e.at(i-1),o=t(a),s=t(r);o*s<0&&n.push(a.map((e,t)=>e+(r[t]-e)*o/(o-s))),s>=0&&n.push(r)}),n.filter((e,t)=>uc(e,n.at(t-1))>dc)}var pc=e=>e.map(e=>new X(...e));function mc({outline:e,holes:t}){let n=[...e,...t.flat()];return Ue.triangulateShape(pc(e),t.map(pc)).map(e=>e.map(e=>n[e]))}function hc(e){let t=new xe;return t.setAttribute(`position`,new Lt(e,3)),t.setAttribute(`uv`,new Lt(e.filter((e,t)=>t%3!=1),2)),t.computeVertexNormals(),t}function gc(e,t,n){let r=[],i=new Map,a=e=>e.map(e=>Math.round(e*1e5)).join(`,`);for(let o of e){if(o.length<3)continue;let e=o.map(e=>lc(e,t(e))),s=o.map(e=>lc(e,n(e))),c=o.map(a);for(let t=1;t<o.length-1;t++)r.push(...e[0],...e[t],...e[t+1],...s[0],...s[t+1],...s[t]);for(let t=0;t<o.length;t++){let n=(t+1)%o.length;i.delete(c[n]+`/`+c[t])||i.set(c[t]+`/`+c[n],[e[t],s[t],s[n],e[n]])}}for(let[e,t,n,a]of i.values())r.push(...e,...t,...n,...e,...n,...a);return hc(r)}function _c(e){let[t]=e.solids;return gc(mc(t),()=>t.bottom,()=>t.top)}function vc({solids:e,sides:t,height:n}){let r=[];for(let t of e)for(let e of mc(t))for(let n of e)r.push(...lc(n,t.top));let i=e[0].top;for(let e of t)for(let[t,a]of e.entries()){let o=e[(t+1)%e.length],s=[lc(a,i),lc(o,i),lc(o,i+n),lc(a,i+n)];for(let e of[0,1,2,0,2,3])r.push(...s[e])}return hc(r)}function yc(e){let[t]=e.solids,n=[],r=mc(t);if(e.role===`paving`){let i=e.module,a=e.joint/2;for(let e of r){let t=t=>e.map(e=>Math.floor(e[t]/i)),r=t(0),o=t(1);for(let t=Math.min(...r);t<=Math.max(...r);t++)for(let r=Math.min(...o);r<=Math.max(...o);r++){let o=e;for(let[e,n]of[[0,t],[1,r]])o=fc(o,t=>t[e]-n*i-a),o=fc(o,t=>(n+1)*i-a-t[e]);if(o.length<3)continue;let s=o.map(e=>e.map(Math.fround));n.push(s.filter((e,t)=>uc(e,s.at(t-1))>0))}}return gc(n,()=>t.bottom,()=>t.top)}for(let t=0;t<7;t++){let i=Math.cos(t*tt),a=Math.sin(t*tt),o=([e,t])=>a*e+i*t,s=([e,t])=>i*e-a*t;for(let t of r){let r=t;for(let e of[-1,1])r=fc(r,t=>o(t)*Math.tan(tt/2)+e*s(t));if(!(r.length<3))for(let t of[-1,1])n.push(fc(r,n=>t*(o(n)-e.pitch.flat)))}}let i=t=>In(e,...t).level,a=t=>i(t)-e.cover;return e.role===`insulation`?gc(n,()=>t.bottom,a):gc(n,a,i)}function bc(e){let t=[],n=e.solids[0].top;for(let{x:r,z:i,level:a}of e.points){let o=(t,n)=>Array.from({length:16},(a,o)=>{let s=o*2*Math.PI/16,c=r+t*Math.cos(s),l=i+t*Math.sin(s);return[c,typeof n==`number`?n:In(e,c,l).level+n.offset,l]}),s=a+6,c=n-6,l=(s+c)/2,u=[o(e.radius,{offset:0}),o(e.radius,s),o(30,s),o(30,l),o(23,l),o(23,c),o(51,c),o(51,n)];for(let e=0;e<16;e++){let o=(e+1)%16;t.push(r,a,i,...u[0][e],...u[0][o],r,n,i,...u.at(-1)[o],...u.at(-1)[e]);for(let n=1;n<u.length;n++){let r=u[n-1],i=u[n];t.push(...r[e],...i[e],...i[o],...r[e],...i[o],...r[o])}}}return hc(t)}function xc(e,t=e.h,n=!1,r=!1){t=Math.min(t,e.h);let i=[],a=[],o=new xe;function s(e,...t){let n=o.groups.at(-1);n?.materialIndex===e?n.count+=6:o.addGroup(i.length/3,6,e);for(let e of[0,1,2,0,2,3])i.push(...t[e]),a.push(t[e][0],t[e][1])}let c=e=>[...new Set(e)].sort((e,t)=>e-t),l=n?[...e.layers,...e.finishes]:e.layers;for(let{role:n,z:i,t:a,bottom:o,back:u,front:d,offset:f}of l){if(t<=o)continue;let l=n===`Insulation`?1:n===`Facing`?2:n===`Schist veneer`?3:0,p=e.cuts.filter(e=>e.top>o&&e.sill<t),m=r&&n===`Structural`?e.floor.zones.filter(e=>e.low<=t):[],h=c([f-u/2,f+u/2,...p.flatMap(e=>[e.a,e.b]),...m.flatMap(e=>[e.a,e.b])]),g=c([o,t,...m.flatMap(e=>[e.low,Math.min(t,e.high)]),...p.flatMap(e=>[Math.max(o,e.sill),Math.min(t,e.top)])]),_=h.slice(1).map((e,t)=>g.slice(1).map((n,r)=>!p.some(i=>h[t]>=i.a&&e<=i.b&&g[r]>=i.sill&&n<=i.top))),v=(e,t,n)=>[n&&(e===0||e===h.length-1)?f+Math.sign(h[e])*d/2:h[e],g[t],n?i+a:i];_.forEach((e,t)=>e.forEach((n,r)=>{if(!n)return;let i=[[t,r],[t+1,r],[t+1,r+1],[t,r+1]],a=i.map(([e,t])=>v(e,t,!1)),o=i.map(([e,t])=>v(e,t,!0)),c=m.filter(e=>h[t]>=e.a&&h[t+1]<=e.b);s(l,...o),s(l,...[...a].reverse()),[e[r-1],_[t+1]?.[r],e[r+1],_[t-1]?.[r]].forEach((e,t)=>{let n=(t+1)%4;e||s(c.some(e=>e.side===`Top`?t===2&&e.low===g[r+1]:t===0&&e.low===g[r])?3:l,a[t],a[n],o[n],o[t])})}))}if(r){let e=o.groups.slice().sort((e,t)=>e.materialIndex-t.materialIndex);o.clearGroups();let t=i.splice(0),n=a.splice(0);for(let{start:r,count:s,materialIndex:c}of e){let e=o.groups.at(-1);e?.materialIndex===c?e.count+=s:o.addGroup(i.length/3,s,c),i.push(...t.slice(3*r,3*(r+s))),a.push(...n.slice(2*r,2*(r+s)))}}return o.setAttribute(`position`,new Lt(i,3)),o.setAttribute(`uv`,new Lt(a,2)),o.computeVertexNormals(),o}function Sc(e,t=e.h){let n=[e.outline,e.infill].filter(e=>e.length).map(n=>{let r=new ie(n.map(([e,t])=>new X(e,-t)));return new $t(r,{depth:Math.min(t,e.h),bevelEnabled:!1}).rotateX(-Math.PI/2)});return Me(n,!0)}function Cc(e){return e.role===`formwork`?vc(e):e.role===`slab`?_c(e):e.role===`pedestals`?bc(e):[`insulation`,`membrane`,`paving`].includes(e.role)?yc(e):Me(e.solids.map(({outline:e,bottom:t,top:n,holes:r})=>{let i=new ie(e.map(([e,t])=>new X(e,-t)));return i.holes=r.map(e=>{let t=e.map(([e,t])=>new X(e,-t));return new u(Ue.isClockWise(t)?t.reverse():t)}),new $t(i,{depth:n-t,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,t,0)}))}var wc={seat:1532050,slab:8885656,formwork:14855784,insulation:15180352,ceiling:16116175,vapour:9529687,pedestals:3359816,membrane:1340053,paving:13419702,coreSeat:10660517,floorWool:14858331,tileBed:8558998};function Tc(e,t,n,r){let i={...Object.fromEntries([`vapour`,`membrane`,`pedestals`,`coreSeat`,`floorWool`,`tileBed`].map(e=>[e,t.mat(wc[e])])),slab:r?t.mat(wc.slab):t.concrete,insulation:t.wool,paving:t.paving,ceiling:t.ceiling},a=t.group(e);if(a.name=`Site-cast floor`,r){let{formwork:e}=vn[0],t=new g(Cc(e),new z({side:2,color:wc.formwork,roughness:.85}));t.name=e.label,t.userData.floor=e,t.visible=!1,a.add(t)}for(let e of vn){let t=new g(Cc(e),i[e.role]);t.name=e.label,t.userData.floor=e,t.castShadow=t.receiveShadow=!0,(e.sauna?n:a).add(t)}}function Ec(e,t,n){let r=t.group(e);r.name=`Precast panels`;let i=n?t.mat(4354413):t.concrete,a=n?[t.mat(6581876),t.mat(15180352),i,t.mat(wc.seat)]:[t.concrete,t.wool,i,t.stone],o=[n?t.mat(12406056):t.concrete,a[1]],s=[];for(let e of[...l,...dt]){let c=e.kind===`stitch`,l=c?Sc:xc,u=new g(l(e,e.h,!n,n),c?o:a);if(u.position.fromArray(e.at.o),u.rotation.y=e.angle,u.castShadow=u.receiveShadow=!0,u.name=e.no+` · `+e.name,u.userData.inst={no:e.no,part:e,path:[`precast`,e.no],at:e.at},r.add(u),n&&e.finishes?.length){let n={...e,layers:e.finishes},a=new g(xc(n),[t.concrete,t.wool,i,t.stone]);a.position.copy(u.position),a.rotation.copy(u.rotation),a.name=`Thin schist veneer and bed · `+e.no,r.add(a)}n||s.push({mesh:u,full:u.geometry,cut:l(e,1500,!0)})}return e=>{r.visible=e!==`lift`;let t=e===`ground`;for(let{mesh:e,full:n,cut:r}of s)e.visible=!t||!!r,e.geometry=t&&r?r:n}}var Dc=class e extends g{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new B(8355711):new B(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new M,d=new Y,p=new Y,m=new Y,h=new b,g=new Y(0,0,-1),_=new hn,v=new Y,y=new Y,x=new hn,S=new b,C=new f(a,o,{samples:l,type:rt}),w=new R({name:c.name===void 0?`unspecified`:c.name,uniforms:nn.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=C.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=S,this.material=w,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(p.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(n.matrixWorld),h.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(h),v.subVectors(p,m),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(p),h.extractRotation(n.matrixWorld),g.set(0,0,-1),g.applyMatrix4(h),g.add(m),y.subVectors(p,g),y.reflect(d).negate(),y.add(p),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(h),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,S.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),S.multiply(i.projectionMatrix),S.multiply(i.matrixWorldInverse),S.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,p),u.applyMatrix4(i.matrixWorldInverse),_.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(x.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],x.z=-n.far,x.w=1):(x.x=(Math.sign(_.x)+a.elements[8])/a.elements[0],x.y=(Math.sign(_.y)+a.elements[9])/a.elements[5],x.z=-1,x.w=(1+a.elements[10])/a.elements[14]),_.multiplyScalar(2/_.dot(x)),a.elements[2]=_.x,a.elements[6]=_.y,i.isOrthographicCamera?(a.elements[10]=_.z-s,a.elements[14]=_.w-1):(a.elements[10]=_.z+1-s,a.elements[14]=_.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(C),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let f=n.viewport;f!==void 0&&e.state.viewport(f),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};Dc.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Oc=34946,kc=13130259;function Ac(e,t=1){return function(n,r){let i=new Et(n.map(e=>new Y(...e))),a=i.getPoint(1),o=i.getTangent(1);for(let[n,s,c]of[[10,16775134,8],[6,r,9]]){let r=new be({color:s,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0}),l=new g(new Jt(i,64,n*t,8,!1),r),u=new g(new ne((15+n)*t,(44+n*2)*t,16),r);u.position.copy(a).addScaledVector(o,15*t),u.quaternion.setFromUnitVectors(new Y(0,1,0),o),l.renderOrder=u.renderOrder=c,e.add(l,u)}}}function jc(){let e=new Yt,t=Ac(e,.61),{face:n,along:r,level:i}=pt;e.rotation.y=n*tt;for(let e of[-135,0,135])t([[r+e*1.2+310,i-695,3330],[r+e+115,i-450,3050],[r+e,i-245,2920],[r+e,i-70,2850]],Oc);return e}function Mc(e){let t=new Yt,n=Ac(t),{FIREBOX:r,LEVEL:i,TOP:a,HEARTH:o}=e.d(`stove`),{STRIP:s}=e.d(`stove/glazing`),{AIR:c,POT:l}=e.d(`stove/firebox`),u=(r.seat-r.postEnd/2)/Math.cos(tt/2),d=i.floor+c.access/2,f=r.seat+(r.curtain.raise?r.tape:-s.t)-r.curtain.slot/2,p=i.ceiling-r.curtain.height/2,m=i.ceiling-r.curtain.height,h=r.curtain.raise?m+(r.curtain.raise+r.curtain.gauge)/2:p-6;for(let e of[-1,1]){let t=(t,n)=>[e*t*Math.sin(tt/2),n,t*Math.cos(tt/2)];n([t(u+210,d),t(u+32,d),t(u+7,d+5),t(u,i.postFoot+8),t(u,i.intakeTop+225)],Oc),n([t(u,i.intakeTop+310),t(u,p-40),t(u,p-8),[e*s.len*.46,p,f-12],[e*s.len*.34,h,f-6],[e*s.len*.3,m+r.curtain.gauge,f-r.curtain.bevel/2],[e*s.len*.3,m,f],[e*s.len*.3,p-140,f]],Oc),n([[e*s.len*.3,p-210,f],[e*s.len*.3,l.top+28,f],[e*s.len*.3,l.linerTop+17,r.seat-25],[e*s.len*.3,l.toe+15,l.bore-11],[e*s.len*.3,o.rimUp+o.cageH+54,o.grate/2-16]],Oc)}let g=(a.baffle/2+r.seat)/2,_=(i.ceiling+i.baffleTop)/2;return n([[0,o.rimUp+o.cageH,0],[0,i.intakeTop+165,0],[0,i.baffleTop-100,-g],[0,_-15,-g],[0,_,-g+55],[0,_,-85],[0,i.deck+10,0],[0,i.deck+365,0]],kc),t}var{height:Nc,flow:Pc,head:Fc,swimUnit:Ic}=V,{diffuser:Lc,swimReturns:Rc,radii:zc}=Pc;function Bc(e,t,{angle:n,at:[r,i],label:a}){let o=t.group(e,r,Nc,i,n);o.name=a+` inlay`;let s=n===0,c=wo(1200,240);c.fillStyle=s?`#112e4b`:`#145049`,c.fillRect(0,0,1200,240),c.strokeStyle=`#dec08a`,c.lineWidth=8,c.strokeRect(5,5,1190,230),c.strokeStyle=s?`#97dcff`:`#aaead6`,c.lineWidth=14;for(let e of s?[80,120,160]:[120])c.beginPath(),c.moveTo(68,e),c.bezierCurveTo(135,e-66,181,e+66,252,e),c.stroke();c.fillStyle=`#fff6de`,c.font=`bold 188px Georgia, serif`,c.textAlign=`center`,c.fillText(a.toUpperCase(),705,188,900);let l=new be({map:To(c),toneMapped:!1});t.panel(o,l,0,1,0,620,124).rotation.x=-Math.PI/2}function Vc(e,t,{y:n,width:r,height:i,plenum:a},[o,s],c,l){let u=t.group(e,o,n,s,c);u.name=l,a&&(t.block(u,t.steel,0,0,-a/2,r-18,i-18,a).name=`Distribution plenum`),t.block(u,t.steel,0,0,4,r,i,12,6),t.block(u,t.iron,0,0,10,r-18,i-18,4);let d=Math.floor((r-36)/12)+1,f=new st(new x(5,i-20,4),t.steel,d);for(let e=0;e<d;e++)f.setMatrixAt(e,new b().makeTranslation((e-(d-1)/2)*12,0,13));u.add(f)}function Hc(e,t){let{width:n,height:r,top:i,projection:a,intakeRadius:o}=Ic,s=t.group(e,Fc,i,0,-Math.PI/2);s.name=Ic.model+` · wall mount`;let c=t.mat(1525856,{roughness:.3}),l=a-23,u=wo(32,32);u.fillStyle=`#98b6bc`,u.fillRect(0,0,32,32),u.fillStyle=`#092330`;for(let[e,t]of[[8,8],[24,24]])u.beginPath(),u.arc(e,t,7.5,0,2*Math.PI),u.fill();let d=To(u);d.wrapS=d.wrapT=F,d.repeat.set(64,32);let f=t.mat(16777215,{map:d,roughness:.37}),p=(e,n,i,c)=>{let l=t.drum(s,e,n,o-r,a/2,i,c,i,64);return l.rotation.z=Math.PI/2,l};p(f,0,o,n-20).name=Ic.model+` · lower intake`;for(let e of[-1,1])p(t.steel,e*(n/2-15),o,14),p(c,e*(n/2-5),o-14,10),p(f,e*(n/2-1),o-42,2);let m=r-2*o+62;t.block(s,c,0,-m/2,l/2,n,m,l,38),t.block(s,t.steel,0,-38,l/2,n,76,l,33),t.block(s,c,0,0,l/2,n-44,12,l-45,6),t.block(s,t.iron,0,-303,l-2,590,462,24,12),t.block(s,t.steel,0,-303,l+8,552,427,11,5),t.block(s,c,0,-303,l+14,530,410,5);for(let e=-8;e<=8;e++)t.block(s,t.steel,e*30,-303,l+18,5,410,8);for(let e=-6;e<=6;e++)t.block(s,t.steel,0,-303+e*30,l+19,530,5,8);for(let e of[-1,1])t.block(s,t.steel,e*310,-65,l,30,30,30,9);t.drum(s,t.steel,0,-65,a-12,12,620).rotation.z=Math.PI/2,t.sign(s,`FASTLANE SWIM`,0,-29,l+1,192)}function Uc(e,t){let{at:[n,r],diameter:i}=Ic.button,a=t.group(e,n,Nc,r);a.name=`Swim current · push to start or stop`;let o=new be({color:16766356,toneMapped:!1}),s=i/2;t.drum(a,t.iron,0,-1,0,s,4,s,64);let c=[[s,1],[s-2,4],[s-6,4],[s-8,1]].map(([e,t])=>new X(e,t));a.add(new g(new Ut(c,64),t.brass)),t.drum(a,o,0,1,0,s-10,2,s-10,64),t.drum(a,t.iron,0,1.5,0,s-16,2,s-16,64),t.drum(a,t.brass,0,2,0,s-17,2,s-18,64);let l=new g(new ke(17,23,36,1,Math.PI*2/3,Math.PI*5/3),t.iron);l.rotation.x=-Math.PI/2,l.position.y=3.5,a.add(l),t.block(a,t.iron,0,3,-15,6,1,23);let u=new be({transparent:!0,depthWrite:!1,colorWrite:!1});return{hit:t.block(a,u,0,4,0,260,65,190),ring:o}}function Wc(e,t){for(let n of Pc.ends)Bc(e,t,n);Hc(e,t),Vc(e,t,Lc,Lc.at,Lc.angle,`Plunge · diffuse return`),Is(e,t,Pc.swimFeed,zc.feed,`Swim · filtered supply to centre tee`);for(let n of Rc)Vc(e,t,n,n.at,n.angle,`Swim · low-velocity return`),Is(e,t,n.branch,zc.branch,`Swim · balanced return branch`);return Is(e,t,((e,t)=>e.map(([e,n])=>[e,t,n]))(Pc.bypass,Lc.y),zc.bypass,`Plunge circulation branch`),Uc(e,t)}function Gc(){let e=new Yt,t=new Yt,n=new Yt,r=new Yt,i=[];t.name=`Independent swim circuit`,n.name=`Covered circulation to gravity outlet`,e.add(t,n),t.add(r);let{stream:a,returns:o}=Pc.swimLoop,s=e=>new be({color:e,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0}),c=s(16775134),l=s(28605),u=s(11948552),d=new De(27,12,8),f=new Y(0,1,0);function p(e,n,a,o){let s=new Et(e.map(e=>new Y(...e)));for(let[e,r,i]of[[c,10,10],[n,0,11]]){let n=new g(new Jt(s,100,a+r,8),e);n.renderOrder=i,t.add(n);for(let n of o){let a=new g(new ne(62+r*1.6,150+r*3,16),e);a.position.copy(s.getPointAt(n)),a.quaternion.setFromUnitVectors(f,s.getTangentAt(n)),a.renderOrder=i,t.add(a)}}let l=new st(d,c,Math.max(1,Math.round(s.getLength()/600)));l.frustumCulled=!1,l.renderOrder=12,r.add(l),i.push({curve:s,dots:l})}p(a,l,27,[.32,.84]);for(let e of o)p(e,u,20,[.16,.43,.76]);let m=new b,h=0,_;function v(e,n){if(r.visible=t.visible&&n>0,!r.visible)_=void 0;else{h=(h+Math.min(100,e-(_??e))*n*.002)%1,_=e;for(let{curve:e,dots:t}of i){for(let n=0;n<t.count;n++){let r=e.getPointAt((n+h)/t.count);t.setMatrixAt(n,m.makeTranslation(r.x,r.y,r.z))}t.instanceMatrix.needsUpdate=!0}}}let y=Ac(e,2.6),[x,S]=Lc.at;y([[x,Lc.y,S],[x+55,740,S+340],[x+330,740,S+620],[x+880,730,S+745]],30295);for(let{at:[e,t],y:n}of Rc)y([[e,n,t],[e-410,n,t],[e-820,n,t]],30295);let{gutter:C,cover:w,water:T,foot:E,length:D}=V,O=Ac(n,2),k=C.face+C.glass+C.clear/2;for(let e of[.14,.36,.58,.78]){let t=E+D*e;O([[t,T-310,w.end-475],[t,T-105,w.end-80],[t,T,w.end+26],[t,T,C.face+C.glass]],30295)}for(let e of[.31,.62,.93]){let t=E+D*e;O([[t,C.level,k],[t-.27*D,C.level,k]],30295)}return{paths:e,animate:v,setCovered(e){t.visible=!e,n.visible=e}}}function Kc(){return new fe({color:2199441,roughness:.22,envMapIntensity:.08,transparent:!0,opacity:.39,depthWrite:!1,clearcoat:.04})}function qc(e){let t=new ie(V.inside.map(([e,t])=>new X(e,-t))),n={...Dc.ReflectorShader,uniforms:{...Dc.ReflectorShader.uniforms,outlet:{value:V.head-V.swimUnit.projection},phase:{value:0},wakeStrength:{value:0}},vertexShader:`
      uniform mat4 textureMatrix;
      uniform float outlet;
      varying vec2 stream;
      varying vec4 reflectedUV;
      varying vec3 eye, up;
      void main() {
        stream = vec2(outlet-position.x,position.y) * .001;
        reflectedUV = textureMatrix * vec4(position, 1.);
        vec4 p = modelViewMatrix * vec4(position, 1.);
        eye = -p.xyz;
        up = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform float phase, wakeStrength;
      varying vec2 stream;
      varying vec4 reflectedUV;
      varying vec3 eye, up;
      void main() {
        // Fade the wake towards the ladder end.
        float x=stream.x, y=stream.y;
        float wake=wakeStrength*smoothstep(-.06,.16,x)*(1.-smoothstep(2.25,4.55,x))
                  *(1.-smoothstep(.18,.32+.23*x,abs(y)));
        float a=sin(44.*x + 14.*y*y + 1.8*sin(24.*y+phase) - 3.*phase);
        float b=sin(76.*x - 28.*y + 2.*sin(30.*x+16.*y-phase) - 4.*phase);
        vec4 uv=reflectedUV;
        uv.xy+=wake*.018*uv.w*vec2(a,b);
        vec3 colour = texture2DProj(tDiffuse,uv).rgb;
        float grazing = 1. - clamp(dot(normalize(eye), up), 0., 1.);
        float glint=wake*smoothstep(.65,1.93,a+b);
        gl_FragColor = vec4(colour * vec3(.78,.95,.99) + glint*vec3(.48,.83,.94),
          min(.98,.07 + .82 * pow(grazing, 2.8) + .28*smoothstep(.72,.95,grazing) + .24*wake + .34*glint));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`},r=new Dc(new Ke(t),{shader:n,textureWidth:768,textureHeight:512,multisample:0});return r.rotation.set(-Math.PI/2,V.angle,0,`YXZ`),r.position.set(V.centre[0],j+V.water+.4,V.centre[1]),r.material.transparent=!0,r.material.depthWrite=!1,r.renderOrder=3,e.add(r),r}function Jc(e){let t=wo(512,512);t.fillStyle=`#193334`,t.fillRect(0,0,512,512);for(let e=0;e<8;e++)for(let n=0;n<8;n++){let r=(e*5+n*3+e*n)%16,i=t.createLinearGradient(e*64,n*64,e*64+64,n*64+64);i.addColorStop(0,`rgb(`+(26+r)+`,`+(69+r)+`,`+(64+r)+`)`),i.addColorStop(1,`rgb(`+(17+r)+`,`+(56+r)+`,`+(53+r)+`)`),t.fillStyle=i,t.fillRect(e*64+1,n*64+1,62,62)}let n=To(t);return n.wrapS=n.wrapT=F,n.repeat.setScalar(1/960),e.mat(16777215,{map:n,roughness:.38})}function Yc(e){let{markings:t,width:n,length:r}=V,i=e=>2*Math.ceil(e/240)*64,a=i(r),o=i(n),s=wo(a,o);s.translate(a/2,o/2),s.fillStyle=s.createPattern(e.map.image,`repeat`),s.fillRect(-a/2,-o/2,a,o),s.scale(64/120,64/120);let c=(e,t)=>{s.beginPath();for(let t of e){let{x0:e,y0:n,w:r,h:i}=kn(t);s.rect(e,n,r,i)}s.fillStyle=t,s.fill()};s.globalAlpha=.94,c(t.guide,`#9ad4ca`),c([t.divider],`#f9c571`);let l=e.clone();return l.map=To(s),l.map.repeat.set(64/(120*a),64/(120*o)),l.map.offset.set(.5,.5),l}function Xc(e,t,n){let{x0:r,y0:i,w:a,h:o}=kn(V.inside),s=wo(1024,512);s.fillStyle=`black`,s.fillRect(0,0,1024,512),s.scale(1024/a,512/o),s.translate(-r,-i),s.globalCompositeOperation=`lighter`;let c=new be({color:10158063});for(let{at:[n,r],angle:i}of V.lights){let a=t.group(e,n,V.floor+305,r,i+Math.PI);t.block(a,t.iron,0,0,0,147,52,18,7),t.block(a,c,0,0,-12,123,17,8,3);let o=s.createRadialGradient(n,r,0,n,r,1080);o.addColorStop(0,`rgba(42,255,230,.51)`),o.addColorStop(.55,`rgba(15,215,207,.24)`),o.addColorStop(1,`rgba(0,158,190,0)`),s.fillStyle=o,s.fillRect(n-1080,r-1080,2160,2160)}let l=n.geometry.attributes.uv.clone();for(let e=0;e<l.count;e++)l.setXY(e,(l.getX(e)-r)/a,1+(l.getY(e)+i)/o);n.geometry.setAttribute(`uv1`,l);let u=To(s);return u.channel=1,n.material.lightMap=u,e=>{n.material.lightMapIntensity=.45+e*23,c.color.setHex(9633781).multiplyScalar(.35+e)}}function Zc(e,t){let n=wo(768,256);n.fillStyle=`#071515`,n.fillRect(0,0,768,256),n.strokeStyle=`#c69c64`,n.lineWidth=10,n.strokeRect(6,6,756,244);let r=new be({map:To(n),toneMapped:!1}),[i,a]=V.display,o=t.group(e,i,0,a,V.ladder.angle);return t.block(o,t.bronze,0,859,-11,248,153,35,9),t.panel(o,r,0,889,8,191,64).name=`Pool target temperature`,t.sign(o,`1.1 m   /   NO DIVING`,0,825,8,220),e=>{n.fillStyle=`#071515`,n.fillRect(14,14,740,228),n.fillStyle=e>=27?`#ffe1a5`:`#c6fff5`,n.textAlign=`center`,n.font=`500 160px system-ui`,n.fillText(e.toFixed(1)+`°C`,384,184),r.map.needsUpdate=!0}}function Qc(e,t){let{height:n,ladder:{at:[r,i],angle:a,span:o,rail:s,rungs:c,radius:l,gripHeight:u,grips:d}}=V,f=t.group(e,r,0,i,a);f.name=`Plunge ladder`;for(let e of c)t.drum(f,t.brass,0,e,s,l,o).rotation.z=Math.PI/2;let p=n+u;for(let[[e],[,r]]of d){Ks(f,t.bronze,[[e,140,s],[e,p-78,s],[e,p-22,s+22],[e,p,s+78],[e,p,r-78],[e,p-22,r-22],[e,p-78,r],[e,n,r]],20),t.drum(f,t.brass,e,n+5,r,42,10);for(let n of[c[0],c.at(-1)])t.drum(f,t.bronze,e,n,s/2,l,-s).rotation.x=Math.PI/2}}function $c(e,t){let{lip:n,height:r,edge:i}=V;$(e,t.limestone,n.base,r,n.level,[],4).name=`Three-sided limestone coping`;let a=t.group(e);a.name=`Exterior horizontal barrier`;let o=new Y(0,1,0);function s(e,n){let r=n/2;for(let n=1;n<e.length;n++){let i=new Y(...e[n-1]),s=new Y(...e[n]).sub(i),c=new g(new N(r,r,s.length(),16),t.steel);c.position.copy(i).addScaledVector(s,.5),c.quaternion.setFromUnitVectors(o,s.normalize()),c.castShadow=c.receiveShadow=!0,a.add(c)}}for(let{path:e,diameter:n}of i.rails){s(e,n);for(let r of e){let e=new g(new De(n/2,20,12),t.steel);e.position.set(...r),a.add(e)}}for(let e of i.returns)s(e,i.diameter);for(let e of i.supports)s(e,i.rod)}function el(e,t){let{gutter:n,foot:r,length:i,water:a}=V,o=t.group(e);o.name=`Straight infinity edge`,Ns(o,t,new fe({color:7392452,transparent:!0,opacity:.2,depthWrite:!1,roughness:.1,side:2}),Kc());let s=n.face+n.glass,c=a-n.level,l=[[n.face,a],[s-2,a],[s+4,a-2],[s+10,a-8],[s+16,a-25],[s+24,a-70],[s+27,n.rim],[s+27,n.level]],u=[],d=[],f=[];for(let e=0;e<=512;e++){let t=r+i*e/512,n=1.5*Math.sin(t*.047)+.8*Math.sin(t*.202)+.5*Math.sin(t*.59);for(let[i,[o,s]]of l.entries()){let p=(a-s)/c,m=u.length/3;u.push(t,s,o+p*n),d.push((t-r)/600,1-p),e&&i&&f.push(m-l.length-1,m,m-1,m-l.length-1,m-l.length,m)}}let p=new xe;p.setAttribute(`position`,new Lt(u,3)),p.setAttribute(`uv`,new Lt(d,2)),p.setIndex(f),p.computeVertexNormals();let m=wo(512,256);for(let e=0;e<512;e++){m.fillStyle=`rgba(190,242,240,`+(.075+.065*Math.sin(e*.23+3*Math.cos(e*.13))+.045*Math.cos(e*.81))+`)`,m.fillRect(e,0,1,256);for(let t=0;t<256;t+=32){let n=Math.sin(e*531+t*79)*329;n>200&&(m.fillStyle=`rgba(232,255,255,`+(n-200)/420+`)`,m.fillRect(e,t+Math.floor(n%28),1,6+n%18))}}let h=To(m);h.wrapS=h.wrapT=F;let _=new g(p,new fe({color:3905944,roughness:.17,clearcoat:.68,transparent:!0,opacity:.49,depthWrite:!1}));_.name=`Infinity spill`,_.renderOrder=1,o.add(_);let v=new g(p,new be({map:h,transparent:!0,depthWrite:!1}));return v.renderOrder=2,_.add(v),_}function tl(e,t){let{panels:n,bottom:r,top:i}=V.cover,a=t.group(e);a.name=`Removable thermal cover`,a.visible=!1;let o=t.mat(13951201,{metalness:.38,roughness:.34}),s=t.mat(2181448),c=t.mat(5469556);for(let[e,{outline:l,handles:u,tabs:d,angle:f}]of n.entries()){let n=t.group(a);n.name=`Insulated panel `+(e+1),$(n,s,r,i-3,l,[],3),$(n,o,i-3,i,An(l,11),[],1),$(n,c,i,i+1,An(l,23),[An(l,26)]);for(let[e,r]of d){let a=t.group(n,e,i,r);a.name=`Removable patio restraint`,t.block(a,s,0,4,52,38,6,104,2),t.block(a,c,0,5,85,48,8,45,3),t.block(a,t.bronze,0,12,8,45,24,16,3),t.drum(a,t.brass,0,11,85,8,4)}for(let[e,r]of u){let a=t.group(n,e,i,r,f);t.block(a,s,0,3,0,202,6,49,3),t.block(a,c,0,15,0,144,9,34,4);for(let e of[-1,1])t.block(a,c,e*72,10,0,15,16,34,4),t.drum(a,t.brass,e*89,7,0,6,3)}}return a}function nl(e,t){let{centre:[n,r],water:i,inside:a}=V,o=t.group(e,n,j,r,V.angle);o.name=`Terrace swim and plunge pool`;let s={...t,tile:Jc(t),xps:t.mat(14915641),isolation:t.mat(9652519)},c;for(let{name:e,key:t,bottom:n,top:r,outer:i}of V.layers){let a=t===`tile`&&r===V.floor,l=$(o,a?Yc(s.tile):s[t],n,r,i);l.name=e,a&&(c=l)}$c(o,t);let l=Wc(o,t);Qc(o,t);let u=Zc(o,t);u(V.displayC);let d=Xc(o,t,c);return $(o,Kc(),i-4,i,a).castShadow=!1,{bath:o,spill:el(o,s),reflection:qc(e),lightPool:d,swimButton:l,setTemperature:u,blanket:tl(o,t)}}function rl({bath:e,blanket:t},n){let r=new Yt;r.name=`Plunge section`,r.scale.setScalar(.001);let i=e.clone(),{bed:a,profile:o}=vn[0].tankSection,s=new ie(a.map(([e,t])=>new X(e,t))),c=new g(new $t(s,{depth:V.dryEnd-V.section.x,bevelEnabled:!1}),n.concrete);c.name=`Shared slab at tank`,c.rotation.y=Math.PI/2,c.position.x=V.section.x,i.add(c),i.position.set(0,j,V.section.x),i.rotation.set(0,Math.PI/2,0),r.add(i);let l=(e,t,n=-.1)=>{let i=new Ke(new ie(e.map(([e,t])=>new X(-e,t)))),a=new g(i,t);return a.position.set(0,j,n),r.add(a),a},u=Object.fromEntries(Object.entries({xps:16032572,isolation:12802098,stone:6970193,concrete:12499890,tile:2184017,steel:6452595,glass:6870988,water:2199441}).map(([e,t])=>[e,new be({color:t})])),d=n.mat(12297345),[f,p]=o.slice(-3,-1);l([f,p,[p[0],V.lip.base],[f[0],V.lip.base]],d);for(let{u:e,y:t,diameter:r}of V.edge.rails)l(Dn(32,r,[-V.width/2-e,t]),n.steel);l(a,n.mat(9671052));for(let{key:e,outline:t}of V.section.slices)l(t,u[e]);for(let{x:e,y:t,radius:r}of V.section.pipes)l(Dn(32,2*(r+V.thermal.lagging),[e,t]),u.tile,-.06),l(Dn(32,2*r,[e,t]),n.steel,-.03);let{cover:m}=V,h=l(Pn(m.end-m.start,m.thickness,[-m.end,m.bottom]),n.ivory),_=i.getObjectByName(t.name),v=l(V.section.water,new be({vertexColors:!0,transparent:!0,opacity:.66,depthWrite:!1})).geometry,y=new B(2194820),b=new B(10347738),x=v.attributes.position,S=[];for(let e=0;e<x.count;e++){let t=(x.getY(e)-V.floor)/(V.water-V.floor);S.push(...y.clone().lerp(b,t*t).toArray())}return v.setAttribute(`color`,new Lt(S,3)),{study:r,setCover(e){_.visible=h.visible=e}}}function il(e,t,{width:n,depth:r}){let i=t.group(e);i.name=`Schist trough with tussocks`,bs(i,t,0,148,0,n,296,r),t.block(i,t.iron,0,298,0,n+8,16,r+8),t.block(i,t.walnut,0,309,0,n-52,12,r-52);let a=[],o=[],s=[],c=n,l=()=>(c=c*16807%2147483647)/2147483647,u=Math.floor(n/256);for(let e=0;e<u;e++){let r=n*((e+.5)/u-.5),c=90*(l()-.5),d=205+l()*215;for(let e=0;e<105;e++){let e=l()*Math.PI*2,t=Math.cos(e),n=Math.sin(e),i=l(),u=d*(1-.37*i)*(.7+.45*l()),f=new B(7701320).lerp(new B(14135142),l());for(let e=0;e<=4;e++){let l=e/4,d=(50+165*l*l)*i,p=8*(1-l)+.25,m=a.length/3;for(let e of[-1,1])a.push(r+t*d+e*n*p,314+u*(l-.32*i*l**3),c+.58*n*d-e*t*p),o.push(...f.clone().multiplyScalar(.26+l).toArray());e&&s.push(m-2,m-1,m,m,m-1,m+1)}}let f=t.drum(i,t.iron,r+62,318,65*(e%2?1:-1),55,60,39,6);f.rotation.z=l()-.5}let d=new xe;d.setAttribute(`position`,new Lt(a,3)),d.setAttribute(`color`,new Lt(o,3)),d.setIndex(s),d.computeVertexNormals();let f=new g(d,t.mat(16777215,{vertexColors:!0,side:2}));f.receiveShadow=f.castShadow=!0,i.add(f)}function al(e,t){let{block:n,walnut:r,teal:i,oak:a}=t;for(let o of Object.values(S.benches)){let s=e(o),c=o.width;s.name=`Oak bench for `+o.seats;for(let e of[-c/2+56,0,c/2-56]){for(let t of[-212,230])n(s,r,e,195,t,67,390,67,6);n(s,r,e,361,21,70,78,556),t.beam(s,r,[e,358,-216],[e,894,-296],54,54),e&&(n(s,r,e,506,210,50,232,48,4),n(s,a,e,632,5,83,53,518,12))}for(let e=0;e<6;e++)n(s,a,0,422,-188+e*86,c,45,79,5);for(let e=0;e<5;e++)n(s,a,0,515+e*83,-200-e*12,c,75,42,6).rotation.x=-.15;let l=(c-104)/o.seats;for(let e=0;e<o.seats;e++)n(s,i,(e-(o.seats-1)/2)*l,473,35,l-18,58,463,19)}}function ol(e,t){let n=n=>{let{angle:r,level:i}=In(S,n.x,n.z),a=t.group(e,n.x,i,n.z,n.angle);return a.rotateOnWorldAxis(new Y(Math.cos(r),0,-Math.sin(r)),Math.atan(S.pitch.gradient)),a};for(let e of S.planters)il(n(e),t,e);al(n,t)}function sl(e,t){let n=t.group(e,U.x,In(S,U.x,U.z).level,U.z,0);n.name=`Drinking water`,t.block(n,t.green,0,492,0,U.width-45,984,U.depth-38,22);for(let e of[98,925])t.block(n,t.brass,0,e,0,U.width-32,26,U.depth-24,6);t.block(n,t.slate,0,997,0,U.width,54,U.depth),t.drum(n,t.iron,0,1027,22,134,9),t.drum(n,t.steel,0,1034,22,33,8),Ks(n,t.brass,[[0,1024,-136],[0,1315,-136],[0,1360,-90],[0,1360,0],[0,1318,22]],18)}function cl(e,t){let{lightPool:n,...r}=nl(e,t),i=Ys(e,t,it,S);return sl(e,t),ol(e,t),{...r,shower:i,terraceLight:n}}function ll(e,t){let{x:n,z:r,angle:i,width:a,depth:o,opening:s,head:c,travel:l,drawer:u}=At.towelReturn,{block:d,group:f,walnut:p,green:m,brass:h,oak:g}=t,_=f(f(e,n,0,r,i),0,0,-o);_.name=`Towel return`;for(let e of[-1,1])d(_,p,e*(a/2-17),c/2,o/2,34,c,o);d(_,g,0,c-22,o/2,a,44,o);let v=f(e,At.hooks.x,0,At.hooks.z,At.hooks.angle);v.name=`Robe hooks by stair`,d(v,p,0,1610,18,a,155,36);for(let e of[-1,0,1])d(v,h,e*220,1610,95,26,25,132,5),d(v,h,e*220,1632,158,26,70,26,5);let y=f(_,0,0,0,Math.PI);for(let[e,t]of[[360,720],[913,106]])d(y,m,0,e,-20,a-68,t,40,4);for(let e of[-1,1])d(y,m,e*(a/2-74),790,-20,80,140,40);d(y,t.iron,0,790,-48,a-228,140,12),d(y,h,0,714,2,a-189,18,20,4),t.sign(y,`TOWEL RETURN`,0,460,2,a-110);let b=o+Vt.crossWall;d(_,p,0,(c+700)/2,b-14,s,c-700,28);let x=f(_,0,0,b);x.name=`Staff hamper`;let S=u.depth-24,C=-24-S/2;d(x,g,0,350,-12,u.width,690,24,4),d(x,h,0,590,u.handle/2,230,26,u.handle,6),t.sign(x,`USED LINEN`,0,364,2,395);let w=s-54;d(x,t.steel,0,58,C,w,26,S);for(let e of[-1,1])d(x,t.steel,e*(w/2-9),353,C,18,570,S);d(x,t.steel,0,353,9-u.depth,w-36,570,18);for(let e of[421,494,567])d(x,t.linen,0,e,-241,w-64,73,360,23);return e=>{x.position.z=b+l*Number(e)}}function ul(e,t){let{x0:n,y0:r,w:i,h:a}=kn(gt.seat),o=t.group(e,n+i/2,0,r);o.name=`Street bench`,t.block(o,t.slate,0,-80,a/2,i,160,a);for(let e of[-i/2+124,i/2-124])t.block(o,t.iron,e,203,a/2,70,406,a-92);for(let e=0;e<6;e++)t.block(o,t.oak,0,436,61+e*77,i,60,70,5);for(let e=0;e<5;e++)t.block(o,t.oak,0,535+e*86,32,i,74,52,5)}function dl(t,n){let{block:r,group:i,lantern:a,walnut:o,iron:s,glass:c,brass:l}=n,{wall:u}=e;function d(e,t,i,a){let s=(t+i)/2;for(let n of[390,1740,2160])r(e,o,s,n,0,i-t,85,u+55);for(let s=0;s<=a;s++){let c=t+(i-t)*s/a;if(r(e,o,c,1270,0,86,1820,u+24),r(e,l,c,1270,u/2+16,10,1780,8),s===a)break;let d=(i-t)/a;r(e,n.reeded,c+d/2,1060,0,d-80,1300,18),r(e,n.reeded,c+d/2,1950,0,d-80,356,18)}}function f(e,t){let{a,b:s,type:c}=t,d=c===`service`,f=(a+s)/2,{rail:p,left:m,width:h}=oc(e,n,t,u),g=i(e,m,0,d?u/2+16:39),_=i(g,h/2,0,-39);if(d){let e=1420,t=(h-620)/2;r(_,o,0,e/2,0,h,e,78),r(_,o,0,1932,0,h,264,78);for(let e of[-1,1])r(_,o,e*(h-t)/2,1610,0,t,380,78);r(_,n.reeded,0,1610,0,620,380,24).name=`Staff door light`}else r(_,o,0,1032,0,h,2064,78);for(let e of[-1,1]){for(let t of[180,1920])r(_,l,0,t,e*43,s-a-130,18,9);if(r(_,l,s-f-171,928,e*96,42,476,47,14),d)n.sign(_,e>0?`SERVICE`:`EXIT`,0,1230,e*45,560);else{let t=(s-a-190)/9;for(let i=-4;i<=4;i++)r(_,i%2?n.oak:n.slat,i*t,1050,e*44,t-5,1690,12,3);for(let r of[280,1820])for(let i=-4;i<=4;i++)n.drum(_,l,i*t,r,e*53,10,8).rotation.x=Math.PI/2;n.panel(_,n.star,0,1280,e*55,648,648,e<0?Math.PI:0)}}return{hinge:g,rail:p}}function p(e,t,n,i,a,s,c){let d=(t+n)/2,f=s-a,p=a+f/2,m=(n-t)/i;for(let i of[a+24,s-24])r(e,o,d,i,0,n-t,48,u+22);for(let n=0;n<=i;n++){let a=n===0?22:n===i?-22:0;r(e,o,t+n*m+a,p,0,44,f-96,u+18),n<i&&r(e,c,t+(n+.5)*m,p,0,m-42,f-90,24)}r(e,l,d,a+40,-u/2-13,n-t,7,9)}let m;for(let e of Mt){let[h,g]=e.centre,_=i(i(t,h,0,g,e.angle),0,0,-u/2);for(let h of e.cuts){let{type:e,a:g,b:v,panes:y,sill:b,top:x}=h;if(e!==`stairDoor`){if(e===`window`)p(_,g,v,y,b,x,c);else if(e===`laundryLight`)d(_,g,v,y);else if(e===`high`||e===`privacy`||e===`lockerLight`)p(_,g,v,y,b,x,n.reeded);else{let c=f(_,h);if(e===`service`)m=c,$(t,n.slate,-160,0,He.outline).name=`Staff landing`,a(_,g-240,1680,260);else{$(t,n.slate,-160,0,gt.landing).name=`Covered entry`;let e=i(_,(g+v)/2,0,u/2);e.name=`Street entrance`;for(let t of[-1,1]){let c=i(e,t*1170,0,100);r(c,o,0,1130,0,162,2260,174);for(let e of[100,1780,2070])r(c,l,0,e,0,172,23,186);n.beam(c,o,[0,1770,34],[0,2160,1030],95,97),r(c,s,0,1680,164,54,48,208),a(c,0,1500,258)}for(let[e,a,o,s]of gt.beds){let c=i(t,e,0,a);r(c,n.slate,0,-80,0,o,160,s),il(c,n,{width:o-20,depth:s-20})}r(e,o,0,2185,75,2170,150,152),r(e,n.glow,0,2107,86,2070,7,20);for(let t=0;t<4;t++)for(let i of[-1,0,1])r(e,n.slate,i*714,-80,2300+t*600,708,160,594)}}}}}for(let[e,a]of Mt.entries()){let s=i(t,a.centre[0],0,a.centre[1],a.angle);for(let e of[105-a.length/2,a.length/2-105])r(s,o,e,1180,24,90,2360,104);if(e===1){ul(s,n);for(let e of[-1680,1680])il(i(s,e,0,360),n,{width:940,depth:526})}if(e!==1&&e!==2)continue;let c=e===1?3540:4450,u=i(s,e===1?-390:215,0,0);u.name=`Slatted oak screen over reeded glass`;for(let e of[835,2260])r(u,o,0,e,110,c+84,66,202),r(u,l,0,e-24,214,c+78,10,10);let d=Math.round(c/154);for(let e=0;e<=d;e++)r(u,n.oak,c*(e/d-.5),1547,115,42,1366,122,3)}return m}function fl(e,t,n){let r=new st(new N(.5,.5,1,8),t.iron,n.length),i=new b;for(let[e,{x:t,foot:a,top:o,post:s}]of n.entries()){let n=s?G.post:G.wire;i.makeScale(n,o-a,n).setPosition(t,(a+o)/2,0),r.setMatrixAt(e,i)}e.add(r)}function pl(e,t,n,r){let{from:[i,a],to:[o,s],length:c}=n,l=t.group(e,i,Rt.level,a,Math.atan2(a-s,o-i));t.beam(l,t.brass,[0,G.height,0],[c,G.height,0],30,36);let u=[];for(let{at:e,post:t}of ft(c)){if(e===0||e===c){let t=(e===0?n.from:n.to).map(Math.round).join();if(r.has(t))continue;r.add(t)}u.push({x:e,post:t,foot:-24,top:G.height})}fl(l,t,u)}function ml(e,t,n){let r=n.group(e);r.name=`External stair`,ws(r,n);let i=new Set;for(let e of v)pl(t,n,e,i);return r}function hl(e,t,n){for(let r of t){let{name:t,bottom:i,top:a,core:o,skins:s,material:c,fill:l,lining:u}=r,d=n.group(e,0,0,0,r.angle??0);if(d.name=t,t===`Shower divider`||t===`Changing divider`){let{x0:e,x1:r,y0:i,y1:o,w:c}=kn(s.flat());t===`Changing divider`?n.block(d,n.oak,e-6,a/2,(i+o)/2,12,a,o-i,3):n.block(d,n.oak,(e+r)/2,a/2,o+6,c+6,a,12,3)}let f=new g(he(r),n[c]);f.castShadow=f.receiveShadow=!0,f.name=`Steel studs and tracks`,f.userData.materialKey=c,d.add(f);let p=$(d,n[l],i+qt.gauge,a-qt.gauge,o);p.name=`ROCKWOOL infill`,p.userData.materialKey=l;for(let e of s){let t=$(d,n[u],i,a,e);t.name=`Fibre-cement lining`,t.userData.materialKey=u}}}function gl(t,n,r,i=!1){let{group:a,block:o,iron:s}=n,c=a(a(t,0,0,0,en),-D.x,0,-D.z),l=a(c),u=a(c),d=a(c);l.name=`Ground floor`,u.name=`Wraparound terrace`,d.name=`Foundation`,$(d,n.slate,-mn,0,e.envelope);let f=Ec(c,n,i),p=ml(c,u,n),{SHAFT:m}=r.d(`stove`),h=m.outside+2*m.rim;o(l,n.concrete,0,$e.plinth/2,0,h,$e.plinth,h).name=`Equipment plinth`,Ms(u,n);let g=a(c);g.name=`Sauna floor`,Tc(u,n,g,i);let _=cl(u,n),v=a(l);v.name=`Walls and windows`;let y=dl(v,n),b=a(l),x=a(l),S=a(l);b.name=`Service room`,x.name=`Changing room`,S.name=`Guest WC`;let C=a(b),w=sc(a(b,Nt.x,0,Nt.z,Nt.angle),n);w(0);let T=a(b,Vt.centre[0],0,Vt.centre[1],Vt.angle);T.name=`Delivery aisle to reception`;let E=Vt.opening[1]-Vt.opening[0];for(let e of[-1,1])o(T,s,e*(E/2-18),1050,0,36,2100,Vt.crossWall);o(C,s,Vt.centre[0],2090,Vt.centre[1],E-72,20,Vt.crossWall).rotation.y=Vt.angle,o(T,n.walnut,0,1040,0,E-72,2080,60);for(let e of[-1,1])o(T,n.brass,343,1020,e*56,26,330,53),n.sign(T,e>0?`STAFF`:`LOBBY`,0,1520,e*31,545);let O=a(x),{partition:k}=yt;for(let[e,t,r]of[[yt,Se.wc,`GUEST WC`],[an,Se.washroom,`WC`]]){let{left:i,door:[c,l]}=e;for(let e of t)hl(e.bottom?O:S,[e],n);let u=a(a(S,0,0,0,At.wcAngle),i-k/2,0,(c+l)/2,-Math.PI/2);u.name=r+` door`;let d=(l-c-54)/2;for(let e of[-1,1])o(u,n.oak,e*d/2,1050,0,d-5,2100,60,3);for(let e of[-1,1])o(u,s,e*(l-c)/2,1050,0,54,2100,k+18),o(u,n.brass,352,1010,e*62,156,27,68);n.sign(u,r,0,1580,34,650)}hl(x,[...Se.showers,...Se.bays],n);let A=ll(x,n);for(let e of Se.change)hl(e.bottom?O:x,[e],n);let j=Ts(x,O,n),{screen:[M,N],pocket:ee,screenZ:P}=At,te=a(x,0,0,0,At.wcAngle);for(let e of ee.cheeks)$(te,n.plaster,0,ee.height,e).name=`Pocket lining`;let F=a(te,M,0,P);F.name=`Sliding privacy screen`;let{leafWidth:ne,thickness:re}=ee;o(F,n.green,ne/2,292,0,ne-84,524,re-8),o(F,n.reeded,ne/2,1300,0,ne-84,1430,18);for(let e of[38,566,2028])o(F,n.oak,ne/2,e,0,ne,60,re);for(let e=0;e<=5;e++)o(F,n.oak,21+e*(ne-42)/5,1033,0,e%5?20:42,2050,re);for(let e of[-1,1])o(F,n.brass,21,1030,e*(re/2+2),31,212,4,3),o(F,s,21,1030,e*(re/2+5),18,176,2,2);o(F,n.brass,-1,1030,0,2,160,34),o(F,s,-2,1030,0,2,116,19);let ie=o(te,s,(M+ee.end)/2,2079,P,ee.end-M,42,62);n.sign(a(O,0,0,0,At.wcAngle),`CHANGING`,(M+N)/2,2250,At.screenZ+k/2+3,900);let I=ic(l,x,b,S,n);function ae(e,t){y.hinge.rotation.y=e?-Math.PI/2:0,w(0,t),y.rail.visible=C.visible=!t}function L(e,t){F.position.x=M+ee.gap+ee.travel*Number(e),ie.visible=O.visible=!t}return L(!1,!1),{ground:l,terrace:u,saunaFloor:g,base:d,flight:p,panelView:f,..._,...I,hamper:A,fireDoor:w,swingStairDoor:j,serviceDoors:ae,privacyScreen:L}}var _l=e=>(e-1.5)*Math.PI*.42;function vl(e){let t=e.children.find(e=>e.userData.inst?.no===`BD-437`),n=e.children.find(e=>e.userData.inst?.no===`BD-438`),r=wo(at.w*8,at.h*8);r.scale(8,8),r.fillStyle=`#142430`,r.fillRect(0,0,at.w,at.h),r.translate(at.w/2,at.h/2),r.strokeStyle=`#aa9770`,r.lineWidth=.5,r.strokeRect(-57,-47,114,94),r.textAlign=`center`,r.fillStyle=`#f1d099`,r.font=`bold 7px sans-serif`,r.fillText(`F R E S H   A I R`,0,-34),r.translate(0,9);for(let[e,t]of St.entries()){let n=Math.sin(_l(e)),i=-Math.cos(_l(e));r.lineWidth=1.4,r.beginPath(),r.moveTo(n*17,i*17),r.lineTo(n*22,i*22),r.stroke(),r.font=`bold 7px sans-serif`,r.fillStyle=`#f8f2e5`,r.fillText(t.label.split(` `)[0].toUpperCase(),n*35,i*32+2),t.id===`full`&&(r.fillStyle=`#f1d099`,r.font=`bold 4px sans-serif`,r.fillText(`WARM-UP`,n*35,i*32+9))}let i=new g(new Ne(at.w,at.h),new be({map:To(r),toneMapped:!1}));i.position.z=at.depth+.15,i.name=`Fan scale`,t.add(i);let a=new g(new x(2.6,10,.6),new be({color:16774094}));a.position.set(0,9,18.2),a.name=`Selector index`,n.add(a);let o=e=>{n.rotation.z=-_l(St.findIndex(t=>t.id===e))};return o(`full`),o}function yl(){let e=7,t=Uint8Array.from({length:48**3},()=>(e=Math.imul(e,1664525)+1013904223>>>0,e>>>24)),n=new Fe(t,48,48,48);return n.format=Te,n.minFilter=n.magFilter=cn,n.wrapS=n.wrapT=n.wrapR=F,n.needsUpdate=!0,n}function bl(e,t){let n=new Yt;n.name=`Ember bed`;let r={value:0},i=new N(46,47,470,8),a=new z({color:2494739,roughness:.95,flatShading:!0});a.onBeforeCompile=e=>{e.uniforms.field={value:t},e.uniforms.heat=r,e.vertexShader=`varying vec3 bark;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
bark = position;`),e.fragmentShader=`varying vec3 bark; uniform highp sampler3D field; uniform float heat;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
        vec3 uv = bark*vec3(.003,.00055,.003);
        float grain = texture(field,uv).r*.66 + texture(field,uv*5.).r*.34;
        totalEmissiveRadiance = heat*(vec3(.038,.003,.001) + vec3(1.3,.09,.004)*smoothstep(.52,.83,grain));
      `)};for(let t=0;t<4;t++){let r=new Yt;r.position.y=e+47+t*93,r.rotation.y=.42+t*1.52,n.add(r);for(let e of[-168,-56,56,168]){let n=new g(i,a);n.position.z=e,n.rotation.z=Math.PI/2,n.rotation.y=.04*Math.sin(e+t),r.add(n)}}return{group:n,top:e+372,setIntensity(e){r.value=e}}}function xl(e,t,n){let{LEVEL:r}=e.d(`stove`),i=r.baffleTop-24,a=e.d(`stove/firebox`).POT.bore-.5,o=n-.07*(i-n),s=i-o,c={field:{value:t},seconds:{value:0},wood:{value:0},bed:{value:n},bore:{value:a},cap:{value:i},halfHeight:{value:s/2},centre:{value:(i+o)/2},cut:{value:new hn(0,0,0,1)}},l=new R({transparent:!0,depthWrite:!1,uniforms:c,vertexShader:`
      varying vec3 surface, ray;
      void main() {
        surface = position;
        mat4 toLocal = inverse(modelViewMatrix);
        ray = isOrthographic ? (toLocal * vec4(0.,0.,-1.,0.)).xyz
                             : position - toLocal[3].xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      varying vec3 surface, ray;
      uniform sampler3D field;
      uniform float seconds, bore, wood, bed, cap, halfHeight, centre;
      uniform vec4 cut;
      float noiseAt(vec3 p) { return textureLod(field,p,0.).r; }

      float logFire(vec3 q, float height) {
        float y=(q.y-bed)/height;
        if (y<-.07 || y>1.) return 0.;
        vec3 uv=q*vec3(.00036,.000119,.00036);
        uv.y-=seconds*.107;
        vec2 curl=vec2(noiseAt(uv*.51),noiseAt(uv*.56+.36))-.5;
        uv.xz+=curl*.067;
        float radius=length(q.xz+curl*128.)/mix(255.,355.,wood);
        if (radius>1.12) return 0.;
        float drift=noiseAt(uv*vec3(.68,.54,.68)+.15);
        float grain=.63*noiseAt(uv)+.26*noiseAt(uv*2.16)+.11*noiseAt(uv*4.9);
        float heat=grain+.57*(drift-.5)-.175-.32*radius-.48*y;
        float density=smoothstep(.02,.18,heat)*smoothstep(-.06,.07,y)
          *(1.-smoothstep(.77,1.,radius))*(1.-smoothstep(.82,1.,y));
        float coals=.03*grain*smoothstep(-.07,.01,y)*(1.-smoothstep(.035,.22,y))
          *(1.-smoothstep(.6,1.,radius));
        return density*(.009+.097*max(heat,0.))+coals;
      }

      void main() {
        vec3 stepD=normalize(ray)*12.;
        float jitter=fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        vec3 p=surface+stepD*jitter;
        float embers=0.;
        float woodHeight=mix(218.,cap-bed,wood);
        for(int i=0;i<110;i++,p+=stepD) {
          if(abs(p.y)>halfHeight || dot(p.xz,p.xz)>bore*bore) break;
          vec3 q=vec3(p.x,p.y+centre,p.z);
          if(dot(cut,vec4(q,1.))<0.) continue;
          embers+=logFire(q,woodHeight);
        }
        embers*=sqrt(wood);
        float orange=1.-exp(-6.*embers);
        vec3 amber=vec3(1.,.046,.001)+vec3(0.,.72,.19)*smoothstep(.07,.92,embers);
        gl_FragColor=vec4(amber,orange);
        #include <colorspace_fragment>
      }`}),u=new g(new N(a,a,s,56),l);u.name=`Wood fire`,u.position.y=c.centre.value,u.renderOrder=1,u.visible=!1;let d;return{mesh:u,setIntensity(e){c.wood.value=e,e||(d=void 0)},tick(e){d!=null&&(c.seconds.value+=Math.min(.085,(e-d)/1e3)),d=e;let t=c.seconds.value;return c.wood.value*(1+.086*Math.sin(t*7.2)+.059*Math.sin(t*12.3))},section(e){let t=c.cut.value;if(!e)return t.set(0,0,0,1);let{x:n,y:r,z:i}=e.normal;t.set(n,r,i,e.constant*1e3+r*j)}}}function Sl(e,t,n){let r={value:0},i={value:0},a=(ae+t.winSill)/1e3,o=new X(...[t.top,t.middle].map(e=>(ae+e.h-t.timber.board)/1e3)),s=new Map,c=new Map;for(let t of e){let e=t.userData.inst.no,l=/^BD-(146[A-Z]?|148[ACD])$/.test(e);if(!l&&!/^BD-(148B?|14[57][A-Z]|185|134|135|111A|112A)$/.test(e))continue;let u=l?s:c;if(!u.has(t.material)){let e=t.material.clone();e.defines=l?{RISER:1}:{},e.onBeforeCompile=e=>{e.uniforms.stripPower=r,e.uniforms.bounce=i,e.uniforms.panes={value:n},e.uniforms.seats={value:o},e.vertexShader=`varying vec3 atRoom;
`+e.vertexShader.replace(`#include <project_vertex>`,`
            #include <project_vertex>
            atRoom = (modelMatrix * vec4(transformed,1.)).xyz;
          `),e.fragmentShader=`
          varying vec3 atRoom;
          uniform float stripPower, bounce;
          uniform vec2 seats;
          uniform sampler2D panes;
        `+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`
            #include <emissivemap_fragment>
            #ifdef RISER
              float fall = (atRoom.y < seats.y ? seats.y : seats.x) - atRoom.y;
              float pool = exp(-fall*15.) + 1.2*exp(-fall*66.);
              totalEmissiveRadiance += stripPower * pool * vec3(1.87,.57,.105) * diffuseColor.rgb;
            #else
              float sector = floor(atan(-atRoom.x,atRoom.z)/${tt} + .5);
              float wall = mod(sector + ${Je+1}.,7.);
              float x = dot(atRoom.xz,vec2(cos(sector*${tt}),sin(sector*${tt})));
              float index = wall > 1. ? wall-1. : wall;
              vec2 centre = vec2(mod(index,2.), 2.-floor(index/2.)) + .5;
              vec2 uv = (centre - vec2(clamp(x*.52,-.38,.38),.13)) / vec2(2.,3.);
              vec3 colour = textureLod(panes,uv,7.).rgb;
              float dist = abs(atRoom.y - ${a});
              float pool = (1.-smoothstep(.68,1.04,abs(x))) * exp(-dist * 5.);
              if (wall != 1.) totalEmissiveRadiance += bounce * colour * pool * .48;
            #endif
          `)},u.set(t.material,e)}t.material=u.get(t.material)}return{strength:r,bounce:i}}function Cl(e,t,n,r,i,{apron:a}={}){let o=ee(),{ROOM:s}=o.d(`building/room`),c=se,l=t.group(e,0,ae,0,c),d=Jo(o.top(`building`),r);l.name=`Upper sauna`,l.add(d.root),Ao(d.meshes,o);let{facade:f,landscape:p}=ms(o,d.meshes,i,{stack:n,stackBase:s.walk.top,apron:a});if(f.name=`Exterior trim`,l.add(f),p){let[t,n]=bn(en/tt,gt.entryX-D.x,gt.siteCentreZ-D.z);p.position.set(t,0,n),p.rotation.y=en,e.add(p)}for(let e of d.meshes)e.material=e.userData.material,e.receiveShadow=!0,e.castShadow=!e.material.transparent;let m=d.groups.get(`fan-control`),h=t.group(e,0,ae,0,c);h.add(m);let _=vl(m),v=Sl(d.meshes,s,r.artGlass.map),y=d.meshes.filter(e=>[`BD-124`,`BD-125`,`BD-137`].includes(e.userData.inst.no));function b(e,t,n){A.color.setHex(e?6768437:9601652),v.strength.value=e,v.bounce.value=t?n:0;for(let e of y)e.visible=t}function x(e){return Array.from({length:7},(t,n)=>{let r=(n+.5)*tt;return new X(Math.cos(r),-Math.sin(r)).multiplyScalar(e/Math.cos(tt/2))})}let{WALK:S,CEILING:C}=o.d(`building/sauna`),w=t.group(e,0,ae,0,c),T=new ie(x(S.tile.in)),{POT:E}=n.d(`stove/firebox`),O=e=>new u(e.ring.map(([e,t])=>new X(e,-t)));T.holes.push(O(E.surround));let k=s.walk.top+E.collarBottom;for(let[e,t,n]of[[E.insulated,0,k],[E.steel,k,s.walk.top]]){let i=new ie(O(E.surround).getPoints());i.holes.push(O(e));let a=new g(new $t(i,{depth:n-t,bevelEnabled:!1}),r.firebrick);a.position.y=t,a.rotation.x=-Math.PI/2,a.name=`Hearth perimeter joint allowance`,w.add(a)}let A=r.firebrick.clone(),j=new g(new $t(T,{depth:s.walk.top,bevelEnabled:!1}),A);j.rotation.x=-Math.PI/2,j.receiveShadow=!0,j.name=`Hearth surround`,w.add(j);function M(e){let t=jn.includes(e);h.visible=t||[`section`,`ground`,`service`,`fan`,`storage`,`plant`,`checkin`].includes(e),d.groups.get(`supply`).visible=t||e===`section`,l.visible=t||[`section`,`upper`,`sauna`].includes(e),w.visible=l.visible||[`service`,`storage`,`plant`,`fan`].includes(e);let n=[`sauna`,`seat`].includes(e);p&&(p.visible=t&&e!==`seat`||[`service`,`storage`,`plant`].includes(e)),d.groups.get(`roof`).visible=t||e===`section`;for(let e of[`eaves-walls`,`roof-frame`,`roofing`,`gutters`])d.groups.get(e).visible=t;d.groups.get(`sauna-ceiling`).visible=t||e===`section`,d.groups.get(`porch`).visible=!n,f.visible=t&&!n}let N=o.moves.controls.find(e=>e.id===`saunaDoors`);function P(e){qo(d.groups,N,e),i()}return{view:M,saunaDoor:P,lighting:b,setFan:_,room:s,ring:C.ring,dial:m.children.find(e=>e.userData.inst?.no===`BD-438`)}}function wl(e,t){let n=new ie;n.moveTo(0,-8),n.lineTo(8,4),n.lineTo(-8,4),n.closePath();for(let r of[-1,1]){for(let[n,i,a,o]of[[19,4,34.5,t.stainless],[15,5,39,t.castiron]]){let t=new g(new N(n,n,i,36),o);t.rotation.x=Math.PI/2,t.position.set(0,r*23,a),e.add(t)}let i=new g(new Ke(n),t.ceramic);i.position.set(0,r*23,41.6),r>0&&(i.rotation.z=Math.PI),e.add(i)}}function Tl(e,t,n,r){let{root:i,groups:a,meshes:o}=Jo(t.top(`stove`),n);e.add(i),i.position.y=j;let s=o.find(e=>e.userData.inst.no===`GS-607`).userData.inst,c=yl(),l=bl(s.box.max[1],c),u=xl(t,c,l.top);i.add(u.mesh,l.group);let d=n.glass.clone();d.opacity=.047,d.envMapIntensity=.45;let f=r.mat(16037220,{metalness:.54,roughness:.29}),p=r.mat(3630445,{metalness:.33}),m=r.mat(15105830,{metalness:.4,roughness:.36,side:2}),h={"GS-401":r.iron,"GS-409":r.iron,"GS-410":r.iron,"GS-414":r.iron,"GS-415":r.iron,"GS-551":r.steel,"GS-552":r.steel,"GS-553":r.steel,"GS-554":r.brass,"GS-750":p,"GS-531":r.steel,"GS-533":r.steel,"GS-754":r.brass,"GS-755":p,"GS-756":r.steel,"GS-757":f,"GS-759":f,"GS-766":f,"GS-764":r.brass,"GS-767":m,"GS-768":m,"GS-769":r.steel,"GS-772":r.steel,"GS-779":r.steel,"GS-858":m},{CAP:g}=t.d(`stove/igniter`);for(let e of o){let{no:t}=e.userData.inst;t===`GS-739`&&wl(e,n),h[t]&&(e.material=h[t]),e.castShadow=!e.material.transparent,e.receiveShadow=!0}let _=Mc(t);i.add(_);let v=[...a.values()].filter(e=>e.userData.node.motion===`lift`),{stroke:y}=t.d(`stove`).HEARTH,{LOCK:b}=t.d(`stove/lift`),x=a.get(`lock-bolt`),S=y,C=o.filter(e=>e.userData.inst.part.render===`liftGlass`),w=!1,T=!1;function E(){let e=S===y&&w&&T;l.group.visible=u.mesh.visible=e;for(let t of C){t.material=e?d:t.userData.material;for(let n of t.children)n.visible=!e}}function D(e){T=e>0,l.setIntensity(e),u.setIntensity(e),E()}function O(e){S=e,E(),_.visible&&(e=y);let n=e===y;x.position.set(...n?b.home:b.store),x.rotation.z=n?0:-Math.PI/2;for(let n of v)n.position.y=n.userData.base.y+ln(t,e)}function k(e,t){let n=jn.includes(e);w=n||e===`workshop`,_.visible=e===`air`,O(S);let r=[`checkin`,`ground`,`service`,`fan`,`storage`,`plant`,`change`,`bathroom`,`washroom`,`bays`,`shower`].includes(e),i=[`upper`,`sauna`,`seat`].includes(e),a=e===`lift`||e===`section`;for(let s of o){let{no:o,path:c,box:l}=s.userData.inst;if(e===`air`){s.visible=c.includes(`crown`)&&!c.includes(`igniter`)&&!Tn.has(o)||c.includes(`grate-plate`)||c.includes(`charge-cage`)||o===`GS-401`;continue}let u=c.includes(`door`)||c.includes(`shaft`)&&!c.includes(`shaft-supports`)||c.includes(`control`)||o===`GS-722`,d=c.includes(`flue`)&&o!==`GS-401`,f=e===`section`&&[`GS-403`,`GS-405`,`GS-408`,`GS-411`].includes(o),p=c.includes(`firebox`)||c.includes(`hearth`);s.visible=!(r&&l.min[1]>=-1||i&&!p&&l.max[1]<=0||a&&!t&&u&&o!==`GS-506`||e===`lift`&&(o===`GS-740`||c.includes(`flue`))||d&&!n&&!f||o===`GS-401`&&[`upper`,`sauna`,`ground`,`service`,`storage`,`plant`,`bathroom`,`washroom`,`bays`,`shower`,`change`].includes(e))}}function A(e){let{DOOR:n,LEAVES:r}=t.d(`stove/door`);for(let t of r){let r=a.get(`door-`+t.id);r.rotation.y=e?n.swing:0}}return{view:k,travel:O,portCap:e=>On(a.get(`port-cap`),a.get(`cap-bar`),g,e),openDoors:A,meshes:o,flame:u,setFire:D,warmGlass:d}}export{Gc as a,ks as c,Yo as d,Ro as f,yo as h,rl as i,Ss as l,Mo as m,Cl as n,jc as o,Bo as p,gl as r,Hs as s,Tl as t,ps as u};