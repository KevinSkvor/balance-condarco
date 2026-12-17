import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS} from '../lib';

/**
 * Carrusel "Acto de Egreso · Nivel Primario 2026", con el estilo del de Olimpíadas Malvinenses:
 * foto completa a sangre, degradé azul suave, título blanco con palabra dorada, escudo
 * debajo del título en la portada y el cierre, cinta tricolor finita. 1080×1350, en el orden enviado.
 */

type Placa = {pos: string; lado?: 'arriba' | 'abajo'; volanta?: string; titulo?: React.ReactNode; logo?: boolean; logoArriba?: boolean; alzar?: number; sub?: string; claro?: boolean};
const D = (t: string) => <span style={{color: C.sol}}>{t}</span>;

const PLACAS: Placa[] = [
	{pos: '50% 45%', volanta: 'ACTO DE EGRESO · NIVEL PRIMARIO', titulo: <>Un gran paso hacia<br />una <span style={{color: C.bordo}}>nueva etapa</span></>, lado: 'arriba', logoArriba: true, claro: true},
	{pos: '50% 60%', lado: 'arriba', titulo: <>¡Llegó el {D('día')}!</>},
	{pos: '50% 55%', lado: 'arriba', logoArriba: true},
	{pos: '50% 50%'},
	{pos: '50% 50%', titulo: <>¡Lo {D('lograron')}!</>},
	{pos: '50% 50%', titulo: <>Con {D('orgullo')}</>},
	{pos: '50% 50%', titulo: <>¡A {D('celebrar')}!</>},
	{pos: '50% 50%', lado: 'arriba', titulo: <>Un recuerdo {D('para siempre')}</>},
	{pos: '50% 60%', titulo: <>Egresados {D('2026')}</>, sub: '6.º A'},
	{pos: '50% 60%', titulo: <>Egresados {D('2026')}</>, sub: '6.º B'},
	{pos: '50% 50%', titulo: <>Rumbo a la {D('Secundaria')}</>, logo: true},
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
			<Img src={staticFile(`img/egreso-prim/foto${String(i + 1).padStart(2, '0')}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}} />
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
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 12}}>
				{[C.sol, C.celeste, C.bordo].map((c) => (
					<div key={c} style={{flex: 1, background: c}} />
				))}
			</div>
		</AbsoluteFill>
	);
};
