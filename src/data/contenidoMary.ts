import contenidoImportado from "./mary-cumpleanos.json";

export interface EscenaContenidoMary {
  id: string;
  tipo: string;
  duracionMs: number;
  etiqueta?: string;
  lineaPrincipal?: string;
  lineaSecundaria?: string;
  texto?: string;
  fraseDestacada?: string;
  fotoIndex?: number;
  kenBurns?: string;
  palabras?: string[];
  titulo?: string;
  instruccion?: string;
  celebracion?: string;
  mensaje?: string;
  firma?: string;
  notaEfimera?: string;
  fotoFondoIndex?: number;
}

export interface FotoContenidoMary {
  id: string;
  src: string;
  titulo: string;
  etiqueta: string;
  pie: string;
}

export interface ContenidoMary {
  personalizacion: {
    nombre: string;
    relacionConMary: string;
    cualidades: string;
    recuerdosEspecificos: string;
    tonoDeseado: string;
  };
  telonInicial: {
    etiqueta: string;
    titulo: string;
    subtitulo: string;
    indicacionAudio: string;
    textoBoton: string;
  };
  bandaSonora: {
    titulo: string;
    artista: string;
  };
  escenas: EscenaContenidoMary[];
  fotos: FotoContenidoMary[];
  interfaz: {
    felicitacionFinal: string;
    botonVelas: string;
    botonReiniciar: string;
    botonGaleria: string;
    cerrarGaleria: string;
    tituloGaleria: string;
    subtituloGaleria: string;
    pistaPausa: string;
    pistaVelas: string;
    estadoPausa: string;
    audioNoDisponible: string;
    controles: {
      mostrar: string;
      ocultar: string;
      mostrarAudio: string;
      ocultarAudio: string;
      silenciar: string;
      activarAudio: string;
      pausar: string;
      reanudar: string;
      pausarAudio: string;
      reanudarAudio: string;
      retrocederEscena: string;
      avanzarEscena: string;
      apagarVela: string;
      velaApagada: string;
    };
  };
}

const contenidoMary: ContenidoMary = contenidoImportado;

export default contenidoMary;
