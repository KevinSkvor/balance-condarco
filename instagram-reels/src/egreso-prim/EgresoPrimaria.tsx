import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS} from '../lib';

/**
 * Carrusel "Acto de Egreso · Nivel Primario 2026", con el estilo del de Olimpíadas Malvinenses:
 * foto completa a sangre, degradé azul suave, título blanco con palabra dorada, escudo
 * debajo del título en la portada y el cierre, cinta tricolor finita. 1080×1440 (3:4, como las fotos originales), en el orden enviado.
 */

type Placa = {foto: number; pos: string; firma?: {x: number; y: number}; lado?: 'arriba' | 'abajo'; volanta?: string; titulo?: React.ReactNode; logo?: boolean; logoArriba?: boolean; alzar?: number; sub?: string; claro?: boolean};
const D = (t: string) => <span style={{color: C.sol}}>{t}</span>;

const PLACAS: Placa[] = [
	{foto: 4, pos: '50% 50%', firma: {x: 870, y: 1300}},
	{foto: 2, pos: '50% 60%', lado: 'arriba', titulo: <>¡Llegó el {D('día')}!</>},
	{foto: 3, pos: '50% 55%', lado: 'arriba', logoArriba: true},
	{foto: 5, pos: '50% 50%', titulo: <>¡Lo {D('lograron')}!</>},
	{foto: 6, pos: '50% 50%', titulo: <>Con {D('orgullo')}</>},
	{foto: 7, pos: '50% 50%', titulo: <>¡A {D('celebrar')}!</>},
	{foto: 8, pos: '50% 50%', lado: 'arriba', titulo: <>Un recuerdo {D('para siempre')}</>},
	{foto: 9, pos: '50% 60%', titulo: <>Egresados {D('2026')}</>, sub: '6.º A'},
	{foto: 10, pos: '50% 60%', titulo: <>Egresados {D('2026')}</>, sub: '6.º B'},
	{foto: 11, pos: '50% 50%', titulo: <>Rumbo a la {D('Secundaria')}</>, logo: true},
];
export const EGRESO_PRIM_PLACAS = PLACAS.length;

export const CarruselEgresoPrimaria: React.FC = () => {
	const i = useCurrentFrame();
	const p = PLACAS[i];
	const abajo = (p.lado ?? 'abajo') === 'abajo';
	const alto = (p.logo ? 640 : 460) + (p.logoArriba ? 160 : 0);
	const alzar = p.alzar ?? 0;
	return (
		<AbsoluteFill style={{background: C.noche, fontFamily: SANS}}>
			<Img src={staticFile(`img/egreso-prim/foto${String(p.foto).padStart(2, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}} />
			{(p.titulo || p.logoArriba) && (
				<>
					{p.claro || !p.titulo ? null : alzar ? (
						<div style={{position: 'absolute', left: 0, right: 0, bottom: alzar - 120, height: 620, background: 'linear-gradient(0deg, rgba(11,20,64,0) 0%, rgba(11,20,64,0.78) 28%, rgba(11,20,64,0.78) 72%, rgba(11,20,64,0) 100%)'}} />
					) : (
						<div style={{position: 'absolute', left: 0, right: 0, [abajo ? 'bottom' : 'top']: 0, height: alto, background: `linear-gradient(${abajo ? '0deg' : '180deg'}, rgba(11,20,64,0.9) 0%, rgba(11,20,64,0.5) 55%, rgba(11,20,64,0) 100%)`}} />
					)}
					<div style={{position: 'absolute', left: 56, right: 56, [abajo ? 'bottom' : 'top']: abajo ? 64 + alzar : 60, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
						{p.logoArriba && (
							<div style={{marginBottom: 20, width: 112, height: 112, borderRadius: '50%', background: C.papel, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<Img src={staticFile('img/escudo.png')} style={{width: 78}} />
							</div>
						)}
						{p.volanta && <div style={{fontWeight: 600, fontSize: 24, letterSpacing: "0.16em", color: p.claro ? C.tintaSuave : C.doradoClaro, marginBottom: 12}}>{p.volanta}</div>}
						{p.titulo && <div style={{fontFamily: DISPLAY, fontWeight: 600, fontSize: p.logo ? 66 : 68, lineHeight: 1.08, letterSpacing: '-0.01em', color: p.claro ? C.azul : C.papel, textShadow: p.claro ? 'none' : '0 6px 26px rgba(11,20,64,0.6)'}}>{p.titulo}</div>}
						{p.sub && <div style={{fontFamily: SANS, fontWeight: 600, fontSize: 46, letterSpacing: '0.04em', color: C.doradoClaro, marginTop: 8}}>{p.sub}</div>}
						{p.logo && (
							<div style={{marginTop: 22, width: 112, height: 112, borderRadius: '50%', background: C.papel, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								<Img src={staticFile('img/escudo.png')} style={{width: 78}} />
							</div>
						)}
					</div>
				</>
			)}
			{p.firma && (
				<div style={{position: 'absolute', left: p.firma.x, top: p.firma.y, transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', whiteSpace: 'nowrap'}}>
					<div style={{width: 96, height: 96, borderRadius: '50%', background: C.papel, boxShadow: '0 8px 22px rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<Img src={staticFile('img/escudo.png')} style={{width: 67}} />
					</div>
					<div style={{marginTop: 12, fontFamily: DISPLAY, fontWeight: 600, fontSize: 40, letterSpacing: '0.01em', color: C.papel, textShadow: '0 2px 12px rgba(11,20,64,0.9)'}}>Acto de egreso</div>
					<div style={{marginTop: 2, fontWeight: 600, fontSize: 22, letterSpacing: '0.2em', color: C.doradoClaro, textShadow: '0 2px 10px rgba(11,20,64,0.9)'}}>NIVEL PRIMARIO</div>
				</div>
			)}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 12}}>
				{[C.sol, C.celeste, C.bordo].map((c) => (
					<div key={c} style={{flex: 1, background: c}} />
				))}
			</div>
		</AbsoluteFill>
	);
};
