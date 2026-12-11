
"use client";

import { useEffect, useState } from "react";


const ESCUDO_GENERICO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220"><path d="M100 8 180 38v62c0 52-32 88-80 112C52 188 20 152 20 100V38Z" fill="#18251d" stroke="#a3e635" stroke-width="8"/><path d="M100 25 163 49v51c0 41-23 70-63 91-40-21-63-50-63-91V49Z" fill="#263b2c" stroke="#a3e635" stroke-width="3"/><circle cx="100" cy="105" r="34" fill="none" stroke="#a3e635" stroke-width="6"/><path d="m100 82 14 10-5 17h-18l-5-17Zm-23 18-13 8 5 16 17-2m37-22 13 8-5 16-17-2m-26 3 17 0 8 15-17 10-17-10Z" fill="#a3e635"/><text x="100" y="177" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#ffffff">FUTDEX</text></svg>'
)}`;

function normalizarNomeClube(nome = "") {
  return String(nome)
    .normalize("NFD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\\s+/g, " ");
}

// Esses três clubes recebem o escudo genérico, mesmo que haja
// um endereço de imagem antigo ou inválido cadastrado no banco.
function obterEscudo(time) {
  const nome = normalizarNomeClube(time?.name);

  const clubesSemEscudo = [
    "america mineiro",
    "america mg",
    "america mineiro mg",
    "operario",
    "operario pr",
    "operario ferroviario",
    "operario ferroviario pr",
    "coritiba",
    "coritiba pr",
  ];

  if (clubesSemEscudo.includes(nome)) return ESCUDO_GENERICO;
  return time?.shield || ESCUDO_GENERICO;
}


const HISTORIAS_CLUBES = {
  "Chapecoense": "A Associação Chapecoense de Futebol foi fundada em 1973, em Chapecó (SC), e cresceu de forma gradual até chegar à Série A do Campeonato Brasileiro em 2014. Em novembro de 2016, o clube viveu a maior tragédia de sua história: o avião que levava a delegação para a final da Copa Sul-Americana caiu na Colômbia, matando 71 pessoas. A Conmebol e o Atlético Nacional declararam a Chapecoense campeã do torneio, e o clube se reergueu com o apoio de torcedores do mundo todo, tornando-se símbolo de resiliência no futebol.",
  "Remo": "O Clube do Remo foi fundado em 5 de fevereiro de 1905, em Belém (PA), como um clube de remo, daí o nome. O futebol passou a ocupar o centro das atenções com o tempo, e o \"Leão Azul\" se tornou um dos maiores clubes do Norte do país, com dezenas de títulos paraenses. O Estádio Evandro Almeida, o Baenão, é sua casa, e o Re-Pa, clássico contra o Paysandu, é um dos maiores e mais intensos do Brasil, famoso pela força de sua torcida.",
  "Volta Redonda": "O Volta Redonda Futebol Clube foi fundado em 1976, na cidade de Volta Redonda (RJ), ligada historicamente à Companhia Siderúrgica Nacional (CSN), que moldou o desenvolvimento da região. Conhecido como \"Voltaço\", o clube é um dos principais representantes do interior fluminense, com passagens por divisões nacionais e participações frequentes no Campeonato Carioca. Seu estádio, o Raulino de Oliveira, é conhecido pelo ambiente acolhedor e pela forte identificação da torcida com a cidade operária.",
  "Vasco da Gama": "O Club de Regatas Vasco da Gama foi fundado em 21 de agosto de 1898, no Rio de Janeiro, por membros da comunidade portuguesa, inicialmente como clube de remo, e começou no futebol em 1915. Ficou marcado na história por ter aceitado jogadores negros e operários já nos anos 1920, e pela \"Resposta Histórica\" de 1924, quando recusou excluir atletas para entrar em uma liga elitista. O clube foi base do \"Expresso da Vitória\" nos anos 1940, conquistou a Copa Libertadores de 1998 e vários títulos brasileiros, e tem em São Januário um de seus maiores símbolos.",
  "Red Bull Bragantino": "O clube foi fundado em 1928 em Bragança Paulista (SP) e ficou famoso no fim dos anos 1980 e início dos 1990, quando foi campeão da Série B de 1989, campeão paulista em 1990 e vice-campeão brasileiro em 1991. Em 2019, a empresa Red Bull assumiu o futebol do clube, que passou a se chamar Red Bull Bragantino, com forte investimento e uma proposta de gestão moderna. Desde então, voltou à Série A, disputou competições continentais e chegou à final da Copa Sul-Americana de 2021, no estádio Nabi Abi Chedid.",
  "Novorizontino": "O Grêmio Novorizontino foi fundado em 1973, em Novo Horizonte (SP), e é conhecido como \"Tigre do Vale\". Ganhou projeção nacional no começo dos anos 1990, quando chegou à final do Campeonato Paulista de 1990. Após anos de oscilação entre divisões, voltou a chamar atenção nos anos 2020 por sua organização, por uma campanha forte na Série B e pela final do Paulistão de 2025, consolidando-se como um dos clubes mais bem estruturados do interior paulista.",
  "Grêmio": "O Grêmio Foot-Ball Porto Alegrense foi fundado em 15 de setembro de 1903, em Porto Alegre (RS). O \"Imortal Tricolor\" conquistou a Copa Libertadores em 1983, 1995 e 2017, além do Mundial Interclubes de 1983, vencendo o Hamburgo, da Alemanha. Também tem títulos do Campeonato Brasileiro e várias conquistas da Copa do Brasil. Mandou seus jogos por décadas no Estádio Olímpico e hoje atua na Arena do Grêmio, inaugurada em 2012. O Grenal, contra o Internacional, é um dos maiores clássicos do país.",
  "Criciúma": "O Criciúma Esporte Clube foi fundado em 1947, na cidade de Criciúma (SC), e é conhecido como \"Tigre\". Seu maior feito foi a conquista da Copa do Brasil de 1991, tornando-se o primeiro clube catarinense a ganhar um título nacional importante. Desde então, o clube alterna passagens pela Série A e pela Série B do Brasileirão, com o apoio de uma torcida fiel que lota o Estádio Heriberto Hülse, e segue como símbolo do futebol do sul de Santa Catarina.",
  "Operário-PR": "O Operário Ferroviário Esporte Clube foi fundado em 1912, em Ponta Grossa (PR), por trabalhadores ligados à ferrovia, e carrega no nome a origem operária. Conhecido como \"Fantasma\", tem uma torcida apaixonada e uma tradição forte no Campeonato Paranaense. Nos anos 2010 e 2020 viveu uma fase de crescimento, com acessos nas divisões nacionais e participações na Série B, e seu estádio, o Germano Krüger, é famoso pelo clima de pressão sobre os visitantes.",
  "Atlético Goianiense": "O Atlético Clube Goianiense foi fundado em 2 de abril de 1937, em Goiânia (GO), e é conhecido como \"Dragão\". Ao longo da história, conquistou diversos títulos goianos e, nos anos 2010, firmou-se como presença constante nas divisões nacionais, chegando à Série A pela primeira vez em 2010 e voltando a ela em outras ocasiões. Também venceu a Série B de 2016. Seu estádio, o Antônio Accioly, é um dos símbolos do clube, e a rivalidade com o Goiás movimenta a capital do estado.",
  "Goiás": "O Goiás Esporte Clube foi fundado em 6 de abril de 1943, em Goiânia, e é o clube mais vitorioso do estado, com dezenas de títulos do Campeonato Goiano. Conhecido como \"Esmeraldino\", foi campeão da Série B do Brasileirão em 1999, 2012 e 2015, e fez sua melhor campanha internacional na Copa Sul-Americana de 2010, quando chegou à final e perdeu para o Independiente. Seu estádio principal é a Serrinha, e o clube é uma das maiores forças do futebol do Centro-Oeste.",
  "Atlético Mineiro": "O Clube Atlético Mineiro foi fundado em 25 de março de 1908, em Belo Horizonte (MG), por jovens estudantes. Conhecido como \"Galo\", foi o primeiro campeão do Campeonato Brasileiro, em 1971, e conquistou novamente o título em 2021. Seu maior momento internacional foi a Copa Libertadores de 2013, vencida nos pênaltis contra o Olimpia, do Paraguai, com Ronaldinho Gaúcho como grande estrela. Também tem Copas do Brasil e duas Copas Conmebol. Inaugurou a Arena MRV em 2023 e protagoniza o Clássico Mineiro contra o Cruzeiro.",
  "Botafogo-SP": "O Botafogo Futebol Clube foi fundado em 12 de setembro de 1918, em Ribeirão Preto (SP), e é conhecido como \"Pantera\". É um dos clubes mais tradicionais do interior paulista, com participações marcantes no Campeonato Paulista. Revelou nomes importantes, entre eles o craque Sócrates, que ali iniciou a carreira profissional, e Raí. Manda seus jogos no Estádio Santa Cruz e mantém forte rivalidade regional com o Comercial, formando um dos clássicos mais tradicionais da cidade.",
  "São Bernardo": "O São Bernardo Futebol Clube foi fundado em 2004, em São Bernardo do Campo (SP), com o objetivo de recolocar a cidade no mapa do futebol profissional. É um clube jovem em comparação com a maioria dos tradicionais do país, mas teve um crescimento consistente nas divisões inferiores do futebol paulista e nacional ao longo dos anos 2010 e 2020. Joga no Estádio 1º de Maio e é um dos exemplos de projetos recentes que buscaram profissionalização e crescimento organizado.",
  "Vila Nova": "O Vila Nova Futebol Clube foi fundado em 1943, em Goiânia (GO), por um grupo de moradores e trabalhadores do bairro Vila Nova. Conhecido como \"Tigre\", é um dos clubes mais tradicionais do estado, com muitos títulos goianos e uma torcida apaixonada. Foi campeão da Série C em 1996 e disputou diversas edições da Série B. Seu estádio, o Onésio Brasileiro Alvarenga, conhecido como OBA ou Estádio Serra Dourada em jogos maiores, é palco de um dos clássicos mais disputados do Centro-Oeste, contra o Goiás.",
  "Ceará": "O Ceará Sporting Club foi fundado em 2 de junho de 1914, em Fortaleza (CE), e é conhecido como \"Vozão\". É um dos clubes mais tradicionais do Nordeste, com inúmeros títulos cearenses e conquistas regionais, entre elas a Copa do Nordeste de 2015. O clube mandou seus jogos por décadas no Estádio Presidente Vargas e hoje atua na Arena Castelão. Seu grande rival é o Fortaleza, em um clássico chamado Clássico-Rei, o maior do estado.",
  "Sampaio Corrêa": "O Sampaio Corrêa Futebol Clube foi fundado em 1923, em São Luís (MA), e seu nome homenageia um campeão de remo. Conhecido como \"Bolívia Querida\", é um dos maiores clubes do Maranhão, com muitos títulos estaduais e participações em divisões nacionais. O clube tem uma torcida forte e uma identidade ligada à cultura local, e seu clássico contra o Moto Club é um dos mais tradicionais do futebol maranhense, disputado em um ambiente de intensa rivalidade.",
  "Athletic Club": "O Athletic Club foi fundado em 1909, na cidade de São João del-Rei (MG), e é um dos clubes centenários do interior de Minas Gerais. Sua história se confunde com a tradição futebolística da cidade, com participações no Campeonato Mineiro e em divisões nacionais menores. Seu estádio, o Joaquim Portugal, é conhecido pelo clima familiar, e o clube representa a força do futebol do interior, onde a paixão local e os clássicos regionais mantêm viva a identidade do time.",
  "Bahia": "O Esporte Clube Bahia foi fundado em 1º de janeiro de 1931, em Salvador (BA), e é conhecido como \"Esquadrão de Aço\". Entrou para a história ao ser o primeiro campeão brasileiro de clubes, na Taça Brasil de 1959, e voltou a conquistar o Campeonato Brasileiro em 1988. Tem ainda diversos títulos da Copa do Nordeste. Desde 2023, o grupo City Football Group é acionista majoritário do clube, que mantém intensa rivalidade com o Vitória no clássico Ba-Vi, um dos mais quentes do país.",
  "Fortaleza": "O Fortaleza Esporte Clube foi fundado em 18 de outubro de 1918, em Fortaleza (CE), e é conhecido como \"Leão do Pici\". Depois de décadas oscilando entre divisões, viveu uma fase de grande crescimento nos anos 2010 e 2020, com títulos da Copa do Nordeste, retorno à Série A e campanhas relevantes no cenário nacional, incluindo a final da Copa do Brasil de 2021 e da Copa Sul-Americana de 2023. Manda seus jogos na Arena Castelão e rivaliza com o Ceará no Clássico-Rei.",
  "CRB": "O Clube de Regatas Brasil foi fundado em 20 de setembro de 1912, em Maceió (AL), como clube de remo, e é um dos maiores do estado de Alagoas, com muitos títulos estaduais. Conhecido como \"Galo\", disputou diversas edições das divisões nacionais e tem grande tradição regional. Seu estádio é o Rei Pelé, e o clássico contra o CSA, conhecido como Clássico das Multidões, é uma das maiores rivalidades do Nordeste, movimentando toda a cidade em dias de jogo.",
  "Botafogo": "O Botafogo de Futebol e Regatas surgiu da fusão, em 1942, entre o Club de Regatas Botafogo (fundado em 1904) e o Botafogo Football Club (1904), no Rio de Janeiro. O clube da \"Estrela Solitária\" teve ídolos como Garrincha, Nilton Santos, Didi e Jairzinho, e conquistou títulos nacionais em 1968 e 1995. Em 2024 viveu um ano histórico, ao vencer a Copa Libertadores e o Campeonato Brasileiro. Manda seus jogos no estádio Nilton Santos e rivaliza com Flamengo, Fluminense e Vasco.",
  "Santos": "O Santos Futebol Clube foi fundado em 14 de abril de 1912, em Santos (SP). O \"Peixe\" ganhou o mundo nos anos 1950 e 1960 com Pelé, conquistando as Copas Libertadores e os Mundiais de 1962 e 1963, além de muitos títulos nacionais. Voltou a ser campeão da Libertadores em 2011, com Neymar e Ganso, e venceu o Brasileirão em 2002 e 2004. Sua casa é a Vila Belmiro, um dos estádios mais emblemáticos do país, e o clube é famoso por revelar grandes talentos.",
  "Flamengo": "O Clube de Regatas do Flamengo foi fundado em 15 de novembro de 1895, no Rio de Janeiro, como clube de remo, e o futebol chegou em 1911. Hoje é o clube com a maior torcida do Brasil. Teve em Zico seu maior ídolo, na geração campeã da Libertadores e do Mundial de 1981. Voltou a conquistar a América em 2019 e 2022, além de vários Campeonatos Brasileiros, como em 2009, 2019 e 2020. Joga no Maracanã e protagoniza o Fla-Flu, um dos maiores clássicos do mundo.",
  "São Paulo": "O São Paulo Futebol Clube foi fundado em 25 de janeiro de 1930, em São Paulo, e se consolidou como um dos clubes mais vitoriosos do país. Conhecido como \"Tricolor\", tem três títulos da Copa Libertadores (1992, 1993 e 2005) e três mundiais (1992, 1993 e 2005), além de seis Campeonatos Brasileiros (1977, 1986, 1991, 2006, 2007 e 2008). Teve ídolos como Telê Santana, Raí e Rogério Ceni, goleiro que marcou mais de cem gols. Seu estádio é o Morumbi.",
  "Juventude": "O Esporte Clube Juventude foi fundado em 29 de junho de 1913, em Caxias do Sul (RS), por descendentes de imigrantes italianos. Conhecido como \"Ju\" ou \"Papo\", tem como maior conquista a Copa do Brasil de 1999, quando derrotou o Botafogo na final. O clube é uma das principais forças do interior gaúcho e disputa o Campeonato Gaúcho e divisões nacionais, jogando no Estádio Alfredo Jaconi, onde a pressão da torcida é um dos seus grandes trunfos.",
  "Internacional": "O Sport Club Internacional foi fundado em 4 de abril de 1909, em Porto Alegre (RS), pelos irmãos Poppe, com a proposta de aceitar jogadores de todas as origens sociais. Conhecido como \"Colorado\", foi tricampeão brasileiro (1975, 1976 e 1979) e campeão da Libertadores em 2006 e 2010. Em 2006, venceu o Barcelona na final do Mundial de Clubes. Manda seus jogos no Beira-Rio e disputa o Grenal, um dos maiores clássicos do futebol brasileiro, contra o Grêmio.",
  "Sport Recife": "O Sport Club do Recife foi fundado em 13 de maio de 1905, por Guilherme de Aquino Fonseca, em Pernambuco. Conhecido como \"Leão da Ilha\", é o clube com mais títulos estaduais de Pernambuco. Foi reconhecido como campeão brasileiro de 1987, depois de decisão judicial e da CBF, e venceu a Copa do Brasil de 2008. Manda seus jogos na Ilha do Retiro, estádio de ambiente vibrante, e disputa com Náutico e Santa Cruz alguns dos maiores clássicos do Nordeste.",
  "Athletico Paranaense": "O Club Athletico Paranaense surgiu em 26 de março de 1924, da fusão entre o International e o América, em Curitiba (PR). Conhecido como \"Furacão\", ganhou projeção nacional ao ser campeão brasileiro em 2001, e se tornou uma das potências do país nos anos 2010 e 2020, com títulos da Copa Sul-Americana (2018 e 2021) e da Copa do Brasil (2019). Também chegou às finais da Libertadores de 2005 e 2022. Joga na Ligga Arena e rivaliza com o Coritiba no Atletiba.",
  "Palmeiras": "A Sociedade Esportiva Palmeiras foi fundada em 26 de agosto de 1914, em São Paulo, como Palestra Italia, por imigrantes italianos. O nome mudou em 1942, durante a Segunda Guerra Mundial. O \"Verdão\" é um dos maiores campeões do país, com vários títulos brasileiros, Copas do Brasil e Copa Libertadores (1999, 2020 e 2021). Também reivindica a Copa Rio de 1951 como primeiro Mundial de clubes. Manda seus jogos no Allianz Parque e disputa um dos maiores clássicos do país contra o Corinthians.",
  "Ponte Preta": "A Associação Atlética Ponte Preta foi fundada em 11 de agosto de 1900, em Campinas (SP), e é considerada o clube de futebol mais antigo do Brasil ainda em atividade. A \"Macaca\" também ficou conhecida por ter tido um dos primeiros jogadores negros do país. Fez grandes campanhas no Campeonato Paulista e no Brasileirão, e chegou à final da Copa Sul-Americana de 2013. Joga no estádio Moisés Lucarelli e protagoniza o Dérbi Campineiro com o Guarani, uma das maiores rivalidades do interior.",
  "Vitória": "O Esporte Clube Vitória foi fundado em 13 de maio de 1899, em Salvador (BA), e é um dos clubes mais tradicionais da Bahia. Conhecido como \"Leão da Barra\", conquistou a Copa do Nordeste em 1997 e 2003, e foi vice-campeão brasileiro em 1993. Tem inúmeros títulos baianos e revelou grandes jogadores ao longo das décadas. Manda seus jogos no Barradão e disputa com o Bahia o clássico Ba-Vi, um dos mais antigos e intensos do futebol brasileiro.",
  "Fluminense": "O Fluminense Football Club foi fundado em 21 de julho de 1902, no Rio de Janeiro, por Oscar Cox, e foi o primeiro clube de futebol da cidade. Conhecido como \"Tricolor das Laranjeiras\", tem tradição, títulos do Campeonato Brasileiro (1970, 1984, 2010 e 2012) e da Copa do Brasil (2007). Em 2023, viveu o auge de sua história recente, ao conquistar a Copa Libertadores em cima do Boca Juniors, no Maracanã. Disputa o Fla-Flu e outros clássicos cariocas de grande tradição.",
  "Mirassol": "O Mirassol Futebol Clube foi fundado em 1925, em Mirassol (SP), e é conhecido como \"Leão\". Durante décadas foi um clube do interior com atuação regional, mas ganhou força nas últimas duas décadas com boa organização e investimentos. Chegou à Série A do Campeonato Brasileiro em 2025, depois de ficar em segundo lugar na Série B de 2024, um dos feitos mais marcantes de sua história. Joga no estádio José Maria de Campos Maia, o Maião, símbolo do futebol da cidade.",
  "Corinthians": "O Sport Club Corinthians Paulista foi fundado em 1º de setembro de 1910, no bairro do Bom Retiro, em São Paulo, por operários, e logo se tornou o \"Clube do Povo\". Conhecido como \"Timão\", tem uma das maiores torcidas do país, a Fiel. Nos anos 1980 viveu a Democracia Corinthiana, com Sócrates e Casagrande. Foi campeão brasileiro sete vezes, campeão da Libertadores em 2012 e campeão mundial em 2000 e 2012. Manda seus jogos na Neo Química Arena e rivaliza com Palmeiras, São Paulo e Santos.",
  "Avaí": "O Avaí Futebol Clube foi fundado em 1º de setembro de 1923, em Florianópolis (SC), e seu nome homenageia uma batalha da Guerra do Paraguai. Conhecido como \"Leão da Ilha\", é um dos clubes mais tradicionais de Santa Catarina, com muitos títulos estaduais. Disputou a Série A em 2009 e em outras temporadas, alternando com a Série B. Seu estádio é a Ressacada, e o Clássico da Ilha contra o Figueirense é um dos mais importantes do estado.",
  "Cuiabá": "O Cuiabá Esporte Clube foi fundado em 1º de dezembro de 2001, em Cuiabá (MT), e é conhecido como \"Dourado\". Apesar de jovem, cresceu rapidamente e conquistou a Copa Verde em 2015 e 2019. Chegou à Série A do Campeonato Brasileiro em 2021, com uma campanha sólida, e disputou competições continentais em seguida. Manda seus jogos na Arena Pantanal e é considerado um dos casos mais notáveis de ascensão no futebol brasileiro recente.",
  "Cruzeiro": "O Cruzeiro Esporte Clube foi fundado em 2 de janeiro de 1921, em Belo Horizonte (MG), como Società Sportiva Palestra Italia, e adotou o nome atual em 1942. Conhecido como \"Raposa\", conquistou a Copa Libertadores em 1976 e 1997, a Copa do Brasil seis vezes e o Campeonato Brasileiro em 1966, 2003, 2013 e 2014. Passou por um rebaixamento em 2019 e voltou à elite em 2022, já sob o comando da SAF liderada por Ronaldo Nazário. Mineirão é sua casa, e o Clássico Mineiro com o Atlético é um dos maiores do país.",
  "Coritiba": "O Coritiba Foot Ball Club foi fundado em 12 de outubro de 1909, em Curitiba (PR), por membros da comunidade alemã. Conhecido como \"Coxa\", é o clube mais vitorioso do estado, com muitos títulos do Campeonato Paranaense. Seu maior feito nacional foi o Campeonato Brasileiro de 1985, conquistado nos pênaltis contra o Bangu. Manda seus jogos no Couto Pereira e disputa o Atletiba contra o Athletico Paranaense, um dos clássicos mais tradicionais do Sul do país.",
  "América Mineiro": "O América Futebol Clube foi fundado em 30 de abril de 1912, em Belo Horizonte (MG), e é conhecido como \"Coelho\". Foi o maior campeão mineiro da década de 1910 e início dos anos 1920, com uma sequência de títulos que marcou época. Mais recentemente, conquistou a Série B em 1997 e 2017 e, em 2021, fez uma ótima campanha na Série A, que lhe garantiu vaga na Copa Libertadores. Manda seus jogos no Independência e é um dos três grandes clubes de Belo Horizonte.",
};


const HISTORIAS_NORMALIZADAS = Object.fromEntries(
  Object.entries(HISTORIAS_CLUBES).map(([nome, historia]) => [
    normalizarNomeClube(nome),
    historia,
  ])
);

function obterHistoriaClube(time) {
  const nomeNormalizado = normalizarNomeClube(time?.name || "");
  const historiaDoArquivo = HISTORIAS_NORMALIZADAS[nomeNormalizado];

  return (
    historiaDoArquivo ||
    time?.history ||
    "A história deste clube ainda não foi cadastrada."
  );
}

export default function Home() {
  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "https://localhost:3001";

  const [times, setTimes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("Todos");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [favoritos, setFavoritos] = useState([]);
  const [salvandoFavorito, setSalvandoFavorito] = useState(null);

  const [user, setUser] = useState(null);
  const [tela, setTela] = useState("inicio");
  const [timeSelecionado, setTimeSelecionado] = useState(null);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [processando, setProcessando] = useState(false);

  // Recupera a sessão salva
  useEffect(() => {
    const usuarioSalvo = localStorage.getItem("user");

    if (usuarioSalvo) {
      try {
        setUser(JSON.parse(usuarioSalvo));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  // Busca os times
  useEffect(() => {
    async function buscarTimes() {
      try {
        const response = await fetch(`${API_URL}/teams`);

        if (!response.ok) {
          throw new Error("Não foi possível carregar os times.");
        }

        const data = await response.json();

        setTimes(
          Array.isArray(data) ? data : data.teams || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    buscarTimes();
  }, []);

  // Busca os favoritos do usuário
  useEffect(() => {
    async function buscarFavoritos() {
      if (!user?.id_users) return;

      try {
        const response = await fetch(
          `${API_URL}/favorites/${user.id_users}`
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar favoritos.");
        }

        const data = await response.json();

        const lista = Array.isArray(data)
          ? data
          : data.favorites || data.favoritos || [];

        setFavoritos(lista.map((item) => item.id_team));
      } catch (err) {
        console.error(err);
      }
    }

    buscarFavoritos();
  }, [user]);

  // Cadastro
  async function cadastrar(event) {
    event.preventDefault();
    setMensagem("");

    if (password.length < 6) {
      setMensagem("A senha precisa ter pelo menos 6 caracteres.");
      return;
    }

    setProcessando(true);

    try {
      const response = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nome,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erro ao criar conta.");
      }

      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
      setTela("inicio");

      setNome("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setMensagem(err.message);
    } finally {
      setProcessando(false);
    }
  }

  // Login
  async function entrar(event) {
    event.preventDefault();
    setMensagem("");
    setProcessando(true);

    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Erro ao entrar.");
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      setTela("inicio");

      setEmail("");
      setPassword("");
    } catch (err) {
      setMensagem(err.message);
    } finally {
      setProcessando(false);
    }
  }

  // Sair da conta
  function sair() {
    localStorage.removeItem("user");
    setUser(null);
    setFavoritos([]);
    setTimeSelecionado(null);
    setTela("inicio");
  }

  // Adicionar ou remover favorito
  async function favoritarTime(idTime) {
    if (!user) {
      setMensagem("Entre na sua conta para favoritar times.");
      setTela("login");
      return;
    }

    if (salvandoFavorito === idTime) return;

    const estaFavoritado = favoritos.includes(idTime);

    try {
      setSalvandoFavorito(idTime);

      const response = await fetch(
        estaFavoritado
          ? `${API_URL}/favorites/${user.id_users}/${idTime}`
          : `${API_URL}/favorites`,
        {
          method: estaFavoritado ? "DELETE" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          ...(estaFavoritado
            ? {}
            : {
                body: JSON.stringify({
                  id_user: user.id_users,
                  id_team: idTime,
                }),
              }),
        }
      );

      if (!response.ok) {
        const erro = await response.text();

        throw new Error(
          erro || "Não foi possível atualizar os favoritos."
        );
      }

      setFavoritos((anteriores) =>
        estaFavoritado
          ? anteriores.filter((id) => id !== idTime)
          : [...anteriores, idTime]
      );
    } catch (err) {
      console.error(err);
      alert(err.message || "Erro ao atualizar favorito.");
    } finally {
      setSalvandoFavorito(null);
    }
  }

  // Abre os detalhes de um time
  function abrirDetalhes(time) {
    setTimeSelecionado(time);
    setTela("detalhes");
  }

  // Estados disponíveis
  const estados = [
    ...new Set(times.map((time) => time.state).filter(Boolean)),
  ].sort();

  // Filtra os times da coleção
  const timesFiltrados = times.filter((time) => {
    const nomeTime = time.name?.toLowerCase() || "";
    const pesquisa = search.toLowerCase();

    const correspondeBusca = nomeTime.includes(pesquisa);

    const correspondeEstado =
      selectedState === "Todos" ||
      time.state === selectedState;

    return correspondeBusca && correspondeEstado;
  });

  // Filtra os times favoritos
  const timesFavoritos = times.filter((time) =>
    favoritos.includes(time.id_team)
  );

  // Componente visual dos cards
  function CardTime({ time, index, favorito = false }) {
    const estaFavoritado = favoritos.includes(time.id_team);

    return (
      <article
        className="team-card"
        key={time.id_team}
        onClick={
          favorito
            ? () => abrirDetalhes(time)
            : undefined
        }
        style={{
          "--team-color": "#a3e635",
          cursor: favorito ? "pointer" : "default",
          transition: "transform 0.2s ease",
        }}
        onKeyDown={
          favorito
            ? (event) => {
                if (event.key === "Enter") {
                  abrirDetalhes(time);
                }
              }
            : undefined
        }
        tabIndex={favorito ? 0 : undefined}
        role={favorito ? "button" : undefined}
        aria-label={
          favorito
            ? `Ver detalhes de ${time.name}`
            : undefined
        }
      >
        <div className="card-top">
          <span className="team-number">
            #{String(index + 1).padStart(3, "0")}
          </span>

          <span className="team-type">
            {time.state}
          </span>
        </div>

        <div className="team-art">
          <div className="team-orbit" />

          <img
            className="team-shield"
            src={obterEscudo(time)}
            alt={`Escudo do ${time.name}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = ESCUDO_GENERICO;
            }}
          />
        </div>

        <div className="card-info">
          <span className="card-label">
            {favorito
              ? "SEU CLUBE FAVORITO"
              : "CLUBE REGISTRADO"}
          </span>

          <h3>{time.name}</h3>

          <p>Fundado em {time.year_foundation}</p>

          <div className="team-location">
            <span>⌖</span>
            {time.city} - {time.state}
          </div>
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            favoritarTime(time.id_team);
          }}
          disabled={
            salvandoFavorito === time.id_team ||
            (!favorito && estaFavoritado)
          }
          style={{
            width: "100%",
            marginTop: "18px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #a3e635",
            background: estaFavoritado
              ? "#a3e635"
              : "transparent",
            color: estaFavoritado
              ? "#07110b"
              : "#a3e635",
            cursor:
              salvandoFavorito === time.id_team
                ? "wait"
                : "pointer",
            fontWeight: "600",
          }}
        >
          {salvandoFavorito === time.id_team
            ? "Aguarde..."
            : estaFavoritado
            ? favorito
              ? "★ Desfavoritar"
              : "★ Favoritado"
            : "☆ Favoritar"}
        </button>

        {favorito && (
          <div
            style={{
              textAlign: "center",
              marginTop: "12px",
              color: "#a3e635",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          >
            VER DETALHES DO CLUBE ↗
          </div>
        )}

        <div className="card-footer">
          <span>FUTDEX DATABASE</span>
          <span className="card-arrow">↗</span>
        </div>
      </article>
    );
  }

  // Telas de login e cadastro
  if (tela === "login" || tela === "cadastro") {
    const estaNoCadastro = tela === "cadastro";

    return (
      <main
        className="pokedex"
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "20px",
        }}
      >
        <form
          onSubmit={estaNoCadastro ? cadastrar : entrar}
          style={{
            width: "100%",
            maxWidth: "420px",
            display: "grid",
            gap: "18px",
            padding: "30px",
            borderRadius: "16px",
            background: "#101d16",
            border: "1px solid #a3e635",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h1 style={{ fontSize: "32px" }}>
              FUT<span style={{ color: "#a3e635" }}>DEX</span>
            </h1>

            <h2 style={{ marginTop: "15px" }}>
              {estaNoCadastro ? "Criar conta" : "Entrar na conta"}
            </h2>

            <p style={{ opacity: 0.7, marginTop: "8px" }}>
              {estaNoCadastro
                ? "Faça parte da comunidade FUTDEX."
                : "Entre para acessar seus favoritos."}
            </p>
          </div>

          {estaNoCadastro && (
            <input
              type="text"
              placeholder="Seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              style={estiloInput}
            />
          )}

          <input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={estiloInput}
          />

          <input
            type="password"
            placeholder="Sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
            style={estiloInput}
          />

          {mensagem && (
            <p style={{ color: "#ff7777", textAlign: "center" }}>
              {mensagem}
            </p>
          )}

          <button
            type="submit"
            disabled={processando}
            style={estiloBotao}
          >
            {processando
              ? "Aguarde..."
              : estaNoCadastro
              ? "Criar minha conta"
              : "Entrar"}
          </button>

          <p style={{ textAlign: "center" }}>
            {estaNoCadastro
              ? "Já possui uma conta? "
              : "Ainda não possui uma conta? "}

            <button
              type="button"
              onClick={() => {
                setMensagem("");
                setPassword("");
                setTela(estaNoCadastro ? "login" : "cadastro");
              }}
              style={{
                color: "#a3e635",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              {estaNoCadastro ? "Entrar" : "Cadastre-se"}
            </button>
          </p>

          <button
            type="button"
            onClick={() => {
              setMensagem("");
              setTela("inicio");
            }}
            style={{
              background: "transparent",
              border: "none",
              color: "#aaa",
              cursor: "pointer",
            }}
          >
            Voltar para a FUTDEX
          </button>
        </form>
      </main>
    );
  }

  // Página de detalhes do clube
  if (tela === "detalhes" && timeSelecionado) {
    const estaFavoritado = favoritos.includes(
      timeSelecionado.id_team
    );

    return (
      <main className="pokedex">
        <header className="topbar">
          <div className="brand">
            <div className="brand-ball">
              <span />
            </div>

            <div>
              <h1>
                FUT<span>DEX</span>
              </h1>
              <p>POKÉDEX DO FUTEBOL</p>
            </div>
          </div>

          <button
            onClick={() => setTela("favoritos")}
            style={estiloBotaoPequeno}
          >
            Voltar aos favoritos
          </button>
        </header>

        <section className="collection">
          <span className="eyebrow">
            ENCICLOPÉDIA FUTDEX
          </span>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "35px",
              flexWrap: "wrap",
              marginTop: "30px",
              padding: "30px",
              border: "1px solid #a3e635",
              borderRadius: "16px",
              background: "#101d16",
            }}
          >
            <img
              src={obterEscudo(timeSelecionado)}
              alt={`Escudo do ${timeSelecionado.name}`}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = ESCUDO_GENERICO;
              }}
              style={{
                width: "180px",
                height: "180px",
                objectFit: "contain",
              }}
            />

            <div style={{ flex: 1 }}>
              <span className="card-label">
                CLUBE DE FUTEBOL
              </span>

              <h1
                style={{
                  fontSize: "clamp(28px, 5vw, 48px)",
                  marginTop: "10px",
                }}
              >
                {timeSelecionado.name}
              </h1>

              <p style={{ marginTop: "12px" }}>
                {timeSelecionado.city} - {timeSelecionado.state}
              </p>

              <p style={{ marginTop: "8px" }}>
                Fundação: {timeSelecionado.year_foundation}
              </p>

              <button
                onClick={() =>
                  favoritarTime(timeSelecionado.id_team)
                }
                disabled={
                  salvandoFavorito === timeSelecionado.id_team
                }
                style={{
                  ...estiloBotao,
                  marginTop: "20px",
                }}
              >
                {salvandoFavorito === timeSelecionado.id_team
                  ? "Aguarde..."
                  : estaFavoritado
                  ? "★ Desfavoritar"
                  : "☆ Favoritar novamente"}
              </button>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
              marginTop: "30px",
            }}
          >
            <div style={estiloPainel}>
              <span className="eyebrow">HISTÓRIA</span>

              <h2 style={{ margin: "12px 0" }}>
                História do clube
              </h2>

              <p style={estiloTextoDetalhe}>
                {obterHistoriaClube(timeSelecionado)}
              </p>
            </div>

            <div style={estiloPainel}>
              <span className="eyebrow">SOBRE O CLUBE</span>

              <h2 style={{ margin: "12px 0" }}>
                Informações gerais
              </h2>

              <p style={estiloTextoDetalhe}>
                {timeSelecionado.description ||
                  "A descrição deste clube ainda não foi cadastrada."}
              </p>
            </div>
          </div>

          <button
            onClick={() => setTela("favoritos")}
            style={{
              ...estiloBotaoPequeno,
              marginTop: "30px",
            }}
          >
            Voltar para meus favoritos
          </button>
        </section>

        <footer className="footer">
          <span>FUTDEX © 2026</span>
          <span>DETALHES DO CLUBE</span>
        </footer>
      </main>
    );
  }

  // Página especial de favoritos
  if (tela === "favoritos") {
    return (
      <main className="pokedex">
        <header className="topbar">
          <div className="brand">
            <div className="brand-ball">
              <span />
            </div>

            <div>
              <h1>
                FUT<span>DEX</span>
              </h1>
              <p>POKÉDEX DO FUTEBOL</p>
            </div>
          </div>

          <button
            onClick={() => setTela("inicio")}
            style={estiloBotaoPequeno}
          >
            Voltar para coleção
          </button>
        </header>

        <section className="collection">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                SUA COLEÇÃO PESSOAL
              </span>

              <h2>Meus Favoritos ★</h2>

              <p style={{ opacity: 0.7, marginTop: "8px" }}>
                Clique em um clube para conhecer mais sobre ele.
              </p>
            </div>

            <div className="counter">
              <span>
                {timesFavoritos.length.toString().padStart(3, "0")}
              </span>
              <small>FAVORITOS</small>
            </div>
          </div>

          {loading ? (
            <div className="empty-state">
              <h3>Carregando times...</h3>
              <p>Conectando ao banco de dados.</p>
            </div>
          ) : error ? (
            <div className="empty-state">
              <h3>Erro ao carregar os times</h3>
              <p>{error}</p>
            </div>
          ) : timesFavoritos.length === 0 ? (
            <div className="empty-state">
              <h3>Nenhum favorito ainda</h3>

              <p>
                Volte para a coleção e escolha os times
                que deseja adicionar aos seus favoritos.
              </p>

              <button
                onClick={() => setTela("inicio")}
                style={{
                  ...estiloBotao,
                  marginTop: "20px",
                }}
              >
                Explorar times
              </button>
            </div>
          ) : (
            <div className="team-grid">
              {timesFavoritos.map((time, index) => (
                <CardTime
                  key={time.id_team}
                  time={time}
                  index={index}
                  favorito={true}
                />
              ))}
            </div>
          )}
        </section>

        <footer className="footer">
          <span>FUTDEX © 2026</span>
          <span>MINHA COLEÇÃO DE FAVORITOS</span>
        </footer>
      </main>
    );
  }

  // Página inicial
  return (
    <main className="pokedex">
      <header className="topbar">
        <div className="brand">
          <div className="brand-ball">
            <span />
          </div>

          <div>
            <h1>
              FUT<span>DEX</span>
            </h1>
            <p>POKÉDEX DO FUTEBOL</p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          {user ? (
            <>
              <span>Olá, {user.name}</span>

              <button
                onClick={() => setTela("favoritos")}
                style={estiloBotaoPequeno}
              >
                ★ Meus Favoritos ({favoritos.length})
              </button>

              <button
                onClick={sair}
                style={estiloBotaoPequeno}
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setMensagem("");
                  setTela("login");
                }}
                style={estiloBotaoPequeno}
              >
                Entrar
              </button>

              <button
                onClick={() => {
                  setMensagem("");
                  setTela("cadastro");
                }}
                style={estiloBotaoPequeno}
              >
                Criar conta
              </button>
            </>
          )}
        </div>
      </header>

      {mensagem && (
        <p
          style={{
            color: "#a3e635",
            textAlign: "center",
            padding: "12px",
          }}
        >
          {mensagem}
        </p>
      )}

      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">
            CENTRAL DE INFORMAÇÕES
          </span>

          <h2>
            Todos os times.
            <br />
            <span>Uma só coleção.</span>
          </h2>

          <p>
            Explore os clubes do futebol brasileiro,
            descubra suas histórias e monte sua coleção.
          </p>
        </div>

        <div className="pokedex-device">
          <div className="device-top">
            <span className="device-light" />
            <span className="device-light" />
            <span className="device-light" />
          </div>

          <div className="device-screen">
            <div className="screen-label">TEAM DATABASE</div>
            <div className="screen-ball">
              <div className="ball-center" />
            </div>
            <p>FUTEBOL BRASILEIRO</p>
            <strong>FUTDEX v1.0</strong>
          </div>

          <div className="device-bottom">
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <section className="collection">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SUA ENCICLOPÉDIA</span>
            <h2>Times cadastrados</h2>
          </div>

          <div className="counter">
            <span>
              {timesFiltrados.length.toString().padStart(3, "0")}
            </span>
            <small>REGISTROS</small>
          </div>
        </div>

        <div className="filters">
          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Buscar time..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={selectedState}
            onChange={(event) => setSelectedState(event.target.value)}
          >
            <option value="Todos">Todos os estados</option>

            {estados.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
        </div>

        {loading && (
          <div className="empty-state">
            <h3>Carregando times...</h3>
            <p>Conectando ao banco de dados.</p>
          </div>
        )}

        {error && (
          <div className="empty-state">
            <h3>Erro ao carregar os times</h3>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="team-grid">
              {timesFiltrados.map((time, index) => (
                <CardTime
                  key={time.id_team}
                  time={time}
                  index={index}
                />
              ))}
            </div>

            {timesFiltrados.length === 0 && (
              <div className="empty-state">
                <h3>Nenhum time encontrado</h3>
                <p>Tente buscar outro nome ou estado.</p>
              </div>
            )}
          </>
        )}
      </section>

      <footer className="footer">
        <span>FUTDEX © 2026</span>
        <span>PROJETO TCC · FUTEBOL BRASILEIRO</span>
      </footer>
    </main>
  );
}

const estiloInput = {
  width: "100%",
  padding: "14px",
  borderRadius: "8px",
  border: "1px solid #52634e",
  background: "#07110b",
  color: "#fff",
  outline: "none",
};

const estiloBotao = {
  padding: "14px",
  borderRadius: "8px",
  border: "none",
  background: "#a3e635",
  color: "#07110b",
  fontWeight: "bold",
  cursor: "pointer",
};

const estiloBotaoPequeno = {
  padding: "10px 16px",
  borderRadius: "8px",
  border: "1px solid #a3e635",
  background: "transparent",
  color: "#a3e635",
  cursor: "pointer",
};

const estiloPainel = {
  padding: "25px",
  borderRadius: "12px",
  background: "#101d16",
  border: "1px solid #52634e",
};

const estiloTextoDetalhe = {
  lineHeight: "1.8",
  opacity: 0.85,
  whiteSpace: "pre-line",
};
