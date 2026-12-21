import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, DISPLAY, SANS} from '../lib';

/**
 * Historia 1080×1920: horarios de la administración en el cierre de año (colegio laico: sin
 * referencias religiosas). Fondo azul noche con guirnalda de luces, destellos y confeti dorado.
 */

const DIAS = [
	{dia: 'Miércoles', num: '23', mes: 'DIC'},
	{dia: 'Lunes', num: '28', mes: 'DIC'},
	{dia: 'Martes', num: '29', mes: 'DIC'},
	{dia: 'Miércoles', num: '30', mes: 'DIC'},
];

const rnd = (i: number) => {
	const x = Math.sin(i * 12.9898) * 43758.5453;
	return x - Math.floor(x);
};

/** Guirnalda de lucecitas cálidas colgando en curva. */
const Guirnalda: React.FC<{y: number; curva: number}> = ({y, curva}) => {
	const n = 16;
	return (
		<svg width={1080} height={curva + 120} style={{position: 'absolute', left: 0, top: y}}>
			<path d={`M -20 10 Q 540 ${curva * 2} 1100 10`} stroke="rgba(255,255,255,0.35)" strokeWidth={3} fill="none" />
			{Array.from({length: n}, (_, i) => {
				const t = (i + 0.5) / n;
				const x = -20 + 1120 * t;
				const yy = 10 + 2 * (1 - t) * t * (curva * 2 - 10) + 14;
				const col = [C.sol, C.doradoClaro, '#FFB4A2', C.celeste][i % 4];
				return (
					<g key={i}>
						<circle cx={x} cy={yy} r={22} fill={col} opacity={0.25} />
						<ellipse cx={x} cy={yy} rx={9} ry={12} fill={col} />
					</g>
				);
			})}
		</svg>
	);
};

const Destello: React.FC<{x: number; y: number; s: number; o?: number}> = ({x, y, s, o = 1}) => (
	<svg width={60 * s} height={60 * s} viewBox="-30 -30 60 60" style={{position: 'absolute', left: x, top: y, opacity: o}}>
		<path d="M0 -28 L6 -6 L28 0 L6 6 L0 28 L-6 6 L-28 0 L-6 -6 Z" fill={C.sol} />
	</svg>
);

export const HistoriaHorarios: React.FC = () => (
	<AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #22327f 0%, ${C.noche} 72%)`, fontFamily: SANS, alignItems: 'center'}}>
		{/* confeti dorado y puntitos de luz, sólo en los bordes */}
		<svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
			{Array.from({length: 110}, (_, i) => {
				const x = rnd(i) * 1080;
				const y = 330 + rnd(i + 70) * 1560;
				if (x > 110 && x < 970 && y > 380 && y < 1780) return null;
				const c = [C.sol, C.doradoClaro, C.papel, C.celeste][i % 4];
				return i % 2 ? <circle key={i} cx={x} cy={y} r={3 + rnd(i + 5) * 4} fill={c} opacity={0.6} /> : <rect key={i} x={x} y={y} width={10} height={18} rx={2} fill={c} opacity={0.7} transform={`rotate(${rnd(i + 9) * 360} ${x} ${y})`} />;
			})}
		</svg>
		<Guirnalda y={120} curva={150} />
		<Destello x={120} y={470} s={0.9} />
		<Destello x={880} y={420} s={0.7} o={0.8} />
		<Destello x={900} y={1640} s={0.8} />
		<Destello x={110} y={1700} s={0.6} o={0.8} />

		<div style={{position: 'absolute', top: 360, width: 170, height: 170, borderRadius: '50%', background: C.papel, boxShadow: `0 0 0 7px ${C.dorado}, 0 16px 40px rgba(0,0,0,0.45)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
			<Img src={staticFile('img/escudo.png')} style={{width: 118}} />
		</div>
		<div style={{position: 'absolute', top: 580, fontWeight: 700, fontSize: 30, letterSpacing: '0.2em', color: C.doradoClaro}}>CIERRE DE AÑO</div>
		<div style={{position: 'absolute', top: 630, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 700, fontSize: 92, lineHeight: 1.02, letterSpacing: '-0.02em', color: C.papel}}>
			Horarios de
			<br />
			<span style={{color: C.sol}}>Administración</span>
		</div>

		{/* días */}
		<div style={{position: 'absolute', top: 870, left: 70, right: 70, display: 'flex', justifyContent: 'space-between'}}>
			{DIAS.map((d) => (
				<div key={d.num} style={{width: 205, borderRadius: 26, background: C.papel, overflow: 'hidden', boxShadow: '0 16px 34px rgba(0,0,0,0.4)', textAlign: 'center'}}>
					<div style={{background: C.bordo, color: C.papel, fontWeight: 700, fontSize: 26, letterSpacing: '0.1em', padding: '10px 0 8px'}}>{d.mes}</div>
					<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 96, lineHeight: 1.05, color: C.azul, paddingTop: 8}}>{d.num}</div>
					<div style={{fontWeight: 600, fontSize: 26, color: C.tintaSuave, paddingBottom: 16}}>{d.dia}</div>
				</div>
			))}
		</div>

		{/* horarios */}
		<div style={{position: 'absolute', top: 1170, fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: C.doradoClaro}}>ATENDEMOS DE</div>
		<div style={{position: 'absolute', top: 1225, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
			{[
				['8:30', '11:30', 'MAÑANA'],
				['13:30', '16:30', 'TARDE'],
			].map(([a, b, t]) => (
				<div key={t} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '18px 44px 20px', borderRadius: 999, background: 'rgba(255,255,255,0.1)', border: `2px solid ${C.sol}`}}>
					<div style={{fontWeight: 700, fontSize: 26, letterSpacing: '0.14em', color: C.sol, width: 120}}>{t}</div>
					<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 66, color: C.papel}}>
						{a} <span style={{color: C.doradoClaro, fontSize: 48}}>a</span> {b} <span style={{fontSize: 40, color: C.doradoClaro}}>hs</span>
					</div>
				</div>
			))}
		</div>

		{/* saludo laico */}
		<div style={{position: 'absolute', top: 1545, textAlign: 'center', fontFamily: DISPLAY, fontWeight: 700, fontSize: 84, color: C.papel}}>
			¡Feliz <span style={{color: C.sol}}>2027</span>!
		</div>
		<div style={{position: 'absolute', top: 1660, fontWeight: 600, fontSize: 32, color: C.doradoClaro}}>Instituto Álvarez Condarco</div>

		<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 18}}>
			{[C.sol, C.celeste, C.bordo].map((c) => (
				<div key={c} style={{flex: 1, background: c}} />
			))}
		</div>
	</AbsoluteFill>
);
