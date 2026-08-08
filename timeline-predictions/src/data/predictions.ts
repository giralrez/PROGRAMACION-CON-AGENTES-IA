export interface Prediction {
  id: string
  date: string
  year: number
  figure: string
  role: string
  company: string
  quote: string
  context: string
  interest: string
  reality: string
  image: string
  color: string
}

export const timelineEvents: Prediction[] = [
  {
    id: "sam-altman",
    date: "Noviembre 2022",
    year: 2022,
    figure: "Sam Altman",
    role: "CEO",
    company: "OpenAI",
    quote: "La IA será la mejor herramienta para aumentar la productividad humana, redefiniendo muchas profesiones.",
    context: "30 de noviembre de 2022: OpenAI lanza ChatGPT al público. El mundo descubre que una IA puede escribir código, y se enciende el debate: ¿y si esto reemplaza a los programadores?",
    interest: "OpenAI necesitaba convertir un experimento de laboratorio en el negocio más valioso del planeta. Cuanto más grande sonara el cambio de era, más justificada estaba la valoración que perseguía.",
    reality: "Tres años después, los empleos de desarrollador crecieron en más de 400.000 solo en EE.UU. (TPRI, Boston University, 2026) y GitHub pasó de 100M a 180M+ desarrolladores. ChatGPT se convirtió en el asistente más usado por los programadores... que siguen programando.",
    image: "sam-altman",
    color: "#10a37f"
  },
  {
    id: "emad-mostaque",
    date: "Marzo 2023",
    year: 2023,
    figure: "Emad Mostaque",
    role: "CEO",
    company: "Stability AI",
    quote: "Ya no habrá programadores humanos en 5 años.",
    context: "Entrevista con '60 Minutes Australia'. Mostaque afirmó que la IA generativa eliminaría a los desarrolladores humanos a corto plazo.",
    interest: "Stability AI peleaba por inversión en el boom del arte generativo. Declarar que la IA lo reemplazaría todo posicionaba a su empresa como la tecnología que dejaba obsoleta al resto.",
    reality: "Stability AI casi quiebra meses después y redujo cerca del 80% de su plantilla. Mientras tanto, GitHub pasó de 100M (2023) a 180M+ desarrolladores (2025). La empresa que anunció el fin del código no pudo sobrevivir sin programadores.",
    image: "emad-mostaque",
    color: "#8b5cf6"
  },
  {
    id: "elon-musk",
    date: "Abril 2023",
    year: 2023,
    figure: "Elon Musk",
    role: "CEO",
    company: "Tesla / xAI",
    quote: "En algún momento desaparecerá el trabajo. La programación tal como la conocemos dejará de existir.",
    context: "Musk impulsaba la creación de xAI (lanzada en julio de 2023) para competir directamente con OpenAI y Google. Necesitaba generar expectativa para atraer inversión.",
    interest: "Cada declaración apocalíptica es un titular que promociona su ecosistema: primero Tesla, luego Grok y xAI. El relato del fin justifica el desembolso en GPUs y data centers.",
    reality: "Meses después, xAI contrató a decenas de ingenieros de Tesla y Google, pagando salarios de más de $1M anuales a desarrolladores de machine learning. En junio de 2026 volvió a prometer el fin del código 'para fin de año'. Tres años después, el plazo sigue moviéndose y los programadores siguen aquí.",
    image: "elon-musk",
    color: "#1d9bf0"
  },
  {
    id: "sundar-pichai",
    date: "Mayo 2023",
    year: 2023,
    figure: "Sundar Pichai",
    role: "CEO",
    company: "Google / Alphabet",
    quote: "En el futuro, cualquiera podrá programar. La IA permitirá crear software sin saber código.",
    context: "Google I/O 2023. Pichai anunció la batería de productos de IA de Google compitiendo con ChatGPT, incluido Bard.",
    interest: "Google corría detrás de OpenAI en la narrativa de IA. Afirmar que 'programar será cosa de cualquiera' abarataba el valor del código... y vendía la nube de Google para el resto del ciclo de desarrollo.",
    reality: "Google despidió a 12.000 empleados en enero de 2023 y, aun así, los desarrolladores siguen siendo el rol más demandado de la empresa. Bard falló en público, costó ~$100B de valoración y Google reforzó su apuesta por la ingeniería, no por su eliminación.",
    image: "sundar-pichai",
    color: "#4285f4"
  },
  {
    id: "thomas-dohmke",
    date: "Junio 2023",
    year: 2023,
    figure: "Thomas Dohmke",
    role: "CEO",
    company: "GitHub",
    quote: "Antes de lo que pensáis, el 80% del código lo escribirá Copilot. Y eso no significa que el desarrollador vaya a ser reemplazado.",
    context: "Entrevistas con CNBC (2022) y Freethink (2023). Dohmke defendía el potencial de Copilot... con un matiz que casi nunca llega a los titulares: el humano sigue siendo el piloto.",
    interest: "GitHub Copilot cuesta $19/mes por desarrollador. Microsoft necesitaba justificar su inversión multimillonaria en OpenAI demostrando que Copilot era indispensable: más adopción, más ingresos recurrentes.",
    reality: "En 2025 Dohmke redobló: 'el 90% del código lo escribirán agentes... y necesitaremos desarrolladores humanos. Tu habilidad no es solo escribir código; nunca lo fue'. Mientras tanto GitHub creció a 180M+ desarrolladores. El CEO más honesto de la lista fue también el que más se benefició del auge.",
    image: "thomas-dohmke",
    color: "#f85149"
  },
  {
    id: "mark-zuckerberg",
    date: "Julio 2023",
    year: 2023,
    figure: "Mark Zuckerberg",
    role: "CEO",
    company: "Meta",
    quote: "La IA hará que los programadores de nivel medio ya no sean necesarios. La inteligencia artificial codificará por ellos.",
    context: "Zuckerberg anunciaba el giro de Meta hacia la IA generativa (WhatsApp, Instagram, Facebook) mientras Reality Labs quemaba miles de millones.",
    interest: "Meta necesitaba mostrar retorno de sus inversiones en GPUs y su modelo Llama de código abierto. Si la IA 'escribe el código solo', los inversores ven el retorno... y los rivales ven una empresa que marca el ritmo.",
    reality: "Meta contrató alrededor de 10.000 ingenieros en 2023-2024 y los salarios de desarrolladores subieron ~15% interanual. En 2025, Zuckerberg matizó: la IA 'aumenta' el trabajo de los ingenieros, no lo reemplaza. El titular fue mucho más lejos que la implementación.",
    image: "mark-zuckerberg",
    color: "#0866ff"
  },
  {
    id: "jensen-huang",
    date: "Febrero 2024",
    year: 2024,
    figure: "Jensen Huang",
    role: "CEO",
    company: "NVIDIA",
    quote: "No deberían aprender a programar. La IA se encargará de eso con solo hablarlo. La programación como habilidad humana es obsoleta.",
    context: "World Government Summit 2024, Dubái. Huang aconsejó a los jóvenes estudiar biología o manufactura, no código, porque la IA 'lo hará todo'.",
    interest: "NVIDIA vendía las GPUs con las que se entrena toda la IA del planeta. Decir que programar es obsoleto tiene un efecto colateral perfecto: más empresas comprando hardware de NVIDIA para 'dejar de programar'.",
    reality: "NVIDIA vendió GPUs por más de $80B en 2024... para entrenar los modelos de IA que programan. Ese mismo año contrató a miles de ingenieros de software, abrió centros de I+D y subió los salarios de sus devs un 20%. El profeta del fin de la programación es hoy uno de los mayores empleadores de programadores.",
    image: "jensen-huang",
    color: "#76b900"
  },
  {
    id: "matt-garman",
    date: "Agosto 2024",
    year: 2024,
    figure: "Matt Garman",
    role: "CEO",
    company: "AWS",
    quote: "En uno o dos años, la mayoría del desarrollo de software será hecho por IA. Los programadores cambiarán de rol o desaparecerán.",
    context: "Town hall interno de AWS filtrado a la prensa. Garman afirmó que la IA cambiaría fundamentalmente el rol de los desarrolladores.",
    interest: "Amazon lanzaba Amazon Q, su asistente de IA para developers. Si los desarrolladores creen que su trabajo está en riesgo, las empresas adoptan más rápido las herramientas de AWS. El mensaje: 'compra nuestro AI o te quedas atrás'.",
    reality: "Agosto 2026: han pasado los 24 meses prometidos y el trabajo de codificación no desapareció. Las ofertas de empleo de software en EE.UU. subieron ~15% desde febrero de 2025 (Indeed Hiring Lab), con el 71% de la recuperación en roles senior y de IA. El trabajo cambió de forma, no desapareció.",
    image: "matt-garman",
    color: "#ff9900"
  },
  {
    id: "satya-nadella",
    date: "Septiembre 2024",
    year: 2024,
    figure: "Satya Nadella",
    role: "CEO",
    company: "Microsoft",
    quote: "Estamos asistiendo al fin del software como industria tradicional. Toda frontera entre 'programador' y 'usuario' se desvanece.",
    context: "Microsoft Ignite 2024. Nadella promocionaba Microsoft Copilot y Azure AI, su oferta empresarial que compite con AWS y Google Cloud.",
    interest: "Microsoft invirtió ~$13.000M en OpenAI. El relato de que 'el software se escribe solo' valida su tesis de inversión y presiona a las empresas a adoptar su ecosistema para no quedarse atrás.",
    reality: "Microsoft reportó el trimestre más lucrativo de su historia impulsado por Azure AI... cuyos clientes son desarrolladores. GitHub pasó de 100M a 180M+ devs en dos años. El mismo Nadella, en 2025, admitió que la demanda de ingenieros crece: la plantilla técnica de Microsoft creció, no se recortó.",
    image: "satya-nadella",
    color: "#00bcf2"
  },
  {
    id: "dario-amodei",
    date: "Enero 2025",
    year: 2025,
    figure: "Dario Amodei",
    role: "CEO",
    company: "Anthropic",
    quote: "En tres a seis meses la IA escribirá el 90% del código. Y en doce meses, puede que estemos en un mundo donde la IA escribe prácticamente todo el código.",
    context: "Declaraciones tras el lanzamiento de Claude 3.5 Sonnet y sus capacidades de codificación. Amodei buscaba posicionar a Anthropic como el rival más fuerte de OpenAI.",
    interest: "Anthropic acababa de levantar $3.500M. Una predicción tan agresiva posiciona a Claude como el estándar inevitable: 'adopta Claude antes de que sea demasiado tarde'. Atrae inversión y clientes a la vez.",
    reality: "Enero 2026: 12 meses después, no estamos en un mundo donde la IA escribe todo el código. Y la empresa pasó de 200 a 2.000+ empleados, en su mayoría programadores, con una valoración superior a $60B. Sus mejores ingenieros siguen siendo humanos... y les paga más que a nadie.",
    image: "dario-amodei",
    color: "#6b4ce6"
  },
  {
    id: "eric-schmidt",
    date: "Abril 2025",
    year: 2025,
    figure: "Eric Schmidt",
    role: "Ex-CEO",
    company: "Google",
    quote: "Los agentes autónomos reemplazarán a la mayoría de los programadores en un año. Estamos a seis años de la superinteligencia.",
    context: "Schmidt ya no dirige Google. Sus predicciones sobre IA se volvieron cada vez más agresivas cuanto más lejos quedaba su etapa ejecutiva.",
    interest: "Schmidt es ahora inversor, conferencista y autor. Cada pronóstico extremo es un titular que mantiene su relevancia mediática, impulsa sus libros y lo posiciona como 'visionario' en el circuito de conferencias.",
    reality: "Abril 2026: el plazo de 'un año' se cumplió sin que la mayoría de los programadores fuera reemplazada. Los agentes autónomos siguen siendo experimentales, con supervisión humana obligatoria en producción. Schmidt lleva más de 15 años prediciendo superinteligencia con fechas móviles.",
    image: "eric-schmidt",
    color: "#fbbc04"
  },
  {
    id: "elon-musk-2026",
    date: "Junio 2026",
    year: 2026,
    figure: "Elon Musk",
    role: "CEO",
    company: "xAI / Tesla",
    quote: "Para fin de año ni siquiera te molestarás en programar. La IA creará el binario directamente y el código intermedio no hará falta.",
    context: "All-hands de xAI filtrado y difundido por X. Musk aseguró que la IA generará binarios optimizados directamente, saltándose los lenguajes de programación y los compiladores.",
    interest: "xAI compite por financiación en la carrera de IA más cara de la historia. Cada deadline apocalíptico atrae titulares, inversión y atención a Grok y sus GPU de Memphis. El patrón de 2023 se repite con más audiencia.",
    reality: "El patrón no cambió: en 2023 dijo que la programación 'dejaría de existir'; en 2026 repitió el fin con fecha límite. Mientras, el empleo de desarrolladores está en máximos históricos: 2,5M en EE.UU. (TPRI/Boston University) y 180M+ en GitHub. La diferencia: ahora sabemos que el plazo se moverá otra vez.",
    image: "elon-musk-2026",
    color: "#1d9bf0"
  }
]
