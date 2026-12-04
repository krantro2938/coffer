import { OPERATOR } from "@/lib/contact";
import { Clause, Mail, To } from "./parts";
import type { LegalSet } from "./types";

const es: LegalSet = {
  updated: (date) => `Última actualización: ${date}`,
  translated: (
    <>
      Esto es una traducción. Si difiere del texto en inglés o en ruso, prevalecen estos: cambia el
      idioma a English o Русский para leerlos.
    </>
  ),
  footer: (
    <>
      Preguntas sobre cualquiera de estos documentos: <Mail />. Consulta también los{" "}
      <To to="/terms">términos</To>, la <To to="/privacy">política de privacidad</To>, el{" "}
      <To to="/dpa">acuerdo de tratamiento de datos</To> y{" "}
      <To to="/security">cómo funciona el cifrado</To>.
    </>
  ),

  terms: {
    title: "Términos del servicio",
    intro:
      "Estos son los términos para usar Coffer: envío de archivos cifrado de extremo a extremo, enlaces de subida y unidades privadas. Al usarlo, los aceptas.",
    body: (
      <>
        <Clause title="El servicio">
          <p>
            Coffer lo gestiona {OPERATOR}. Te permite compartir archivos y notas mediante enlaces
            (un «envío rápido», que no necesita cuenta), pedir archivos a otros con enlaces de
            subida y guardarlos en una unidad privada (necesita cuenta; cada cuenta incluye una
            unidad gratuita). Todo se cifra en tu navegador; consulta{" "}
            <To to="/security">cómo funciona el cifrado</To>.
          </p>
        </Clause>

        <Clause title="Tu cuenta, tu contraseña, tus claves">
          <p>
            Para abrir una cuenta necesitas una dirección de correo que funcione y tener al menos 18
            años. Eres responsable de lo que ocurra en tu cuenta y de guardar bien tu contraseña y
            tu clave de recuperación.
          </p>
          <p>
            <strong>No podemos restablecer tu contraseña ni recuperar tus archivos.</strong> Tu
            contraseña desbloquea tus claves y nunca sale de tu dispositivo. Si pierdes la
            contraseña y la clave de recuperación, lo que guardaste se pierde para siempre y nadie,
            tampoco nosotros, puede recuperarlo.
          </p>
        </Clause>

        <Clause title="Planes y pago">
          <p>
            Los planes de pago aún no están a la venta: por ahora todas las unidades son gratuitas.
            Esta sección se aplicará cuando lo estén.
          </p>
          <ul>
            <li>
              Una unidad es una suscripción, facturada mensual o anualmente, como elijas. Los
              precios y tamaños se muestran antes de pagar, y los precios incluyen los impuestos
              indicados en el pago.
            </li>
            <li>
              Nuestro proceso de pedidos lo gestiona nuestro revendedor en línea{" "}
              <strong>Paddle.com</strong>, vendedor registrado (merchant of record) de todos los
              pedidos. Paddle se ocupa del pago, las facturas, los impuestos y las consultas sobre
              pagos.
            </li>
            <li>
              Un plan se renueva automáticamente cada periodo, un mes o un año, hasta que lo
              canceles. Puedes cancelarlo en cualquier momento en Ajustes; tu unidad seguirá abierta
              hasta el final del periodo pagado.
            </li>
            <li>
              Si cambias de plan, la diferencia por el resto del periodo se cobra o se abona en el
              acto.
            </li>
            <li>
              Si cambias entre facturación mensual y anual, lo no usado del periodo pagado se abona
              al nuevo, que empieza en el acto. El importe se muestra antes de confirmar.
            </li>
            <li>
              Si cambiamos el precio de tu plan te avisaremos por correo con al menos 7 días de
              antelación. El nuevo precio se aplica desde la primera renovación tras el aviso, nunca
              a un periodo ya pagado, así que siempre puedes cancelar antes.
            </li>
            <li>
              Algunas cuentas se abren por invitación en condiciones acordadas con nosotros, como un
              precio personal, una prueba gratuita o almacenamiento sin coste durante un tiempo.
              Esas condiciones se aplican en lugar de los planes publicados.
            </li>
          </ul>
        </Clause>

        <Clause id="refunds" title="Reembolsos">
          <p>
            Puedes cancelar en los 14 días siguientes a tu primer pago y recuperarlo íntegro:
            escribe a <Mail /> o pídelo directamente a Paddle. Es el plazo de desistimiento que te
            da la ley de consumo y que Paddle, como vendedor, aplica a todos los pedidos; vale igual
            para un pago anual. Las renovaciones y los periodos ya empezados no se reembolsan, salvo
            cuando la ley te da ese derecho. Los reembolsos se hacen a través de Paddle.
          </p>
        </Clause>

        <Clause title="Cuando termina un plan">
          <p>
            Si tu plan termina, por cancelación o por un pago que no se completa, tu unidad pasa a
            ser de solo lectura y tus enlaces dejan de funcionar. Puedes seguir descargando y
            borrando tus archivos. Te escribimos cuando ocurre y otra vez una semana antes de que
            acabe un periodo de gracia de 30 días. Después, los archivos, carpetas y enlaces de la
            unidad se borran definitivamente. Tu cuenta sigue existiendo y puedes elegir un plan y
            empezar de nuevo.
          </p>
        </Clause>

        <Clause title="Envíos rápidos">
          <p>
            Los envíos rápidos son gratuitos, limitados en tamaño y número de archivos, y
            temporales: se borran cuando caducan, se agotan o se cancelan. No confíes en un envío
            rápido como única copia de nada.
          </p>
        </Clause>

        <Clause title="Lo que no puedes hacer">
          <p>No puedes usar Coffer para guardar o compartir:</p>
          <ul>
            <li>malware o cualquier cosa pensada para dañar sistemas o entrar en ellos;</li>
            <li>phishing, estafas u otros fraudes;</li>
            <li>
              material de explotación sexual infantil o cualquier otro contenido cuya posesión o
              difusión sea ilegal;
            </li>
            <li>contenido que infrinja derechos de autor u otros derechos de terceros;</li>
            <li>
              información privada de otras personas compartida para acosarlas o perjudicarlas.
            </li>
          </ul>
          <p>
            Tampoco puedes intentar interrumpir el servicio, saltarte sus límites, revenderlo sin
            nuestro acuerdo o usarlo para enviar spam.
          </p>
        </Clause>

        <Clause title="Denuncias y medidas">
          <p>
            No podemos ver lo que se guarda. Cualquiera que tenga un enlace puede denunciarlo desde
            su página y darnos su clave para que lo revisemos. Los titulares de derechos y las
            autoridades también pueden escribir a <Mail />. Si una denuncia es creíble, podemos
            retirar el enlace, borrar el archivo o suspender o cerrar la cuenta responsable, sin
            aviso cuando el asunto es grave. Si crees que nos equivocamos, escríbenos y lo
            revisaremos.
          </p>
        </Clause>

        <Clause title="Tu contenido">
          <p>
            Lo que guardas sigue siendo tuyo. Solo nos das el permiso necesario para guardarlo y
            transmitirlo, cifrado, como requiere el servicio.
          </p>
        </Clause>

        <Clause title="Disponibilidad y tus propias copias">
          <p>
            Trabajamos para que Coffer esté disponible y tus datos intactos, pero no prometemos un
            servicio ininterrumpido y ningún almacenamiento está libre de fallos. Guarda tu propia
            copia de todo lo que no puedas permitirte perder.
          </p>
        </Clause>

        <Clause title="Cerrar una cuenta">
          <p>
            Puedes borrar tu cuenta en cualquier momento en Ajustes; eso cancela tu plan y borra
            definitivamente todo lo que contiene. Podemos suspender o cerrar una cuenta que incumpla
            estos términos. Si dejamos de ofrecer Coffer, daremos a los clientes de pago al menos 30
            días para descargar sus archivos y reembolsaremos cualquier periodo pagado y no
            prestado.
          </p>
        </Clause>

        <Clause title="Responsabilidad">
          <p>
            Coffer se ofrece tal cual. En la medida en que la ley lo permita, no respondemos de
            pérdidas indirectas o consecuentes, ni de datos perdidos por haber perdido la contraseña
            y la clave de recuperación, y nuestra responsabilidad total se limita a lo que nos
            pagaste en los 12 meses anteriores a la reclamación. Nada de esto limita derechos que la
            ley no permite limitar, incluidos tus derechos como consumidor.
          </p>
        </Clause>

        <Clause title="Cambios en estos términos">
          <p>
            Podemos actualizar estos términos. Si un cambio es importante, lo comunicaremos por
            correo a los titulares de cuentas al menos 7 días antes de que se aplique. Si no estás
            de acuerdo, puedes cancelar antes.
          </p>
        </Clause>

        <Clause title="Contacto">
          <p>
            Coffer lo gestiona {OPERATOR}. Soporte, solicitudes de privacidad y denuncias: <Mail />.
          </p>
        </Clause>
      </>
    ),
  },

  privacy: {
    title: "Política de privacidad",
    intro:
      "Coffer está hecho para que no podamos leer lo que guardas o compartes. Esta página explica qué tenemos, por qué, dónde está, quién más interviene y cuánto tiempo se guarda.",
    body: (
      <>
        <Clause title="Quién es responsable">
          <p>
            Coffer lo gestiona {OPERATOR}, responsable de los datos personales descritos en esta
            página (el responsable del tratamiento, en palabras del RGPD). Escribe a <Mail /> para
            cualquier cosa de esta página, incluidas las solicitudes de «Tus derechos».
          </p>
          <p>
            Para los archivos que tus clientes y otros te envían por Coffer, los papeles se
            invierten: tú eres el responsable y nosotros tu encargado, según el{" "}
            <To to="/dpa">acuerdo de tratamiento de datos</To>.
          </p>
        </Clause>

        <Clause title="Lo que no podemos ver">
          <p>
            Los archivos, notas, nombres de archivos y carpetas y las claves que los abren se cifran
            en tu navegador antes de llegarnos. Guardamos el resultado, ilegible sin tu contraseña o
            el secreto de un enlace. No tenemos tu contraseña y no podemos restablecerla, recuperar
            tus archivos ni entregar su contenido a nadie, porque nunca los tenemos en forma
            legible.
          </p>
          <p>
            La única excepción es un enlace que crees como «solo enlace corto» sin contraseña: para
            que funcione guardamos su clave, así que su contenido no está cifrado de extremo a
            extremo. La app lo indica cuando lo eliges.
          </p>
        </Clause>

        <Clause title="Lo que guardamos de una cuenta">
          <ul>
            <li>
              <strong>Tu dirección de correo</strong>, para iniciar sesión, enviar códigos,
              informarte de tu plan y, salvo que lo desactives en Ajustes, avisarte cuando lleguen
              archivos por tus enlaces. Si lo eliges, se muestra en la página de un enlace de subida
              tuyo, para que quien sube sepa quién pide.
            </li>
            <li>
              <strong>Datos de acceso</strong>: un hash derivado de tu contraseña en tu dispositivo
              (nunca la contraseña) y tus claves de cifrado en forma sellada.
            </li>
            <li>
              <strong>Tus archivos y carpetas cifrados</strong>, con sus tamaños, cantidades y
              fechas. Con los tamaños aplicamos los límites de almacenamiento.
            </li>
            <li>
              <strong>Datos del plan</strong>: qué plan tienes, si está pagado, fechas de renovación
              y fin, y las referencias de cliente y suscripción que nos da el proveedor de pagos.
              Nunca recibimos el número de tu tarjeta.
            </li>
            <li>
              <strong>Sesiones</strong>: un token guardado como hash por cada dispositivo en el que
              has iniciado sesión, el nombre del navegador y cuándo se usó por última vez.
            </li>
            <li>
              <strong>Tu idioma</strong>, para que los correos lleguen en él.
            </li>
            <li>
              <strong>Si inicias sesión con Google</strong>: la dirección de correo que Google
              confirma y el identificador de Google de tu cuenta. Nada más de tu cuenta de Google.
            </li>
          </ul>
        </Clause>

        <Clause title="Envíos rápidos sin cuenta">
          <p>
            Un envío rápido no necesita cuenta. Guardamos los archivos cifrados hasta la caducidad
            que elijas (siete días como máximo) y luego los borramos. La lista de tus envíos vive
            solo en tu navegador, sellada con una clave que se queda allí, para que puedas
            cancelarlos.
          </p>
        </Clause>

        <Clause title="Dónde están tus datos">
          <p>
            Nuestro servidor, los archivos cifrados y las copias de seguridad de la base de datos de
            cuentas están en Rusia, en un centro de datos de Timeweb Cloud. Si estás en el Espacio
            Económico Europeo o en el Reino Unido, esto significa que los datos de tu cuenta se
            transfieren a un país que la Comisión Europea no ha reconocido como garante de un nivel
            adecuado de protección de datos.
          </p>
          <p>
            Tus archivos están protegidos dondequiera que se guarden: se cifran en tu navegador y el
            servidor, como cualquiera con acceso a él, solo los tiene como texto cifrado. Lo único
            legible allí son los datos de cuenta indicados arriba. Los correos salen a través de
            Resend, en Estados Unidos.
          </p>
        </Clause>

        <Clause title="Datos de red y registros">
          <p>
            Usamos tu dirección IP en memoria para limitar intentos repetidos (inicios de sesión,
            apertura de enlaces, subidas, denuncias). La aplicación no la escribe en su base de
            datos. Nuestro servidor web puede guardar registros técnicos de corta duración por
            seguridad y para resolver problemas.
          </p>
        </Clause>

        <Clause title="Recuento de visitas">
          <p>
            Contamos las visitas a nuestras páginas y una lista corta de acciones, como abrir un
            diálogo de envío, crear un enlace de subida o pulsar un botón de la página principal,
            con Umami, una herramienta que alojamos nosotros en nuestro propio dominio. No pone
            cookies, no guarda nada en tu navegador y no se comparte con nadie.
          </p>
          <p>
            Recibe el tipo de página en el que estás («un enlace», «la unidad», «la página
            principal»), nunca la dirección de un enlace, un nombre de archivo, una clave ni nada de
            lo que guardas. En las páginas públicas recibe también la web que te llevó allí, con su
            ruta. Recibe además el idioma de tu navegador y el tamaño de pantalla y, como cualquier
            servidor, tu dirección IP y la cadena del navegador, de las que deduce país, navegador,
            tipo de dispositivo y un identificador de visita anónimo que cambia con regularidad; no
            guarda la dirección. No se envía nada desde la consola de administración ni desde la
            página de pago, y nada en absoluto cuando tu navegador indica Do Not Track o Global
            Privacy Control.
          </p>
        </Clause>

        <Clause title="Cookies y almacenamiento del navegador">
          <p>
            No usamos cookies publicitarias ni rastreadores de terceros. Solo lo que la app necesita
            para funcionar:
          </p>
          <ul>
            <li>
              una cookie de sesión mientras has iniciado sesión, y cookies de corta duración durante
              un inicio de sesión con Google;
            </li>
            <li>una cookie que recuerda tu idioma;</li>
            <li>
              almacenamiento en tu navegador para el tema, tu lista de envíos rápidos y, solo si
              eliges «mantener desbloqueado en este dispositivo», tu clave en una forma que no se
              puede exportar.
            </li>
          </ul>
        </Clause>

        <Clause title="Denuncias de abuso">
          <p>
            Si denuncias un enlace, guardamos lo que nos cuentas: el motivo, tu descripción, tu
            correo si lo das y la clave del enlace si decides enviarla para que un revisor pueda
            abrirlo. Solo lo usamos para valorar la denuncia.
          </p>
        </Clause>

        <Clause title="Lista de espera de los planes de pago">
          <p>
            Si dejas tu correo en la sección de precios, lo guardamos con tu idioma y la fecha para
            enviarte un correo cuando abran los planes de pago. No lo usamos para nada más.
            Escríbenos si quieres que lo borremos antes.
          </p>
        </Clause>

        <Clause title="Quién más trata tus datos">
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Rusia, proporciona nuestro servidor. Guarda los datos
              de cuenta descritos arriba y los archivos cifrados, que solo tiene como texto cifrado.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Alemania: durante un periodo de transición tras
              nuestro traslado, reenvía las conexiones que aún llegan a nuestra dirección anterior.
              No guarda ninguno de tus datos.
            </li>
            <li>
              <strong>Paddle</strong> vende los planes como vendedor registrado (merchant of record)
              y procesa los pagos. Recibe tu dirección de correo y los datos de pago que introduces
              en su formulario, y gestiona impuestos y facturas según su propia política de
              privacidad.
            </li>
            <li>
              <strong>Resend</strong>, Estados Unidos, entrega nuestros correos. Recibe tu dirección
              de correo y el mensaje.
            </li>
            <li>
              <strong>Google</strong>, solo si eliges iniciar sesión con Google.
            </li>
          </ul>
          <p>No vendemos datos personales ni los compartimos con fines publicitarios.</p>
        </Clause>

        <Clause title="Cuánto tiempo lo guardamos">
          <ul>
            <li>
              Datos de cuenta: hasta que borres tu cuenta, cosa que puedes hacer en cualquier
              momento en Ajustes. Al borrarla se eliminan tus archivos, carpetas, enlaces y plan.
            </li>
            <li>Un registro cuyo correo nunca se confirma: se elimina al cabo de un día.</li>
            <li>
              La lista de espera: se borra una vez enviado el correo que anuncia los planes de pago.
            </li>
            <li>
              Una unidad cuyo plan ha terminado: solo lectura durante 30 días, con dos avisos por
              correo; después se borran sus archivos, carpetas y enlaces. La cuenta sigue hasta que
              la borres.
            </li>
            <li>Envíos rápidos: hasta que caducan, se agotan o los cancelas.</li>
            <li>
              Copias de seguridad: las copias diarias de la base de datos de cuentas se guardan 14
              días, así que los registros borrados pueden seguir ese tiempo en una copia. Los
              archivos borrados se eliminan del almacenamiento al instante.
            </li>
            <li>
              Denuncias y el registro de lo que se hizo: mientras sean necesarias para tratar abusos
              repetidos y disputas.
            </li>
          </ul>
        </Clause>

        <Clause title="Por qué podemos usarlo">
          <p>
            Tratamos los datos de cuenta y plan para prestar el servicio que contrataste; los datos
            de red y las denuncias para mantener el servicio seguro y lícito, que es nuestro interés
            legítimo; y los registros de facturación porque la ley lo exige.
          </p>
        </Clause>

        <Clause title="Tus derechos">
          <p>
            Puedes pedir una copia de los datos personales que tenemos sobre ti, corregirlos o
            borrarlos, oponerte a su uso o pedir que lo limitemos. Escribe a <Mail />. Si estás en
            el Espacio Económico Europeo o en el Reino Unido, también puedes reclamar ante tu
            autoridad de protección de datos. Ten en cuenta que solo podemos darte lo que tenemos:
            no podemos descifrar tus archivos por ti.
          </p>
        </Clause>

        <Clause title="Solicitudes de las autoridades">
          <p>
            Si la ley nos obliga a entregar datos, solo podemos dar lo que figura en esta página:
            datos de la cuenta y archivos cifrados que no podemos leer.
          </p>
        </Clause>

        <Clause title="Menores">
          <p>
            Las cuentas son para adultos. Coffer no está pensado para menores de 18 años y no
            guardamos a sabiendas sus datos.
          </p>
        </Clause>

        <Clause title="Cambios">
          <p>
            Si cambiamos esta política de forma importante, lo diremos en esta página y, a los
            titulares de cuentas, por correo antes de que se aplique.
          </p>
        </Clause>
      </>
    ),
  },

  dpa: {
    title: "Acuerdo de tratamiento de datos",
    intro:
      "Cuando reúnes documentos de tus clientes con Coffer, tú decides qué se recoge y para qué, y nosotros lo guardamos por ti. Según el RGPD eso te convierte en responsable y a nosotros en tu encargado, y la ley pide un acuerdo entre ambos. Es este. Se aplica automáticamente, sin nada que firmar.",
    body: (
      <>
        <Clause title="Las partes">
          <p>
            El <strong>responsable</strong> eres tú: la empresa o el profesional con una cuenta de
            Coffer que la usa para recibir, guardar o enviar datos personales de otras personas,
            como clientes, candidatos o inquilinos.
          </p>
          <p>
            El <strong>encargado</strong> es Coffer, gestionado por {OPERATOR}. Escribe a <Mail />{" "}
            para cualquier cosa de este acuerdo.
          </p>
          <p>
            Este acuerdo forma parte de los <To to="/terms">términos</To>. Si ambos discrepan sobre
            datos personales que tratas con Coffer, prevalece este acuerdo. Si necesitas una copia
            firmada por ambas partes, escríbenos y te la enviaremos.
          </p>
        </Clause>

        <Clause title="Qué tratamos y para qué">
          <ul>
            <li>
              <strong>Objeto y finalidad:</strong> guardar y transmitir los archivos, notas y
              mensajes que suben tú y las personas a las que envías enlaces, para que puedas
              recibirlos, guardarlos y compartirlos.
            </li>
            <li>
              <strong>Duración:</strong> mientras tengas una cuenta, y después hasta su borrado
              según «Cuando termina».
            </li>
            <li>
              <strong>Interesados:</strong> las personas a las que se refieren tus archivos,
              normalmente clientes, candidatos, inquilinos, estudiantes o empleados, y quienes suben
              archivos por tus enlaces.
            </li>
            <li>
              <strong>Tipos de datos:</strong> lo que decidas recoger. Puede incluir documentos de
              identidad, documentos financieros y, si los recoges, categorías especiales de datos,
              como historiales médicos. No podemos ver cuáles, porque está cifrado.
            </li>
          </ul>
        </Clause>

        <Clause title="Lo que podemos y no podemos leer">
          <p>
            Los archivos, notas, nombres de archivos y carpetas, títulos de solicitudes y los
            mensajes de quienes suben se cifran en el navegador antes de llegarnos, con claves que
            no tenemos. No podemos leerlos, y por tanto no podemos usarlos, revelarlos ni
            entregarlos en forma legible, nos lo pida quien nos lo pida.
          </p>
          <p>
            Lo que sí vemos figura en la <To to="/privacy">política de privacidad</To>: el correo de
            tu cuenta, el tamaño y la hora de cada subida, cuántas veces se abre un enlace y
            direcciones IP en registros de corta duración. La única excepción al cifrado es un
            enlace que crees como «solo enlace corto» sin contraseña, cuya clave guardamos; la app
            lo indica cuando lo eliges.
          </p>
        </Clause>

        <Clause title="Lo que prometemos">
          <ul>
            <li>
              Tratamos los datos solo para prestarte Coffer, según tus instrucciones al usarlo, y
              para ningún fin propio.
            </li>
            <li>
              Quien trabaja en Coffer para nosotros está obligado a la confidencialidad. En la
              práctica nadie puede leer tu contenido, porque las claves las tienes tú.
            </li>
            <li>
              Mantenemos las medidas de seguridad descritas en la{" "}
              <To to="/security">página de seguridad</To>: cifrado de extremo a extremo, cifrado en
              tránsito, inicio de sesión que nunca envía tu contraseña, límites de frecuencia y
              borrado de los datos caducados. No las debilitamos sin decírtelo.
            </li>
            <li>
              Te ayudamos a responder a las solicitudes de las personas a las que se refieren tus
              datos, en la medida en que podemos. Como no podemos leer el contenido, eres tú quien
              puede encontrar, exportar o borrar los documentos de una persona concreta; nosotros
              podemos borrar elementos enteros o tu cuenta si lo pides.
            </li>
            <li>
              Si sabemos de una brecha en los datos que guardamos para ti, te avisamos sin demora
              indebida, y en todo caso en 48 horas, con lo que sepamos.
            </li>
            <li>
              Te damos la información que necesitas para demostrar que se cumple este acuerdo y
              respondemos a preguntas razonables sobre él. El código que cifra es de código abierto,
              así que tú o un auditor podéis comprobarlo.
            </li>
          </ul>
        </Clause>

        <Clause title="Quién más interviene">
          <p>Aceptas que usemos estos subencargados:</p>
          <ul>
            <li>
              <strong>Timeweb Cloud</strong>, Rusia: proporciona el servidor, que guarda los datos
              de cuenta y los archivos cifrados. Solo recibe los archivos como texto cifrado.
            </li>
            <li>
              <strong>Hetzner Online</strong>, Alemania: durante un periodo de transición tras
              nuestro traslado, reenvía las conexiones que aún llegan a nuestra dirección anterior.
              No guarda nada.
            </li>
            <li>
              <strong>Resend</strong>, Estados Unidos: envía nuestros correos, como los códigos de
              acceso y el aviso de que han llegado archivos. Recibe tu dirección de correo y el
              mensaje, nunca tus archivos. Las transferencias se basan en las cláusulas
              contractuales tipo de la Comisión Europea.
            </li>
          </ul>
          <p>
            Rusia no cuenta con una decisión de adecuación de la Comisión Europea. Lo que se guarda
            allí de los datos que reúnes es texto cifrado, con claves que no tenemos ni nosotros ni
            Timeweb Cloud; los datos de cuenta legibles se limitan a lo que indica la política de
            privacidad.
          </p>
          <p>
            Te avisamos por correo al menos 30 días antes de añadir o sustituir un subencargado. Si
            te opones, puedes cerrar tu cuenta antes de que el cambio se aplique. Vinculamos a cada
            subencargado con condiciones de protección de datos al menos tan estrictas como estas.
          </p>
        </Clause>

        <Clause title="Cuando termina">
          <p>
            Puedes descargar y borrar tus archivos, o toda tu cuenta, en cualquier momento. Borrar
            una cuenta elimina al instante sus archivos, carpetas y enlaces del almacenamiento; las
            copias de la base de datos de cuentas en nuestras copias de seguridad caducan en 14
            días. Tus archivos nunca están en nuestras copias de seguridad en forma legible.
          </p>
        </Clause>

        <Clause title="Tu parte">
          <p>
            Eres responsable de tener una base legal para recoger lo que recoges, de informar a las
            personas afectadas y de guardar bien tu contraseña y tu clave de recuperación. Si se
            pierden ambas, nadie, tampoco nosotros, puede recuperar los datos.
          </p>
        </Clause>
      </>
    ),
  },
};

export default es;
