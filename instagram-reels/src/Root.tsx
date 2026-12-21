import React from 'react';
import {Composition, Still} from 'remotion';
import {Inscripciones} from './Inscripciones';
import {T} from './lib';
import {Portada} from './Portada';
import {SaludAdolescencia} from './salud/Salud';
import TS from './salud/timeline.json';
import {PortadaSalud} from './salud/PortadaSalud';
import {HistoriaEncuesta, HistoriaPreguntas} from './historias/Historias';
import {NombreCondarco} from './condarco/Condarco';
import TC from './condarco/timeline.json';
import {PortadaCondarco} from './condarco/PortadaCondarco';
import {GranjaSala3} from './granja/Granja';
import TG from './granja/timeline.json';
import {PostGranja, PostGranja2, PostGranja3, PostGranja4} from './granja/PostGranja';
import {Simulacro} from './simulacro/Simulacro';
import TSim from './simulacro/timeline.json';
import {AvisoSpam} from './historias/AvisoSpam';
import {RecorridoCole} from './recorrido/Recorrido';
import TR from './recorrido/timeline.json';
import {PortadaRecorrido} from './recorrido/PortadaRecorrido';
import {ViajeAtlantis} from './viaje/Viaje';
import TV from './viaje/timeline.json';
import {PortadaViaje} from './viaje/PortadaViaje';
import {PostOsitos, PostOsitos2, PostOsitos3} from './ositos/PostOsitos';
import {MuseoCiencias} from './museo/Museo';
import {CampadiaSala5} from './campadia/Campadia';
import {MusicaOlimpiadas} from './musica/Musica';
import {HistoriaMuestra, HistoriaMuestra2} from './muestra/HistoriaMuestra';
import {HistoriaMuestra3, HistoriaMuestra4} from './muestra/HistoriaMuestraFotos';
import {HISTORIA_VIDEO_FRAMES, HistoriaVideoMuestra} from './muestra/HistoriaVideo';
import {HISTORIA_RONDA_FRAMES, HistoriaRonda} from './muestra/HistoriaRonda';
import {RESUMEN_FRAMES, ResumenMuestra} from './muestra/ResumenMuestra';
import {AVES_FRAMES, AvesSala5} from './aves/Aves';
import {CONCERT_FRAMES, ConcertSecundario} from './concert/Concert';
import {ExamenAexalevi} from './aexalevi/Aexalevi';
import {ExamenOral} from './oral/Oral';
import {EGRESADOS_FRAMES, EgresadosUltimoDia} from './egresados/Egresados';
import {ActoCierre, CIERRE_FRAMES} from './cierre/Cierre';
import {JARDIN_FRAMES, MuestraJardin} from './jardin/MuestraJardin';
import {GALA_FRAMES, GalaEgresados} from './gala/GalaEgresados';
import {ACTIVIDADES_PLACAS, CarruselActividades} from './actividades/Actividades';
import {CarruselEgresoPrimaria, EGRESO_PRIM_PLACAS} from './egreso-prim/EgresoPrimaria';
import {CarruselEgresoInicial, EGRESO_INI_PLACAS} from './egreso-ini/EgresoInicial';
import {FIESTA_FRAMES, FiestaFinDeAnio} from './fiesta/Fiesta';
import {INSCRIPCIONES_FRAMES, InscripcionesFeed, InscripcionesHistoria} from './vacantes/InscripcionesAbiertas';
import {JARDIN_TT_FRAMES, MuestraJardinTT} from './jardin-tt/MuestraJardinTT';
import {CarruselOlimpiadas, OLIMPIADAS_PLACAS} from './olimpiadas/Olimpiadas';
import TOr from './oral/timeline.json';
import {PostOte, PostOte2, PostOte3, PostOte4} from './ote/PostOte';
import {DespedidaFeed, DespedidaHistoria} from './despedida/Despedida';
import {DespedidaDelicadaFeed, DespedidaDelicadaHistoria} from './despedida/DespedidaDelicada';
import {DESPEDIDA_FRAMES, DespedidaAnimada} from './despedida/DespedidaAnimada';
import {PLACAS_JORNADA, PostJornada, PostJornadaFin, PostJornadaFoto} from './jornada/PostJornada';
import TAx from './aexalevi/timeline.json';
import {PLACAS_MUESTRA_SEC, PostMuestraSec, PostMuestraSecFin, PostMuestraSecFoto} from './muestra-sec/PostMuestraSec';
import {PortadaAves} from './aves/PortadaAves';
import {PostMuestra, PostMuestra2, PostMuestra3, PostMuestra4, PostMuestra5} from './muestra/PostMuestra';
import TMu from './musica/timeline.json';
import {PostMusica, PostMusica2, PostMusica3, PostMusica4, PostMusica5} from './musica/PostMusica';
import TCa from './campadia/timeline.json';
import {PortadaCampadia} from './campadia/PortadaCampadia';
import {PostCampadia, PostCampadia2, PostCampadia3, PostCampadia4, PostCampadia5} from './campadia/PostCampadia';
import TM from './museo/timeline.json';
import {PortadaMuseo} from './museo/PortadaMuseo';
import {HistoriaMuseo} from './museo/HistoriaMuseo';
import {HistoriaInscripciones} from './historias/HistoriaInscripciones';
import {HistoriaHorarios} from './historias/HistoriaHorarios';

export const RemotionRoot: React.FC = () => (
	<>
		<Composition
			id="Inscripciones2027"
			component={Inscripciones}
			durationInFrames={T.durationInFrames}
			fps={T.fps}
			width={T.width}
			height={T.height}
		/>
		<Composition
			id="SaludAdolescencia"
			component={SaludAdolescencia}
			durationInFrames={TS.durationInFrames}
			fps={TS.fps}
			width={TS.width}
			height={TS.height}
		/>
		<Composition
			id="NombreCondarco"
			component={NombreCondarco}
			durationInFrames={TC.durationInFrames}
			fps={TC.fps}
			width={TC.width}
			height={TC.height}
		/>
		<Composition id="GranjaSala3" component={GranjaSala3} durationInFrames={TG.durationInFrames} fps={TG.fps} width={TG.width} height={TG.height} />
		<Composition id="Simulacro" component={Simulacro} durationInFrames={TSim.durationInFrames} fps={TSim.fps} width={TSim.width} height={TSim.height} />
		<Composition id="RecorridoCole" component={RecorridoCole} durationInFrames={TR.durationInFrames} fps={TR.fps} width={TR.width} height={TR.height} />
		<Still id="PortadaRecorrido" component={PortadaRecorrido} width={1080} height={1920} />
		<Composition id="ViajeAtlantis" component={ViajeAtlantis} durationInFrames={TV.durationInFrames} fps={TV.fps} width={TV.width} height={TV.height} />
		<Still id="PortadaViaje" component={PortadaViaje} width={1080} height={1920} />
		<Still id="PostOsitos" component={PostOsitos} width={1080} height={1440} />
		<Still id="PostOsitos2" component={PostOsitos2} width={1080} height={1440} />
		<Still id="PostOsitos3" component={PostOsitos3} width={1080} height={1440} />
		<Composition id="MuseoCiencias" component={MuseoCiencias} durationInFrames={TM.durationInFrames} fps={TM.fps} width={TM.width} height={TM.height} />
		<Still id="PortadaMuseo" component={PortadaMuseo} width={1080} height={1920} />
		<Still id="HistoriaMuseo" component={HistoriaMuseo} width={1080} height={1920} />
		<Still id="PostCampadia" component={PostCampadia} width={1080} height={1440} />
		<Still id="PostCampadia2" component={PostCampadia2} width={1080} height={1440} />
		<Still id="PostCampadia3" component={PostCampadia3} width={1080} height={1440} />
		<Still id="PostCampadia4" component={PostCampadia4} width={1080} height={1440} />
		<Still id="PostCampadia5" component={PostCampadia5} width={1080} height={1440} />
		<Composition id="CampadiaSala5" component={CampadiaSala5} durationInFrames={TCa.durationInFrames} fps={TCa.fps} width={TCa.width} height={TCa.height} />
		<Still id="PortadaCampadia" component={PortadaCampadia} width={1080} height={1920} />
		<Still id="PostMusica" component={PostMusica} width={1080} height={1440} />
		<Still id="PostMusica2" component={PostMusica2} width={1080} height={1440} />
		<Still id="PostMusica3" component={PostMusica3} width={1080} height={1440} />
		<Still id="PostMusica4" component={PostMusica4} width={1080} height={1440} />
		<Still id="PostMusica5" component={PostMusica5} width={1080} height={1440} />
		<Composition id="MusicaOlimpiadas" component={MusicaOlimpiadas} durationInFrames={TMu.durationInFrames} fps={TMu.fps} width={TMu.width} height={TMu.height} />
		<Still id="PostMuestra" component={PostMuestra} width={1080} height={1440} />
		<Still id="PostMuestra2" component={PostMuestra2} width={1080} height={1440} />
		<Still id="PostMuestra3" component={PostMuestra3} width={1080} height={1440} />
		<Still id="PostMuestra4" component={PostMuestra4} width={1080} height={1440} />
		<Still id="PostMuestra5" component={PostMuestra5} width={1080} height={1440} />
		<Still id="HistoriaMuestra" component={HistoriaMuestra} width={1080} height={1920} />
		<Still id="HistoriaMuestra2" component={HistoriaMuestra2} width={1080} height={1920} />
		<Still id="HistoriaMuestra3" component={HistoriaMuestra3} width={1080} height={1920} />
		<Still id="HistoriaMuestra4" component={HistoriaMuestra4} width={1080} height={1920} />
		<Composition id="HistoriaVideoMuestra" component={HistoriaVideoMuestra} durationInFrames={HISTORIA_VIDEO_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="HistoriaRonda" component={HistoriaRonda} durationInFrames={HISTORIA_RONDA_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ResumenMuestra" component={ResumenMuestra} durationInFrames={RESUMEN_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="AvesSala5" component={AvesSala5} durationInFrames={AVES_FRAMES} fps={30} width={1080} height={1920} />
		<Still id="PortadaAves" component={PortadaAves} width={1080} height={1920} />
		<Still id="PostMuestraSec" component={PostMuestraSec} width={1080} height={1440} />
		{Array.from({length: PLACAS_MUESTRA_SEC}, (_, i) => (
			<Still key={i} id={`PostMuestraSec${i + 2}`} component={PostMuestraSecFoto} defaultProps={{i}} width={1080} height={1440} />
		))}
		<Still id="PostMuestraSecFin" component={PostMuestraSecFin} width={1080} height={1440} />
		<Composition id="ConcertSecundario" component={ConcertSecundario} durationInFrames={CONCERT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ExamenAexalevi" component={ExamenAexalevi} durationInFrames={TAx.durationInFrames} fps={TAx.fps} width={TAx.width} height={TAx.height} />
		<Still id="PostOte" component={PostOte} width={1080} height={1440} />
		<Still id="PostOte2" component={PostOte2} width={1080} height={1440} />
		<Still id="PostOte3" component={PostOte3} width={1080} height={1440} />
		<Still id="PostOte4" component={PostOte4} width={1080} height={1440} />
		<Still id="DespedidaHistoria" component={DespedidaHistoria} width={1080} height={1920} />
		<Still id="DespedidaFeed" component={DespedidaFeed} width={1080} height={1440} />
		<Still id="DespedidaDelicadaHistoria" component={DespedidaDelicadaHistoria} width={1080} height={1920} />
		<Still id="DespedidaDelicadaFeed" component={DespedidaDelicadaFeed} width={1080} height={1440} />
		<Composition id="DespedidaAnimada" component={DespedidaAnimada} durationInFrames={DESPEDIDA_FRAMES} fps={30} width={1080} height={1920} />
		<Still id="PostJornada" component={PostJornada} width={1080} height={1440} />
		{Array.from({length: PLACAS_JORNADA}, (_, i) => (
			<Still key={`j${i}`} id={`PostJornada${i + 2}`} component={PostJornadaFoto} defaultProps={{i}} width={1080} height={1440} />
		))}
		<Still id="PostJornadaFin" component={PostJornadaFin} width={1080} height={1440} />
		<Composition id="ExamenOral" component={ExamenOral} durationInFrames={TOr.durationInFrames} fps={TOr.fps} width={TOr.width} height={TOr.height} />
		<Composition id="EgresadosUltimoDia" component={EgresadosUltimoDia} durationInFrames={EGRESADOS_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="ActoCierre" component={ActoCierre} durationInFrames={CIERRE_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="CarruselOlimpiadas" component={CarruselOlimpiadas} durationInFrames={OLIMPIADAS_PLACAS} fps={30} width={1080} height={1080} />
		<Composition id="CarruselOlimpiadasVertical" component={CarruselOlimpiadas} durationInFrames={OLIMPIADAS_PLACAS} fps={30} width={1080} height={1350} />
		<Composition id="MuestraJardin" component={MuestraJardin} durationInFrames={JARDIN_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="MuestraJardinTT" component={MuestraJardinTT} durationInFrames={JARDIN_TT_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="GalaEgresados" component={GalaEgresados} durationInFrames={GALA_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="CarruselActividades" component={CarruselActividades} durationInFrames={ACTIVIDADES_PLACAS} fps={30} width={1080} height={1350} />
		<Composition id="InscripcionesHistoria" component={InscripcionesHistoria} durationInFrames={INSCRIPCIONES_FRAMES} fps={30} width={1080} height={1920} />
		<Composition id="InscripcionesFeed" component={InscripcionesFeed} durationInFrames={INSCRIPCIONES_FRAMES} fps={30} width={1080} height={1350} />
		<Composition id="CarruselEgresoPrimaria" component={CarruselEgresoPrimaria} durationInFrames={EGRESO_PRIM_PLACAS} fps={30} width={1080} height={1440} />
		<Composition id="CarruselEgresoInicial" component={CarruselEgresoInicial} durationInFrames={EGRESO_INI_PLACAS} fps={30} width={1080} height={1440} />
		<Composition id="FiestaFinDeAnio" component={FiestaFinDeAnio} durationInFrames={FIESTA_FRAMES} fps={30} width={1080} height={1920} />
		<Still id="PostGranja" component={PostGranja} width={1080} height={1440} />
		<Still id="PostGranja2" component={PostGranja2} width={1080} height={1440} />
		<Still id="PostGranja3" component={PostGranja3} width={1080} height={1440} />
		<Still id="PostGranja4" component={PostGranja4} width={1080} height={1440} />
		<Still id="Portada2027" component={Portada} width={T.width} height={T.height} />
		<Still id="PortadaSalud" component={PortadaSalud} width={TS.width} height={TS.height} />
		<Still id="HistoriaPreguntas" component={HistoriaPreguntas} width={1080} height={1920} />
		<Composition id="PortadaCondarco" component={PortadaCondarco} durationInFrames={TC.durationInFrames} fps={TC.fps} width={1080} height={1920} />
		<Still id="HistoriaInscripciones" component={HistoriaInscripciones} width={1080} height={1920} />
		<Still id="HistoriaHorarios" component={HistoriaHorarios} width={1080} height={1920} />
		<Still id="AvisoSpam" component={AvisoSpam} width={1080} height={1920} />
		<Still id="HistoriaEncuesta" component={HistoriaEncuesta} width={1080} height={1920} />
	</>
);
