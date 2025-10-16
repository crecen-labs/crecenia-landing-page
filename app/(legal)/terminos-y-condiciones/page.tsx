import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Link from "next/link";

export const metadata = {
  title: "Política de Privacidad | Crecen IA",
  description:
    "Lee nuestra Política de Privacidad para entender cómo recopilamos, usamos y protegemos tus datos personales en CrecenIA. Tu privacidad es nuestra prioridad.",
};

export default function TerminosPage() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 lg:px-16 lg:py-16 lg:max-w-5xl mt-16 mb-16">
        <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4 mt-8">
          Términos y Condiciones
        </h1>
        <p className="text-gray-600 mb-12">
          Última actualización:{" "}
          {new Date().toLocaleDateString("es-ES", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              1. Aceptación de los Términos
            </h2>
            <p>
              Al acceder y utilizar los servicios de CrecenIA, usted acepta estar
              sujeto a estos Términos y Condiciones. Si no está de acuerdo con
              alguna parte de estos términos, no debe utilizar nuestros servicios.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              2. Descripción de Servicios
            </h2>
            <p className="mb-4">
              CrecenIA ofrece servicios de consultoría e implementación de
              soluciones de Inteligencia Artificial, incluyendo pero no limitado
              a:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Desarrollo de chatbots y agentes inteligentes</li>
              <li>Automatización de procesos empresariales</li>
              <li>Estrategias de marketing inteligente con IA</li>
              <li>Consultoría estratégica en transformación digital</li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              3. Uso de los Servicios
            </h2>
            <p className="mb-4">El cliente se compromete a:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Proporcionar información veraz y actualizada</li>
              <li>Utilizar los servicios de manera legal y ética</li>
              <li>No intentar acceder a sistemas o datos no autorizados</li>
              <li>Respetar los derechos de propiedad intelectual</li>
              <li>Cumplir con todas las leyes y regulaciones aplicables</li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              4. Propiedad Intelectual
            </h2>
            <p>
              Todos los derechos de propiedad intelectual sobre las soluciones
              desarrolladas por CrecenIA permanecen como propiedad de CrecenIA,
              salvo acuerdo específico por escrito. El cliente recibe una licencia
              de uso según lo establecido en el contrato de servicios
              correspondiente.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              5. Confidencialidad
            </h2>
            <p>
              Ambas partes se comprometen a mantener la confidencialidad de toda
              información sensible compartida durante la prestación de servicios.
              Esta obligación permanecerá vigente incluso después de la
              finalización del contrato.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              6. Limitación de Responsabilidad
            </h2>
            <p>
              CrecenIA no será responsable de daños indirectos, incidentales o
              consecuentes derivados del uso de nuestros servicios. Nuestra
              responsabilidad máxima estará limitada al monto pagado por el
              cliente por los servicios específicos que dieron lugar al reclamo.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              7. Modificaciones del Servicio
            </h2>
            <p>
              CrecenIA se reserva el derecho de modificar, suspender o
              discontinuar cualquier aspecto de los servicios en cualquier
              momento, con previo aviso razonable a los clientes afectados.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              8. Terminación
            </h2>
            <p>
              Cualquiera de las partes puede terminar el acuerdo de servicios
              según los términos establecidos en el contrato específico. CrecenIA
              se reserva el derecho de suspender o terminar el acceso a los
              servicios en caso de incumplimiento de estos términos.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              9. Ley Aplicable
            </h2>
            <p>
              Estos términos se regirán e interpretarán de acuerdo con las leyes
              de España. Cualquier disputa se resolverá en los tribunales
              competentes de Las Palmas de Gran Canaria, Canarias, España.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              10. Contacto
            </h2>
            <p>
              Para cualquier consulta sobre estos Términos y Condiciones, puede
              contactarnos en:
            </p>
            <p className="mt-2">
              Email:{" "}
              <Link
                href="mailto:crecenia.contact@gmail.com"
                className="text-brand-primary hover:underline"
              >
                crecenia.contact@gmail.com
              </Link>
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
