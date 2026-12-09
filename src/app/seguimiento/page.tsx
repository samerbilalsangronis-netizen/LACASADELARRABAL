import type { Metadata } from "next";
import { Seguimiento } from "./Seguimiento";

export const metadata: Metadata = {
  title: "Seguí tu pedido · La Casa del Arrabal",
  robots: { index: false },
};

export default function Page() {
  return <Seguimiento />;
}
