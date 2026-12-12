import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS, clamp, sp} from '../lib';
import T from './timeline.json';

/**
 * Reel "Acto de Gala · Egresados 2026": placas por 15 años de trayectoria, banderas, el video,
 * el ingreso y la tira de gorras, en el orden que mandó Kevin. Los videos llevan su audio real;
 * la música propia (audio/make_audio_gala.py) suena sólo en fotos, portada y cierre.
 */

type Toma = {seg: number; foto?: string; video?: string; desde?: number; vol?: number; volanta?: string; titulo?: string; sub?: string; apaisada?: boolean; entera?: boolean; top?: number; alto?: number; intro?: boolean; logo?: boolean; lento?: boolean};
const TOMAS = T.tomas as Toma[];
const FPS = T.fps;
const XF = 8;
export const inicios = TOMAS.reduce<number[]>((acc, t, i) => [...acc, i === 0 ? 0 : acc[i - 1] + Math.round(TOMAS[i - 1].seg * FPS)], []);
const FIN = inicios[inicios.length - 1] + Math.round(TOMAS[TOMAS.length - 1].seg * FPS);
const FIN_VIDEOS = Math.max(...TOMAS.map((t, i) => (t.video ? inicios[i] + Math.round(t.seg * FPS) : 0)));
export const GALA_FRAMES = FIN + Math.round(T.cierre * FPS);

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

const Media: React.FC<{t: Toma; n: number}> = ({t, n}) => {
	const f = useCurrentFrame();
	const z = (t.lento ? 1.08 : 1.04) - (t.lento ? 0.08 : 0.04) * ease(f, 0, n);
	const src = t.foto ? staticFile(`img/gala/${t.foto}.jpg`) : staticFile(`video/gala/${t.video}.mp4`);
	const vol = (fr: number) => (t.vol ?? 0) * interpolate(fr, [0, 10, n - 12, n], [0, 1, 1, 0], clamp);
	const el = (style: React.CSSProperties, muted = false) =>
		t.foto ? <Img src={src} style={style} /> : <OffthreadVideo src={src} startFrom={Math.round((t.desde ?? 0) * FPS)} muted={muted || !t.vol} volume={vol} style={style} />;
	if (t.entera) {
		// foto completa (sin recortar los costados), con un zoom hacia atrás suave
		const za = 1.18 - 0.18 * ease(f, 0, n);
		return (
			<AbsoluteFill style={{background: C.noche}}>
				{el({position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(36px) brightness(0.5)', transform: 'scale(1.25)'}, true)}
				<div style={{position: 'absolute', left: 0, right: 0, top: t.top ?? 420, height: t.alto ?? 1440, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.45)'}}>{el({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${za})`})}</div>
			</AbsoluteFill>
		);
	}
	if (t.apaisada) {
		return (
			<AbsoluteFill style={{background: C.noche}}>
				{el({position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(36px) brightness(0.5)', transform: 'scale(1.25)'}, true)}
				<div style={{position: 'absolute', left: 30, right: 30, top: 700, height: 780, padding: 14, background: C.papel, borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
					<div style={{width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden'}}>{el({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`})}</div>
				</div>
			</AbsoluteFill>
		);
	}
	return <AbsoluteFill style={{background: C.noche}}>{el({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`})}</AbsoluteFill>;
};

const Textos: React.FC<{t: Toma}> = ({t}) => {
	const f = useCurrentFrame();
	const s = sp(f, 6, {damping: 14, stiffness: 150});
	const sub = ease(f, 26, 44);
	if (t.logo && !t.titulo && !t.intro) {
		return (
			<div style={{position: 'absolute', top: 230, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, s * 2)}}>
				<div style={{width: 250, height: 250, borderRadius: '50%', background: C.papel, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * Math.min(s, 1)})`}}>
					<Img src={staticFile('img/escudo.png')} style={{width: 175}} />
				</div>
			</div>
		);
	}
	if (!t.titulo && !t.volanta && !t.intro) return null;
	return (
		<>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: t.intro ? 1000 : 820, background: 'linear-gradient(180deg, rgba(11,20,64,0.85) 0%, rgba(11,20,64,0.45) 60%, rgba(11,20,64,0) 100%)'}} />
			<div style={{position: 'absolute', top: t.intro ? 200 : 250, left: 56, right: 56, textAlign: 'center', opacity: Math.min(1, s * 2), transform: `translateY(${(1 - Math.min(s, 1)) * 40}px)`}}>
				{t.intro ? (
					<>
						<div style={{display: 'flex', justifyContent: 'center', marginBottom: 26}}>
							<div style={{width: 240, height: 240, borderRadius: '50%', background: C.papel, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * Math.min(s, 1)})`}}>
								<Img src={staticFile('img/escudo.png')} style={{width: 168}} />
							</div>
						</div>
						<div style={{fontFamily: SANS, fontWeight: 700, fontSize: 32, letterSpacing: '0.16em', color: C.sol, marginBottom: 12}}>NIVEL SECUNDARIO</div>
						<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 100, lineHeight: 1.02, letterSpacing: '-0.02em', color: C.papel}}>
							Acto de <span style={{color: C.sol}}>Gala</span>
						</div>
						<div style={{fontFamily: SANS, fontWeight: 600, fontSize: 38, color: C.doradoClaro, marginTop: 14, opacity: sub}}>Egresados 2026</div>
					</>
				) : (
					<>
						{t.volanta && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: C.sol, marginBottom: 12}}>{t.volanta}</div>}
						{t.titulo && <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 96, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.papel, textShadow: '0 6px 30px rgba(11,20,64,0.6)'}}>{t.titulo}</div>}
						{t.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: C.doradoClaro, marginTop: 16, opacity: sub}}>{t.sub}</div>}
					</>
				)}
			</div>
		</>
	);
};

const Toma: React.FC<{t: Toma; n: number; primera: boolean}> = ({t, n, primera}) => {
	const f = useCurrentFrame();
	const op = primera ? ease(f, 0, 14) : ease(f, 0, XF);
	return (
		<AbsoluteFill style={{opacity: op}}>
			<Media t={t} n={n} />
			<Textos t={t} />
		</AbsoluteFill>
	);
};

/** Confeti dorado y tricolor que cae sobre el cierre. */
const Confeti: React.FC = () => {
	const f = useCurrentFrame();
	const r = (i: number) => {
		const x = Math.sin(i * 12.9898) * 43758.5453;
		return x - Math.floor(x);
	};
	const cols = [C.sol, C.dorado, C.doradoClaro, C.celeste, C.papel];
	return (
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: 70}, (_, i) => {
				const v = 6 + r(i + 4) * 7;
				const y = ((r(i + 9) * 2200 + f * v) % 2200) - 160;
				const x = r(i) * 1080 + Math.sin(f / 11 + i) * 28;
				const w = 9 + r(i + 7) * 9;
				return <rect key={i} x={x} y={y} width={w} height={w * 1.7} rx={2} fill={cols[i % cols.length]} opacity={0.9} transform={`rotate(${f * (4 + r(i) * 6) + i * 30} ${x + w / 2} ${y + w})`} />;
			})}
		</svg>
	);
};

/** Cierre de gala: fondo azul noche con confeti, escudo, "Promo 2026" y la foto del equipo del colegio. */
const Cierre: React.FC = () => {
	const f = useCurrentFrame();
	const s = sp(f, 4, {damping: 12, stiffness: 110});
	const foto = sp(f, 30, {damping: 14, stiffness: 90});
	const brillo = 0.5 + 0.5 * Math.sin(f / 9);
	return (
		<AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #1d2c75 0%, ${C.noche} 70%)`, alignItems: 'center', opacity: ease(f, 0, 14)}}>
			<Confeti />
			<div style={{position: 'absolute', top: 150, width: 210, height: 210, borderRadius: '50%', background: C.papel, boxShadow: `0 0 0 7px ${C.dorado}, 0 0 ${40 + 30 * brillo}px rgba(255,200,80,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.7 + 0.3 * Math.min(s, 1)})`}}>
				<Img src={staticFile('img/escudo.png')} style={{width: 140}} />
			</div>
			<div style={{position: 'absolute', top: 410, fontFamily: SANS, fontWeight: 700, fontSize: 32, letterSpacing: '0.22em', color: C.doradoClaro, opacity: ease(f, 10, 24)}}>¡FELICITACIONES, EGRESADOS!</div>
			<div style={{position: 'absolute', top: 460, fontFamily: DISPLAY, fontWeight: 700, fontSize: 132, lineHeight: 1, letterSpacing: '-0.02em', color: C.papel, opacity: ease(f, 16, 32), transform: `translateY(${(1 - ease(f, 16, 32)) * 40}px)`}}>
				Promo <span style={{color: C.sol}}>2026</span>
			</div>
			<div style={{position: 'absolute', top: 660, left: 60, right: 60, height: 720, borderRadius: 26, overflow: 'hidden', boxShadow: `0 0 0 5px ${C.dorado}, 0 30px 70px rgba(0,0,0,0.5)`, opacity: Math.min(1, foto * 1.5), transform: `translateY(${(1 - Math.min(foto, 1)) * 80}px) scale(${0.94 + 0.06 * Math.min(foto, 1)})`}}>
				<Img src={staticFile('img/gala/equipo.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.06 - 0.06 * ease(f, 30, 210)})`}} />
			</div>
			<div style={{position: 'absolute', top: 1430, left: 60, right: 60, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 700, fontSize: 54, lineHeight: 1.1, color: C.papel, opacity: ease(f, 60, 80)}}>
				¡Éxitos en el camino <span style={{color: C.sol}}>que empieza!</span>
			</div>
			<div style={{position: 'absolute', top: 1520, left: 60, right: 60, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.doradoClaro, opacity: ease(f, 74, 94)}}>Con cariño, el equipo del Instituto Álvarez Condarco</div>
		</AbsoluteFill>
	);
};

export const GalaEgresados: React.FC = () => {
	const f = useCurrentFrame();
	return (
	<AbsoluteFill style={{background: C.noche, fontFamily: SANS}}>
		<Audio src={staticFile('gala/soundtrack.wav')} />
		{TOMAS.map((t, i) => {
			const a = inicios[i];
			const n = Math.round(t.seg * FPS);
			return (
				<Sequence key={i} from={a} durationInFrames={n + (i < TOMAS.length - 1 ? XF : 0)} layout="none">
					<Toma t={t} n={n} primera={i === 0} />
				</Sequence>
			);
		})}
		<Sequence from={FIN} layout="none">
			<Cierre />
		</Sequence>
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 16}}>
			{[C.sol, C.celeste, C.bordo].map((c) => (
				<div key={c} style={{flex: 1, background: c}} />
			))}
		</div>
		{/* destello blanco que une la tira de gorras con el cierre */}
		<AbsoluteFill style={{background: C.papel, opacity: interpolate(f, [FIN_VIDEOS - 10, FIN_VIDEOS, FIN_VIDEOS + 14], [0, 0.9, 0], clamp), pointerEvents: 'none'}} />
		{/* fundido a negro al final del cierre */}
		<AbsoluteFill style={{background: '#000', opacity: interpolate(f, [GALA_FRAMES - 20, GALA_FRAMES - 1], [0, 1], clamp)}} />
	</AbsoluteFill>
	);
};
