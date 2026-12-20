import React from 'react';
import {AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS, clamp, sp} from '../lib';
import T from './timeline.json';

/** Paleta cálida de fiesta (pieza interna, informal: sin los colores institucionales). */
const F = {oro: '#FFC857', coral: '#FF6B6B', rosa: '#FF8FB1', naranja: '#FF9F43', crema: '#FFF6E9', noche: '#1E1410', tinta: '#3A1F12'};

/**
 * Reel "Despedida de año 2026" del equipo del Instituto Álvarez Condarco: fotos y los mejores
 * momentos de cada video en el orden enviado, con su sonido original; música cálida de fondo
 * (audio/make_audio_fiesta.py) que baja bajo los videos. Cierre: gracias por el año compartido.
 */

type Toma = {seg: number; foto?: string; video?: string; desde?: number; vol?: number; volanta?: string; titulo?: string; sub?: string; apaisada?: boolean; stickers?: {x: number; y: number; w: number; h: number; rot: number; bg: string; texto: string}[]; entera?: boolean; intro?: boolean; lento?: boolean};
const TOMAS = T.tomas as Toma[];
const FPS = T.fps;
const XF = 8;
export const inicios = TOMAS.reduce<number[]>((acc, t, i) => [...acc, i === 0 ? 0 : acc[i - 1] + Math.round(TOMAS[i - 1].seg * FPS)], []);
const FIN = inicios[inicios.length - 1] + Math.round(TOMAS[TOMAS.length - 1].seg * FPS);
export const FIESTA_FRAMES = FIN + Math.round(T.cierre * FPS);

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

const Media: React.FC<{t: Toma; n: number}> = ({t, n}) => {
	const f = useCurrentFrame();
	const z = (t.lento ? 1.08 : 1.04) - (t.lento ? 0.08 : 0.04) * ease(f, 0, n);
	const src = t.foto ? staticFile(`img/fiesta/${t.foto}.jpg`) : staticFile(`video/fiesta/${t.video}.mp4`);
	const vol = (fr: number) => (t.vol ?? 0) * interpolate(fr, [0, 10, n - 12, n], [0, 1, 1, 0], clamp);
	const el = (style: React.CSSProperties, muted = false) =>
		t.foto ? <Img src={src} style={style} /> : <OffthreadVideo src={src} startFrom={Math.round((t.desde ?? 0) * FPS)} muted={muted || !t.vol} volume={vol} style={style} />;
	if (t.entera) {
		// foto completa (sin recortar los costados), con un zoom hacia atrás suave
		const za = 1.18 - 0.18 * ease(f, 0, n);
		return (
			<AbsoluteFill style={{background: F.noche}}>
				{el({position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(36px) brightness(0.5)', transform: 'scale(1.25)'}, true)}
				<div style={{position: 'absolute', left: 0, right: 0, top: 420, height: 1440, overflow: 'hidden'}}>{el({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${za})`})}</div>
			</AbsoluteFill>
		);
	}
	if (t.apaisada) {
		return (
			<AbsoluteFill style={{background: F.noche}}>
				{el({position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(36px) brightness(0.5)', transform: 'scale(1.25)'}, true)}
				<div style={{position: 'absolute', left: 30, right: 30, top: 700, height: 780, padding: 14, background: F.crema, borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
					<div style={{width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden'}}>{el({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`})}</div>
				</div>
			</AbsoluteFill>
		);
	}
	return <AbsoluteFill style={{background: F.noche}}>{el({width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`})}</AbsoluteFill>;
};

/** Stickers festivos que tapan los carteles del mural en la portada (coordenadas del cuadro 1080×1920). */
const STICKERS: {x: number; y: number; w: number; h: number; rot: number; bg: string; color: string; lineas: string[]; at: number}[] = [
	{x: 150, y: 950, w: 340, h: 230, rot: -7, bg: F.oro, color: F.noche, lineas: ['FIESTA'], at: 30},
	{x: 880, y: 535, w: 330, h: 230, rot: 7, bg: F.crema, color: F.tinta, lineas: ['AMISTAD'], at: 38},
	{x: 905, y: 760, w: 300, h: 160, rot: -5, bg: F.naranja, color: F.tinta, lineas: ['¡A', 'BAILAR!'], at: 46},
	{x: 900, y: 985, w: 320, h: 250, rot: 4, bg: F.coral, color: F.crema, lineas: ['ALEGRÍA'], at: 54},
	{x: 385, y: 1215, w: 330, h: 140, rot: 4, bg: F.crema, color: F.coral, lineas: ['¡BRINDEMOS!'], at: 62},
	{x: 762, y: 1268, w: 96, h: 96, rot: -10, bg: F.oro, color: F.noche, lineas: ['★'], at: 70},
];

const Portada: React.FC = () => {
	const f = useCurrentFrame();
	const s = sp(f, 6, {damping: 14, stiffness: 150});
	return (
		<>
			{STICKERS.map((k, i) => {
				const e = sp(f, k.at, {damping: 9, stiffness: 170});
				return (
					<div key={i} style={{position: 'absolute', left: k.x - k.w / 2, top: k.y - k.h / 2, width: k.w, height: k.h, borderRadius: 28, background: k.bg, border: `6px solid ${F.crema}`, boxShadow: '0 14px 30px rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `rotate(${k.rot}deg) scale(${Math.min(e, 1.08)})`, opacity: Math.min(1, e * 2)}}>
						{k.lineas.map((l) => (
							<div key={l} style={{fontFamily: DISPLAY, fontWeight: 800, fontSize: k.lineas.length > 1 ? 60 : k.lineas[0].length <= 7 ? 66 : 50, lineHeight: 1.0, letterSpacing: '0.01em', color: k.color}}>{l}</div>
						))}
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 760, background: 'linear-gradient(0deg, rgba(30,20,16,0.92) 0%, rgba(30,20,16,0.6) 55%, rgba(30,20,16,0) 100%)'}} />
			<div style={{position: 'absolute', left: 56, right: 56, bottom: 120, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, s * 2), transform: `translateY(${(1 - Math.min(s, 1)) * 40}px)`}}>
				<div style={{width: 170, height: 170, borderRadius: '50%', background: F.crema, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24}}>
					<Img src={staticFile('img/escudo.png')} style={{width: 118}} />
				</div>
				<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 104, lineHeight: 1.02, letterSpacing: '-0.02em', color: F.crema}}>
					Despedida <span style={{color: F.oro}}>de año</span>
				</div>
				<div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: '0.16em', color: F.crema, marginTop: 18}}>ÁLVAREZ CONDARCO</div>
				<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 64, color: F.oro, marginTop: 6}}>2026</div>
			</div>
		</>
	);
};

const Textos: React.FC<{t: Toma}> = ({t}) => {
	const f = useCurrentFrame();
	const s = sp(f, 6, {damping: 14, stiffness: 150});
	const sub = ease(f, 26, 44);
	if (t.intro) return <Portada />;
	if (t.stickers) {
		const fondo: Record<string, string> = {sol: F.oro, bordo: F.coral, papel: F.crema, celeste: F.rosa};
		const letra: Record<string, string> = {sol: F.noche, bordo: F.crema, papel: F.tinta, celeste: F.crema};
		return (
			<>
				{t.stickers.map((k, i) => {
					const e = sp(f, 8 + i * 5, {damping: 10, stiffness: 170});
					return (
						<div key={i} style={{position: 'absolute', left: k.x - k.w / 2, top: k.y - k.h / 2, width: k.w, height: k.h, borderRadius: 16, background: fondo[k.bg], border: `4px solid ${F.crema}`, boxShadow: '0 8px 18px rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${k.rot}deg) scale(${Math.min(e, 1.08)})`, opacity: Math.min(1, e * 2), fontFamily: DISPLAY, fontWeight: 800, fontSize: k.texto.length > 2 ? 36 : 34, color: letra[k.bg]}}>
							{k.texto}
						</div>
					);
				})}
				{t.titulo && <Textos t={{...t, stickers: undefined}} />}
			</>
		);
	}
	if (!t.titulo && !t.volanta) return null;
	return (
		<>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: t.intro ? 1000 : 820, background: 'linear-gradient(180deg, rgba(30,20,16,0.85) 0%, rgba(30,20,16,0.45) 60%, rgba(30,20,16,0) 100%)'}} />
			<div style={{position: 'absolute', top: t.intro ? 200 : 250, left: 56, right: 56, textAlign: 'center', opacity: Math.min(1, s * 2), transform: `translateY(${(1 - Math.min(s, 1)) * 40}px)`}}>
				{t.intro ? (
					<>
						<div style={{display: 'flex', justifyContent: 'center', marginBottom: 26}}>
							<div style={{width: 240, height: 240, borderRadius: '50%', background: F.crema, boxShadow: '0 16px 40px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.8 + 0.2 * Math.min(s, 1)})`}}>
								<Img src={staticFile('img/escudo.png')} style={{width: 168}} />
							</div>
						</div>
						<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 104, lineHeight: 1.02, letterSpacing: '-0.02em', color: F.crema}}>
							Despedida <span style={{color: F.oro}}>de año</span>
						</div>
						<div style={{fontFamily: SANS, fontWeight: 700, fontSize: 40, letterSpacing: '0.16em', color: F.crema, marginTop: 18, opacity: sub}}>ÁLVAREZ CONDARCO</div>
						<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 64, color: F.oro, marginTop: 6, opacity: sub}}>2026</div>
					</>
				) : (
					<>
						{t.volanta && <div style={{fontFamily: SANS, fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: F.oro, marginBottom: 12}}>{t.volanta}</div>}
						{t.titulo && <div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: t.titulo === '♥' ? 190 : 96, lineHeight: 1.04, letterSpacing: '-0.02em', color: t.titulo === '♥' ? F.coral : F.crema, textShadow: '0 6px 30px rgba(30,20,16,0.6)'}}>{t.titulo}</div>}
						{t.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 40, color: F.naranja, marginTop: 16, opacity: sub}}>{t.sub}</div>}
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

/** Cierre: la foto grupal del equipo y el agradecimiento que aparece palabra por palabra. */
const PALABRAS: [string, boolean][] = [['¡Gracias', false], ['por', false], ['este', false], ['año', true], ['compartido!', true]];
const Cierre: React.FC = () => {
	const f = useCurrentFrame();
	const foto = ease(f, 0, 16);
	const z = 1.06 - 0.06 * ease(f, 0, 210);
	return (
		<AbsoluteFill style={{background: F.noche, alignItems: 'center', opacity: foto}}>
			<Img src={staticFile('img/fiesta/foto9.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(36px) brightness(0.45)', transform: 'scale(1.25)'}} />
			<div style={{position: 'absolute', left: 30, right: 30, top: 640, height: 780, padding: 14, background: F.crema, borderRadius: 30, boxShadow: '0 30px 70px rgba(0,0,0,0.45)'}}>
				<div style={{width: '100%', height: '100%', borderRadius: 20, overflow: 'hidden'}}>
					<Img src={staticFile('img/fiesta/foto9.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
				</div>
			</div>
			<div style={{position: 'absolute', top: 250, left: 60, right: 60, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 24, fontFamily: DISPLAY, fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: '-0.02em'}}>
				{PALABRAS.map(([w, dorado], i) => {
					const s = sp(f, 18 + i * 9, {damping: 13, stiffness: 140});
					return (
						<span key={i} style={{color: dorado ? F.oro : F.crema, opacity: Math.min(1, s * 2), transform: `translateY(${(1 - Math.min(s, 1)) * 40}px)`, display: 'inline-block', textShadow: '0 6px 26px rgba(30,20,16,0.6)'}}>
							{w}
						</span>
					);
				})}
			</div>
			<div style={{position: 'absolute', top: 1480, display: 'flex', alignItems: 'center', gap: 20, opacity: ease(f, 70, 90), transform: `translateY(${(1 - ease(f, 70, 90)) * 20}px)`}}>
				<div style={{width: 110, height: 110, borderRadius: '50%', background: F.crema, boxShadow: '0 10px 26px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<Img src={staticFile('img/escudo.png')} style={{width: 76}} />
				</div>
				<div style={{fontFamily: SANS, fontWeight: 700, fontSize: 34, letterSpacing: '0.14em', color: F.crema}}>INSTITUTO ÁLVAREZ CONDARCO</div>
			</div>
			<div style={{position: 'absolute', top: 1640, fontFamily: DISPLAY, fontWeight: 600, fontSize: 56, color: F.oro, opacity: ease(f, 100, 120), transform: `translateY(${(1 - ease(f, 100, 120)) * 20}px)`}}>
				Nos vemos en 2027 ✨
			</div>
		</AbsoluteFill>
	);
};

export const FiestaFinDeAnio: React.FC = () => (
	<AbsoluteFill style={{background: F.noche, fontFamily: SANS}}>
		{/* sin música de fondo: sólo el sonido original de los videos (la música se agrega en Instagram) */}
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
	</AbsoluteFill>
);
