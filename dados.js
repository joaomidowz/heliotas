// Gerado por tools/gerar_site.py: não edite à mão.
window.HELIOTAS = {
 "numeros": {
  "guardioes": 13,
  "habilidades": 52,
  "inimigos": 27,
  "chefes": 8,
  "fases": 45,
  "treinos": 12,
  "capitulos": 14,
  "cenarios": 21
 },
 "viagem": [
  {
   "id": "sol",
   "nome": "Sol",
   "titulo": "Astro Rei",
   "papel": "Dano explosivo",
   "ua": 0.0,
   "cor": "#FFC83E",
   "da_terra": 1.0,
   "categoria": "Estrela",
   "localizacao": "Centro do Sistema Solar",
   "descoberta": "O Sol produz energia por fusão nuclear, convertendo hidrogênio em hélio.",
   "voce_sabia": "A luz solar leva cerca de 8 minutos e 20 segundos para chegar à Terra.",
   "ciencia": "As erupções solares inspiram os ataques do Guardião; não são explosões mágicas na realidade.",
   "capitulo": 2,
   "atributos": {
    "vida": 280,
    "ataque": 90,
    "armadura": 28,
    "velocidade": 18
   },
   "passiva": {
    "nome": "Insolação",
    "texto": "Quem acertar o Sol com golpe direto tem 30% de chance de sofrer Queimadura (3 rodadas)."
   },
   "habilidades": [
    {
     "nome": "Ejeção Solar",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 165% do Ataque no alvo e 50% disso nos outros inimigos; descongela quem acertar. 25% de chance de Queimadura no alvo. Depois, o Sol fica Exausto por 2 turnos.",
     "icone": "img/icones/abilities/sol/ejecao_solar.png"
    },
    {
     "nome": "Campo Ultravioleta",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "Reduz em 50% o dano recebido até o próximo turno do Sol. Quem acertar o Sol sofre Queimadura.",
     "icone": "img/icones/abilities/sol/campo_ultra_violeta.png"
    },
    {
     "nome": "Erupção Solar",
     "tipo": "Ultimate",
     "alvo": "todos os inimigos",
     "texto": "Carrega sozinha por 3 turnos do Sol (no 2º devolve parte do dano recebido). Na explosão, elimina inimigos comuns, causa 450% do Ataque nos grandes, elites e chefes e descongela quem acertar.",
     "icone": "img/icones/abilities/sol/erupcao_solar.png"
    }
   ]
  },
  {
   "id": "mercurio",
   "nome": "Mercúrio",
   "titulo": "Mensageiro do Periélio",
   "papel": "Suporte veloz",
   "ua": 0.39,
   "cor": "#B9A895",
   "da_terra": 0.61,
   "categoria": "Planeta rochoso",
   "localizacao": "1º planeta",
   "descoberta": "Completa uma órbita em cerca de 88 dias terrestres.",
   "voce_sabia": "É o planeta mais próximo do Sol, mas não o mais quente.",
   "ciencia": "Sua rápida órbita inspira a agilidade do personagem.",
   "capitulo": 3,
   "atributos": {
    "vida": 170,
    "ataque": 50,
    "armadura": 20,
    "velocidade": 100
   },
   "passiva": {
    "nome": "Zoeira Cósmica",
    "texto": "Após cada ação, 30% de chance: um aliado ganha Aumento de Ataque ou de Armadura (+10%), ou um inimigo sofre Redução (−10%), por 2 turnos do afetado."
   },
   "habilidades": [
    {
     "nome": "Passagem Rasante",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 100% do Ataque em um inimigo e Redução de Ataque ou de Armadura (−10%) por 2 turnos dele.",
     "icone": "img/icones/abilities/mercurio/passagem_rasante.png"
    },
    {
     "nome": "Órbita Evasiva",
     "tipo": "Apoio",
     "alvo": "1 aliado",
     "texto": "Um aliado recebe 50% menos dano até o próximo turno dele e ganha Aumento de Ataque ou de Armadura (+10%) por 2 turnos.",
     "icone": "img/icones/abilities/mercurio/orbita_evasiva.png"
    },
    {
     "nome": "Zara o Jogo, Mano!",
     "tipo": "Ultimate",
     "alvo": "todos os aliados",
     "texto": "Purifica os efeitos negativos de todos os aliados e reduz em 30% o dano que recebem até a próxima Vez dos Guardiões.",
     "icone": "img/icones/abilities/mercurio/zara_o_jogo_mano.png"
    }
   ]
  },
  {
   "id": "venus",
   "nome": "Vênus",
   "titulo": "Dama da Pressão Dourada",
   "papel": "Maga de dano em área",
   "ua": 0.72,
   "cor": "#E8B85C",
   "da_terra": 0.28,
   "categoria": "Planeta rochoso",
   "localizacao": "2º planeta",
   "descoberta": "Possui atmosfera espessa rica em dióxido de carbono e nuvens com ácido sulfúrico.",
   "voce_sabia": "É o planeta mais quente do Sistema Solar devido ao intenso efeito estufa.",
   "ciencia": "A atmosfera inspira Chuva Ácida e Efeito Estufa.",
   "capitulo": 4,
   "atributos": {
    "vida": 195,
    "ataque": 65,
    "armadura": 22,
    "velocidade": 62
   },
   "passiva": {
    "nome": "Beleza Espelhada",
    "texto": "50% de chance de devolver uma cópia de cada efeito negativo recebido a quem o aplicou."
   },
   "habilidades": [
    {
     "nome": "Chuva Ácida",
     "tipo": "Ataque",
     "alvo": "todos os inimigos",
     "texto": "Dano de 150% do Ataque em todos os inimigos, com 60% de chance de Envenenamento em cada um (3 rodadas).",
     "icone": "img/icones/abilities/venus/chuva_acida.png"
    },
    {
     "nome": "Efeito Estufa",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "Reduz em 50% o dano recebido até o próximo turno de Vênus. Se não for ferida, ganha Aumento de Ataque (+10%) por 2 turnos.",
     "icone": "img/icones/abilities/venus/efeito_estufa.png"
    },
    {
     "nome": "Superaquecimento",
     "tipo": "Ultimate",
     "alvo": "todos os inimigos",
     "texto": "Dano de 200% do Ataque em todos os inimigos, com 25% de chance de Queimadura em cada um; descongela quem acertar. Deixa uma névoa por 4 rodadas: Redução de Armadura (−10%) e 55% do dano inicial no fim de cada Vez dos inimigos.",
     "icone": "img/icones/abilities/venus/superaquecimento.png"
    }
   ]
  },
  {
   "id": "terra",
   "nome": "Terra",
   "titulo": "A Primeira Guerreira",
   "papel": "Lutadora autossuficiente",
   "ua": 1.0,
   "cor": "#4FA3E0",
   "da_terra": 0.0,
   "categoria": "Planeta rochoso",
   "localizacao": "3º planeta",
   "descoberta": "A Terra leva cerca de 365,25 dias para orbitar o Sol e possui água líquida abundante na superfície.",
   "voce_sabia": "É o único mundo conhecido com vida.",
   "ciencia": "A camada de ozônio absorve parte da radiação ultravioleta solar.",
   "capitulo": 1,
   "atributos": {
    "vida": 270,
    "ataque": 75,
    "armadura": 45,
    "velocidade": 42
   },
   "passiva": {
    "nome": "Revitalização",
    "texto": "Após cada ação, 30% de chance de purificar todos os efeitos negativos da Terra."
   },
   "habilidades": [
    {
     "nome": "Pancada Vital",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Golpe de 115% do Ataque em um inimigo. A Terra se cura em 25% do dano causado.",
     "icone": "img/icones/abilities/terra/pancada_vital.png"
    },
    {
     "nome": "Camada de Ozônio",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "A Terra fica Imune a dano (inclusive o dano a cada rodada) até o próximo turno dela. Não impede efeitos negativos.",
     "icone": "img/icones/abilities/terra/camada_de_ozonio.png"
    },
    {
     "nome": "Eco Força",
     "tipo": "Ultimate",
     "alvo": "1 inimigo",
     "texto": "Golpe enorme de 280% do Ataque. A Terra cura 75% do dano e causa Enraizamento por 3 rodadas (a Terra recupera a vida que o alvo perder).",
     "icone": "img/icones/abilities/terra/eco_forca.png"
    }
   ]
  },
  {
   "id": "lua",
   "nome": "Lua",
   "titulo": "Sacerdotisa das Marés",
   "papel": "Curandeira principal",
   "ua": 1.0,
   "cor": "#D8DEE8",
   "da_terra": 0.0025695552846470657,
   "categoria": "Satélite natural",
   "localizacao": "Satélite da Terra",
   "descoberta": "A Lua leva cerca de 27,3 dias para orbitar a Terra; o ciclo das fases dura aproximadamente 29,5 dias.",
   "voce_sabia": "As fases resultam da iluminação solar e da posição relativa entre Sol, Terra e Lua, não da sombra da Terra.",
   "ciencia": "A gravidade lunar contribui para as marés terrestres.",
   "capitulo": 1,
   "atributos": {
    "vida": 190,
    "ataque": 35,
    "armadura": 22,
    "velocidade": 48
   },
   "passiva": {
    "nome": "Fases da Lua",
    "texto": "Muda de fase após cada ação: Nova → Crescente → Cheia → Minguante. Crescente e Cheia fortalecem o Reflexo de Prata; Cheia e Minguante fazem a Força da Maré purificar."
   },
   "habilidades": [
    {
     "nome": "Reflexo de Prata",
     "tipo": "Ataque",
     "alvo": "qualquer alvo",
     "texto": "Em aliado: cura 30% da vida máxima dele. Em inimigo: dano de 95% do Ataque e Clarão (25% de chance de errar) por 3 turnos. Lua Crescente/Cheia: ×1,5.",
     "icone": "img/icones/abilities/lua/reflexo_de_prata.png"
    },
    {
     "nome": "Força da Maré",
     "tipo": "Apoio",
     "alvo": "1 aliado",
     "texto": "Cura 8,33% da vida máxima de um aliado e dá Proteção de 30% contra o próximo golpe, até o próximo turno dele. Lua Cheia/Minguante: purifica o pior efeito negativo.",
     "icone": "img/icones/abilities/lua/forca_da_mare.png"
    },
    {
     "nome": "Lua de Sangue",
     "tipo": "Ultimate",
     "alvo": "1 aliado",
     "texto": "Cura todos os aliados em 40% da vida máxima de cada um e purifica todos os efeitos negativos do aliado escolhido.",
     "icone": "img/icones/abilities/lua/lua_de_sangue.png"
    }
   ]
  },
  {
   "id": "marte",
   "nome": "Marte",
   "titulo": "General do Monte Olimpo",
   "papel": "Duelista de dano",
   "ua": 1.52,
   "cor": "#E0613C",
   "da_terra": 0.52,
   "categoria": "Planeta rochoso",
   "localizacao": "4º planeta",
   "descoberta": "A cor avermelhada vem de óxidos de ferro; possui os satélites Fobos e Deimos.",
   "voce_sabia": "O Monte Olimpo é um vulcão gigantesco.",
   "ciencia": "O vulcão e os satélites inspiram os nomes das habilidades.",
   "capitulo": 5,
   "atributos": {
    "vida": 290,
    "ataque": 85,
    "armadura": 48,
    "velocidade": 52
   },
   "passiva": {
    "nome": "Defesa Marcial",
    "texto": "Devolve 20% do dano recebido por golpe direto a quem o atacou."
   },
   "habilidades": [
    {
     "nome": "Duelo",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 160% do Ataque em um inimigo. Se acertar, ele sofre Provocação: o próximo ataque dele vai para Marte.",
     "icone": "img/icones/abilities/marte/duelo.png"
    },
    {
     "nome": "Guarda de Fobos e Deimos",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "Até o próximo turno de Marte: o primeiro golpe recebido perde 75% do dano e os seguintes, 25%.",
     "icone": "img/icones/abilities/marte/guarda_de_fobos_e_deimos.png"
    },
    {
     "nome": "Fúria do Olimpo",
     "tipo": "Ultimate",
     "alvo": "1 inimigo",
     "texto": "Cinco estocadas no mesmo inimigo, cada uma mais forte (de 45% até 135% do Ataque). Para se o alvo cair.",
     "icone": "img/icones/abilities/marte/furia_do_olimpo.png"
    }
   ]
  },
  {
   "id": "ceres",
   "nome": "Ceres",
   "titulo": "Senhora da Colheita Celeste",
   "papel": "Suporte preventivo",
   "ua": 2.77,
   "cor": "#A89880",
   "da_terra": 1.77,
   "categoria": "Planeta anão",
   "localizacao": "Cinturão principal de asteroides",
   "descoberta": "É o maior objeto do cinturão principal entre Marte e Júpiter.",
   "voce_sabia": "A cratera Occator contém depósitos brilhantes ricos em sais.",
   "ciencia": "A associação com colheita vem da deusa romana Ceres, não de vegetação real no planeta anão.",
   "capitulo": 6,
   "atributos": {
    "vida": 230,
    "ataque": 25,
    "armadura": 34,
    "velocidade": 70
   },
   "passiva": {
    "nome": "Fertilidade",
    "texto": "Após cada ação, cura 4% da vida máxima do aliado mais ferido. Se ninguém estiver ferido, dá Escudo de 4% da vida máxima ao aliado com menos vida máxima."
   },
   "habilidades": [
    {
     "nome": "Sementes do Cinturão",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 80% do Ataque e planta uma Semente. O próximo aliado que acertar esse inimigo cura 3% da vida máxima e ganha Escudo de 20% da vida máxima.",
     "icone": "img/icones/abilities/ceres/sementes_do_cinturao.png"
    },
    {
     "nome": "Órbita Fértil",
     "tipo": "Apoio",
     "alvo": "1 aliado",
     "texto": "Cura 6% da vida máxima de um aliado, dá Escudo de 15% da vida máxima e Regeneração (3% a cada rodada, por 3 rodadas). Ceres ganha 1 carga de Colheita (máx. 3).",
     "icone": "img/icones/abilities/ceres/orbita_fertil.png"
    },
    {
     "nome": "Grande Colheita",
     "tipo": "Ultimate",
     "alvo": "todos os aliados",
     "texto": "Todos os aliados curam 8% da vida máxima e ganham Escudo de 15% da vida máxima (+2% e +5% por carga de Colheita).",
     "icone": "img/icones/abilities/ceres/grande_colheita.png"
    }
   ]
  },
  {
   "id": "jupiter",
   "nome": "Júpiter",
   "titulo": "Rei das Tempestades",
   "papel": "Tanque principal",
   "ua": 5.2,
   "cor": "#D9A066",
   "da_terra": 4.2,
   "categoria": "Gigante gasoso",
   "localizacao": "5º planeta",
   "descoberta": "É o maior planeta do Sistema Solar e possui uma atmosfera dominada por hidrogênio e hélio.",
   "voce_sabia": "A Grande Mancha Vermelha é uma tempestade gigantesca.",
   "ciencia": "As tempestades e sua grande massa inspiram a resistência do Guardião.",
   "capitulo": 7,
   "atributos": {
    "vida": 420,
    "ataque": 40,
    "armadura": 75,
    "velocidade": 20
   },
   "passiva": {
    "nome": "Núcleo Denso",
    "texto": "Após cada ação, cura 5% da vida máxima se não perdeu vida desde o turno anterior."
   },
   "habilidades": [
    {
     "nome": "Desvio Meteórico",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 75% do Ataque e Provocação: o próximo golpe desse inimigo mira Júpiter, inclusive um golpe carregado já preparado.",
     "icone": "img/icones/abilities/jupiter/desvio_meteorico.png"
    },
    {
     "nome": "Cinturão",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "Reduz em 50% o dano recebido até o próximo turno de Júpiter e devolve 37,5% do Ataque dele a cada golpe recebido. Júpiter entra na frente do primeiro golpe mirado em outro aliado.",
     "icone": "img/icones/abilities/jupiter/cinturao.png"
    },
    {
     "nome": "Olho da Tempestade",
     "tipo": "Ultimate",
     "alvo": "si mesmo",
     "texto": "Júpiter cura 30% da vida máxima, ganha Aumento de Armadura (+30%) por 2 turnos e provoca todos os inimigos até o fim da próxima Vez dos inimigos.",
     "icone": "img/icones/abilities/jupiter/olho_da_tempestade.png"
    }
   ]
  },
  {
   "id": "saturno",
   "nome": "Saturno",
   "titulo": "Arquiteto dos Anéis",
   "papel": "Invocador de luas",
   "ua": 9.58,
   "cor": "#E8D08A",
   "da_terra": 8.58,
   "categoria": "Gigante gasoso",
   "localizacao": "6º planeta",
   "descoberta": "Seus anéis são formados principalmente por partículas de gelo, com material rochoso e poeira.",
   "voce_sabia": "Titã possui uma atmosfera densa; Réia e Tétis também são satélites reais.",
   "ciencia": "As luas reais inspiram as invocações; não são criadas ou consumidas pelo planeta na realidade.",
   "capitulo": 8,
   "atributos": {
    "vida": 240,
    "ataque": 45,
    "armadura": 38,
    "velocidade": 35
   },
   "passiva": {
    "nome": "Força dos Éons",
    "texto": "+5% de ataque por Réia ativa (até 5) e +10% de armadura por Tétis ativa (até 3)."
   },
   "habilidades": [
    {
     "nome": "Invocar Réia",
     "tipo": "Ataque",
     "alvo": "si mesmo",
     "texto": "Cria uma lua Réia (máx. 5) que ataca o inimigo com menos vida com 35% do Ataque no fim da Vez dos Guardiões, por 5 rodadas.",
     "icone": "img/icones/abilities/saturno/invocar_reia.png"
    },
    {
     "nome": "Invocar Tétis",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "Cria uma lua Tétis (máx. 3) que reduz em 10% o dano da equipe por 4 rodadas.",
     "icone": "img/icones/abilities/saturno/invocar_tetis.png"
    },
    {
     "nome": "Invocar Titã",
     "tipo": "Ultimate",
     "alvo": "si mesmo",
     "texto": "Consome todas as luas e cria Titã, que atinge todos os inimigos com 60% do Ataque (+12% por lua consumida) no fim da Vez dos Guardiões, por 4 rodadas.",
     "icone": "img/icones/abilities/saturno/invocar_tita.png"
    }
   ]
  },
  {
   "id": "urano",
   "nome": "Urano",
   "titulo": "Senhor Fora do Eixo",
   "papel": "Coringa tático",
   "ua": 19.2,
   "cor": "#7FE0E0",
   "da_terra": 18.2,
   "categoria": "Gigante de gelo",
   "localizacao": "7º planeta",
   "descoberta": "Seu eixo de rotação tem inclinação de aproximadamente 98 graus.",
   "voce_sabia": "Por isso, parece girar deitado enquanto orbita o Sol.",
   "ciencia": "A inclinação inspira as mecânicas de inversão.",
   "capitulo": 9,
   "atributos": {
    "vida": 210,
    "ataque": 45,
    "armadura": 28,
    "velocidade": 56
   },
   "passiva": {
    "nome": "Polaridade Inversa",
    "texto": "Imune a todos os efeitos negativos (inclusive Congelamento), mas também não recebe Aumentos de atributo. Recebe cura, Escudo e Proteção."
   },
   "habilidades": [
    {
     "nome": "Eixo Inclinado",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 85% do Ataque no alvo e 25% disso nos outros. O alvo sofre um efeito sorteado (Envenenamento, Queimadura, Enraizamento ou Clarão) por 2 rodadas; cada outro atingido tem 25% de chance de Envenenamento, Queimadura ou Enraizamento (Clarão só no alvo). Enquanto o efeito de Urano durar, aquele inimigo não recebe outro.",
     "icone": "img/icones/abilities/urano/eixo_inclinado.png"
    },
    {
     "nome": "Repouso Deitado",
     "tipo": "Apoio",
     "alvo": "1 aliado",
     "texto": "Um aliado fica Imune a dano até o próximo turno dele. Se tinha efeito negativo, cura 12,5% da vida máxima. Não pode ser usada em dois turnos seguidos.",
     "icone": "img/icones/abilities/urano/repouso_deitado.png"
    },
    {
     "nome": "Grande Virada",
     "tipo": "Ultimate",
     "alvo": "todos os aliados",
     "texto": "Reduções de atributo dos aliados viram Aumentos, e Aumentos dos inimigos viram Reduções. Purifica os outros efeitos negativos dos aliados.",
     "icone": "img/icones/abilities/urano/grande_virada.png"
    }
   ]
  },
  {
   "id": "netuno",
   "nome": "Netuno",
   "titulo": "Último Bastião do Sistema",
   "papel": "Duelista de controle",
   "ua": 30.1,
   "cor": "#4A6FE0",
   "da_terra": 29.1,
   "categoria": "Gigante de gelo",
   "localizacao": "8º planeta",
   "descoberta": "Possui ventos atmosféricos muito intensos e leva aproximadamente 165 anos terrestres para orbitar o Sol.",
   "voce_sabia": "Tritão, seu maior satélite, orbita em sentido retrógrado.",
   "ciencia": "O frio e Tritão inspiram as habilidades; congelar inimigos é ficção.",
   "capitulo": 10,
   "atributos": {
    "vida": 260,
    "ataque": 80,
    "armadura": 44,
    "velocidade": 45
   },
   "passiva": {
    "nome": "Orgulho Inabalável",
    "texto": "+20% de dano enquanto houver um inimigo congelado."
   },
   "habilidades": [
    {
     "nome": "Golpe de Tritão",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 120% do Ataque e Congelamento por 2 turnos do alvo. Ao descongelar, ele fica Imune a congelamento por 2 turnos e sofre Provocação de Netuno.",
     "icone": "img/icones/abilities/netuno/golpe_de_tritao.png"
    },
    {
     "nome": "Barreira de Kuiper",
     "tipo": "Apoio",
     "alvo": "si mesmo",
     "texto": "Até o próximo turno de Netuno: anula o primeiro golpe recebido e reduz 25% dos seguintes. Quem acertar Netuno sofre Congelamento por 1 turno.",
     "icone": "img/icones/abilities/netuno/barreira_de_kuiper.png"
    },
    {
     "nome": "Maré de Gelo",
     "tipo": "Ultimate",
     "alvo": "todos os inimigos",
     "texto": "3 feixes de 90% do Ataque no inimigo com mais vida, que sofre Congelamento por 2 turnos. Os outros sofrem estilhaços (35% da força dos feixes).",
     "icone": "img/icones/abilities/netuno/mare_de_gelo.png"
    }
   ]
  },
  {
   "id": "plutao",
   "nome": "Plutão",
   "titulo": "Senhor do Reino Distante",
   "papel": "Executor oportunista",
   "ua": 39.5,
   "cor": "#C9B6A0",
   "da_terra": 38.5,
   "categoria": "Planeta anão",
   "localizacao": "Região transnetuniana, cinturão de Kuiper",
   "descoberta": "Possui cinco satélites conhecidos, incluindo Caronte.",
   "voce_sabia": "A região Tombaugh Regio tem formato semelhante a um coração.",
   "ciencia": "Caronte e Tombaugh inspiram os nomes das habilidades.",
   "capitulo": 11,
   "atributos": {
    "vida": 245,
    "ataque": 70,
    "armadura": 38,
    "velocidade": 44
   },
   "passiva": {
    "nome": "Soberania Fria",
    "texto": "Ganha 1 Eco após cada ação se algum inimigo tiver efeito negativo (máximo 3)."
   },
   "habilidades": [
    {
     "nome": "Coração de Tombaugh",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 100% do Ataque, ou 140% se o alvo estiver abaixo de 50% da vida máxima ou com efeito negativo. Ganha 1 Eco ao acertar.",
     "icone": "img/icones/abilities/plutao/coracao_de_tombaugh.png"
    },
    {
     "nome": "Manto de Caronte",
     "tipo": "Apoio",
     "alvo": "1 aliado",
     "texto": "Um aliado ganha Escudo de 12% da vida máxima e, por 3 rodadas, o primeiro golpe que seria fatal é anulado inteiro (uma vez).",
     "icone": "img/icones/abilities/plutao/manto_de_caronte.png"
    },
    {
     "nome": "Portões do Reino Distante",
     "tipo": "Ultimate",
     "alvo": "1 aliado derrotado",
     "texto": "Traz de volta um aliado derrotado com 25% da vida máxima (+10% por Eco, que são gastos). Cada Guardião só pode voltar uma vez por batalha.",
     "icone": "img/icones/abilities/plutao/portoes_do_reino_distante.png"
    }
   ]
  },
  {
   "id": "eris",
   "nome": "Éris",
   "titulo": "Dama da Discórdia Gelada",
   "papel": "Manipuladora da discórdia",
   "ua": 67.9,
   "cor": "#C8D8F0",
   "da_terra": 66.9,
   "categoria": "Planeta anão",
   "localizacao": "Região transnetuniana, disco disperso",
   "descoberta": "É um mundo distante e gelado com um satélite chamado Disnomia.",
   "voce_sabia": "Sua descoberta ajudou a motivar a revisão da definição de planeta em 2006.",
   "ciencia": "O nome remete à deusa grega da discórdia; seus poderes são fictícios.",
   "capitulo": 12,
   "atributos": {
    "vida": 190,
    "ataque": 55,
    "armadura": 24,
    "velocidade": 78
   },
   "passiva": {
    "nome": "Pomo Dourado",
    "texto": "+20% de dano contra inimigos que feriram outro inimigo desde a última ação de Éris."
   },
   "habilidades": [
    {
     "nome": "Pomo da Discórdia",
     "tipo": "Ataque",
     "alvo": "1 inimigo",
     "texto": "Dano de 90% do Ataque e Discórdia: o próximo ataque desse inimigo também fere outro inimigo com 30% do dano.",
     "icone": "img/icones/abilities/eris/pomo_da_discordia.png"
    },
    {
     "nome": "Discórdia Calculada",
     "tipo": "Apoio",
     "alvo": "1 aliado",
     "texto": "Um aliado recebe 25% menos dano do próximo golpe, e 40% do dano recebido volta contra outro inimigo.",
     "icone": "img/icones/abilities/eris/discordia_calculada.png"
    },
    {
     "nome": "Grande Cisma",
     "tipo": "Ultimate",
     "alvo": "todos os inimigos",
     "texto": "Dano de 70% do Ataque em todos os inimigos. Na próxima Vez dos inimigos, o primeiro ataque de cada um também fere outro inimigo com 40% do dano; vale para até 3 ataques.",
     "icone": "img/icones/abilities/eris/grande_cisma.png"
    }
   ]
  }
 ],
 "viloes": [
  {
   "id": "cometa",
   "nome": "Cometa Errante",
   "categoria": "Comum",
   "papel": "Veloz",
   "curiosidade": "Corpo rico em gelo e poeira que pode desenvolver coma e caudas ao se aproximar do Sol.",
   "atributos": {
    "vida": 260,
    "ataque": 58,
    "armadura": 18,
    "velocidade": 78
   },
   "faixa": {
    "vida": "166–260",
    "ataque": "33–58"
   },
   "golpe": {
    "nome": "Rastro de Gelo",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": "Redução de Ataque"
   },
   "capitulos": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14
   ],
   "corpo": "terra",
   "fase": "A Última Órbita",
   "como_luta": [
    "Ataca 1 Guardião por turno com Rastro de Gelo. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "meteoro_rochoso",
   "nome": "Meteoro Rochoso",
   "categoria": "Comum",
   "papel": "Rápido",
   "curiosidade": "Variante fictícia; o objeto no espaço é um meteoroide, e um fragmento que chega ao solo é um meteorito.",
   "atributos": {
    "vida": 232,
    "ataque": 54,
    "armadura": 18,
    "velocidade": 70
   },
   "faixa": {
    "vida": "131–232",
    "ataque": "27–54"
   },
   "golpe": {
    "nome": "Impacto Meteórico",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    12
   ],
   "corpo": "terra",
   "fase": "Fragmentos no Céu",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto Meteórico. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "micrometeoro",
   "nome": "Micrometeoro",
   "categoria": "Comum",
   "papel": "Ataque duplo",
   "curiosidade": "Pedrinhas espaciais, do tamanho de um grão de areia até uma bolinha de gude. Viajam tão rápido que até um grão faz estrago.",
   "atributos": {
    "vida": 169,
    "ataque": 51,
    "armadura": 14,
    "velocidade": 84
   },
   "faixa": {
    "vida": "110–169",
    "ataque": "25–51"
   },
   "golpe": {
    "nome": "Impacto Binário",
    "texto": "Dois golpes seguidos em um Guardião, cada um com 55% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    1,
    2,
    3,
    4,
    5,
    7
   ],
   "corpo": "terra",
   "fase": "Chuva de Meteoros",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto Binário, batendo 2 vezes seguidas. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "fragmento_de_plasma",
   "nome": "Fragmento de Plasma",
   "categoria": "Comum",
   "papel": "Queimadura",
   "curiosidade": "Plasma é gás tão quente que conduz eletricidade, o \"quarto estado da matéria\". O Sol é feito de plasma.",
   "atributos": {
    "vida": 205,
    "ataque": 52,
    "armadura": 14,
    "velocidade": 72
   },
   "faixa": {
    "vida": "146–205",
    "ataque": "39–52"
   },
   "golpe": {
    "nome": "Descarga de Plasma",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": "Queimadura"
   },
   "capitulos": [
    2,
    3,
    4,
    5
   ],
   "corpo": "sol",
   "fase": "Rastro Frio",
   "como_luta": [
    "Ataca 1 Guardião por turno com Descarga de Plasma. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "meteoro_incandescente",
   "nome": "Meteoro Incandescente",
   "categoria": "Comum",
   "papel": "Incendiário",
   "curiosidade": "Variante fictícia inspirada na luz produzida durante a entrada atmosférica.",
   "atributos": {
    "vida": 276,
    "ataque": 65,
    "armadura": 16,
    "velocidade": 60
   },
   "faixa": {
    "vida": "166–276",
    "ataque": "40–65"
   },
   "golpe": {
    "nome": "Impacto Ígneo",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": "Queimadura"
   },
   "capitulos": [
    2,
    3,
    4,
    5,
    12,
    14
   ],
   "corpo": "sol",
   "fase": "Coroa Solar",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto Ígneo. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Imune a Congelamento.**",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "meteoro_cristalino",
   "nome": "Meteoro Cristalino",
   "categoria": "Comum",
   "papel": "Cortante",
   "curiosidade": "Variante fictícia; meteoro é o fenômeno luminoso de entrada de um corpo na atmosfera.",
   "atributos": {
    "vida": 316,
    "ataque": 60,
    "armadura": 26,
    "velocidade": 64
   },
   "faixa": {
    "vida": "164–316",
    "ataque": "46–60"
   },
   "golpe": {
    "nome": "Estilhaço Mineral",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": "Redução de Armadura"
   },
   "capitulos": [
    5,
    6,
    9,
    11,
    12
   ],
   "corpo": "marte",
   "fase": "Poeira Vermelha",
   "como_luta": [
    "Ataca 1 Guardião por turno com Estilhaço Mineral. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "sonda_perdida",
   "nome": "Sonda Perdida",
   "categoria": "Comum",
   "papel": "Sinal de Amplificação",
   "curiosidade": "Sondas são naves sem tripulação. Algumas, como as Voyager, já saíram do Sistema Solar e continuam viajando.",
   "atributos": {
    "vida": 260,
    "ataque": 56,
    "armadura": 24,
    "velocidade": 58
   },
   "faixa": {
    "vida": "177–260",
    "ataque": "50–56"
   },
   "golpe": {
    "nome": "Descarga Telemétrica",
    "texto": "Golpe em um Guardião com 90% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    6,
    7,
    8
   ],
   "corpo": "ceres",
   "fase": "Ferro-Velho Orbital",
   "como_luta": [
    "Ataca 1 Guardião por turno com Descarga Telemétrica. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "**Sinal de Amplificação** nos turnos 1, 3, 5... dele, no lugar da Defesa e do golpe: a Sonda ganha Escudo de 20% da vida máxima e os outros inimigos ganham Aumento de Ataque (+10%) por 2 turnos. Usa mesmo sem outros inimigos vivos.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "fragmento_de_gelo",
   "nome": "Fragmento de Gelo",
   "categoria": "Comum",
   "papel": "Gelo",
   "curiosidade": "Longe do Sol, a água vira gelo duro como pedra. Os anéis de Saturno são quase todos pedaços de gelo.",
   "atributos": {
    "vida": 215,
    "ataque": 57,
    "armadura": 24,
    "velocidade": 60
   },
   "faixa": {
    "vida": "150–215",
    "ataque": "51–57"
   },
   "golpe": {
    "nome": "Estilhaço Criogênico",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": "Redução de Velocidade"
   },
   "capitulos": [
    8,
    9,
    10
   ],
   "corpo": "saturno",
   "fase": "Anéis Partidos",
   "como_luta": [
    "Ataca 1 Guardião por turno com Estilhaço Criogênico. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Imune a Queimadura.**",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "poeira_cosmica",
   "nome": "Poeira Cósmica",
   "categoria": "Comum",
   "papel": "Aglutinação Cósmica",
   "curiosidade": "Grãos minúsculos espalhados pelo espaço. Muitas estrelas e planetas nasceram de nuvens de poeira assim.",
   "atributos": {
    "vida": 191,
    "ataque": 51,
    "armadura": 12,
    "velocidade": 66
   },
   "faixa": {
    "vida": "118–191",
    "ataque": "48–51"
   },
   "golpe": {
    "nome": "Nuvem de Dispersão",
    "texto": "Golpe em todos os Guardiões com 50% do Ataque.",
    "efeito": "Redução de Ataque"
   },
   "capitulos": [
    9,
    10,
    12,
    13
   ],
   "corpo": "urano",
   "fase": "Céu Inclinado",
   "como_luta": [
    "Ataca **todos os Guardiões** de uma vez com Nuvem de Dispersão (ninguém entra na frente; cada um tem chance própria de efeito).",
    "**Aglutinação Cósmica** nos turnos 2, 4, 6... dele, no lugar da Defesa e do golpe: cura 35% da vida máxima do inimigo com menos vida (em %). Alvo: o inimigo ferido com menor % de Vida (empate: quem cura, se estiver no empate; depois a menor Vida máxima; depois sorteio). Se não puder («Todos com a vida cheia»), faz o turno comum.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "Comum: a Erupção Solar (Ultimate do Sol) elimina na hora."
   ]
  },
  {
   "id": "asteroide",
   "nome": "Fragmento de Asteroide",
   "categoria": "Grande",
   "papel": "Tanque",
   "curiosidade": "Corpo pequeno, geralmente rochoso ou metálico, que orbita o Sol.",
   "atributos": {
    "vida": 439,
    "ataque": 62,
    "armadura": 44,
    "velocidade": 42
   },
   "faixa": {
    "vida": "276–439",
    "ataque": "46–62"
   },
   "golpe": {
    "nome": "Colisão de Fragmentos",
    "texto": "Golpe em um Guardião com 110% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    2,
    4,
    5,
    6,
    7,
    8,
    10,
    11,
    12
   ],
   "corpo": "sol",
   "fase": "Treino: Habilidades Solares",
   "como_luta": [
    "Ataca 1 Guardião por turno com Colisão de Fragmentos. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Bombardeio de Asteroides): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "nucleo_metalico",
   "nome": "Núcleo Metálico",
   "categoria": "Grande",
   "papel": "Endurecimento Mineral",
   "curiosidade": "O centro de alguns planetas e asteroides é de ferro e níquel. O asteroide Psique pode ser um núcleo metálico exposto.",
   "atributos": {
    "vida": 419,
    "ataque": 53,
    "armadura": 55,
    "velocidade": 30
   },
   "faixa": {
    "vida": "237–419",
    "ataque": "48–53"
   },
   "golpe": {
    "nome": "Impacto Siderítico",
    "texto": "Golpe em um Guardião com 95% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    6,
    7,
    10,
    12,
    13
   ],
   "corpo": "ceres",
   "fase": "Cinturão Inquieto",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto Siderítico. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Compressão Metálica): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "**Endurecimento Mineral:** se passar uma rodada inteira sem sofrer dano (dano no Escudo também conta), ganha +10% de Armadura por 2 turnos.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "sucata_orbital",
   "nome": "Sucata Orbital",
   "categoria": "Grande",
   "papel": "Proteção",
   "curiosidade": "Inspirada em detritos espaciais artificiais, como partes de foguetes e satélites desativados.",
   "atributos": {
    "vida": 474,
    "ataque": 53,
    "armadura": 48,
    "velocidade": 35
   },
   "faixa": {
    "vida": "228–474",
    "ataque": "48–53"
   },
   "golpe": {
    "nome": "Impacto de Destroços",
    "texto": "Golpe em um Guardião com 95% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    6,
    7,
    8,
    9,
    11,
    13
   ],
   "corpo": "ceres",
   "fase": "Ferro-Velho Orbital",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto de Destroços. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Chuva de Destroços): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "satelite_corrompido",
   "nome": "Satélite Corrompido",
   "categoria": "Grande",
   "papel": "Tanque",
   "curiosidade": "Entidade fictícia inspirada em corpos naturais ou artificiais que orbitam outros corpos.",
   "atributos": {
    "vida": 334,
    "ataque": 61,
    "armadura": 42,
    "velocidade": 46
   },
   "faixa": {
    "vida": "223–334",
    "ataque": "55–61"
   },
   "golpe": {
    "nome": "Interferência Orbital",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": "Clarão"
   },
   "capitulos": [
    7,
    8,
    9,
    10,
    11,
    12
   ],
   "corpo": "jupiter",
   "fase": "Luas Galileanas",
   "como_luta": [
    "Ataca 1 Guardião por turno com Interferência Orbital. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Sobrecarga de Sinal): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "planeta_errante",
   "nome": "Planeta Errante",
   "categoria": "Grande",
   "papel": "Captura Orbital",
   "curiosidade": "Planetas expulsos do próprio sistema, que vagam sozinhos pelo espaço, sem estrela. Pode haver bilhões deles na galáxia.",
   "atributos": {
    "vida": 410,
    "ataque": 56,
    "armadura": 46,
    "velocidade": 36
   },
   "faixa": {
    "vida": "254–410",
    "ataque": "53–56"
   },
   "golpe": {
    "nome": "Colisão Planetária",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    11,
    12,
    13
   ],
   "corpo": "plutao",
   "fase": "Cinturão de Kuiper",
   "como_luta": [
    "Ataca 1 Guardião por turno com Colisão Planetária. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Êxodo Orbital): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "**Captura Orbital** (passiva, não gasta ação): no começo da batalha e no início de cada Vez dos inimigos, se ninguém estiver capturado, deixa um Guardião **Atraído** por 2 turnos dele: os golpes de 1 alvo desse Guardião só podem mirar o Planeta Errante. Nunca pega o Urano e evita repetir o mesmo Guardião. Purificado antes da hora, espera a janela acabar para capturar de novo; se o Planeta Errante cair, o Guardião fica livre.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "ancora_gravitacional",
   "nome": "Âncora Gravitacional",
   "categoria": "Grande",
   "papel": "Âncora",
   "curiosidade": "Entidade fictícia; gravidade é a atração associada à massa e energia.",
   "atributos": {
    "vida": 396,
    "ataque": 48,
    "armadura": 35,
    "velocidade": 35
   },
   "faixa": {
    "vida": "283–396",
    "ataque": "43–48"
   },
   "golpe": {
    "nome": "Impacto Gravitacional",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    14
   ],
   "corpo": "buraco_negro",
   "fase": "Horizonte Distorcido",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto Gravitacional. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A partir do 2º turno, 25% de chance de anunciar **Onda de Maré**, golpe em área (110% do Ataque em todos os Guardiões, sem crítico); bate no turno seguinte. Só um inimigo por vez prepara golpe em área.",
    "**Enquanto uma Âncora Gravitacional do começo da batalha estiver viva, o Buraco Negro não perde Vida nem recebe efeitos negativos.** É o objetivo da batalha final: derrubar as 4 Âncoras primeiro.",
    "O Horizonte de Eventos do Buraco Negro cura 10% da Vida máxima de cada Âncora Gravitacional viva a cada 8 rodadas; sem nenhuma viva, recria uma, que só tira 30% do dano direto do chefe.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "exoplaneta_gasoso",
   "nome": "Exoplaneta Gasoso",
   "categoria": "Elite",
   "papel": "Ventania",
   "curiosidade": "Exoplanetas são planetas de outras estrelas. Muitos são gigantes de gás como Júpiter; os mais próximos da estrela são chamados de \"Júpiteres quentes\".",
   "atributos": {
    "vida": 468,
    "ataque": 71,
    "armadura": 36,
    "velocidade": 48
   },
   "faixa": {
    "vida": "468",
    "ataque": "67–71"
   },
   "golpe": {
    "nome": "Ventania",
    "texto": "Golpe em todos os Guardiões com 80% do Ataque.",
    "efeito": "Redução de Ataque"
   },
   "capitulos": [
    7,
    9
   ],
   "corpo": "jupiter",
   "fase": "Luas Galileanas",
   "como_luta": [
    "Ataca **todos os Guardiões** de uma vez com Ventania (ninguém entra na frente; cada um tem chance própria de efeito).",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Tempestade Atmosférica): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "exoplaneta_vulcanico",
   "nome": "Exoplaneta Vulcânico",
   "categoria": "Elite",
   "papel": "Magma",
   "curiosidade": "Variante fictícia; mundos rochosos podem apresentar atividade vulcânica.",
   "atributos": {
    "vida": 450,
    "ataque": 83,
    "armadura": 38,
    "velocidade": 52
   },
   "faixa": {
    "vida": "365–450",
    "ataque": "75–83"
   },
   "golpe": {
    "nome": "Erupção Magmática",
    "texto": "Golpe em um Guardião com 110% do Ataque.",
    "efeito": "Queimadura"
   },
   "capitulos": [
    8,
    13,
    14
   ],
   "corpo": "saturno",
   "fase": "Saturno: Engenharia dos Anéis",
   "como_luta": [
    "Ataca 1 Guardião por turno com Erupção Magmática. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Cataclismo Vulcânico): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "exoplaneta_glacial",
   "nome": "Exoplaneta Glacial",
   "categoria": "Elite",
   "papel": "Gelo",
   "curiosidade": "Variante fictícia de planeta que orbita uma estrela fora do Sistema Solar; alguns exoplanetas podem ser muito frios.",
   "atributos": {
    "vida": 508,
    "ataque": 77,
    "armadura": 45,
    "velocidade": 50
   },
   "faixa": {
    "vida": "376–508",
    "ataque": "66–77"
   },
   "golpe": {
    "nome": "Impacto Criogênico",
    "texto": "Golpe em um Guardião com 110% do Ataque.",
    "efeito": "Congelamento"
   },
   "capitulos": [
    9,
    10,
    11,
    12,
    13,
    14
   ],
   "corpo": "urano",
   "fase": "Ventos Gelados",
   "como_luta": [
    "Ataca 1 Guardião por turno com Impacto Criogênico. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Avalanche Glacial): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "exoplaneta_toxico",
   "nome": "Exoplaneta Tóxico",
   "categoria": "Elite",
   "papel": "Veneno",
   "curiosidade": "Variante fictícia; atmosferas planetárias podem conter gases nocivos aos seres humanos.",
   "atributos": {
    "vida": 463,
    "ataque": 82,
    "armadura": 34,
    "velocidade": 58
   },
   "faixa": {
    "vida": "322–463",
    "ataque": "71–82"
   },
   "golpe": {
    "nome": "Emanação Tóxica",
    "texto": "Golpe em um Guardião com 105% do Ataque.",
    "efeito": "Envenenamento"
   },
   "capitulos": [
    10,
    12,
    13,
    14
   ],
   "corpo": "netuno",
   "fase": "Netuno: Vigia da Fronteira",
   "como_luta": [
    "Ataca 1 Guardião por turno com Emanação Tóxica. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Golpe carregado** (Ejeção Atmosférica): a partir do 2º turno, 25% de chance de anunciar; no turno seguinte bate com 1,5× a força (no máximo 2 carregados ao mesmo tempo no campo). Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar."
   ]
  },
  {
   "id": "gigante_carmesa",
   "nome": "Gigante Carmesã",
   "categoria": "Chefe",
   "papel": "Chefe",
   "curiosidade": "Quando uma estrela envelhece, ela incha e vira uma gigante vermelha. Daqui a uns 5 bilhões de anos, o Sol vai virar uma e engolir Mercúrio e Vênus.",
   "atributos": {
    "vida": 1001,
    "ataque": 197,
    "armadura": 46,
    "velocidade": 50
   },
   "faixa": {
    "vida": "1001",
    "ataque": "197"
   },
   "golpe": {
    "nome": "Expansão Estelar",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    5
   ],
   "corpo": "marte",
   "fase": "Luas Sitiadas",
   "como_luta": [
    "Ataca 1 Guardião por turno com Expansão Estelar. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A cada 3º turno anuncia **Colapso Carmesim**, golpe carregado num Guardião (1,5× a força) e bate no turno seguinte. Júpiter pode desviar.",
    "**Fúria estelar:** abaixo de 50% da Vida ganha +25% de dano; abaixo de 25%, +50%.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "devorador_de_orbitas",
   "nome": "Devorador de Órbitas",
   "categoria": "Chefe",
   "papel": "Chefe",
   "curiosidade": "Chefe fictício; órbitas reais resultam da gravidade e do movimento dos corpos.",
   "atributos": {
    "vida": 1300,
    "ataque": 213,
    "armadura": 48,
    "velocidade": 64
   },
   "faixa": {
    "vida": "1300",
    "ataque": "213"
   },
   "golpe": {
    "nome": "Ruptura Orbital",
    "texto": "Golpe em um Guardião com 115% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    7
   ],
   "corpo": "jupiter",
   "fase": "Júpiter: Cinturão em Colapso",
   "como_luta": [
    "Ataca 1 Guardião por turno com Ruptura Orbital. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A cada 3º turno anuncia **Devoração Gravitacional**, golpe carregado num Guardião (1,5× a força) e bate no turno seguinte. Júpiter pode desviar.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "ana_branca",
   "nome": "Anã Branca",
   "categoria": "Chefe",
   "papel": "Chefe",
   "curiosidade": "O que sobra de uma estrela como o Sol quando ela se apaga: a massa de uma estrela espremida no tamanho da Terra. Uma colher dela pesaria toneladas. Daqui a bilhões de anos, o Sol vira uma.",
   "atributos": {
    "vida": 1050,
    "ataque": 292,
    "armadura": 72,
    "velocidade": 30
   },
   "faixa": {
    "vida": "1050",
    "ataque": "292"
   },
   "golpe": {
    "nome": "Compressão Estelar",
    "texto": "Golpe em um Guardião com 100% do Ataque; o alvo recebe 50% menos cura por 2 turnos.",
    "efeito": "Cura reduzida"
   },
   "capitulos": [
    8
   ],
   "corpo": "saturno",
   "fase": "Fogo nos Anéis",
   "como_luta": [
    "Ataca 1 Guardião por turno com Compressão Estelar. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A cada 3º turno anuncia **Pressão Degenerada**, golpe carregado num Guardião (1,5× a força) e bate no turno seguinte. Júpiter pode desviar.",
    "**Resistência a controle:** 25% de chance de ignorar Congelamento (ex.: Golpe de Tritão, Maré de Gelo) e Provocação (ex.: Desvio Meteórico, Duelo, Olho da Tempestade); quando o controle pega, dura no máximo 1 turno.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "mare_negra",
   "nome": "Maré Negra",
   "categoria": "Chefe",
   "papel": "Chefe",
   "curiosidade": "Chefe fictício; forças de maré reais decorrem de diferenças na atração gravitacional.",
   "atributos": {
    "vida": 1370,
    "ataque": 205,
    "armadura": 50,
    "velocidade": 54
   },
   "faixa": {
    "vida": "1370",
    "ataque": "205"
   },
   "golpe": {
    "nome": "Corrente Sombria",
    "texto": "Golpe em um Guardião com 115% do Ataque.",
    "efeito": "Redução de Velocidade"
   },
   "capitulos": [
    9
   ],
   "corpo": "urano",
   "fase": "Urano: Eixos Impossíveis",
   "como_luta": [
    "Ataca 1 Guardião por turno com Corrente Sombria. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A cada 3º turno anuncia um golpe forte e bate no turno seguinte, alternando **Vórtice Abissal**, golpe carregado num Guardião (1,5× a força) e **Maré Devastadora**, golpe em área (85% do Ataque em todos os Guardiões, sem crítico).",
    "**Fúria crescente:** No fim de toda 3ª rodada, ganha +10% de dano (efeito permanente que multiplica o dano bruto, como a Fúria estelar), acumulando até +30% (no 3º aumento, rodada 9). Quanto mais a luta demora, mais forte fica.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "pulsar_instavel",
   "nome": "Pulsar Instável",
   "categoria": "Chefe",
   "papel": "Chefe",
   "curiosidade": "Estrela de nêutrons que gira muito rápido e lança feixes de luz como um farol. Alguns pulsares giram centenas de vezes por segundo.",
   "atributos": {
    "vida": 1170,
    "ataque": 130,
    "armadura": 44,
    "velocidade": 85
   },
   "faixa": {
    "vida": "1170",
    "ataque": "130"
   },
   "golpe": {
    "nome": "Feixe Polar",
    "texto": "Golpe em um Guardião com 130% do Ataque.",
    "efeito": "Clarão"
   },
   "capitulos": [
    10
   ],
   "corpo": "netuno",
   "fase": "Ventos Supersônicos",
   "como_luta": [
    "Ataca 1 Guardião por turno com Feixe Polar. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A cada 3º turno anuncia **Pulso Energético**, golpe em área (110% do Ataque em todos os Guardiões, sem crítico) e bate no turno seguinte.",
    "**Resistência a controle:** 25% de chance de ignorar Congelamento (ex.: Golpe de Tritão, Maré de Gelo) e Provocação (ex.: Desvio Meteórico, Duelo, Olho da Tempestade); quando o controle pega, dura no máximo 1 turno.",
    "**Fúria crescente:** No fim de toda 3ª rodada, ganha +10% de dano (efeito permanente que multiplica o dano bruto, como a Fúria estelar), acumulando até +30% (no 3º aumento, rodada 9). Quanto mais a luta demora, mais forte fica.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "magnetar",
   "nome": "Magnetar",
   "categoria": "Chefe",
   "papel": "Chefe",
   "curiosidade": "Estrela de nêutrons com o campo magnético mais forte do Universo: trilhões de vezes o da Terra. Ela puxa metais de longe e solta explosões de raios X.",
   "atributos": {
    "vida": 1650,
    "ataque": 347,
    "armadura": 50,
    "velocidade": 58
   },
   "faixa": {
    "vida": "1650",
    "ataque": "347"
   },
   "golpe": {
    "nome": "Ruptura Magnética",
    "texto": "Golpe em um Guardião com 100% do Ataque; destrói metade do Escudo dele antes do dano.",
    "efeito": ""
   },
   "capitulos": [
    12
   ],
   "corpo": "eris",
   "fase": "Rancor Gelado",
   "como_luta": [
    "Ataca 1 Guardião por turno com Ruptura Magnética. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "A cada 3º turno anuncia **Reconexão Magnética**, golpe carregado num Guardião (1,5× a força) e bate no turno seguinte. Júpiter pode desviar.",
    "**Enfraquece escudos:** cada golpe direto destrói 50% do Escudo do Guardião antes do dano.",
    "**Resistência a controle:** 35% de chance de ignorar Congelamento (ex.: Golpe de Tritão, Maré de Gelo) e Provocação (ex.: Desvio Meteórico, Duelo, Olho da Tempestade); quando o controle pega, dura no máximo 1 turno.",
    "**Fúria crescente:** No fim de toda 3ª rodada, ganha +10% de dano (efeito permanente que multiplica o dano bruto, como a Fúria estelar), acumulando até +40% (no 4º aumento, rodada 12). Quanto mais a luta demora, mais forte fica.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "nebulosa_corrompida",
   "nome": "Nebulosa Corrompida",
   "categoria": "Chefe",
   "papel": "Berçário Estelar",
   "curiosidade": "Nebulosas são nuvens gigantes de gás e poeira onde nascem estrelas. Algumas têm muitos anos-luz de largura.",
   "atributos": {
    "vida": 995,
    "ataque": 206,
    "armadura": 40,
    "velocidade": 48
   },
   "faixa": {
    "vida": "995",
    "ataque": "206"
   },
   "golpe": {
    "nome": "Descarga Nebular",
    "texto": "Golpe em um Guardião com 100% do Ataque.",
    "efeito": ""
   },
   "capitulos": [
    13
   ],
   "corpo": "alem",
   "fase": "Nuvem de Oort",
   "como_luta": [
    "Ataca 1 Guardião por turno com Descarga Nebular. Quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação.",
    "**Berçário Estelar** nos turnos 3, 6, 9... dele, no lugar da Defesa e do golpe: cura 20% da vida máxima de cada inimigo vivo, inclusive a Nebulosa. Se não puder («Todos com a vida cheia»), faz o turno comum.",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Resistência a controle:** 35% de chance de ignorar Congelamento (ex.: Golpe de Tritão, Maré de Gelo) e Provocação (ex.: Desvio Meteórico, Duelo, Olho da Tempestade); quando o controle pega, dura no máximo 1 turno.",
    "**Fúria crescente:** No fim de toda 3ª rodada, ganha +10% de dano (efeito permanente que multiplica o dano bruto, como a Fúria estelar), acumulando até +40% (no 4º aumento, rodada 12). Quanto mais a luta demora, mais forte fica.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  },
  {
   "id": "buraco_negro",
   "nome": "Buraco Negro",
   "categoria": "Chefe final",
   "papel": "Chefe final",
   "curiosidade": "Região cujo horizonte de eventos não permite que a luz escape para o exterior. Sua personalidade no jogo é fictícia.",
   "atributos": {
    "vida": 2000,
    "ataque": 114,
    "armadura": 60,
    "velocidade": 50
   },
   "faixa": {
    "vida": "2000",
    "ataque": "114"
   },
   "golpe": {
    "nome": "Atração",
    "texto": "Golpe em um Guardião com 100% do Ataque; pode deixar o alvo mais lento.",
    "efeito": "Redução de Velocidade"
   },
   "capitulos": [
    14
   ],
   "corpo": "buraco_negro",
   "fase": "Além do Sistema Solar: O Buraco Negro",
   "como_luta": [
    "Em cada turno comum: 60% de chance de **Atração** em 1 Guardião (quando alguém está abaixo de 55% da Vida, tem 65% de chance de mirar o mais ferido; obedece à Provocação) e 40% de **Centro Gravitacional** em todos os Guardiões (65% do Ataque, sem crítico).",
    "Abaixo de 32% da Vida, 45% de chance de usar **Defesa** (Escudo de 12% da Vida máxima por 2 turnos); nunca duas vezes seguidas.",
    "**Singularidade** a cada 5 turnos dele (5, 10, 15...), anunciada no turno anterior sem gastar a ação: 120% do Ataque num Guardião, sem crítico. Se ele cair, 15% da Vida que perdeu atinge cada outro Guardião. Com o Manto de Caronte segurando o golpe, não há explosão. Júpiter pode desviar (se a Provocação pegar).",
    "Não tem ciclo de golpe carregado nem fica mais forte com pouca vida.",
    "**Horizonte de Eventos:** a cada 8 rodadas, no fim da rodada, cura 10% da Vida máxima de cada Âncora Gravitacional viva; sem nenhuma viva, recria uma, com os mesmos números da fase.",
    "**Colapso gravitacional:** A cada Horizonte de Eventos (fim de toda 8ª rodada), ganha +10% de dano (efeito permanente que multiplica o dano bruto, como a Fúria estelar), acumulando até +60% (no 6º Horizonte, rodada 48). Quanto mais a luta demora, mais forte ele fica.",
    "**Distorção do Espaço-Tempo:** enquanto uma Âncora Gravitacional do começo da batalha estiver viva, não perde Vida nem recebe efeitos negativos. Uma Âncora Gravitacional recriada só tira 30% do dano direto e deixa passar efeitos negativos.",
    "**Resistência a controle:** 50% de chance de ignorar Congelamento (ex.: Golpe de Tritão, Maré de Gelo) e Provocação (ex.: Desvio Meteórico, Duelo, Olho da Tempestade); quando o controle pega, dura no máximo 1 turno.",
    "Resiste à eliminação instantânea da Erupção Solar.",
    "Chefe: dano a cada rodada limitado a 2% da Vida máxima; depois de Congelado, fica 2 turnos imune a congelamento."
   ]
  }
 ]
};
