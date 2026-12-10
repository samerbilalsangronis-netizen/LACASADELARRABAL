import { CarritoProvider } from "@/components/carrito/CarritoProvider";
import { BarraPedido } from "@/components/carrito/BarraPedido";
import { PanelPedido } from "@/components/carrito/PanelPedido";
import { Encabezado } from "@/components/Encabezado";
import { Intro } from "@/components/intro/Intro";
import { logoSvg } from "@/components/intro/logo-svg";
import { MenuSemanal } from "@/components/menu/MenuSemanal";
import { Banda } from "@/components/secciones/Banda";
import { Barrio } from "@/components/secciones/Barrio";
import { CartelFrase } from "@/components/filete/Adornos";
import { Opiniones } from "@/components/secciones/Opiniones";
import { Portada } from "@/components/secciones/Portada";
import {
  ComoFunciona,
  Entregas,
  Pie,
  Preguntas,
} from "@/components/secciones/Secciones";

export default function Inicio() {
  return (
    <CarritoProvider>
      <Intro svg={logoSvg} />
      <Encabezado />
      <main>
        <Portada />
        <Barrio />
        <MenuSemanal />
        <Banda />
        <ComoFunciona />
        <CartelFrase frase="Barriga llena, corazón contento." adorno="cornucopia" />
        <Entregas />
        <Opiniones />
        <CartelFrase frase="Como en casa, en ningún lado." adorno="dragones" />
        <Preguntas />
      </main>
      <Pie />
      <BarraPedido />
      <PanelPedido />
    </CarritoProvider>
  );
}
