import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"


export const metadata = {
  title: "Política de Privacidad | Crecen IA",
  description:
    "Lee nuestra Política de Privacidad para entender cómo recopilamos, usamos y protegemos tus datos personales en CrecenIA. Tu privacidad es nuestra prioridad.",
}

export default function PrivacidadPage() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 lg:px-16 lg:py-16 lg:max-w-5xl mt-16 mb-16">
        <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4">Política de Privacidad</h1>
        <p className="text-gray-600 mb-12">
          Última actualización:{" "}
          {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">1. Introducción</h2>
            <p>
              En CrecenIA, nos comprometemos a proteger su privacidad y garantizar la seguridad de sus datos personales.
              Esta Política de Privacidad explica cómo recopilamos, usamos, compartimos y protegemos su información de
              acuerdo con el Reglamento General de Protección de Datos (RGPD) y la legislación española aplicable.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              2. Responsable del Tratamiento
            </h2>
            <p>
              <strong>Identidad:</strong> CrecenIA
              <br />
              <strong>Email:</strong> crecenia.contact@gmail.com
              <br />
              <strong>Ubicación:</strong> Canarias, España
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">3. Datos que Recopilamos</h2>
            <p className="mb-4">Podemos recopilar los siguientes tipos de información:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Datos de identificación:</strong> Nombre, apellidos, email, teléfono
              </li>
              <li>
                <strong>Datos empresariales:</strong> Nombre de empresa, cargo, sector de actividad
              </li>
              <li>
                <strong>Datos de navegación:</strong> Dirección IP, tipo de navegador, páginas visitadas
              </li>
              <li>
                <strong>Datos de comunicación:</strong> Mensajes enviados a través de formularios de contacto
              </li>
              <li>
                <strong>Datos de uso:</strong> Información sobre cómo utiliza nuestros servicios
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              4. Finalidad del Tratamiento
            </h2>
            <p className="mb-4">Utilizamos sus datos personales para:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Prestar nuestros servicios de consultoría e implementación de IA</li>
              <li>Responder a sus consultas y solicitudes de información</li>
              <li>Enviar comunicaciones comerciales (con su consentimiento previo)</li>
              <li>Mejorar nuestros servicios y experiencia de usuario</li>
              <li>Cumplir con obligaciones legales y contractuales</li>
              <li>Realizar análisis estadísticos y de mercado</li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              5. Base Legal del Tratamiento
            </h2>
            <p className="mb-4">El tratamiento de sus datos se basa en:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Consentimiento:</strong> Para comunicaciones comerciales y cookies no esenciales
              </li>
              <li>
                <strong>Ejecución de contrato:</strong> Para prestar los servicios solicitados
              </li>
              <li>
                <strong>Interés legítimo:</strong> Para mejorar nuestros servicios y seguridad
              </li>
              <li>
                <strong>Obligación legal:</strong> Para cumplir con requisitos legales y fiscales
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">6. Conservación de Datos</h2>
            <p>
              Conservaremos sus datos personales durante el tiempo necesario para cumplir con las finalidades para las
              que fueron recopilados, incluyendo cualquier requisito legal, contable o de informes. Los datos de
              clientes se conservarán durante la duración del contrato y posteriormente según las obligaciones legales
              aplicables.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">7. Compartir Datos</h2>
            <p className="mb-4">Podemos compartir sus datos con:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Proveedores de servicios tecnológicos (hosting, email, CRM)</li>
              <li>Asesores profesionales (legales, fiscales, auditores)</li>
              <li>Autoridades públicas cuando sea legalmente requerido</li>
            </ul>
            <p className="mt-4">Nunca vendemos sus datos personales a terceros.</p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              8. Transferencias Internacionales
            </h2>
            <p>
              En caso de transferir datos fuera del Espacio Económico Europeo, garantizamos que se implementan las
              salvaguardas adecuadas según el RGPD, como cláusulas contractuales tipo o certificaciones de adecuación.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">9. Sus Derechos</h2>
            <p className="mb-4">Usted tiene derecho a:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Acceso:</strong> Obtener información sobre sus datos personales
              </li>
              <li>
                <strong>Rectificación:</strong> Corregir datos inexactos o incompletos
              </li>
              <li>
                <strong>Supresión:</strong> Solicitar la eliminación de sus datos
              </li>
              <li>
                <strong>Limitación:</strong> Restringir el tratamiento de sus datos
              </li>
              <li>
                <strong>Portabilidad:</strong> Recibir sus datos en formato estructurado
              </li>
              <li>
                <strong>Oposición:</strong> Oponerse al tratamiento de sus datos
              </li>
              <li>
                <strong>Retirar consentimiento:</strong> En cualquier momento, sin afectar tratamientos previos
              </li>
            </ul>
            <p className="mt-4">Para ejercer estos derechos, contacte con nosotros en: info@crecenia.com</p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">10. Seguridad de los Datos</h2>
            <p>
              Implementamos medidas técnicas y organizativas apropiadas para proteger sus datos personales contra acceso
              no autorizado, pérdida, destrucción o alteración. Esto incluye cifrado, controles de acceso, y auditorías
              de seguridad regulares.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">11. Cookies</h2>
            <p>
              Utilizamos cookies y tecnologías similares para mejorar su experiencia en nuestro sitio web. Puede
              gestionar sus preferencias de cookies a través de la configuración de su navegador. Para más información,
              consulte nuestra Política de Cookies.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              12. Cambios en esta Política
            </h2>
            <p>
              Nos reservamos el derecho de actualizar esta Política de Privacidad. Le notificaremos cualquier cambio
              significativo publicando la nueva política en nuestro sitio web y actualizando la fecha de "última
              actualización".
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              13. Contacto y Reclamaciones
            </h2>
            <p>Para cualquier consulta sobre esta Política de Privacidad o el tratamiento de sus datos:</p>
            <p className="mt-2">
              Email:{" "}
              <a href="mailto:crecenia.contact@gmail.com" className="text-brand-primary hover:underline">
                crecenia.contact@gmail.com
              </a>
            </p>
            <p className="mt-4">
              También tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD)
              si considera que el tratamiento de sus datos no cumple con la normativa vigente.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
