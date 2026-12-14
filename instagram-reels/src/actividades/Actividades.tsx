import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, DISPLAY, SANS} from '../lib';

/**
 * Carrusel "Así vivimos el 2026": fotos de Jardín, Primaria y Secundaria en distintas actividades.
 * Fotos completas a sangre (sin marcos), una palabra por foto, el nivel en su color
 * (Jardín sol, Primaria celeste, Secundaria bordó), escudo y cinta tricolor. 1080×1350.
 */

type Nivel = 'Jardín' | 'Primaria' | 'Secundaria';
type Placa = {foto: string; pos: string; nivel?: Nivel; titulo: React.ReactNode; sub?: string; portada?: boolean; cierre?: boolean};

const COLOR: Record<Nivel, string> = {Jardín: C.sol, Primaria: C.celeste, Secundaria: C.bordo};

const PLACAS: Placa[] = [
	{foto: 'cierre/inicio', pos: '50% 60%', portada: true, titulo: <>Así vivimos el <span style={{color: C.sol}}>2026</span></>, sub: 'Jardín · Primaria · Secundaria'},
	{foto: 'granja/vaca', pos: '50% 50%', nivel: 'Jardín', titulo: 'Explorar'},
	{foto: 'campadia/lista', pos: '50% 50%', nivel: 'Jardín', titulo: 'Descubrir'},
	{foto: 'jardin/foto6', pos: '50% 62%', nivel: 'Jardín', titulo: 'Celebrar'},
	{foto: 'muestra/collage', pos: '50% 50%', nivel: 'Primaria', titulo: 'Crear'},
	{foto: 'muestra/teclado', pos: '50% 50%', nivel: 'Primaria', titulo: 'Animarse'},
	{foto: 'museo/13', pos: '50% 55%', nivel: 'Secundaria', titulo: 'Conocer'},
	{foto: 'musica/ensayo2', pos: '50% 50%', nivel: 'Secundaria', titulo: 'Expresarse'},
	{foto: 'viaje/grupo', pos: '50% 55%', nivel: 'Secundaria', titulo: 'Compartir'},
	{foto: 'gala/foto1', pos: '50% 50%', cierre: true, titulo: <>Del jardín <span style={{color: C.sol}}>al egreso</span></>, sub: 'Instituto Álvarez Condarco'},
];
export const ACTIVIDADES_PLACAS = PLACAS.length;

const Escudo: React.FC<{size: number}> = ({size}) => (
	<div style={{width: size, height: size, borderRadius: '50%', background: C.papel, boxShadow: '0 10px 30px rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
		<Img src={staticFile('img/escudo.png')} style={{width: size * 0.7}} />
	</div>
);

export const CarruselActividades: React.FC = () => {
	const p = PLACAS[useCurrentFrame()];
	const grande = p.portada || p.cierre;
	return (
		<AbsoluteFill style={{background: C.noche, fontFamily: SANS}}>
			<Img src={staticFile(`img/${p.foto}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.pos}} />
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: grande ? 640 : 460, background: 'linear-gradient(0deg, rgba(11,20,64,0.9) 0%, rgba(11,20,64,0.55) 55%, rgba(11,20,64,0) 100%)'}} />
			<div style={{position: 'absolute', left: 60, right: 60, bottom: 76, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				{grande && (
					<div style={{marginBottom: 24}}>
						<Escudo size={150} />
					</div>
				)}
				{p.nivel && (
					<div style={{padding: '10px 30px 12px', borderRadius: 999, background: COLOR[p.nivel], color: p.nivel === 'Jardín' ? C.noche : C.papel, fontWeight: 800, fontSize: 30, letterSpacing: '0.16em', marginBottom: 18}}>{p.nivel.toUpperCase()}</div>
				)}
				<div style={{fontFamily: DISPLAY, fontWeight: 700, fontSize: grande ? 92 : 108, lineHeight: 1.04, letterSpacing: '-0.02em', color: C.papel, textShadow: '0 6px 26px rgba(11,20,64,0.6)'}}>{p.titulo}</div>
				{p.sub && <div style={{fontWeight: 600, fontSize: 36, color: C.doradoClaro, marginTop: 14}}>{p.sub}</div>}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', height: 12}}>
				{[C.sol, C.celeste, C.bordo].map((c) => (
					<div key={c} style={{flex: 1, background: c}} />
				))}
			</div>
		</AbsoluteFill>
	);
};
