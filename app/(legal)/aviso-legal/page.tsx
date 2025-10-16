import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata = {
  title: "Aviso Legal | Crecen IA",
  description:
    "Consulta el Aviso Legal de CrecenIA para entender los términos y condiciones de uso de nuestro sitio web, incluyendo información sobre propiedad intelectual, responsabilidad y protección de datos.",
}
export default function AvisoLegalPage() {
  return (
    <main className="bg-brand-light text-brand-muted">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 lg:px-16 lg:py-16 lg:max-w-5xl mt-16 mb-16">
        <h1 className="font-orbitron text-4xl md:text-5xl font-bold text-brand-primary mb-4">Aviso Legal</h1>
        <p className="text-gray-600 mb-12">
          Última actualización:{" "}
          {new Date().toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">1. Datos Identificativos</h2>
            <p className="mb-4">
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
              Información y Comercio Electrónico, se informa de los datos identificativos del titular de este sitio web:
            </p>
            <ul className="space-y-2">
              <li>
                <strong>Denominación social:</strong> CrecenIA
              </li>
              <li>
                <strong>Domicilio:</strong> Canarias, España
              </li>
              <li>
                <strong>Email:</strong> crecenia.contact@gmail.com
              </li>
              <li>
                <strong>Sitio web:</strong> www.crecenia.com
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">2. Objeto</h2>
            <p>
              El presente aviso legal regula el uso y utilización del sitio web www.crecenia.com, del que es titular
              CrecenIA. La navegación por el sitio web atribuye la condición de usuario del mismo e implica la
              aceptación plena y sin reservas de todas y cada una de las disposiciones incluidas en este Aviso Legal.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">3. Condiciones de Uso</h2>
            <p className="mb-4">El acceso y uso de este sitio web se rige por las siguientes condiciones:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>El uso del sitio web es gratuito, salvo en lo relativo al coste de conexión a internet</li>
              <li>El usuario se compromete a hacer un uso adecuado de los contenidos y servicios</li>
              <li>Queda prohibido el uso del sitio web con fines ilícitos o que perjudiquen a terceros</li>
              <li>El usuario no debe transmitir virus, malware o cualquier código dañino</li>
              <li>No se permite el uso de robots, spiders o herramientas de scraping sin autorización</li>
            </ul>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              4. Propiedad Intelectual e Industrial
            </h2>
            <p>
              Todos los contenidos del sitio web, incluyendo pero no limitado a textos, fotografías, gráficos, imágenes,
              iconos, tecnología, software, links y demás contenidos audiovisuales o sonoros, así como su diseño gráfico
              y códigos fuente, son propiedad intelectual de CrecenIA o de terceros, sin que puedan entenderse cedidos
              al usuario ninguno de los derechos de explotación reconocidos por la normativa vigente en materia de
              propiedad intelectual sobre los mismos.
            </p>
            <p className="mt-4">
              Queda expresamente prohibida la reproducción, distribución, comunicación pública, transformación o
              cualquier otra forma de explotación de los contenidos sin la autorización expresa y por escrito de
              CrecenIA.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              5. Exclusión de Garantías y Responsabilidad
            </h2>
            <p className="mb-4">CrecenIA no se hace responsable de:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>La continuidad y disponibilidad de los contenidos</li>
              <li>La ausencia de errores en dichos contenidos</li>
              <li>La ausencia de virus y/o demás componentes dañinos</li>
              <li>Los daños causados por el uso inadecuado del sitio web</li>
              <li>El contenido de sitios web de terceros enlazados</li>
            </ul>
            <p className="mt-4">
              CrecenIA se reserva el derecho de modificar, suspender o interrumpir, en cualquier momento y sin necesidad
              de previo aviso, la accesibilidad a los contenidos del sitio web.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">6. Enlaces Externos</h2>
            <p>
              El sitio web puede contener enlaces a sitios web de terceros. CrecenIA no asume ninguna responsabilidad
              por el contenido, políticas de privacidad o prácticas de sitios web de terceros. El usuario accede a estos
              sitios bajo su propia responsabilidad.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">7. Protección de Datos</h2>
            <p>
              Para información sobre el tratamiento de datos personales, consulte nuestra{" "}
              <a href="/politica-de-privacidad" className="text-brand-primary hover:underline">
                Política de Privacidad
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">8. Cookies</h2>
            <p>
              Este sitio web utiliza cookies para mejorar la experiencia del usuario. Al navegar por el sitio, el
              usuario acepta el uso de cookies de acuerdo con nuestra política de cookies. El usuario puede configurar
              su navegador para rechazar cookies, aunque esto puede afectar a la funcionalidad del sitio.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">9. Modificaciones</h2>
            <p>
              CrecenIA se reserva el derecho de efectuar sin previo aviso las modificaciones que considere oportunas en
              su sitio web, pudiendo cambiar, suprimir o añadir tanto los contenidos y servicios que se presten a través
              de la misma como la forma en la que éstos aparezcan presentados o localizados.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">
              10. Legislación Aplicable y Jurisdicción
            </h2>
            <p>
              Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier
              controversia derivada de la navegación por este sitio web, CrecenIA y el usuario acuerdan someterse a los
              Juzgados y Tribunales de Las Palmas de Gran Canaria, Canarias, España, renunciando expresamente a
              cualquier otro fuero que pudiera corresponderles.
            </p>
          </section>

          <section>
            <h2 className="font-orbitron text-2xl font-semibold text-brand-primary mb-4">11. Contacto</h2>
            <p>Para cualquier consulta o sugerencia relacionada con este Aviso Legal, puede contactarnos en:</p>
            <p className="mt-2">
              Email:{" "}
              <a href="mailto:crecenia.contact@gmail.com" className="text-brand-primary hover:underline">
                crecenia.contact@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  )
}
