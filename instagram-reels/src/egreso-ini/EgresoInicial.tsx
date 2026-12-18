import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS} from '../lib';

/**
 * Carrusel "Acto de Egreso · Nivel Inicial 2026": mismo estilo que el de Primaria, fotos completas 1080×1440
 * en el orden enviado; portada con escudo, "Acto de egreso" y "NIVEL INICIAL" arriba a la izquierda, sobre el blanco.
 */

type Placa = {foto: number; pos: string; firma?: {x: number; y: number}; lado?: 'arriba' | 'abajo'; volanta?: string; titulo?: React.ReactNode; logo?: boolean; logoArriba?: boolean; alzar?: number; sub?: string; claro?: boolean};
const D = (t: string) => <span style={{color: C.sol}}>{t}</span>;

const PLACAS: Placa[] = [
	{foto: 1, pos: '50% 50%', firma: {x: 50, y: 48}},
	{foto: 2, pos: '50% 50%', lado: 'arriba', titulo: <>¡Llegó el {D('día')}!</>},
	{foto: 3, pos: '50% 50%'},
	{foto: 4, pos: '50% 50%', lado: 'arriba', titulo: <>Un viaje por el {D('tiempo')}</>},
	{foto: 5, pos: '50% 50%', titulo: <>¡Gracias, seño {D('Bren')}!</>},
	{foto: 6, pos: '50% 50%', titulo: <>¡Gracias, seño {D('Flor')}!</>},
	{foto: 7, pos: '50% 50%', titulo: <>Un abrazo {D('enorme')}</>},
	{foto: 8, pos: '50% 50%', titulo: <>¡Lo {D('lograron')}!</>},
	{foto: 9, pos: '50% 50%', titulo: <>Con {D('orgullo')}</>},
	{foto: 10, pos: '50% 50%', titulo: <>¡A {D('celebrar')}!</>},
	{foto: 11, pos: '50% 50%', titulo: <>¡Felicitaciones, {D('egresados')}!</>, logo: true},
];
export const EGRESO_INI_PLACAS = PLACAS.length;

export const CarruselEgresoInicial: React.FC = () => {
	const i = useCurrentFrame();
	const p = PLACAS[i];
	const abajo = (p.lado ?? 'abajo') === 'abajo';
	const alto = (p.logo ? 640 : 460) + (p.logoArriba ? 160 : 0);
	const alzar = p.alzar ?? 0;
	return (
		<AbsoluteFill style={{background: C.noche, fontFamily: SANS}}>
			<Img src={staticFile(`img/egreso-ini/foto${String(p.foto).padStart(2, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}} />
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
				<>
					<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 380, background: 'linear-gradient(180deg, rgba(11,20,64,0.88) 0%, rgba(11,20,64,0.5) 55%, rgba(11,20,64,0) 100%)'}} />
					<div style={{position: 'absolute', left: p.firma.x, top: p.firma.y, display: 'flex', alignItems: 'center', gap: 20, whiteSpace: 'nowrap'}}>
						<div style={{width: 104, height: 104, borderRadius: '50%', background: C.papel, boxShadow: '0 6px 18px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
							<Img src={staticFile('img/escudo.png')} style={{width: 72}} />
						</div>
						<div style={{display: 'flex', flexDirection: 'column'}}>
							<div style={{fontWeight: 700, fontSize: 36, letterSpacing: '0.14em', color: C.papel, textShadow: '0 2px 12px rgba(11,20,64,0.8)'}}>ACTO DE EGRESO</div>
							<div style={{marginTop: 4, fontWeight: 600, fontSize: 28, letterSpacing: '0.2em', color: C.doradoClaro, textShadow: '0 2px 10px rgba(11,20,64,0.8)'}}>NIVEL INICIAL</div>
						</div>
					</div>
				</>
			)}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 12}}>
				{[C.sol, C.celeste, C.bordo].map((c) => (
					<div key={c} style={{flex: 1, background: c}} />
				))}
			</div>
		</AbsoluteFill>
	);
};
