import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS} from '../lib';

/**
 * Carrusel cuadrado "Olimpíadas Malvinenses": fotos completas a sangre (sin marcos),
 * con palabras, escudo y la cinta tricolor del cole. Cada cuadro de la composición es una placa.
 */

type Placa = {foto: string; pos: string; lado: 'arriba' | 'abajo'; volanta?: string; titulo: React.ReactNode; sub?: string; logo?: boolean};

const PLACAS: Placa[] = [
	{foto: 'trofeos', pos: '50% 66%', lado: 'abajo', logo: true, volanta: 'OLIMPÍADAS MALVINENSES', titulo: <>¡Nos trajimos los <span style={{color: C.sol}}>trofeos</span>!</>},
	{foto: 'escenario', pos: '62% 50%', lado: 'abajo', volanta: 'NUESTRAS BANDAS', titulo: <><span style={{color: C.sol}}>Condarqueños</span> y <span style={{color: C.sol}}>Plan B</span></>},
	{foto: 'festejo', pos: '50% 50%', lado: 'abajo', volanta: 'MEDALLAS EN', titulo: <><span style={{color: C.sol}}>Poesía</span> y <span style={{color: C.sol}}>Natación</span></>},
	{foto: 'alfombra', pos: '50% 74%', lado: 'abajo', titulo: <>Una noche <span style={{color: C.sol}}>inolvidable</span></>},
	{foto: 'selfie', pos: '50% 66%', lado: 'arriba', titulo: <>¡Gracias, profe <span style={{color: C.sol}}>Naty</span>!</>, sub: 'Por tu compromiso y tu pasión'},
];
export const OLIMPIADAS_PLACAS = PLACAS.length;

const Escudo: React.FC<{size: number}> = ({size}) => (
	<div style={{width: size, height: size, borderRadius: '50%', background: C.papel, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
		<Img src={staticFile('img/escudo.png')} style={{width: size * 0.7}} />
	</div>
);

export const CarruselOlimpiadas: React.FC = () => {
	const p = PLACAS[useCurrentFrame()];
	const abajo = p.lado === 'abajo';
	return (
		<AbsoluteFill style={{background: C.noche, fontFamily: SANS}}>
			<Img src={staticFile(`img/olimpiadas/${p.foto}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}} />
			<div style={{position: 'absolute', left: 0, right: 0, [abajo ? 'bottom' : 'top']: 0, height: 420, background: `linear-gradient(${abajo ? '0deg' : '180deg'}, rgba(11,20,64,0.88) 0%, rgba(11,20,64,0.5) 55%, rgba(11,20,64,0) 100%)`}} />
			<div style={{position: 'absolute', left: 60, right: 60, [abajo ? 'bottom' : 'top']: abajo ? 70 : 56, textAlign: 'center'}}>
				{p.logo && !abajo && (
					<div style={{display: 'flex', justifyContent: 'center', marginBottom: 18}}>
						<Escudo size={120} />
					</div>
				)}
				{p.volanta && <div style={{fontWeight: 700, fontSize: 30, letterSpacing: '0.16em', color: C.sol, marginBottom: 10}}>{p.volanta}</div>}
				<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: 82, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.papel, textShadow: '0 6px 26px rgba(11,20,64,0.6)'}}>{p.titulo}</div>
				{p.sub && <div style={{fontWeight: 600, fontSize: 36, color: C.doradoClaro, marginTop: 12}}>{p.sub}</div>}
			</div>
			{p.logo && abajo && (
				<div style={{position: 'absolute', top: 40, left: 40}}>
					<Escudo size={130} />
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
