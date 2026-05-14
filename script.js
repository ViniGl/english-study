/**
 * DATABASE ORGANIZADO
 * Para estender, basta adicionar uma nova chave com o nome da categoria 
 * e seguir o padrão de lista com objetos { ingles: [], portugues: [] }.
 */
const DATABASE = {
    "Conjunções": [
        // CONTRASTE / OPOSIÇÃO
        { ingles: ["But", "However", "Nevertheless", "Yet"], portugues: ["Mas", "Porém", "No entanto", "Todavia", "Entretanto"] },
        { ingles: ["Although", "Though", "Even though"], portugues: ["Embora", "Apesar de", "Ainda que"] },
        { ingles: ["Despite", "In spite of"], portugues: ["Apesar de", "Malgrado"] },
        { ingles: ["While", "Whereas"], portugues: ["Enquanto", "Ao passo que"] },
        { ingles: ["On the other hand"], portugues: ["Por outro lado"] },
        { ingles: ["Instead of"], portugues: ["Em vez de", "Ao invés de"] },
        { ingles: ["Otherwise"], portugues: ["Caso contrário", "Senão"] },
        { ingles: ["Even so", "Still"], portugues: ["Mesmo assim", "Ainda assim"] },

        // CAUSA E EFEITO
        { ingles: ["Because", "As", "Since"], portugues: ["Porque", "Já que", "Visto que", "Como"] },
        { ingles: ["Because of", "Due to", "Owing to"], portugues: ["Por causa de", "Devido a"] },
        { ingles: ["So", "Therefore", "Consequently", "Thus", "Hence"], portugues: ["Então", "Portanto", "Consequentemente", "Assim", "Logo"] },
        { ingles: ["So that", "In order to"], portugues: ["Para que", "A fim de", "Com o intuito de"] },
        { ingles: ["Since then"], portugues: ["Desde então"] },

        // ADIÇÃO
        { ingles: ["And"], portugues: ["E"] },
        { ingles: ["Also", "Too", "As well"], portugues: ["Também", "Ademais"] },
        { ingles: ["Moreover", "Furthermore", "In addition"], portugues: ["Além disso", "Ademais", "Outrossim"] },
        { ingles: ["Besides"], portugues: ["Além de", "Além do mais"] },
        { ingles: ["Plus"], portugues: ["Além disso", "E mais"] },
        { ingles: ["Not only... but also"], portugues: ["Não só... mas também"] },
        { ingles: ["As well as"], portugues: ["Assim como", "Bem como"] },

        // CONDIÇÃO
        { ingles: ["If"], portugues: ["Se"] },
        { ingles: ["Unless"], portugues: ["A menos que", "A não ser que"] },
        { ingles: ["Whether", "If"], portugues: ["Se"] },
        { ingles: ["Provided that", "As long as"], portugues: ["Contanto que", "Desde que"] },
        { ingles: ["In case"], portugues: ["Caso", "Em caso de"] },
        { ingles: ["Even if"], portugues: ["Mesmo se", "Ainda que"] },

        // TEMPO
        { ingles: ["When"], portugues: ["Quando"] },
        { ingles: ["While", "As"], portugues: ["Enquanto"] },
        { ingles: ["Before"], portugues: ["Antes", "Antes de"] },
        { ingles: ["After"], portugues: ["Depois", "Depois de"] },
        { ingles: ["Until", "Till"], portugues: ["Até", "Até que"] },
        { ingles: ["Since"], portugues: ["Desde", "Desde que"] },
        { ingles: ["As soon as"], portugues: ["Logo que", "Assim que"] },
        { ingles: ["Whenever"], portugues: ["Sempre que", "Toda vez que"] },
        { ingles: ["Once"], portugues: ["Uma vez que", "Assim que"] },
        { ingles: ["Meanwhile"], portugues: ["Enquanto isso"] },

        // ESCOLHA E ALTERNATIVA
        { ingles: ["Or"], portugues: ["Ou"] },
        { ingles: ["Either... or"], portugues: ["Ou... ou"] },
        { ingles: ["Neither... nor"], portugues: ["Nem... nem"] },
        { ingles: ["Rather than"], portugues: ["Em vez de", "Ao invés de"] },
        { ingles: ["Alternatively"], portugues: ["Alternativamente"] },

        // EXPLICAÇÃO E EXEMPLIFICAÇÃO
        { ingles: ["For example", "For instance"], portugues: ["Por exemplo"] },
        { ingles: ["Such as"], portugues: ["Tal como", "Como", "Tais como"] },
        { ingles: ["In fact", "Actually", "As a matter of fact"], portugues: ["Na verdade", "De fato"] },
        { ingles: ["That is", "I.e."], portugues: ["Isto é", "Ou seja"] },
        { ingles: ["Namely"], portugues: ["A saber", "Nomeadamente"] },

        // CONCLUSÃO E RESUMO
        { ingles: ["In conclusion", "To sum up", "In short"], portugues: ["Em conclusão", "Resumindo", "Em suma"] },
        { ingles: ["Finally", "Lastly"], portugues: ["Finalmente", "Por último"] },
        { ingles: ["Overall"], portugues: ["No geral", "Ao todo"] },
        { ingles: ["All in all"], portugues: ["Tudo somado", "No geral"] }
    ],
    "Advérbios": [
        // TEMPO E FREQUÊNCIA
        { ingles: ["Always"], portugues: ["Sempre"] },
        { ingles: ["Never"], portugues: ["Nunca", "Jamais"] },
        { ingles: ["Often", "Frequently"], portugues: ["Frequentemente", "Muitas vezes"] },
        { ingles: ["Sometimes", "Occasionally"], portugues: ["Às vezes", "Ocasionalmente"] },
        { ingles: ["Usually", "Normally", "Generally"], portugues: ["Geralmente", "Normalmente", "Costumeiramente"] },
        { ingles: ["Rarely", "Seldom", "Hardly ever"], portugues: ["Raramente", "Quase nunca"] },
        { ingles: ["Soon"], portugues: ["Logo", "Em breve"] },
        { ingles: ["Early"], portugues: ["Cedo"] },
        { ingles: ["Late"], portugues: ["Tarde"] },
        { ingles: ["Nowadays", "Currently"], portugues: ["Atualmente", "Hoje em dia"] },
        { ingles: ["Recently", "Lately"], portugues: ["Recentemente", "Ultimamente"] },
        { ingles: ["Still"], portugues: ["Ainda"] },
        { ingles: ["Already"], portugues: ["Já"] },
        { ingles: ["Yet"], portugues: ["Ainda", "Já"] },
        { ingles: ["Just"], portugues: ["Acabar de", "Apenas", "Só"] },
        { ingles: ["Ever"], portugues: ["Sempre", "Já", "Alguma vez"] },
        { ingles: ["Yesterday"], portugues: ["Ontem"] },
        { ingles: ["Today"], portugues: ["Hoje"] },
        { ingles: ["Tomorrow"], portugues: ["Amanhã"] },

        // MODO (COMO ALGO É FEITO)
        { ingles: ["Quickly", "Fast", "Rapidly"], portugues: ["Rapidamente", "Depressa"] },
        { ingles: ["Slowly"], portugues: ["Lentamente", "Devagar"] },
        { ingles: ["Well"], portugues: ["Bem"] },
        { ingles: ["Badly"], portugues: ["Mal"] },
        { ingles: ["Carefully"], portugues: ["Cuidadosamente"] },
        { ingles: ["Carelessly"], portugues: ["Descuidadamente"] },
        { ingles: ["Easily"], portugues: ["Facilmente"] },
        { ingles: ["Hard"], portugues: ["Duro", "Arduamente", "Com força"] },
        { ingles: ["Quietly", "Softly"], portugues: ["Silenciosamente", "Baixo"] },
        { ingles: ["Loudly"], portugues: ["Altamente", "Em voz alta"] },
        { ingles: ["Together"], portugues: ["Juntos"] },
        { ingles: ["Alone"], portugues: ["Sozinho"] },
        { ingles: ["Suddenly"], portugues: ["De repente", "Subitamente"] },
        { ingles: ["Anyway", "Anyhow"], portugues: ["De qualquer forma", "De qualquer jeito"] },

        // INTENSIDADE E GRAU
        { ingles: ["Very", "Extremely"], portugues: ["Muito", "Extremamente"] },
        { ingles: ["Really"], portugues: ["Realmente", "Muito"] },
        { ingles: ["Too"], portugues: ["Demais", "Muito"] },
        { ingles: ["Enough"], portugues: ["Suficiente", "Bastante"] },
        { ingles: ["Quite", "Rather", "Fairly"], portugues: ["Bastante", "Relativamente"] },
        { ingles: ["Almost", "Nearly"], portugues: ["Quase"] },
        { ingles: ["Completely", "Totally", "Entirely"], portugues: ["Completamente", "Totalmente"] },
        { ingles: ["Hardly", "Scarcely", "Barely"], portugues: ["Mal", "Apenas", "Dificilmente"] },
        { ingles: ["Partly"], portugues: ["Parcialmente"] },
        { ingles: ["So"], portugues: ["Tão", "Assim"] },
        { ingles: ["A lot", "Much"], portugues: ["Muito"] },
        { ingles: ["Little", "Bit"], portugues: ["Pouco", "Um pouco"] },

        // LUGAR
        { ingles: ["Here"], portugues: ["Aqui"] },
        { ingles: ["There"], portugues: ["Lá", "Ali"] },
        { ingles: ["Everywhere"], portugues: ["Em todo lugar", "Por toda parte"] },
        { ingles: ["Nowhere"], portugues: ["Lugar nenhum"] },
        { ingles: ["Somewhere"], portugues: ["Algum lugar"] },
        { ingles: ["Anywhere"], portugues: ["Qualquer lugar"] },
        { ingles: ["Inside", "In"], portugues: ["Dentro"] },
        { ingles: ["Outside", "Out"], portugues: ["Fora"] },
        { ingles: ["Above"], portugues: ["Acima"] },
        { ingles: ["Below"], portugues: ["Abaixo"] },
        { ingles: ["Far"], portugues: ["Longe"] },
        { ingles: ["Near", "Nearby"], portugues: ["Perto", "Próximo"] },
        { ingles: ["Ahead"], portugues: ["Adiante", "À frente"] },
        { ingles: ["Back"], portugues: ["Atrás", "De volta"] },

        // CERTEZA E PROBABILIDADE
        { ingles: ["Maybe", "Perhaps", "Possibly"], portugues: ["Talvez", "Possivelmente"] },
        { ingles: ["Probably"], portugues: ["Provavelmente"] },
        { ingles: ["Definitely", "Certainly", "Surely"], portugues: ["Definitivamente", "Certamente", "Com certeza"] },
        { ingles: ["Of course"], portugues: ["Claro", "Certamente"] },
        { ingles: ["Clearly", "Obviously"], portugues: ["Claramente", "Obviamente"] },
        { ingles: ["Maybe"], portugues: ["Talvez"] },

        // FOCO E EXCLUSÃO
        { ingles: ["Only"], portugues: ["Apenas", "Só", "Somente"] },
        { ingles: ["Even"], portugues: ["Até", "Inclusive", "Mesmo"] },
        { ingles: ["Especially", "Particularly"], portugues: ["Especialmente", "Particularmente"] },
        { ingles: ["Mainly", "Mostly"], portugues: ["Principalmente", "Na maior parte"] },
        { ingles: ["Just"], portugues: ["Só", "Apenas"] }
    ],
    "Adjetivos": [
        // APARÊNCIA E ESTADO FÍSICO
        { ingles: ["Big", "Large", "Huge", "Enormous"], portugues: ["Grande", "Enorme", "Imenso"] },
        { ingles: ["Small", "Little", "Tiny"], portugues: ["Pequeno", "Minúsculo"] },
        { ingles: ["Beautiful", "Pretty", "Gorgeous"], portugues: ["Bonito", "Bela", "Linda", "Deslumbrante"] },
        { ingles: ["Handsome"], portugues: ["Bonito", "Galan"] },
        { ingles: ["Ugly"], portugues: ["Feio"] },
        { ingles: ["Clean"], portugues: ["Limpo"] },
        { ingles: ["Dirty"], portugues: ["Sujo"] },
        { ingles: ["New", "Modern"], portugues: ["Novo", "Moderno"] },
        { ingles: ["Old", "Ancient"], portugues: ["Velho", "Antigo"] },
        { ingles: ["Expensive"], portugues: ["Caro"] },
        { ingles: ["Cheap", "Inexpensive"], portugues: ["Barato"] },
        { ingles: ["Rich", "Wealthy"], portugues: ["Rico"] },
        { ingles: ["Poor"], portugues: ["Pobre"] },
        { ingles: ["Strong"], portugues: ["Forte"] },
        { ingles: ["Weak"], portugues: ["Fraco"] },
        { ingles: ["Fast", "Quick"], portugues: ["Rápido"] },
        { ingles: ["Slow"], portugues: ["Lento", "Devagar"] },
        { ingles: ["Full"], portugues: ["Cheio"] },
        { ingles: ["Empty"], portugues: ["Vazio"] },

        // PERSONALIDADE E COMPORTAMENTO
        { ingles: ["Good", "Nice", "Kind"], portugues: ["Bom", "Legal", "Gentil", "Bondoso"] },
        { ingles: ["Bad", "Mean"], portugues: ["Mau", "Ruim", "Maldoso"] },
        { ingles: ["Smart", "Intelligent", "Clever"], portugues: ["Esperto", "Inteligente"] },
        { ingles: ["Stupid", "Dumb", "Silly"], portugues: ["Estúpido", "Burro", "Tolo"] },
        { ingles: ["Funny"], portugues: ["Engraçado", "Divertido"] },
        { ingles: ["Serious"], portugues: ["Sério"] },
        { ingles: ["Friendly"], portugues: ["Amigável", "Simpático"] },
        { ingles: ["Shy"], portugues: ["Tímido", "Envergonhado"] },
        { ingles: ["Lazy"], portugues: ["Preguiçoso"] },
        { ingles: ["Hardworking"], portugues: ["Trabalhador", "Esforçado"] },
        { ingles: ["Polite"], portugues: ["Educado", "Cortês"] },
        { ingles: ["Rude", "Impolite"], portugues: ["Grosseiro", "Mal-educado"] },
        { ingles: ["Brave", "Courageous"], portugues: ["Corajoso"] },
        { ingles: ["Honest"], portugues: ["Honesto"] },

        // SENTIMENTOS E ESTADOS MENTAIS
        { ingles: ["Happy", "Glad", "Cheerful"], portugues: ["Feliz", "Contente", "Alegre"] },
        { ingles: ["Sad", "Unhappy"], portugues: ["Triste", "Infeliz"] },
        { ingles: ["Angry", "Mad", "Upset"], portugues: ["Bravo", "Irritado", "Zangado", "Chateado"] },
        { ingles: ["Tired", "Exhausted", "Sleepy"], portugues: ["Cansado", "Exausto", "Com sono"] },
        { ingles: ["Hungry"], portugues: ["Com fome", "Faminto"] },
        { ingles: ["Thirsty"], portugues: ["Com sede"] },
        { ingles: ["Worried", "Anxious"], portugues: ["Preocupado", "Ansioso"] },
        { ingles: ["Surprised", "Amazed"], portugues: ["Surpreso", "Espantado"] },
        { ingles: ["Bored"], portugues: ["Entediado"] },
        { ingles: ["Excited"], portugues: ["Animado", "Empolgado"] },
        { ingles: ["Proud"], portugues: ["Orgulhoso"] },
        { ingles: ["Scared", "Afraid", "Frightened"], portugues: ["Com medo", "Assustado"] },

        // QUALIDADES E OPINIÕES
        { ingles: ["Important", "Relevant"], portugues: ["Importante", "Relevante"] },
        { ingles: ["Easy", "Simple"], portugues: ["Fácil", "Simples"] },
        { ingles: ["Difficult", "Hard"], portugues: ["Difícil", "Duro"] },
        { ingles: ["Right", "Correct"], portugues: ["Certo", "Correto"] },
        { ingles: ["Wrong", "Incorrect"], portugues: ["Errado", "Incorreto"] },
        { ingles: ["True", "Real"], portugues: ["Verdadeiro", "Real"] },
        { ingles: ["False", "Fake"], portugues: ["Falso"] },
        { ingles: ["Possible"], portugues: ["Possível"] },
        { ingles: ["Impossible"], portugues: ["Impossível"] },
        { ingles: ["Safe"], portugues: ["Seguro"] },
        { ingles: ["Dangerous"], portugues: ["Perigoso"] },
        { ingles: ["Amazing", "Wonderful", "Awesome"], portugues: ["Inrível", "Maravilhoso", "Sensacional"] },
        { ingles: ["Terrible", "Awful", "Horrible"], portugues: ["Terrível", "Horrível", "Péssimo"] },
        { ingles: ["Useful"], portugues: ["Útil"] },
        { ingles: ["Useless"], portugues: ["Inútil"] },

        // CLIMA E SENSAÇÕES
        { ingles: ["Hot", "Warm"], portugues: ["Quente", "Calor", "Morno"] },
        { ingles: ["Cold", "Chilly", "Freezing"], portugues: ["Frio", "Gelado"] },
        { ingles: ["Sunny"], portugues: ["Ensolarado"] },
        { ingles: ["Rainy"], portugues: ["Chuvoso"] },
        { ingles: ["Dry"], portugues: ["Seco"] },
        { ingles: ["Wet"], portugues: ["Molhado", "Úmido"] },
        { ingles: ["Soft"], portugues: ["Macio", "Suave"] },
        { ingles: ["Hard"], portugues: ["Duro"] },
        { ingles: ["Heavy"], portugues: ["Pesado"] },
        { ingles: ["Light"], portugues: ["Leve"] }
    ],
    "Verbos": [
        // ACADÊMICOS E PROFISSIONAIS (AÇÃO)
        { ingles: ["To achieve", "To accomplish"], portugues: ["Alcançar", "Conquistar", "Realizar", "Concluir"] },
        { ingles: ["To enhance", "To improve"], portugues: ["Melhorar", "Aprimorar", "Potencializar"] },
        { ingles: ["To implement", "To carry out"], portugues: ["Implementar", "Executar", "Realizar"] },
        { ingles: ["To mitigate", "To reduce"], portugues: ["Mitigar", "Atenuar", "Reduzir", "Suavizar"] },
        { ingles: ["To oversee", "To supervise"], portugues: ["Supervisionar", "Monitorar", "Coordenar"] },
        { ingles: ["To foster", "To promote", "To encourage"], portugues: ["Fomentar", "Promover", "Estimular", "Incentivar"] },
        { ingles: ["To undertake"], portugues: ["Empreender", "Assumir", "Comprometer-se a fazer"] },
        { ingles: ["To ensure", "To guarantee"], portugues: ["Garantir", "Assegurar"] },
        { ingles: ["To evaluate", "To assess"], portugues: ["Avaliar", "Analisar"] },
        { ingles: ["To provide", "To supply"], portugues: ["Fornecer", "Prover", "Disponibilizar"] },
        { ingles: ["To develop", "To evolve"], portugues: ["Desenvolver", "Evoluir"] },
        { ingles: ["To maintain"], portugues: ["Manter", "Preservar"] },
        { ingles: ["To address", "To deal with"], portugues: ["Abordar", "Tratar", "Lidar com"] },
        { ingles: ["To avoid", "To shun"], portugues: ["Evitar", "Esquivar-se"] },
        { ingles: ["To require", "To demand"], portugues: ["Exigir", "Requerer", "Demandar"] },
        { ingles: ["To obtain", "To acquire"], portugues: ["Obter", "Adquirir"] },
        { ingles: ["To perform"], portugues: ["Desempenhar", "Executar", "Atuar"] },
        { ingles: ["To support", "To uphold"], portugues: ["Apoiar", "Sustentar", "Manter"] },

        // ARGUMENTAÇÃO E COMUNICAÇÃO (REPORTING VERBS)
        { ingles: ["To suggest", "To propose"], portugues: ["Sugerir", "Propor"] },
        { ingles: ["To claim", "To assert", "To state"], portugues: ["Afirmar", "Alegar", "Declarar"] },
        { ingles: ["To argue", "To contend"], portugues: ["Argumentar", "Sustentar", "Defender a ideia"] },
        { ingles: ["To emphasize", "To highlight", "To stress"], portugues: ["Enfatizar", "Destacar", "Ressaltar"] },
        { ingles: ["To deny", "To refute"], portugues: ["Negar", "Refutar"] },
        { ingles: ["To agree", "To concur"], portugues: ["Concordar", "Anuir"] },
        { ingles: ["To disagree", "To dispute"], portugues: ["Discordar", "Contestar"] },
        { ingles: ["To explain", "To clarify"], portugues: ["Explicar", "Esclarecer"] },
        { ingles: ["To describe", "To depict"], portugues: ["Descrever", "Retratar"] },
        { ingles: ["To confirm", "To verify"], portugues: ["Confirmar", "Verificar"] },
        { ingles: ["To warn", "To caution"], portugues: ["Alertar", "Advertir", "Prevenir"] },
        { ingles: ["To acknowledge", "To recognize"], portugues: ["Reconhecer", "Admitir"] },
        { ingles: ["To advocate"], portugues: ["Defender", "Advogar em favor de"] },
        { ingles: ["To imply", "To insinuate"], portugues: ["Implicar", "Insinuar"] },

        // MUDANÇA E TENDÊNCIA
        { ingles: ["To increase", "To rise", "To grow"], portugues: ["Aumentar", "Subir", "Crescer"] },
        { ingles: ["To decrease", "To decline", "To fall"], portugues: ["Diminuir", "Declinar", "Cair"] },
        { ingles: ["To stabilize"], portugues: ["Estabilizar"] },
        { ingles: ["To fluctuate"], portugues: ["Flutuar", "Variar"] },
        { ingles: ["To transform", "To alter", "To change"], portugues: ["Transformar", "Alterar", "Mudar"] },
        { ingles: ["To remain"], portugues: ["Permanecer", "Ficar"] },
        { ingles: ["To shift"], portugues: ["Deslocar", "Mudar", "Alternar"] },

        // COTIDIANO COM TOM FORMAL
        { ingles: ["To purchase", "To buy"], portugues: ["Comprar", "Adquirir"] },
        { ingles: ["To assist", "To help"], portugues: ["Ajudar", "Assistir", "Auxiliar"] },
        { ingles: ["To cease", "To stop"], portugues: ["Cessar", "Parar"] },
        { ingles: ["To commence", "To begin", "To start"], portugues: ["Começar", "Iniciar"] },
        { ingles: ["To depart", "To leave"], portugues: ["Partir", "Sair"] },
        { ingles: ["To reside", "To live"], portugues: ["Residir", "Morar"] },
        { ingles: ["To seek", "To look for"], portugues: ["Buscar", "Procurar"] },
        { ingles: ["To select", "To choose"], portugues: ["Selecionar", "Escolher"] },
        { ingles: ["To utilize", "To use"], portugues: ["Utilizar", "Usar"] },
        { ingles: ["To verify", "To check"], portugues: ["Verificar", "Checar"] },

        // AÇÕES BÁSICAS E ROTINA
        { ingles: ["To eat"], portugues: ["Comer"] },
        { ingles: ["To drink"], portugues: ["Beber"] },
        { ingles: ["To sleep"], portugues: ["Dormir"] },
        { ingles: ["To wake up"], portugues: ["Acordar"] },
        { ingles: ["To go"], portugues: ["Ir"] },
        { ingles: ["To come"], portugues: ["Vir"] },
        { ingles: ["To walk"], portugues: ["Andar", "Caminhar"] },
        { ingles: ["To run"], portugues: ["Correr"] },
        { ingles: ["To read"], portugues: ["Ler"] },
        { ingles: ["To write"], portugues: ["Escrever"] },
        { ingles: ["To listen", "To hear"], portugues: ["Ouvir", "Escutar"] },
        { ingles: ["To watch"], portugues: ["Assistir", "Observar"] },
        { ingles: ["To speak", "To talk"], portugues: ["Falar", "Conversar"] },
        { ingles: ["To work"], portugues: ["Trabalhar"] },
        { ingles: ["To study"], portugues: ["Estudar"] },
        { ingles: ["To play"], portugues: ["Jogar", "Brincar", "Tocar"] },

        // NECESSIDADES E SENTIMENTOS
        { ingles: ["To want"], portugues: ["Querer"] },
        { ingles: ["To need"], portugues: ["Precisar", "Necessitar"] },
        { ingles: ["To like"], portugues: ["Gostar"] },
        { ingles: ["To love"], portugues: ["Amar", "Adorar"] },
        { ingles: ["To hate"], portugues: ["Odiar"] },
        { ingles: ["To feel"], portugues: ["Sentir"] },
        { ingles: ["To hope"], portugues: ["Esperar", "Ter esperança"] },
        { ingles: ["To wait"], portugues: ["Esperar", "Aguardar"] },

        // COGNIÇÃO E PERCEPÇÃO
        { ingles: ["To know"], portugues: ["Saber", "Conhecer"] },
        { ingles: ["To think"], portugues: ["Pensar", "Achar"] },
        { ingles: ["To believe"], portugues: ["Acreditar", "Crer"] },
        { ingles: ["To understand"], portugues: ["Entender", "Compreender"] },
        { ingles: ["To remember"], portugues: ["Lembrar", "Recordar"] },
        { ingles: ["To forget"], portugues: ["Esquecer"] },
        { ingles: ["To learn"], portugues: ["Aprender"] },
        { ingles: ["To mean"], portugues: ["Significar", "Querer dizer"] },

        // INTERAÇÃO E MOVIMENTAÇÃO
        { ingles: ["To give"], portugues: ["Dar"] },
        { ingles: ["To take"], portugues: ["Pegar", "Levar", "Tomar"] },
        { ingles: ["To bring"], portugues: ["Trazer"] },
        { ingles: ["To buy"], portugues: ["Comprar"] },
        { ingles: ["To sell"], portugues: ["Vender"] },
        { ingles: ["To send"], portugues: ["Enviar", "Mandar"] },
        { ingles: ["To receive", "To get"], portugues: ["Receber", "Ganhar"] },
        { ingles: ["To ask"], portugues: ["Perguntar", "Pedir"] },
        { ingles: ["To answer", "To reply"], portugues: ["Responder"] },
        { ingles: ["To call"], portugues: ["Chamar", "Ligar"] },
        { ingles: ["To help"], portugues: ["Ajudar"] },
        { ingles: ["To show"], portugues: ["Mostrar"] },
        { ingles: ["To open"], portugues: ["Abrir"] },
        { ingles: ["To close", "To shut"], portugues: ["Fechar"] },

        // DIVERSOS
        { ingles: ["To try"], portugues: ["Tentar", "Experimentar"] },
        { ingles: ["To find"], portugues: ["Achar", "Encontrar"] },
        { ingles: ["To lose"], portugues: ["Perder"] },
        { ingles: ["To keep"], portugues: ["Manter", "Guardar"] },
        { ingles: ["To start", "To begin"], portugues: ["Começar", "Iniciar"] },
        { ingles: ["To finish", "To end"], portugues: ["Terminar", "Finalizar"] },
        { ingles: ["To stay"], portugues: ["Ficar", "Permanecer"] },
        { ingles: ["To leave"], portugues: ["Sair", "Partir", "Deixar"] }
    ],
    "Expressões": [
        // DIA A DIA E IDIOMS (COLOQUIAL)
        { ingles: ["As soon as possible", "ASAP"], portugues: ["O mais rápido possível", "Assim que possível"] },
        { ingles: ["By the way"], portugues: ["Por falar nisso", "A propósito"] },
        { ingles: ["Never mind"], portugues: ["Deixa para lá", "Não tem problema"] },
        { ingles: ["I guess so"], portugues: ["Acho que sim"] },
        { ingles: ["I have no idea"], portugues: ["Não faço ideia"] },
        { ingles: ["Piece of cake"], portugues: ["Mamão com açúcar", "Muito fácil"] },
        { ingles: ["So far, so good"], portugues: ["Até aqui, tudo bem"] },
        { ingles: ["To make a long story short"], portugues: ["Para encurtar a história", "Resumindo"] },
        { ingles: ["Out of the blue"], portugues: ["Do nada", "De repente"] },
        { ingles: ["To get used to"], portugues: ["Acostumar-se com"] },
        { ingles: ["Take your time"], portugues: ["Leve o tempo que precisar", "Sem pressa"] },
        { ingles: ["Keep in touch"], portugues: ["Manter contato"] },
        { ingles: ["As far as I know"], portugues: ["Até onde eu sei"] },
        { ingles: ["It's up to you"], portugues: ["Você que sabe", "Fica a seu critério"] },
        { ingles: ["To figure out"], portugues: ["Descobrir", "Compreender", "Entender"] },

        // FORMAIS E ACADÊMICAS (TRANSIÇÃO)
        { ingles: ["In light of"], portugues: ["À luz de", "Em vista de", "Considerando"] },
        { ingles: ["On behalf of"], portugues: ["Em nome de", "Em representação de"] },
        { ingles: ["In accordance with"], portugues: ["De acordo com", "Em conformidade com"] },
        { ingles: ["With regard to", "Regarding"], portugues: ["Com relação a", "Em relação a", "Quanto a"] },
        { ingles: ["Bear in mind", "Keep in mind"], portugues: ["Tenha em mente", "Lembre-se de"] },
        { ingles: ["In order to"], portugues: ["A fim de", "Para que"] },
        { ingles: ["In the long run"], portugues: ["A longo prazo"] },
        { ingles: ["In the short term"], portugues: ["A curto prazo"] },
        { ingles: ["To take into account", "To take into consideration"], portugues: ["Levar em conta", "Levar em consideração"] },
        { ingles: ["Furthermore", "Moreover"], portugues: ["Além disso", "Ademais"] },
        { ingles: ["Notwithstanding"], portugues: ["Não obstante", "Apesar de"] },
        { ingles: ["Given that"], portugues: ["Dado que", "Visto que"] },
        { ingles: ["Henceforth"], portugues: ["De agora em diante", "Daqui para frente"] },
        { ingles: ["Broadly speaking"], portugues: ["De modo geral"] },
        { ingles: ["To sum up", "In summary"], portugues: ["Resumindo", "Em suma", "Em conclusão"] },

        // PONTOS DE VISTA E OPINIÃO
        { ingles: ["From my perspective", "In my view"], portugues: ["Do meu ponto de vista", "Na minha visão"] },
        { ingles: ["It is worth noting that"], portugues: ["Vale ressaltar que", "Vale notar que"] },
        { ingles: ["I am inclined to believe"], portugues: ["Eu tendo a acreditar"] },
        { ingles: ["Contrary to popular belief"], portugues: ["Ao contrário da crença popular"] },
        { ingles: ["In terms of"], portugues: ["Em termos de", "No que diz respeito a"] }
    ],
    "Substantivos": [
        // TRABALHO E EDUCAÇÃO
        { ingles: ["Career", "Job", "Occupation"], portugues: ["Carreira", "Emprego", "Ocupação"] },
        { ingles: ["Knowledge"], portugues: ["Conhecimento"] },
        { ingles: ["Skill", "Ability"], portugues: ["Habilidade", "Capacidade"] },
        { ingles: ["Degree"], portugues: ["Diploma", "Grau acadêmico"] },
        { ingles: ["Research"], portugues: ["Pesquisa"] },
        { ingles: ["Meeting"], portugues: ["Reunião"] },
        { ingles: ["Company", "Business", "Enterprise"], portugues: ["Empresa", "Negócio"] },
        { ingles: ["Goal", "Target", "Objective"], portugues: ["Meta", "Alvo", "Objetivo"] },
        { ingles: ["Challenge"], portugues: ["Desafio"] },
        { ingles: ["Success"], portugues: ["Sucesso"] },
        { ingles: ["Failure"], portugues: ["Falha", "Fracasso"] },

        // SOCIEDADE E MEIO AMBIENTE
        { ingles: ["Government"], portugues: ["Governo"] },
        { ingles: ["Law"], portugues: ["Lei"] },
        { ingles: ["Society"], portugues: ["Sociedade"] },
        { ingles: ["Issue", "Problem"], portugues: ["Questão", "Problema"] },
        { ingles: ["Environment"], portugues: ["Meio ambiente"] },
        { ingles: ["Growth", "Development"], portugues: ["Crescimento", "Desenvolvimento"] },
        { ingles: ["Population"], portugues: ["População"] },
        { ingles: ["Health"], portugues: ["Saúde"] },
        { ingles: ["Safety", "Security"], portugues: ["Segurança"] },
        { ingles: ["Wealth"], portugues: ["Riqueza"] },

        // TECNOLOGIA E COMUNICAÇÃO
        { ingles: ["Device"], portugues: ["Dispositivo", "Aparelho"] },
        { ingles: ["Software"], portugues: ["Software", "Programa"] },
        { ingles: ["Data", "Information"], portugues: ["Dados", "Informação"] },
        { ingles: ["Network"], portugues: ["Rede"] },
        { ingles: ["Tool"], portugues: ["Ferramenta"] },
        { ingles: ["Feedback"], portugues: ["Feedback", "Retorno", "Comentários"] },

        // COTIDIANO E OBJETOS
        { ingles: ["House", "Home"], portugues: ["Casa", "Lar"] },
        { ingles: ["Building"], portugues: ["Prédio", "Edifício"] },
        { ingles: ["City", "Town"], portugues: ["Cidade"] },
        { ingles: ["Street", "Road"], portugues: ["Rua", "Estrada"] },
        { ingles: ["Country"], portugues: ["País"] },
        { ingles: ["World"], portugues: ["Mundo"] },
        { ingles: ["People"], portugues: ["Pessoas"] },
        { ingles: ["Child", "Children"], portugues: ["Criança", "Crianças"] },
        { ingles: ["Friendship"], portugues: ["Amizade"] },
        { ingles: ["Family"], portugues: ["Família"] },
        { ingles: ["Time"], portugues: ["Tempo"] },
        { ingles: ["Way", "Path"], portugues: ["Caminho", "Jeito", "Maneira"] },
        { ingles: ["Day"], portugues: ["Dia"] },
        { ingles: ["Week"], portugues: ["Semana"] },
        { ingles: ["Month"], portugues: ["Mês"] },
        { ingles: ["Year"], portugues: ["Ano"] },

        // NATUREZA E LUGARES
        { ingles: ["Water"], portugues: ["Água"] },
        { ingles: ["Air"], portugues: ["Ar"] },
        { ingles: ["Earth", "Soil", "Ground"], portugues: ["Terra", "Solo", "Chão"] },
        { ingles: ["Weather"], portugues: ["Clima", "Tempo"] },
        { ingles: ["Nature"], portugues: ["Natureza"] },
        { ingles: ["Space"], portugues: ["Espaço"] },
        { ingles: ["Place"], portugues: ["Lugar"] },

        // ABSTRATOS E QUALIDADES
        { ingles: ["Freedom"], portugues: ["Liberdade"] },
        { ingles: ["Truth"], portugues: ["Verdade"] },
        { ingles: ["Lie"], portugues: ["Mentira"] },
        { ingles: ["Peace"], portugues: ["Paz"] },
        { ingles: ["War"], portugues: ["Guerra"] },
        { ingles: ["Power"], portugues: ["Poder"] },
        { ingles: ["Strength"], portugues: ["Força"] },
        { ingles: ["Fear"], portugues: ["Medo"] },
        { ingles: ["Love"], portugues: ["Amor"] },
        { ingles: ["Beauty"], portugues: ["Beleza"] },
        { ingles: ["Choice", "Option"], portugues: ["Escolha", "Opção"] },
        { ingles: ["Advice"], portugues: ["Conselho"] },
        { ingles: ["Behavior"], portugues: ["Comportamento"] },
        { ingles: ["Thought"], portugues: ["Pensamento"] },
        { ingles: ["Dream"], portugues: ["Sonho"] },
        { ingles: ["Memory"], portugues: ["Memória", "Lembrança"] },
        { ingles: ["Reason", "Cause"], portugues: ["Razão", "Motivo", "Causa"] },
        { ingles: ["Fact"], portugues: ["Fato"] },
        { ingles: ["Evidence", "Proof"], portugues: ["Evidência", "Prova"] },

        // DINHEIRO E CONSUMO
        { ingles: ["Money", "Cash"], portugues: ["Dinheiro"] },
        { ingles: ["Price", "Cost"], portugues: ["Preço", "Custo"] },
        { ingles: ["Market"], portugues: ["Mercado"] },
        { ingles: ["Product", "Goods"], portugues: ["Produto", "Mercadorias"] },
        { ingles: ["Service"], portugues: ["Serviço"] },
        { ingles: ["Advertisement", "Ad"], portugues: ["Anúncio", "Propaganda"] },

        // CORPO E SAÚDE
        { ingles: ["Body"], portugues: ["Corpo"] },
        { ingles: ["Mind"], portugues: ["Mente"] },
        { ingles: ["Heart"], portugues: ["Coração"] },
        { ingles: ["Blood"], portugues: ["Sangue"] },
        { ingles: ["Disease", "Illness"], portugues: ["Doença"] },
        { ingles: ["Treatment"], portugues: ["Tratamento"] }
    ]
};

// --- ESTADO DA APLICAÇÃO ---
let sessionWords = [];
let currentIndex = 0;
let isReverseMode = false;

// --- ELEMENTOS DO DOM ---
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const setupScreen = document.getElementById('setup-screen');
const exerciseScreen = document.getElementById('exercise-screen');
const endScreen = document.getElementById('end-screen');
const vocabContainer = document.getElementById('vocab-tables-container');
const categoryList = document.getElementById('category-list');
const englishTermsDisplay = document.getElementById('english-terms');
const answerInput = document.getElementById('answer-input');
const feedbackMessage = document.getElementById('feedback-message');
const progressCounter = document.getElementById('progress-counter');
const headerElement = document.querySelector('header');

const startBtn = document.getElementById('start-btn');
const checkBtn = document.getElementById('check-btn');
const showAnswerBtn = document.getElementById('show-answer-btn');
const nextBtn = document.getElementById('next-btn');
const quitBtn = document.getElementById('quit-btn');
const restartBtn = document.getElementById('restart-btn');

const categoryListReverse = document.getElementById('category-list-reverse');
const startBtnReverse = document.getElementById('start-btn-reverse');

// --- INICIALIZAÇÃO ---
function init() {
    renderCategoryCheckboxes();
    renderCategoryCheckboxesReverse(); // Nova função
    renderVocabTables();
    setupTabNavigation();
}

function renderCategoryCheckboxes() {
    categoryList.innerHTML = Object.keys(DATABASE).map(cat => `
        <label class="category-item">
            <input type="checkbox" name="category" value="${cat}">
            <span>${cat}</span>
        </label>
    `).join('');
}

// Renderizar checkboxes na nova aba
function renderCategoryCheckboxesReverse() {
    if (!categoryListReverse) return;
    categoryListReverse.innerHTML = Object.keys(DATABASE).map(cat => `
        <label class="category-item">
            <input type="checkbox" name="category-reverse" value="${cat}">
            <span>${cat}</span>
        </label>
    `).join('');
}

function renderVocabTables() {
    if (!vocabContainer) return;

    vocabContainer.innerHTML = Object.keys(DATABASE).map(cat => `
        <div class="vocab-section">
            <h2>${cat}</h2>
            <div class="table-wrapper">
                <table class="vocab-table">
                    <thead>
                        <tr>
                            <th>Inglês (Variações)</th>
                            <th>Português</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${DATABASE[cat].map(item => `
                            <tr>
                                <td class="term-col"><strong>${item.ingles.join(' / ')}</strong></td>
                                <td class="trans-col">${item.portugues.join(', ')}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `).join('');
}

function setupTabNavigation() {
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.target;
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.add('hidden'));
            btn.classList.add('active');
            document.getElementById(target).classList.remove('hidden');
        });
    });
}

// --- LÓGICA DO EXERCÍCIO ---
startBtnReverse.addEventListener('click', () => {
    const selectedCats = Array.from(document.querySelectorAll('input[name="category-reverse"]:checked'))
                              .map(cb => cb.value);
    
    if (selectedCats.length === 0) {
        alert("Selecione ao menos uma categoria.");
        return;
    }

    isReverseMode = true; // Ativa modo reverso
    prepareSession(selectedCats);
});

// Ajuste no StartBtn Original para garantir que o modo reverso esteja desativado
startBtn.addEventListener('click', () => {
    const selectedCats = Array.from(document.querySelectorAll('input[name="category"]:checked'))
                              .map(cb => cb.value);
    
    if (selectedCats.length === 0) {
        alert("Selecione ao menos uma categoria.");
        return;
    }

    isReverseMode = false; // Modo normal (EN -> PT)
    prepareSession(selectedCats);
});

function prepareSession(categories) {
    sessionWords = [];
    categories.forEach(cat => { sessionWords = [...sessionWords, ...DATABASE[cat]]; });
    sessionWords.sort(() => Math.random() - 0.5);
    
    currentIndex = 0;
    showScreen(document.getElementById('exercise-screen'));
    loadWord();
}

function loadWord() {
    const currentWord = sessionWords[currentIndex];
    
    // Se for reverso, mostra PT e pede EN. Se não, o contrário.
    const displayTerms = isReverseMode ? currentWord.portugues : currentWord.ingles;
    const labelHint = isReverseMode ? "Traduza para Inglês" : "Traduza para Português";

    englishTermsDisplay.textContent = displayTerms.join(' / ');
    document.querySelector('.term-display small').textContent = labelHint;

    answerInput.value = "";
    answerInput.className = "";
    feedbackMessage.textContent = "";
    progressCounter.textContent = `${currentIndex + 1} / ${sessionWords.length}`;
    
    checkBtn.classList.remove('hidden');
    showAnswerBtn.classList.remove('hidden');
    nextBtn.classList.add('hidden');
    answerInput.disabled = false;
    answerInput.focus();
}

function verifyAnswer() {
    const userInput = answerInput.value.trim().toLowerCase();
    const currentWord = sessionWords[currentIndex];
    
    // Define quais são as respostas válidas baseado no modo (Normal ou Reverso)
    const validAnswers = isReverseMode 
        ? currentWord.ingles.map(i => i.toLowerCase()) 
        : currentWord.portugues.map(p => p.toLowerCase());

    // Normalização básica para o "to " em verbos
    const normalizedInput = userInput.startsWith('to ') ? userInput.slice(3) : userInput;
    
    const isCorrect = validAnswers.some(ans => {
        const normalizedAns = ans.startsWith('to ') ? ans.slice(3) : ans;
        return normalizedInput === normalizedAns;
    });

    if (isCorrect) {
        // Feedback visual de acerto
        answerInput.classList.add('success');
        feedbackMessage.textContent = "Correct!";
        feedbackMessage.style.color = "var(--success-color)";
        
        // Desabilita o input para evitar múltiplas entradas
        answerInput.disabled = true;

        // QoL: Avanço automático após 800ms
        setTimeout(() => {
            currentIndex++;
            if (currentIndex < sessionWords.length) {
                loadWord();
            } else {
                showScreen(document.getElementById('end-screen'));
            }
        }, 800); 

    } else {
        // Feedback visual de erro
        answerInput.classList.add('error');
        feedbackMessage.textContent = "Try again!";
        feedbackMessage.style.color = "var(--error-color)";
        
        // Remove a classe de erro após a animação de "shake" se você tiver uma
        setTimeout(() => answerInput.classList.remove('error'), 500);
    }
}

function prepareNext() {
    checkBtn.classList.add('hidden');
    showAnswerBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    answerInput.disabled = true;
}

// --- EVENTOS E NAVEGAÇÃO ---
checkBtn.addEventListener('click', verifyAnswer);
answerInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') verifyAnswer(); });

nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < sessionWords.length) {
        loadWord();
    } else {
        showScreen(endScreen);
    }
});

showAnswerBtn.addEventListener('click', () => {
    const currentWord = sessionWords[currentIndex];
    const correctOnes = isReverseMode ? currentWord.ingles : currentWord.portugues;
    feedbackMessage.textContent = `Resposta: ${correctOnes.join(', ')}`;
    feedbackMessage.style.color = "var(--text-color)";
    prepareNext();
});

function showScreen(screen) {
    tabContents.forEach(s => s.classList.add('hidden'));
    screen.classList.remove('hidden');
    
    if (screen.id === 'exercise-screen' || screen.id === 'end-screen') {
        headerElement.classList.add('hidden');
    } else {
        headerElement.classList.remove('hidden');
    }
}

quitBtn.addEventListener('click', () => showScreen(setupScreen));
restartBtn.addEventListener('click', () => showScreen(setupScreen));

init();