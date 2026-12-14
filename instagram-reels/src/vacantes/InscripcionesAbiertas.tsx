import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS, clamp, sp} from '../lib';

/**
 * Pieza animada "Inscripciones abiertas 2027" para historias (1080×1920) y feed (1080×1350):
 * escudo y nombre del colegio, título, una foto por nivel (Inicial, Primaria, Secundaria)
 * que entran de a una, y el contacto por la web. Música: audio/make_audio_inscripciones.py.
 */

export const INSCRIPCIONES_FRAMES = 360;

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

const rnd = (i: number) => {
	const x = Math.sin(i * 12.9898) * 43758.5453;
	return x - Math.floor(x);
};

/** Destellos dorados que titilan en el fondo. */
const Destellos: React.FC<{alto: number}> = ({alto}) => {
	const f = useCurrentFrame();
	return (
		<svg width={1080} height={alto} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: 26}, (_, i) => {
				const x = rnd(i) * 1080;
				const y = rnd(i + 50) * alto;
				const o = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(f / 10 + i * 1.7));
				const s = 5 + rnd(i + 9) * 9;
				return <path key={i} d={`M${x} ${y - s} L${x + s * 0.3} ${y - s * 0.3} L${x + s} ${y} L${x + s * 0.3} ${y + s * 0.3} L${x} ${y + s} L${x - s * 0.3} ${y + s * 0.3} L${x - s} ${y} L${x - s * 0.3} ${y - s * 0.3} Z`} fill={i % 3 ? C.sol : C.doradoClaro} opacity={o} />;
			})}
		</svg>
	);
};

const NIVELES = [
	{foto: 'granja/vaca', nombre: 'Nivel Inicial', color: C.sol, texto: C.noche, rot: -5},
	{foto: 'muestra/teclado', nombre: 'Primaria', color: C.celeste, texto: C.noche, rot: 2},
	{foto: 'museo/13', nombre: 'Secundaria', color: C.bordo, texto: C.papel, rot: 5},
];

const Tarjeta: React.FC<{n: (typeof NIVELES)[number]; at: number; ancho: number; alto: number}> = ({n, at, ancho, alto}) => {
	const f = useCurrentFrame();
	const s = sp(f, at, {damping: 11, stiffness: 120});
	const flota = Math.sin((f - at) / 18) * 4;
	return (
		<div style={{width: ancho, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: Math.min(1, s * 2), transform: `translateY(${(1 - Math.min(s, 1)) * 120 + flota}px) rotate(${n.rot * Math.min(s, 1)}deg) scale(${0.6 + 0.4 * s})`}}>
			<div style={{width: ancho, height: alto, padding: 10, background: C.papel, borderRadius: 26, boxShadow: '0 24px 50px rgba(0,0,0,0.45)'}}>
				<Img src={staticFile(`img/${n.foto}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 18}} />
			</div>
			<div style={{marginTop: -26, padding: '10px 22px 12px', borderRadius: 999, background: n.color, color: n.texto, fontFamily: SANS, fontWeight: 800, fontSize: 28, letterSpacing: '0.04em', boxShadow: '0 10px 24px rgba(0,0,0,0.35)', whiteSpace: 'nowrap'}}>{n.nombre}</div>
		</div>
	);
};

const Pieza: React.FC<{alto: number}> = ({alto}) => {
	const f = useCurrentFrame();
	const historia = alto > 1500;
	// posiciones verticales según el formato
	const Y = historia ? {escudo: 250, nombre: 490, titulo: 560, anio: 810, fotos: 980, contacto: 1480, web: 1540, mail: 1680} : {escudo: 40, nombre: 268, titulo: 316, anio: 524, fotos: 640, contacto: 1050, web: 1106, mail: 1232};
	const escudo = sp(f, 4, {damping: 11, stiffness: 120});
	const palabras = ['Inscripciones', 'abiertas'];
	const anio = sp(f, 52, {damping: 9, stiffness: 160});
	const web = sp(f, 175, {damping: 11, stiffness: 140});
	const pulso = 1 + 0.035 * Math.max(0, Math.sin((f - 200) / 9)) * (f > 200 ? 1 : 0);
	const fotoAncho = historia ? 300 : 290;
	const fotoAlto = historia ? 380 : 330;
	return (
		<AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, #1d2c75 0%, ${C.noche} 72%)`, fontFamily: SANS, alignItems: 'center', overflow: 'hidden'}}>
			<Destellos alto={alto} />
			{/* escudo */}
			<div style={{position: 'absolute', top: Y.escudo, width: 200, height: 200, borderRadius: '50%', background: C.papel, boxShadow: `0 0 0 8px ${C.dorado}, 0 16px 40px rgba(0,0,0,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(escudo, 1.05)}) rotate(${(1 - Math.min(escudo, 1)) * -40}deg)`}}>
				<Img src={staticFile('img/escudo.png')} style={{width: 135}} />
			</div>
			{/* nombre del colegio */}
			<div style={{position: 'absolute', top: Y.nombre, fontWeight: 700, fontSize: 32, letterSpacing: '0.2em', color: C.doradoClaro, opacity: ease(f, 16, 32), transform: `translateY(${(1 - ease(f, 16, 32)) * 20}px)`}}>INSTITUTO ÁLVAREZ CONDARCO</div>
			{/* título palabra por palabra */}
			<div style={{position: 'absolute', top: Y.titulo, left: 40, right: 40, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 700, fontSize: historia ? 112 : 104, lineHeight: 1.0, letterSpacing: '-0.025em', color: C.papel}}>
				{palabras.map((w, i) => {
					const s = sp(f, 26 + i * 10, {damping: 12, stiffness: 150});
					return (
						<div key={w} style={{display: 'block', opacity: Math.min(1, s * 2), transform: `translateY(${(1 - Math.min(s, 1)) * 60}px)`, color: i === 1 ? C.sol : C.papel}}>
							{w}
						</div>
					);
				})}
			</div>
			{/* 2027 */}
			<div style={{position: 'absolute', top: Y.anio, padding: '10px 44px 14px', borderRadius: 999, background: C.bordo, color: C.papel, fontFamily: DISPLAY, fontWeight: 700, fontSize: 60, boxShadow: '0 12px 30px rgba(0,0,0,0.4)', transform: `scale(${anio})`}}>
				Ciclo lectivo 2027
			</div>
			{/* una foto por nivel */}
			<div style={{position: 'absolute', top: Y.fotos, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: historia ? 26 : 30}}>
				{NIVELES.map((n, i) => (
					<Tarjeta key={n.nombre} n={n} at={78 + i * 22} ancho={fotoAncho} alto={fotoAlto} />
				))}
			</div>
			{/* contacto */}
			<div style={{position: 'absolute', top: Y.contacto, fontWeight: 600, fontSize: 38, color: C.papel, opacity: ease(f, 160, 178)}}>Información</div>
			<div style={{position: 'absolute', top: Y.web, padding: '16px 48px 20px', borderRadius: 999, background: C.sol, color: C.noche, fontFamily: DISPLAY, fontWeight: 700, fontSize: 64, boxShadow: '0 14px 34px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${Math.min(web, 1.05) * pulso})`, opacity: Math.min(1, web * 2)}}>
				<svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke={C.noche} strokeWidth={2.2} strokeLinecap="round">
					<circle cx={12} cy={12} r={10} />
					<path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
				</svg>
				alvarezcondarco.com
			</div>
			<div style={{position: 'absolute', top: Y.mail, display: 'flex', alignItems: 'center', gap: 14, fontWeight: 600, fontSize: 40, color: C.papel, opacity: ease(f, 196, 214), transform: `translateY(${(1 - ease(f, 196, 214)) * 20}px)`}}>
				<svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke={C.doradoClaro} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
					<rect x={2} y={4} width={20} height={16} rx={2} />
					<path d="M2 6l10 7 10-7" />
				</svg>
				acondarco2020@gmail.com
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 16}}>
				{[C.sol, C.celeste, C.bordo].map((c, i) => (
					<div key={c} style={{flex: 1, background: c, transform: `scaleX(${ease(f, 6 + i * 6, 26 + i * 6)})`, transformOrigin: 'left'}} />
				))}
			</div>
		</AbsoluteFill>
	);
};

export const InscripcionesHistoria: React.FC = () => (
	<>
		<Audio src={staticFile('vacantes/soundtrack.wav')} />
		<Pieza alto={1920} />
	</>
);
export const InscripcionesFeed: React.FC = () => (
	<>
		<Audio src={staticFile('vacantes/soundtrack.wav')} />
		<Pieza alto={1350} />
	</>
);
