// Banco de Dados Padrão (Carregado se o LocalStorage estiver vazio)
const defaultPlayers = [
    { id: 1, name: "Marcos Goleiro", number: 1, position: "goleiro" },
    { id: 2, name: "Cláudio", number: 12, position: "goleiro" },
    { id: 3, name: "Dinei", number: 3, position: "defesa" },
    { id: 4, name: "Adilson (Capitão)", number: 4, position: "defesa" },
    { id: 5, name: "Zinho", number: 2, position: "defesa" },
    { id: 6, name: "Chico", number: 6, position: "defesa" },
    { id: 7, name: "Mário", number: 5, position: "meio-campo" },
    { id: 8, name: "Valdir", number: 8, position: "meio-campo" },
    { id: 9, name: "Carlinhos", number: 10, position: "meio-campo" },
    { id: 10, name: "Tico", number: 7, position: "meio-campo" },
    { id: 11, name: "Osmar", number: 9, position: "ataque" },
    { id: 12, name: "Roberto", number: 11, position: "ataque" },
    { id: 13, name: "Neco", number: 18, position: "ataque" }
];

const defaultMatches = [
    {
        id: 1,
        opponent: "Granja Selecta F.C.",
        date: "16/08/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: true,
        homeScore: 4,
        awayScore: 1
    },
    {
        id: 2,
        opponent: "São João F.C. (Capela do Alto)",
        date: "23/08/2026",
        time: "08:00",
        location: "Estádio José Guilherme",
        isHome: false,
        played: true,
        homeScore: 2,
        awayScore: 0
    },
    {
        id: 3,
        opponent: "Inimigos do Fim F.C.",
        date: "30/08/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: true,
        homeScore: 2,
        awayScore: 0
    },
    {
        id: 4,
        opponent: "Gráfica FM Futebol Clube",
        date: "06/09/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 5,
        opponent: "Canela de Aço F.S.",
        date: "13/09/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 6,
        opponent: "Jardim Europa F.C.",
        date: "20/09/2026",
        time: "08:30",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 7,
        opponent: "Paranazinho (Sorocaba)",
        date: "27/09/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 8,
        opponent: "Vila São José F.C.",
        date: "04/10/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 9,
        opponent: "Irmãos Metralhas F.C.",
        date: "11/10/2026",
        time: "08:30",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 10,
        opponent: "Papaléguas City",
        date: "18/10/2026",
        time: "08:30",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 11,
        opponent: "Patrick's Só a Nata",
        date: "25/10/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 12,
        opponent: "Clube Atlético Barcelona",
        date: "01/11/2026",
        time: "08:00",
        location: "Campo do Barcelona (Sorocaba)",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 13,
        opponent: "Clube Atlético Paulistano",
        date: "08/11/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 14,
        opponent: "Real Madri Sorocabano",
        date: "15/11/2026",
        time: "08:30",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 15,
        opponent: "Futmax FFCA",
        date: "22/11/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 16,
        opponent: "BM F.C.",
        date: "29/11/2026",
        time: "08:30",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 17,
        opponent: "Atlético Extra F.C.",
        date: "06/12/2026",
        time: "08:00",
        location: "Campo do Atlético Extra (Fora)",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 18,
        opponent: "Os Papudinhos F.C.",
        date: "13/12/2026",
        time: "08:30",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 19,
        opponent: "Beira Rio F.C.",
        date: "20/12/2026",
        time: "08:00",
        location: "Campo do Beira Rio",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 20,
        opponent: "E.C. Dragões do Eden",
        date: "27/12/2026",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 28,
        opponent: "União F.C. Mineirão",
        date: "17/01/2027",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 21,
        opponent: "Atlético Extra F.C.",
        date: "24/01/2027",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 22,
        opponent: "Unidos F.C.",
        date: "31/01/2027",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 23,
        opponent: "Esporte Clube Saboó",
        date: "07/02/2027",
        time: "08:00",
        location: "Campo do Saboó (São Roque)",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 24,
        opponent: "Clube Amigos do Villa Allegro",
        date: "14/02/2027",
        time: "08:00",
        location: "Campo do Villa Allegro (Sorocaba)",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 25,
        opponent: "Família Bem Bolado",
        date: "21/02/2027",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 26,
        opponent: "A.A. Ronda F.C.",
        date: "28/02/2027",
        time: "08:00",
        location: "Campo do Ronda F.C.",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 27,
        opponent: "Pantera Negra F.C.",
        date: "07/03/2027",
        time: "08:00",
        location: "Campo do Pantera Negra",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 29,
        opponent: "E.C. Resenha Boituva",
        date: "09/05/2027",
        time: "08:00",
        location: "Campo da Cerim (Nosso Campo)",
        isHome: true,
        played: false,
        homeScore: 0,
        awayScore: 0
    },
    {
        id: 30,
        opponent: "E.C. Resenha Boituva",
        date: "08/08/2027",
        time: "08:00",
        location: "Campo do E.C. Resenha (Boituva)",
        isHome: false,
        played: false,
        homeScore: 0,
        awayScore: 0
    }
];

// Inicialização do Estado
let deletedMatches = JSON.parse(localStorage.getItem('vet_dona_catarina_deleted_matches')) || [];
let players = JSON.parse(localStorage.getItem('vet_dona_catarina_players')) || defaultPlayers;
let rawMatches = JSON.parse(localStorage.getItem('vet_dona_catarina_matches')) || defaultMatches;
let matches = rawMatches.filter(m => {
    if (!m) return false;
    const sig = `${(m.opponent || '').toLowerCase().trim()}_${m.date || ''}`;
    const oppSig = (m.opponent || '').toLowerCase().trim();
    return !deletedMatches.includes(sig) && !deletedMatches.includes(oppSig);
});
let isAdminAuthenticated = sessionStorage.getItem('vet_dona_catarina_admin') === 'true';
let editingPlayerId = null;
let editingMatchId = null; // Variável de controle para edição de partidas
let coachName = localStorage.getItem('vet_dona_catarina_coach') || "A definir";
let currentPlayerPhotoBase64 = "";
let currentCoachPhotoBase64 = "";

// Helper para obter dados formatados da Comissão Técnica (retrocompatível com strings simples)
function getCoachData() {
    let data = { name: "A definir", photo: "" };
    try {
        const parsed = JSON.parse(coachName);
        if (parsed && typeof parsed === 'object' && parsed.name) {
            data = parsed;
        } else {
            data.name = coachName;
        }
    } catch (e) {
        data.name = coachName;
    }
    return data;
}

// Assegura que confrontos obrigatórios da agenda estejam presentes
function ensureRequiredMatches(syncToCloud = true) {
    let changed = false;

    // Remove do array de excluídos caso tenha entrado por engano
    deletedMatches = deletedMatches.filter(s => !s.includes('extra') && !s.includes('papaleguas') && !s.includes('papaléguas') && !s.includes('metralhas') && !s.includes('metralha') && !s.includes('irmaos') && !s.includes('irmãos') && !s.includes('real madri') && !s.includes('madri') && !s.includes('sorocabano') && !s.includes('paulistano') && !s.includes('bm f') && !s.includes('papudinho') && !s.includes('mineirao') && !s.includes('mineirão') && !s.includes('uniao') && !s.includes('união') && !s.includes('resenha') && !s.includes('boituva'));
    localStorage.setItem('vet_dona_catarina_deleted_matches', JSON.stringify(deletedMatches));

    // 0. Confronto 11/10/2026 às 08:30h - Em nosso campo contra Irmãos Metralhas F.C.
    const hasMetralhas = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('metralhas') || m.opponent.toLowerCase().includes('metralha') || m.opponent.toLowerCase().includes('irmãos') || m.opponent.toLowerCase().includes('irmaos')) && m.date === '11/10/2026');
    if (!hasMetralhas) {
        const idx11 = matches.findIndex(m => m.date === '11/10/2026');
        const metralhasMatch = {
            id: 9,
            opponent: "Irmãos Metralhas F.C.",
            date: "11/10/2026",
            time: "08:30",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx11 !== -1) {
            const oldMatch = matches[idx11];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('metralha') && !oldMatch.opponent.toLowerCase().includes('irmaos') && !oldMatch.opponent.toLowerCase().includes('irmãos')) {
                oldMatch.date = "07/02/2027";
                matches.push(oldMatch);
            }
            matches[idx11] = metralhasMatch;
        } else {
            matches.push(metralhasMatch);
        }
        changed = true;
    }

    // 1. Confronto 18/10/2026 às 08:30h - Em nosso campo contra Papaléguas City
    const hasPapaleguas = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('papaléguas') || m.opponent.toLowerCase().includes('papaleguas')) && m.date === '18/10/2026');
    if (!hasPapaleguas) {
        const idx18 = matches.findIndex(m => m.date === '18/10/2026');
        const papaleguasMatch = {
            id: 10,
            opponent: "Papaléguas City",
            date: "18/10/2026",
            time: "08:30",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx18 !== -1) {
            const oldMatch = matches[idx18];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('papaleguas') && !oldMatch.opponent.toLowerCase().includes('papaléguas')) {
                oldMatch.date = "31/01/2027";
                matches.push(oldMatch);
            }
            matches[idx18] = papaleguasMatch;
        } else {
            matches.push(papaleguasMatch);
        }
        changed = true;
    }

    // 1.2 Confronto 08/11/2026 às 08:00h - Em nosso campo contra Clube Atlético Paulistano
    const hasPaulistano = matches.some(m => m.opponent && m.opponent.toLowerCase().includes('paulistano') && m.date === '08/11/2026');
    if (!hasPaulistano) {
        const idx08 = matches.findIndex(m => m.date === '08/11/2026');
        const paulistanoMatch = {
            id: 13,
            opponent: "Clube Atlético Paulistano",
            date: "08/11/2026",
            time: "08:00",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx08 !== -1) {
            const oldMatch = matches[idx08];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('paulistano')) {
                oldMatch.date = "21/02/2027";
                matches.push(oldMatch);
            }
            matches[idx08] = paulistanoMatch;
        } else {
            matches.push(paulistanoMatch);
        }
        changed = true;
    }

    // 1.5 Confronto 15/11/2026 às 08:30h - Em nosso campo contra Real Madri Sorocabano
    const hasRealMadri = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('real madri') || m.opponent.toLowerCase().includes('madri')) && m.date === '15/11/2026');
    if (!hasRealMadri) {
        const idx15 = matches.findIndex(m => m.date === '15/11/2026');
        const realMadriMatch = {
            id: 14,
            opponent: "Real Madri Sorocabano",
            date: "15/11/2026",
            time: "08:30",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx15 !== -1) {
            const oldMatch = matches[idx15];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('real madri') && !oldMatch.opponent.toLowerCase().includes('madri')) {
                oldMatch.date = "14/02/2027";
                matches.push(oldMatch);
            }
            matches[idx15] = realMadriMatch;
        } else {
            matches.push(realMadriMatch);
        }
        changed = true;
    }

    // 1.8 Confronto 29/11/2026 às 08:30h - Em nosso campo contra BM F.C.
    const hasBmFc = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('bm f') || m.opponent.toLowerCase() === 'bm') && m.date === '29/11/2026');
    if (!hasBmFc) {
        const idx29 = matches.findIndex(m => m.date === '29/11/2026');
        const bmMatch = {
            id: 16,
            opponent: "BM F.C.",
            date: "29/11/2026",
            time: "08:30",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx29 !== -1) {
            const oldMatch = matches[idx29];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('bm f') && oldMatch.opponent.toLowerCase() !== 'bm') {
                oldMatch.date = "28/02/2027";
                matches.push(oldMatch);
            }
            matches[idx29] = bmMatch;
        } else {
            matches.push(bmMatch);
        }
        changed = true;
    }

    // 2. Confronto 06/12/2026 - Fora de casa contra Atlético Extra F.C.
    const hasExtraDec = matches.some(m => m.opponent && m.opponent.toLowerCase().includes('extra') && m.date === '06/12/2026');
    if (!hasExtraDec) {
        const idx06 = matches.findIndex(m => m.date === '06/12/2026');
        const extraMatchDec = {
            id: 17,
            opponent: "Atlético Extra F.C.",
            date: "06/12/2026",
            time: "08:00",
            location: "Campo do Atlético Extra (Fora)",
            isHome: false,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx06 !== -1) {
            const oldMatch = matches[idx06];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('extra')) {
                oldMatch.date = "27/12/2026";
                matches.push(oldMatch);
            }
            matches[idx06] = extraMatchDec;
        } else {
            matches.push(extraMatchDec);
        }
        changed = true;
    }

    // 2.2 Confronto 13/12/2026 às 08:30h - Em nosso campo contra Os Papudinhos F.C.
    const hasPapudinhos = matches.some(m => m.opponent && m.opponent.toLowerCase().includes('papudinho') && m.date === '13/12/2026');
    if (!hasPapudinhos) {
        const idx13 = matches.findIndex(m => m.date === '13/12/2026');
        const papudinhosMatch = {
            id: 18,
            opponent: "Os Papudinhos F.C.",
            date: "13/12/2026",
            time: "08:30",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx13 !== -1) {
            const oldMatch = matches[idx13];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('papudinho')) {
                oldMatch.date = "07/03/2027";
                matches.push(oldMatch);
            }
            matches[idx13] = papudinhosMatch;
        } else {
            matches.push(papudinhosMatch);
        }
        changed = true;
    }

    // 2.5 Confronto 17/01/2027 às 08:00h - Em nosso campo contra União F.C. Mineirão
    const hasMineirao = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('mineirão') || m.opponent.toLowerCase().includes('mineirao') || m.opponent.toLowerCase().includes('união') || m.opponent.toLowerCase().includes('uniao')) && m.date === '17/01/2027');
    if (!hasMineirao) {
        const idx17 = matches.findIndex(m => m.date === '17/01/2027');
        const mineiraoMatch = {
            id: 28,
            opponent: "União F.C. Mineirão",
            date: "17/01/2027",
            time: "08:00",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx17 !== -1) {
            const oldMatch = matches[idx17];
            if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('mineir') && !oldMatch.opponent.toLowerCase().includes('uni')) {
                oldMatch.date = "14/03/2027";
                matches.push(oldMatch);
            }
            matches[idx17] = mineiraoMatch;
        } else {
            matches.push(mineiraoMatch);
        }
        changed = true;
    }

    // 2. Confronto 24/01/2027 - Em nosso campo contra Atlético Extra F.C.
    const hasExtraJan = matches.some(m => m.opponent && m.opponent.toLowerCase().includes('extra') && m.date === '24/01/2027');
    if (!hasExtraJan) {
        const idx24 = matches.findIndex(m => m.date === '24/01/2027');
        const extraMatchJan = {
            id: 21,
            opponent: "Atlético Extra F.C.",
            date: "24/01/2027",
            time: "08:00",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx24 !== -1) {
            matches[idx24] = extraMatchJan;
        } else {
            matches.push(extraMatchJan);
        }
        changed = true;
    }

    // 3. Confronto 09/05/2027 - Em nosso campo contra E.C. Resenha Boituva
    const hasResenhaMay = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('resenha') || m.opponent.toLowerCase().includes('boituva')) && m.date === '09/05/2027');
    if (!hasResenhaMay) {
        const idx0905 = matches.findIndex(m => m.date === '09/05/2027');
        const resenhaMayMatch = {
            id: 29,
            opponent: "E.C. Resenha Boituva",
            date: "09/05/2027",
            time: "08:00",
            location: "Campo da Cerim (Nosso Campo)",
            isHome: true,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx0905 !== -1) {
            matches[idx0905] = resenhaMayMatch;
        } else {
            matches.push(resenhaMayMatch);
        }
        changed = true;
    }

    // 4. Confronto 08/08/2027 - Fora de casa contra E.C. Resenha Boituva
    const hasResenhaAug = matches.some(m => m.opponent && (m.opponent.toLowerCase().includes('resenha') || m.opponent.toLowerCase().includes('boituva')) && m.date === '08/08/2027');
    if (!hasResenhaAug) {
        const idx0808 = matches.findIndex(m => m.date === '08/08/2027');
        const resenhaAugMatch = {
            id: 30,
            opponent: "E.C. Resenha Boituva",
            date: "08/08/2027",
            time: "08:00",
            location: "Campo do E.C. Resenha (Boituva)",
            isHome: false,
            played: false,
            homeScore: 0,
            awayScore: 0
        };
        if (idx0808 !== -1) {
            matches[idx0808] = resenhaAugMatch;
        } else {
            matches.push(resenhaAugMatch);
        }
        changed = true;
    }

    if (changed) {
        if (syncToCloud) {
            saveMatches();
        } else {
            localStorage.setItem('vet_dona_catarina_matches', JSON.stringify(matches));
        }
    }
}

// ==========================================================================
// CONFIGURAÇÃO DO FIREBASE (NUVEM) E CONTROLE DE VERSÃO
// ==========================================================================
const APP_VERSION = "43";

const firebaseConfig = {
    apiKey: "AIzaSyDogILsqobZ2vdtKBEB5N05RvXrd-fZFso",
    authDomain: "veteranos-dona-catarina.firebaseapp.com",
    databaseURL: "https://veteranos-dona-catarina-default-rtdb.firebaseio.com",
    projectId: "veteranos-dona-catarina",
    storageBucket: "veteranos-dona-catarina.firebasestorage.app",
    messagingSenderId: "334749241707",
    appId: "1:334749241707:web:b9b9a05d86a4a4ae69fc2e",
    measurementId: "G-1VQJD0WRMS"
};

// Inicializar Firebase ANTES de qualquer operação que possa acessar db/useFirebase
let db = null;
let useFirebase = false;

if (typeof firebase !== 'undefined' && firebaseConfig && firebaseConfig.databaseURL) {
    try {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();
        useFirebase = true;
        console.log("Firebase conectado e pronto para sincronizar em nuvem!");
    } catch (e) {
        console.error("Erro ao inicializar o Firebase:", e);
    }
}

// Migração de dados legados do LocalStorage (garante compatibilidade)
let needsSave = false;
matches = matches.map(match => {
    if (match.played === undefined) {
        needsSave = true;
        // Jogo 1 vira "Jogado" (Granja Selecta) e os demais continuam "Agendados"
        match.played = (match.id === 1 || match.opponent.toLowerCase().includes("granja selecta"));
        if (match.played) {
            match.opponent = "Granja Selecta F.C.";
            match.homeScore = 3;
            match.awayScore = 2;
        } else {
            match.homeScore = 0;
            match.awayScore = 0;
        }
    }
    return match;
});
if (needsSave) {
    localStorage.setItem('vet_dona_catarina_matches', JSON.stringify(matches));
}
// Apenas atualiza o cache local na inicialização (sincronização na nuvem ocorre após leitura do Firebase)
ensureRequiredMatches(false);

// Verifica se há uma versão mais nova publicada no GitHub Pages e recarrega automaticamente uma única vez (sem precisar de F5)
function checkForAppUpdate() {
    if (window.location.protocol === 'file:') return;
    fetch(`version.json?nocache=${Date.now()}`, { cache: 'no-store' })
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
            if (data && data.version && String(data.version) !== String(APP_VERSION)) {
                const reloadKey = 'vet_dona_catarina_reloaded_version';
                if (sessionStorage.getItem(reloadKey) !== String(data.version)) {
                    sessionStorage.setItem(reloadKey, String(data.version));
                    const url = new URL(window.location.href);
                    url.searchParams.set('v', String(data.version));
                    window.location.replace(url.toString());
                }
            }
        })
        .catch(() => {});
}

// Redimensiona e comprime uma foto usando Canvas para converter em Base64 leve (JPEG, qualidade 0.7, 150x150px)
function compressAndResizePhoto(file, callback) {
    if (!file) {
        callback("");
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const max_size = 150;
            let width = img.width;
            let height = img.height;

            // Cortar quadrado perfeito no centro
            const size = Math.min(width, height);
            canvas.width = max_size;
            canvas.height = max_size;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(
                img,
                (width - size) / 2,
                (height - size) / 2,
                size,
                size,
                0,
                0,
                max_size,
                max_size
            );

            // Converter para JPEG compactado a 70% (fica entre 5 KB e 15 KB)
            const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
            callback(dataUrl);
        };
        img.onerror = function() {
            callback("");
        };
        img.src = e.target.result;
    };
    reader.onerror = function() {
        callback("");
    };
    reader.readAsDataURL(file);
}

// Salvar dados no LocalStorage e no Firebase
function savePlayers() {
    localStorage.setItem('vet_dona_catarina_players', JSON.stringify(players));
    if (useFirebase && db) {
        db.ref('players').set(players);
    }
}

function saveMatches() {
    localStorage.setItem('vet_dona_catarina_matches', JSON.stringify(matches));
    if (useFirebase && db) {
        db.ref('matches').set(matches);
    }
}

// Renderiza todas as visões dependentes de partidas de uma vez
function renderAllMatchViews() {
    renderMatches();
    renderCalendar2027();
    renderHistory();
    renderScoreboard();
    renderAdminMatchesTable();
}

// Aplica lista de partidas recebida da nuvem (Firebase SDK ou REST), salva no cache local e atualiza a tela
function applyCloudMatches(val, allowCloudWrite = true) {
    if (val) {
        const rawList = Array.isArray(val) ? val.filter(Boolean) : Object.values(val).filter(Boolean);
        matches = rawList.filter(m => {
            if (!m) return false;
            const sig = `${(m.opponent || '').toLowerCase().trim()}_${m.date || ''}`;
            const oppSig = (m.opponent || '').toLowerCase().trim();
            return !deletedMatches.includes(sig) && !deletedMatches.includes(oppSig);
        });

        // Assegura que o confronto contra Jardim Europa F.C. esteja em 20/09/2026 às 08:30h
        const hasJardim = matches.some(m => m.opponent && m.opponent.toLowerCase().includes('jardim europa') && m.date === '20/09/2026');
        if (!hasJardim) {
            const idx20 = matches.findIndex(m => m.date === '20/09/2026');
            const jardimMatch = {
                id: 6,
                opponent: "Jardim Europa F.C.",
                date: "20/09/2026",
                time: "08:30",
                location: "Campo da Cerim (Nosso Campo)",
                isHome: true,
                played: false,
                homeScore: 0,
                awayScore: 0
            };
            if (idx20 !== -1) {
                const oldMatch = matches[idx20];
                if (oldMatch.opponent && !oldMatch.opponent.toLowerCase().includes('jardim europa')) {
                    oldMatch.date = "20/12/2026";
                    matches.push(oldMatch);
                }
                matches[idx20] = jardimMatch;
            } else {
                matches.push(jardimMatch);
            }
            if (allowCloudWrite) saveMatches();
        }
    } else {
        matches = defaultMatches.filter(m => {
            const sig = `${(m.opponent || '').toLowerCase().trim()}_${m.date || ''}`;
            const oppSig = (m.opponent || '').toLowerCase().trim();
            return !deletedMatches.includes(sig) && !deletedMatches.includes(oppSig);
        });
        if (allowCloudWrite && useFirebase && db) {
            db.ref('matches').set(matches);
        }
    }

    ensureRequiredMatches(allowCloudWrite);
    localStorage.setItem('vet_dona_catarina_matches', JSON.stringify(matches));
    renderAllMatchViews();
}

// Busca direta via HTTPS (sem cache) no Firebase para atualização imediata ao abrir o link ou voltar à aba
function fetchFreshFirebaseSnapshot() {
    if (!firebaseConfig || !firebaseConfig.databaseURL) return;
    fetch(`${firebaseConfig.databaseURL}/.json?nocache=${Date.now()}`, { cache: 'no-store' })
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
            if (!data || typeof data !== 'object') return;
            if (Array.isArray(data.deleted_matches)) {
                deletedMatches = data.deleted_matches;
                localStorage.setItem('vet_dona_catarina_deleted_matches', JSON.stringify(deletedMatches));
            }
            if (data.players) {
                players = Array.isArray(data.players) ? data.players.filter(Boolean) : Object.values(data.players).filter(Boolean);
                localStorage.setItem('vet_dona_catarina_players', JSON.stringify(players));
                renderSquad('todos');
                renderAdminPlayersTable();
            }
            if (data.coach) {
                coachName = typeof data.coach === 'string' ? data.coach : JSON.stringify(data.coach);
                localStorage.setItem('vet_dona_catarina_coach', coachName);
                renderSquad('todos');
            }
            if (data.matches) {
                applyCloudMatches(data.matches, useFirebase && Boolean(db));
            }
        })
        .catch(() => {});
}

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileMenu();
    initContactForm();
    initAdminForm();
    checkAdminAuthState();
    initMatchCarousel();
    initCalendar2027Controls();

    // Verifica versão publicada no servidor (atualiza automaticamente caso o navegador tenha servido HTML antigo em cache)
    checkForAppUpdate();

    // Renderiza imediatamente com os dados mais recentes em cache local (evita tela travada ou desatualizada)
    renderSquad('todos');
    renderAllMatchViews();

    // Dispara busca direta HTTPS sem cache para garantir dados 100% atualizados imediatamente ao abrir o link
    fetchFreshFirebaseSnapshot();

    if (useFirebase && db) {
        // Escutar elenco em tempo real
        db.ref('players').on('value', (snapshot) => {
            const val = snapshot.val();
            if (val) {
                players = Array.isArray(val) ? val.filter(Boolean) : Object.values(val).filter(Boolean);
                localStorage.setItem('vet_dona_catarina_players', JSON.stringify(players));
            } else {
                // Banco vazio, popular com dados padrão
                players = defaultPlayers;
                db.ref('players').set(defaultPlayers);
            }
            renderSquad('todos');
            renderAdminPlayersTable();
        });

        // Escutar partidas deletadas em tempo real
        db.ref('deleted_matches').on('value', (snapshot) => {
            const val = snapshot.val();
            if (val && Array.isArray(val)) {
                deletedMatches = val;
                localStorage.setItem('vet_dona_catarina_deleted_matches', JSON.stringify(deletedMatches));
            }
        });

        // Escutar partidas em tempo real
        db.ref('matches').on('value', (snapshot) => {
            applyCloudMatches(snapshot.val(), true);
        });

        // Escutar treinador em tempo real
        db.ref('coach').on('value', (snapshot) => {
            const val = snapshot.val();
            if (val) {
                coachName = typeof val === 'string' ? val : JSON.stringify(val);
                localStorage.setItem('vet_dona_catarina_coach', coachName);
            } else {
                coachName = "A definir";
                db.ref('coach').set("A definir");
            }
            renderSquad('todos');
            const coachInput = document.getElementById('coach-name-input');
            if (coachInput) {
                const coachData = getCoachData();
                coachInput.value = coachData.name === "A definir" ? "" : coachData.name;
                const coachPhotoPreview = document.getElementById('coach-photo-preview');
                if (coachData.photo && coachPhotoPreview) {
                    currentCoachPhotoBase64 = coachData.photo;
                    coachPhotoPreview.innerHTML = `<img src="${coachData.photo}" alt="Preview">`;
                }
            }
        });

        // Escutar contatos do WhatsApp em tempo real
        db.ref('contacts').on('value', (snapshot) => {
            const val = snapshot.val();
            // Contatos padrão como fallback se o nó estiver vazio no Firebase
            const defaultContacts = [
                { name: "Presidente - João", phone: "5511999999999" },
                { name: "Diretoria - Pedro", phone: "5511999999999" }
            ];
            const contactsList = val || defaultContacts;
            
            // 1. Atualiza o seletor (select) do formulário público de propostas de desafio
            const targetSelect = document.getElementById('contact-target-select');
            if (targetSelect) {
                targetSelect.innerHTML = '';
                contactsList.forEach((c) => {
                    if (c && c.name && c.phone) {
                        const opt = document.createElement('option');
                        opt.value = c.phone.replace(/[^0-9]/g, ''); // Limpa caracteres especiais
                        opt.textContent = `${c.name} (${c.phone})`;
                        targetSelect.appendChild(opt);
                    }
                });
            }
            
            // 2. Preenche os inputs do formulário do Admin para edição
            for (let i = 1; i <= 4; i++) {
                const nameInput = document.getElementById(`contact-name-${i}`);
                const phoneInput = document.getElementById(`contact-phone-${i}`);
                const contact = contactsList[i - 1];
                if (nameInput) nameInput.value = (contact && contact.name) ? contact.name : '';
                if (phoneInput) phoneInput.value = (contact && contact.phone) ? contact.phone : '';
            }
        });
    } else {
        // Fallback local caso Firebase não esteja configurado
        const defaultContacts = [
            { name: "Presidente - João", phone: "5511999999999" },
            { name: "Diretoria - Pedro", phone: "5511999999999" }
        ];
        const targetSelect = document.getElementById('contact-target-select');
        if (targetSelect) {
            targetSelect.innerHTML = '';
            defaultContacts.forEach((c) => {
                const opt = document.createElement('option');
                opt.value = c.phone.replace(/[^0-9]/g, '');
                opt.textContent = `${c.name} (${c.phone})`;
                targetSelect.appendChild(opt);
            });
        }
    }
});

// Atualiza automaticamente ao retornar do cache do navegador (bfcache) ou ao voltar para a aba
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        checkForAppUpdate();
        fetchFreshFirebaseSnapshot();
    }
});

document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        checkForAppUpdate();
        fetchFreshFirebaseSnapshot();
    }
});

/* ==========================================================================
   NAVEGAÇÃO E INTERFACE (TABS)
   ========================================================================== */

function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn, .footer-nav a[data-tab]');
    const tabContents = document.querySelectorAll('.tab-content');

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = btn.getAttribute('data-tab');
            
            // Fechar menu mobile se estiver aberto
            const nav = document.querySelector('nav');
            if (nav.classList.contains('show')) {
                nav.classList.remove('show');
            }

            // Ativar botões da barra de navegação correspondentes
            navButtons.forEach(b => {
                if (b.getAttribute('data-tab') === targetTab) {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });

            // Ativar aba correspondente
            tabContents.forEach(tab => {
                if (tab.id === targetTab) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            if (targetTab === 'compromissos') {
                setTimeout(updateMatchCarousel, 50);
            }

            // Rolar suavemente para o topo
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('show');
    });
}

/* ==========================================================================
   ELENCO DE JOGADORES (SQUAD)
   ========================================================================== */

function renderSquad(filter = 'todos') {
    const squadGrid = document.getElementById('squad-grid');
    if (!squadGrid) return;

    squadGrid.innerHTML = '';

    // Renderizar Treinador (Comissão Técnica) no topo se o filtro for 'todos'
    if (filter === 'todos') {
        const coachData = getCoachData();
        const coachCard = document.createElement('div');
        coachCard.className = 'player-card coach-card';
        coachCard.style.borderLeft = '4px solid var(--color-gold)';
        
        const photoHtml = coachData.photo 
            ? `<img src="${coachData.photo}" class="player-photo" alt="${coachData.name}">`
            : `<svg class="player-avatar-svg" viewBox="0 0 24 24" style="fill: var(--color-gold)">
                   <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
               </svg>`;
        
        coachCard.innerHTML = `
            <div class="player-number" style="color: rgba(241, 196, 15, 0.15)">📋</div>
            <div class="player-photo-container" style="border-color: var(--color-gold)">
                ${photoHtml}
            </div>
            <div class="player-info">
                <h3 class="player-name">${coachData.name}</h3>
                <span class="player-position" style="color: var(--color-gold)">Treinador</span>
                <div>
                    <span class="player-jersey-number" style="background: rgba(241, 196, 15, 0.1); color: var(--color-gold)">Comissão Técnica</span>
                </div>
            </div>
        `;
        squadGrid.appendChild(coachCard);
    }

    const filteredPlayers = filter === 'todos' 
        ? players 
        : players.filter(p => p.position === filter);

    if (filteredPlayers.length === 0) {
        if (filter !== 'todos') {
            squadGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #a0aec0;">
                    <p>Nenhum jogador cadastrado nesta posição.</p>
                </div>
            `;
        }
        return;
    }

    // Ordenar por número da camisa
    filteredPlayers.sort((a, b) => a.number - b.number);

    filteredPlayers.forEach(player => {
        const card = document.createElement('div');
        card.className = `player-card player-pos-${player.position}`;
        
        let positionLabel = '';
        switch(player.position) {
            case 'goleiro': positionLabel = 'Goleiro'; break;
            case 'defesa': positionLabel = 'Defensor'; break;
            case 'meio-campo': positionLabel = 'Meio-Campista'; break;
            case 'ataque': positionLabel = 'Atacante'; break;
        }

        const photoHtml = player.photo 
            ? `<img src="${player.photo}" class="player-photo" alt="${player.name}">`
            : `<svg class="player-avatar-svg" viewBox="0 0 24 24">
                   <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
               </svg>`;

        card.innerHTML = `
            <div class="player-number">${player.number}</div>
            <div class="player-photo-container">
                ${photoHtml}
            </div>
            <div class="player-info">
                <h3 class="player-name">${player.name}</h3>
                <span class="player-position">${positionLabel}</span>
                <div>
                    <span class="player-jersey-number">Nº ${player.number}</span>
                </div>
            </div>
        `;
        squadGrid.appendChild(card);
    });

    // Configurar filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        
        // Evitar duplicar listeners
        btn.onclick = () => renderSquad(btn.getAttribute('data-filter'));
    });
}

/* ==========================================================================
   LOCALIZAÇÃO DO CAMPO DA CERIM (GPS / MAPAS)
   ========================================================================== */
const FIELD_COORDS = '-23.425294,-47.235104';
const FIELD_MAPS_DIR_URL = `https://www.google.com/maps/dir/?api=1&destination=${FIELD_COORDS}`;
const FIELD_MAPS_SHARE_URL = `https://www.google.com/maps/search/?api=1&query=${FIELD_COORDS}`;
const FIELD_WAZE_URL = `https://waze.com/ul?ll=${FIELD_COORDS}&navigate=yes`;

function copyFieldLocation() {
    const shareText = `Localização do Campo da Cerim (E.C. Vet. Dona Catarina - Mairinque/SP): ${FIELD_MAPS_SHARE_URL}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText)
            .then(() => showToast('Localização copiada! Cole no WhatsApp para enviar ao adversário.'))
            .catch(() => fallbackCopyText(shareText));
    } else {
        fallbackCopyText(shareText);
    }
}

function fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
        document.execCommand('copy');
        showToast('Localização copiada! Cole no WhatsApp para enviar ao adversário.');
    } catch (e) {
        showToast('Não foi possível copiar automaticamente. Use o botão Google Maps.', true);
    }
    document.body.removeChild(ta);
}

/* ==========================================================================
   PRÓXIMOS COMPROMISSOS (JOGOS)
   ========================================================================== */

function renderMatches() {
    const matchesGrid = document.getElementById('matches-grid');
    if (!matchesGrid) return;

    matchesGrid.innerHTML = '';

    // Filtrar apenas jogos NÃO realizados e NÃO cancelados (jogos agendados futuros)
    const upcomingMatches = matches.filter(m => !m.played && m.status !== 'cancelado' && !m.cancelled);

    if (upcomingMatches.length === 0) {
        matchesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem; background: var(--color-neutral-card); border-radius: var(--border-radius-lg); border: 1px solid var(--color-glass-border)">
                <p style="color: #a0aec0;">Nenhum jogo agendado no momento. Solicite um amistoso no formulário abaixo!</p>
            </div>
        `;
        return;
    }

    // Ordenar jogos por data (mais antigos/próximos primeiro para compromissos)
    const sortedMatches = [...upcomingMatches].sort((a, b) => {
        const dateA = a.date.split('/').reverse().join('-');
        const dateB = b.date.split('/').reverse().join('-');
        return new Date(dateA) - new Date(dateB);
    });

    // Renderizar todos os confrontos futuros agendados
    sortedMatches.forEach(match => {
        const card = document.createElement('div');
        card.className = 'match-card';
        
        const badgeClass = match.isHome ? 'home' : 'away';
        const badgeLabel = match.isHome ? 'Casa' : 'Fora';

        // Definir se usamos logotipo ou iniciais para o adversário
        const opponentLogoSrc = getOpponentLogoUrl(match.opponent);
        let opponentLogoHtml = '';
        if (opponentLogoSrc) {
            opponentLogoHtml = `<img src="${opponentLogoSrc}" alt="${match.opponent}" class="match-team-logo">`;
        } else {
            opponentLogoHtml = `
                <div class="match-team-logo" style="display:flex;align-items:center;justify-content:center;font-weight:bold;color:var(--color-red-primary);font-size:1.5rem;font-family:var(--font-heading)">
                    ${match.opponent.substring(0,2).toUpperCase()}
                </div>
            `;
        }

        const gpsLinksHtml = match.isHome ? `
            <div class="match-card-gps-links">
                <a href="${FIELD_MAPS_DIR_URL}" target="_blank" rel="noopener noreferrer" class="match-gps-btn google" title="Abrir rota no Google Maps">
                    📍 Como Chegar (Maps)
                </a>
                <a href="${FIELD_WAZE_URL}" target="_blank" rel="noopener noreferrer" class="match-gps-btn waze" title="Abrir rota no Waze">
                    🚗 Waze
                </a>
            </div>
        ` : '';

        card.innerHTML = `
            <div class="match-header">
                <span>DOMINGO - CAMPEONATO/AMISTOSO</span>
                <span class="match-badge ${badgeClass}">${badgeLabel}</span>
            </div>
            <div class="match-teams">
                <div class="match-team">
                    <img src="img/brasao.jpg?v=2" alt="Dona Catarina Logo" class="match-team-logo" onerror="this.src='https://placehold.co/100x100/093b1f/ffffff?text=DC'">
                    <span class="match-team-name">Dona Catarina</span>
                </div>
                <div class="match-vs">VS</div>
                <div class="match-team">
                    ${opponentLogoHtml}
                    <span class="match-team-name">${match.opponent}</span>
                </div>
            </div>
            <div class="match-footer">
                <div class="match-detail-item">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span>${match.date} às ${match.time}</span>
                </div>
                <div class="match-detail-item">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${match.location}</span>
                </div>
                ${gpsLinksHtml}
            </div>
        `;
        matchesGrid.appendChild(card);
    });

    // Atualizar posição do carrossel mantendo 3 jogos na tela
    updateMatchCarousel();
}

let currentMatchCarouselIndex = 0;

function updateMatchCarousel() {
    const grid = document.getElementById('matches-grid');
    const prevBtn = document.getElementById('matches-prev-btn');
    const nextBtn = document.getElementById('matches-next-btn');
    if (!grid) return;

    const cards = grid.querySelectorAll('.match-card');
    const totalCards = cards.length;
    if (totalCards === 0) {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        grid.style.transform = 'translateX(0)';
        return;
    }

    let visibleCards = 3;
    if (window.innerWidth <= 680) {
        visibleCards = 1;
    } else if (window.innerWidth <= 992) {
        visibleCards = 2;
    }

    const maxIndex = Math.max(0, totalCards - visibleCards);

    if (currentMatchCarouselIndex > maxIndex) {
        currentMatchCarouselIndex = maxIndex;
    }
    if (currentMatchCarouselIndex < 0) {
        currentMatchCarouselIndex = 0;
    }

    if (totalCards <= visibleCards) {
        grid.style.transform = 'translateX(0)';
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        return;
    }

    if (prevBtn) {
        prevBtn.style.display = 'flex';
        prevBtn.disabled = (currentMatchCarouselIndex === 0);
    }
    if (nextBtn) {
        nextBtn.style.display = 'flex';
        nextBtn.disabled = (currentMatchCarouselIndex >= maxIndex);
    }

    const firstCard = cards[0];
    const cardWidth = firstCard.offsetWidth;
    if (cardWidth > 0) {
        const computedGap = parseFloat(window.getComputedStyle(grid).gap) || 24;
        const offset = currentMatchCarouselIndex * (cardWidth + computedGap);
        grid.style.transform = `translateX(-${offset}px)`;
    }
}

function initMatchCarousel() {
    const prevBtn = document.getElementById('matches-prev-btn');
    const nextBtn = document.getElementById('matches-next-btn');
    const viewport = document.getElementById('matches-carousel-viewport');

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentMatchCarouselIndex > 0) {
                currentMatchCarouselIndex--;
                updateMatchCarousel();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const grid = document.getElementById('matches-grid');
            if (!grid) return;
            const cards = grid.querySelectorAll('.match-card');
            let visibleCards = 3;
            if (window.innerWidth <= 680) visibleCards = 1;
            else if (window.innerWidth <= 992) visibleCards = 2;
            const maxIndex = Math.max(0, cards.length - visibleCards);

            if (currentMatchCarouselIndex < maxIndex) {
                currentMatchCarouselIndex++;
                updateMatchCarousel();
            }
        });
    }

    if (viewport) {
        let touchStartX = 0;
        let touchEndX = 0;
        viewport.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        viewport.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchEndX - touchStartX;
            if (Math.abs(diff) > 40) {
                if (diff < 0) {
                    if (nextBtn && !nextBtn.disabled) nextBtn.click();
                } else {
                    if (prevBtn && !prevBtn.disabled) prevBtn.click();
                }
            }
        }, { passive: true });

        if (window.ResizeObserver) {
            new ResizeObserver(() => {
                updateMatchCarousel();
            }).observe(viewport);
        }
    }

    window.addEventListener('resize', () => {
        updateMatchCarousel();
    });
}

function renderHistory() {
    const historyGrid = document.getElementById('history-grid');
    if (!historyGrid) return;

    historyGrid.innerHTML = '';

    // Filtrar jogos realizados ou cancelados (concluídos/finalizados)
    const historyMatches = matches.filter(m => m.played || m.status === 'cancelado' || m.cancelled);

    if (historyMatches.length === 0) {
        historyGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #a0aec0; background: var(--color-neutral-card); border-radius: var(--border-radius-sm); border: 1px solid var(--color-glass-border)">
                <p>Nenhum resultado registrado este ano.</p>
            </div>
        `;
        return;
    }

    // Ordenar jogos por data decrescente (mais recente primeiro)
    const sortedHistory = [...historyMatches].sort((a, b) => {
        const dateA = a.date.split('/').reverse().join('-');
        const dateB = b.date.split('/').reverse().join('-');
        return new Date(dateB) - new Date(dateA);
    });

    sortedHistory.forEach(match => {
        const isCancelled = match.status === 'cancelado' || match.cancelled;
        const row = document.createElement('div');
        row.className = `history-match-row ${isCancelled ? 'match-cancelled' : ''}`;

        // Definir se usamos logotipo ou iniciais para o adversário
        const opponentLogoSrc = getOpponentLogoUrl(match.opponent);
        let opponentLogoHtml = '';
        if (opponentLogoSrc) {
            opponentLogoHtml = `<img src="${opponentLogoSrc}" alt="${match.opponent}" class="history-logo-mini">`;
        } else {
            opponentLogoHtml = `
                <div class="history-logo-mini" style="display:flex;align-items:center;justify-content:center;font-weight:bold;color:var(--color-red-primary);font-size:0.75rem;font-family:var(--font-heading)">
                    ${match.opponent.substring(0,2).toUpperCase()}
                </div>
            `;
        }

        let scoreOrStatusHtml = '';
        if (isCancelled) {
            scoreOrStatusHtml = `
                <div class="history-score-capsule cancelled" title="Jogo Cancelado">
                    <span>CANCELADO</span>
                </div>
            `;
        } else {
            let homeClass = '';
            let awayClass = '';
            if (match.homeScore > match.awayScore) {
                homeClass = 'win';
            } else if (match.homeScore < match.awayScore) {
                awayClass = 'loss';
            }
            scoreOrStatusHtml = `
                <div class="history-score-capsule">
                    <span class="${homeClass}">${match.homeScore}</span>
                    <span>-</span>
                    <span class="${awayClass}">${match.awayScore}</span>
                </div>
            `;
        }

        let detailsHtml = match.location;
        if (isCancelled && match.cancelNote) {
            detailsHtml = `${match.location} <span class="history-cancel-badge">${match.cancelNote}</span>`;
        }

        row.innerHTML = `
            <div class="history-date">${match.date}</div>
            <div class="history-teams-display">
                <div class="history-team-side home">
                    <span class="history-name">Dona Catarina</span>
                    <img src="img/brasao.jpg?v=2" alt="Dona Catarina" class="history-logo-mini" onerror="this.src='https://placehold.co/50x50/093b1f/ffffff?text=DC'">
                </div>
                ${scoreOrStatusHtml}
                <div class="history-team-side away">
                    ${opponentLogoHtml}
                    <span class="history-name">${match.opponent}</span>
                </div>
            </div>
            <div class="history-details-text">${detailsHtml}</div>
        `;
        historyGrid.appendChild(row);
    });
}

/* ==========================================================================
   ALERTAS E CONFIRMAÇÕES CUSTOMIZADOS PADRÃO DO SISTEMA
   ========================================================================== */

// Exibe um modal de alerta customizado com o brasão do clube
function showCustomAlert(message, title = "Aviso") {
    return new Promise((resolve) => {
        const alertModal = document.getElementById('custom-alert-modal');
        const alertMessage = document.getElementById('custom-alert-message');
        const alertTitle = document.getElementById('custom-alert-title');
        const alertOkBtn = document.getElementById('btn-custom-alert-ok');
        
        if (alertModal && alertMessage && alertOkBtn) {
            if (alertTitle) alertTitle.textContent = title;
            alertMessage.textContent = message;
            alertModal.classList.add('active');
            
            const cleanup = () => {
                alertModal.classList.remove('active');
                alertOkBtn.removeEventListener('click', onOk);
                alertModal.removeEventListener('click', onBackdrop);
                document.removeEventListener('keydown', onKey);
                resolve();
            };

            const onOk = (e) => {
                e.stopPropagation();
                cleanup();
            };

            const onBackdrop = (e) => {
                if (e.target === alertModal) cleanup();
            };

            const onKey = (e) => {
                if (e.key === 'Escape' || e.key === 'Enter') cleanup();
            };
            
            alertOkBtn.addEventListener('click', onOk);
            alertModal.addEventListener('click', onBackdrop);
            document.addEventListener('keydown', onKey);
        } else {
            window.alert(message);
            resolve();
        }
    });
}

// Exibe um modal de confirmação customizado padrão do sistema com o brasão do clube
function showCustomConfirm(message, options = {}) {
    return new Promise((resolve) => {
        const modal = document.getElementById('custom-confirm-modal');
        const msgEl = document.getElementById('custom-confirm-message');
        const titleEl = document.getElementById('custom-confirm-title');
        const okBtn = document.getElementById('btn-custom-confirm-ok');
        const cancelBtn = document.getElementById('btn-custom-confirm-cancel');

        if (!modal || !msgEl || !okBtn || !cancelBtn) {
            resolve(window.confirm(message));
            return;
        }

        titleEl.textContent = options.title || "Confirmação";
        msgEl.textContent = message;
        okBtn.textContent = options.confirmText || "Confirmar";
        cancelBtn.textContent = options.cancelText || "Cancelar";

        if (options.isDanger !== false) {
            okBtn.className = "system-modal-btn system-modal-btn-confirm";
        } else {
            okBtn.className = "system-modal-btn system-modal-btn-primary";
        }

        modal.classList.add('active');

        function cleanup(result) {
            modal.classList.remove('active');
            okBtn.removeEventListener('click', onOk);
            cancelBtn.removeEventListener('click', onCancel);
            modal.removeEventListener('click', onBackdrop);
            document.removeEventListener('keydown', onKey);
            resolve(result);
        }

        function onOk(e) {
            e.stopPropagation();
            cleanup(true);
        }

        function onCancel(e) {
            e.stopPropagation();
            cleanup(false);
        }

        function onBackdrop(e) {
            if (e.target === modal) {
                cleanup(false);
            }
        }

        function onKey(e) {
            if (e.key === 'Escape') {
                cleanup(false);
            } else if (e.key === 'Enter') {
                cleanup(true);
            }
        }

        okBtn.addEventListener('click', onOk);
        cancelBtn.addEventListener('click', onCancel);
        modal.addEventListener('click', onBackdrop);
        document.addEventListener('keydown', onKey);
    });
}

/* ==========================================================================
   FORMULÁRIO DE CONTATO/AGENDAMENTO
   ========================================================================== */

function initContactForm() {
    const contactForm = document.getElementById('match-schedule-form');
    if (!contactForm) return;

    // Elemento do campo de data
    const dateInput = document.getElementById('contact-date');
    if (dateInput) {
        dateInput.addEventListener('change', () => {
            const val = dateInput.value;
            if (!val) return;

            // Converter a data do input (AAAA-MM-DD) para um objeto Date seguro
            const parts = val.split('-');
            const year = parseInt(parts[0]);
            const month = parseInt(parts[1]) - 1;
            const day = parseInt(parts[2]);
            
            // Usar meio-dia (12:00) para evitar problemas de fuso horário local
            const selectedDate = new Date(year, month, day, 12, 0, 0);

            // 1. Validar se é Domingo (getDay() === 0)
            if (selectedDate.getDay() !== 0) {
                showCustomAlert("A data selecionada não é um domingo! Por favor, escolha um domingo.");
                dateInput.value = '';
                return;
            }

            // 2. Validar se já existe confronto agendado para este dia
            const formattedDateStr = `${String(day).padStart(2, '0')}/${String(month + 1).padStart(2, '0')}/${year}`;
            const matchExists = matches.some(m => m.date === formattedDateStr);
            if (matchExists) {
                showCustomAlert(`Já existe um confronto agendado para o dia ${formattedDateStr}! Por favor, escolha outra data.`);
                dateInput.value = '';
                return;
            }
        });
    }

    // Controle dinâmico do mando da proposta (Nosso Campo vs Fora de Casa)
    const venueSelect = document.getElementById('contact-venue-select');
    const awayFieldsBox = document.getElementById('contact-away-fields');
    const awayFieldNameInput = document.getElementById('contact-away-field-name');
    const awayAddressInput = document.getElementById('contact-away-address');
    const awayLocationInput = document.getElementById('contact-away-location');

    function toggleAwayFields() {
        if (!venueSelect || !awayFieldsBox) return;
        const isAway = venueSelect.value === 'fora';
        awayFieldsBox.style.display = isAway ? 'block' : 'none';
        if (awayFieldNameInput) awayFieldNameInput.required = isAway;
        if (awayAddressInput) awayAddressInput.required = isAway;
    }

    if (venueSelect) {
        venueSelect.addEventListener('change', toggleAwayFields);
        toggleAwayFields();
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const teamName = document.getElementById('contact-team').value.trim();
        const repName = document.getElementById('contact-rep').value.trim();
        const repPhone = document.getElementById('contact-phone').value.trim();
        const matchDate = document.getElementById('contact-date').value;
        const matchTime = document.getElementById('contact-time').value;
        const uniformInput = document.getElementById('contact-uniform');
        const uniformColors = uniformInput ? uniformInput.value.trim() : '';
        const message = document.getElementById('contact-message').value.trim();
        const venueType = venueSelect ? venueSelect.value : 'nosso_campo';

        // Obtém o número de WhatsApp dinamicamente do select
        const select = document.getElementById('contact-target-select');
        const whatsappNumber = select && select.value ? select.value : "5511999999999"; 

        // Formata a data de AAAA-MM-DD para DD/MM/AAAA antes do envio
        const parts = matchDate.split('-');
        const formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;

        // Monta o bloco de local do jogo conforme a escolha (Nosso Campo ou Fora)
        let venueText = `🏟️ *Local da Proposta:* Campo da Cerim (Nosso Campo - Mairinque/SP)\n`;
        if (venueType === 'fora') {
            const awayFieldName = awayFieldNameInput ? awayFieldNameInput.value.trim() : '';
            const awayAddress = awayAddressInput ? awayAddressInput.value.trim() : '';
            const awayLocation = awayLocationInput ? awayLocationInput.value.trim() : '';

            venueText = `🏟️ *Local da Proposta:* Fora de Casa (Campo do Adversário)\n` +
                        `⚽ *Nome do Campo:* ${awayFieldName}\n` +
                        `📍 *Endereço:* ${awayAddress}\n`;
            if (awayLocation) {
                venueText += `🗺️ *Localização:* ${awayLocation}\n`;
            }
        }

        const uniformText = uniformColors ? `👕 *Cores do Uniforme:* ${uniformColors}\n` : '';

        let formattedText = `Olá! Sou o ${repName} do time *${teamName}*.\nGostaria de agendar um jogo amistoso com os *Veteranos do Dona Catarina*.\n\n` + 
                            `📅 *Data Sugerida:* ${formattedDate} (Domingo)\n` +
                            `⏰ *Horário:* ${matchTime}\n` +
                            venueText +
                            uniformText +
                            `📞 *Contato:* ${repPhone}`;

        if (message) {
            formattedText += `\n\n📝 *Recado:* ${message}`;
        }

        const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(formattedText)}`;

        // Mostrar Toast de Sucesso
        showToast("Encaminhando para o WhatsApp do time...");

        // Redirecionar para o WhatsApp
        setTimeout(() => {
            window.open(whatsappURL, '_blank');
            contactForm.reset();
            toggleAwayFields();
        }, 1500);
    });
}

/* ==========================================================================
   PAINEL ADMINISTRATIVO (ADMIN)
   ========================================================================== */

function checkAdminAuthState() {
    const loginSection = document.getElementById('admin-login-section');
    const dashboardSection = document.getElementById('admin-dashboard-section');

    if (!loginSection || !dashboardSection) return;

    if (isAdminAuthenticated) {
        loginSection.style.display = 'none';
        dashboardSection.style.display = 'grid';
        renderAdminPlayersTable();
        renderAdminMatchesTable();
    } else {
        loginSection.style.display = 'block';
        dashboardSection.style.display = 'none';
    }
}

function initAdminForm() {
    const loginForm = document.getElementById('admin-login-form');
    const addPlayerForm = document.getElementById('add-player-form');
    const logoutBtn = document.getElementById('admin-logout-btn');
    const exportBtn = document.getElementById('admin-export-btn');
    const importInput = document.getElementById('admin-import-file');

    // Login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const pin = document.getElementById('admin-pin').value;
            
            // Senha padrão simple: "catarina"
            if (pin.toLowerCase() === 'catarina') {
                isAdminAuthenticated = true;
                sessionStorage.setItem('vet_dona_catarina_admin', 'true');
                checkAdminAuthState();
                showToast("Acesso administrativo autorizado!");
                loginForm.reset();
            } else {
                showToast("Senha incorreta! Tente novamente.", true);
            }
        });
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            isAdminAuthenticated = false;
            sessionStorage.removeItem('vet_dona_catarina_admin');
            checkAdminAuthState();
            showToast("Sessão finalizada.");
        });
    }

    // Adicionar / Editar Jogador
    if (addPlayerForm) {
        addPlayerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('player-name-input').value;
            const number = parseInt(document.getElementById('player-number-input').value);
            const position = document.getElementById('player-position-select').value;

            // Verificar se número já existe (excluindo o próprio jogador que estamos editando)
            if (players.some(p => p.number === number && p.id !== editingPlayerId)) {
                showToast(`A camisa Nº ${number} já está em uso!`, true);
                return;
            }

            if (editingPlayerId) {
                // Modo Edição
                const playerIndex = players.findIndex(p => p.id === editingPlayerId);
                if (playerIndex !== -1) {
                    players[playerIndex].name = name;
                    players[playerIndex].number = number;
                    players[playerIndex].position = position;
                    players[playerIndex].photo = currentPlayerPhotoBase64;
                    showToast(`Dados de ${name} atualizados!`);
                }
            } else {
                // Modo Cadastro
                const newPlayer = {
                    id: Date.now(),
                    name,
                    number,
                    position,
                    photo: currentPlayerPhotoBase64
                };
                players.push(newPlayer);
                showToast(`Jogador ${name} cadastrado com sucesso!`);
            }

            savePlayers();
            renderSquad('todos');
            renderAdminPlayersTable();
            resetAdminForm();
        });
    }

    // Ouvintes para Inputs de Fotos
    const playerPhotoInput = document.getElementById('player-photo-input');
    const playerPhotoPreview = document.getElementById('player-photo-preview');
    if (playerPhotoInput && playerPhotoPreview) {
        playerPhotoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                compressAndResizePhoto(file, (base64) => {
                    currentPlayerPhotoBase64 = base64;
                    playerPhotoPreview.innerHTML = `<img src="${base64}" alt="Preview">`;
                });
            } else {
                currentPlayerPhotoBase64 = "";
                playerPhotoPreview.innerHTML = `<span>Sem foto selecionada</span>`;
            }
        });
    }

    const coachPhotoInput = document.getElementById('coach-photo-input');
    const coachPhotoPreview = document.getElementById('coach-photo-preview');
    if (coachPhotoInput && coachPhotoPreview) {
        coachPhotoInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                compressAndResizePhoto(file, (base64) => {
                    currentCoachPhotoBase64 = base64;
                    coachPhotoPreview.innerHTML = `<img src="${base64}" alt="Preview">`;
                });
            } else {
                currentCoachPhotoBase64 = "";
                coachPhotoPreview.innerHTML = `<span>Sem foto selecionada</span>`;
            }
        });
    }

    // Cancelar Edição
    const cancelBtn = document.getElementById('cancel-edit-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
            resetAdminForm();
            showToast("Edição cancelada.");
        });
    }

    // Exportar Dados
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(players, null, 2));
            const downloadAnchor = document.createElement('a');
            downloadAnchor.setAttribute("href", dataStr);
            downloadAnchor.setAttribute("download", "elenco_veteranos_dona_catarina.json");
            document.body.appendChild(downloadAnchor);
            downloadAnchor.click();
            downloadAnchor.remove();
            showToast("Dados do elenco exportados!");
        });
    }

    // Importar Dados
    if (importInput) {
        importInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(event) {
                try {
                    const importedPlayers = JSON.parse(event.target.result);
                    if (Array.isArray(importedPlayers) && importedPlayers.every(p => p.name && p.number && p.position)) {
                        players = importedPlayers;
                        savePlayers();
                        renderSquad('todos');
                        renderAdminPlayersTable();
                        showToast("Elenco importado com sucesso!");
                    } else {
                        showToast("Formato de arquivo inválido!", true);
                    }
                } catch (error) {
                    showToast("Erro ao ler o arquivo JSON!", true);
                }
            };
            reader.readAsText(file);
        });
    }

    // Treinador / Comissão Técnica
    const coachForm = document.getElementById('coach-form');
    if (coachForm) {
        const coachInput = document.getElementById('coach-name-input');
        if (coachInput) {
            const coachData = getCoachData();
            coachInput.value = coachData.name === "A definir" ? "" : coachData.name;
            if (coachData.photo && coachPhotoPreview) {
                currentCoachPhotoBase64 = coachData.photo;
                coachPhotoPreview.innerHTML = `<img src="${coachData.photo}" alt="Preview">`;
            }
        }

        coachForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newCoachName = document.getElementById('coach-name-input').value;
            const newCoach = {
                name: newCoachName || "A definir",
                photo: currentCoachPhotoBase64
            };
            coachName = JSON.stringify(newCoach);
            localStorage.setItem('vet_dona_catarina_coach', coachName);
            if (useFirebase && db) {
                db.ref('coach').set(coachName);
            } else {
                renderSquad('todos');
            }
            showToast("Comissão técnica atualizada!");
        });
    }

     // Toggle de exibição dos campos de placar ou cancelamento conforme o status
    const matchStatusSelect = document.getElementById('match-status-select');
    const matchScoreFields = document.getElementById('match-score-fields');
    const matchCancelFields = document.getElementById('match-cancel-fields');
    if (matchStatusSelect) {
        matchStatusSelect.addEventListener('change', () => {
            const val = matchStatusSelect.value;
            if (matchScoreFields) matchScoreFields.style.display = val === 'jogado' ? 'block' : 'none';
            if (matchCancelFields) matchCancelFields.style.display = val === 'cancelado' ? 'block' : 'none';
        });
    }

    // Adicionar / Editar Confronto
    const addMatchForm = document.getElementById('add-match-form');
    if (addMatchForm) {
        addMatchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const opponent = document.getElementById('match-opponent-input').value;
            const date = document.getElementById('match-date-input').value;
            const time = document.getElementById('match-time-input').value;
            const location = document.getElementById('match-location-input').value;
            const isHome = document.getElementById('match-mando-select').value === 'casa';
            const statusVal = document.getElementById('match-status-select').value;
            const isCancelled = statusVal === 'cancelado';
            const played = statusVal === 'jogado';
            const homeScore = played ? parseInt(document.getElementById('match-home-score').value) || 0 : 0;
            const awayScore = played ? parseInt(document.getElementById('match-away-score').value) || 0 : 0;
            const cancelNote = isCancelled ? (document.getElementById('match-cancel-note')?.value.trim() || '') : '';

            if (editingMatchId) {
                // Editar jogo existente
                const matchIndex = matches.findIndex(m => m.id === editingMatchId);
                if (matchIndex !== -1) {
                    matches[matchIndex].opponent = opponent;
                    matches[matchIndex].date = date;
                    matches[matchIndex].time = time;
                    matches[matchIndex].location = location;
                    matches[matchIndex].isHome = isHome;
                    matches[matchIndex].status = statusVal;
                    matches[matchIndex].played = played;
                    matches[matchIndex].cancelled = isCancelled;
                    matches[matchIndex].cancelNote = cancelNote;
                    matches[matchIndex].homeScore = homeScore;
                    matches[matchIndex].awayScore = awayScore;
                    showToast("Confronto atualizado com sucesso!");
                }
            } else {
                // Cadastrar novo jogo
                const newMatch = {
                    id: Date.now(),
                    opponent,
                    date,
                    time,
                    location,
                    isHome,
                    status: statusVal,
                    played,
                    cancelled: isCancelled,
                    cancelNote,
                    homeScore,
                    awayScore
                };
                matches.push(newMatch);
                showToast("Confronto agendado com sucesso!");
            }

            // Permite reagendar adversários que haviam sido excluídos anteriormente
            const addSig = `${(opponent || '').toLowerCase().trim()}_${date || ''}`;
            const addOppSig = (opponent || '').toLowerCase().trim();
            deletedMatches = deletedMatches.filter(s => s !== addSig && s !== addOppSig);
            localStorage.setItem('vet_dona_catarina_deleted_matches', JSON.stringify(deletedMatches));
            if (useFirebase && db) {
                db.ref('deleted_matches').set(deletedMatches);
            }

            saveMatches();
            renderMatches();
            renderCalendar2027();
            renderHistory();
            renderScoreboard();
            renderAdminMatchesTable();
            resetMatchForm();
        });
    }
    
    // Cancelar Edição do Confronto
    const cancelMatchBtn = document.getElementById('cancel-match-edit-btn');
    if (cancelMatchBtn) {
        cancelMatchBtn.addEventListener('click', () => {
            resetMatchForm();
            showToast("Edição do confronto cancelada.");
        });
    }

    // Salvar Contatos do WhatsApp no Firebase
    const contactsForm = document.getElementById('admin-contacts-form');
    if (contactsForm) {
        contactsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const updatedContacts = [];
            for (let i = 1; i <= 4; i++) {
                const nameVal = document.getElementById(`contact-name-${i}`).value.trim();
                const phoneVal = document.getElementById(`contact-phone-${i}`).value.trim();
                if (nameVal && phoneVal) {
                    updatedContacts.push({
                        name: nameVal,
                        phone: phoneVal.replace(/[^0-9]/g, '') // Remove parênteses, traços, espaços
                    });
                }
            }
            
            if (updatedContacts.length === 0) {
                showToast("Por favor, preencha pelo menos o Contato 1!", true);
                return;
            }
            
            if (useFirebase && db) {
                db.ref('contacts').set(updatedContacts)
                    .then(() => {
                        showToast("Contatos do WhatsApp atualizados com sucesso!");
                    })
                    .catch((err) => {
                        showToast("Erro ao salvar contatos no Firebase!", true);
                    });
            } else {
                showToast("Contatos salvos localmente! (Firebase inativo)");
            }
        });
    }
}

function renderScoreboard() {
    const homeScoreEl = document.getElementById('score-home');
    const awayScoreEl = document.getElementById('score-away');
    const awayNameEl = document.getElementById('score-away-name');
    const awayLogoEl = document.getElementById('score-away-logo');
    const dateEl = document.getElementById('scoreboard-date');
    const locationEl = document.getElementById('scoreboard-location');

    // Buscar o jogo realizado mais recente (não cancelado)
    const playedMatches = matches.filter(m => m.played && m.status !== 'cancelado' && !m.cancelled);
    
    if (playedMatches.length === 0) {
        // Se não houver jogos realizados, ocultar o placar da home
        const scoreboardPanel = document.getElementById('last-match-scoreboard');
        if (scoreboardPanel) scoreboardPanel.style.display = 'none';
        return;
    } else {
        const scoreboardPanel = document.getElementById('last-match-scoreboard');
        if (scoreboardPanel) scoreboardPanel.style.display = 'block';
    }

    // Ordenar por data decrescente (mais recente primeiro)
    const sortedPlayed = [...playedMatches].sort((a, b) => {
        const dateA = a.date.split('/').reverse().join('-');
        const dateB = b.date.split('/').reverse().join('-');
        return new Date(dateB) - new Date(dateA);
    });

    const lastPlayedMatch = sortedPlayed[0];

    if (homeScoreEl) homeScoreEl.textContent = lastPlayedMatch.homeScore;
    if (awayScoreEl) awayScoreEl.textContent = lastPlayedMatch.awayScore;
    if (awayNameEl) awayNameEl.textContent = lastPlayedMatch.opponent;
    if (dateEl) dateEl.textContent = lastPlayedMatch.date;
    if (locationEl) locationEl.textContent = lastPlayedMatch.location;

    // Ajustar logotipo do adversário dinamicamente
    if (awayLogoEl) {
        const opponentLogoSrc = getOpponentLogoUrl(lastPlayedMatch.opponent);
        if (opponentLogoSrc) {
            awayLogoEl.src = opponentLogoSrc;
        } else {
            // Gerar um placeholder com as iniciais do adversário novo
            awayLogoEl.src = `https://placehold.co/100x100/4a5568/ffffff?text=${encodeURIComponent(lastPlayedMatch.opponent.substring(0,2).toUpperCase())}`;
        }
    }
}

function renderAdminMatchesTable() {
    const tableBody = document.querySelector('#admin-matches-table tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    // Ordenar todos os jogos por data (mais recentes primeiro)
    const sorted = [...matches].sort((a, b) => {
        const dateA = a.date.split('/').reverse().join('-');
        const dateB = b.date.split('/').reverse().join('-');
        return new Date(dateB) - new Date(dateA);
    });

    sorted.forEach(match => {
        const row = document.createElement('tr');
        
        let statusLabel = '';
        let cardBtnLabel = 'Card';
        if (match.status === 'cancelado' || match.cancelled) {
            const noteSuffix = match.cancelNote ? ` (${match.cancelNote})` : '';
            statusLabel = `<span class="badge-status-cancelled">Cancelado${noteSuffix}</span>`;
        } else if (match.played) {
            statusLabel = `<span style="color: var(--color-green-light); font-weight: bold;">Jogado (${match.homeScore} x ${match.awayScore})</span>`;
            cardBtnLabel = 'Card Placar';
        } else {
            statusLabel = '<span style="color: #cbd5e0; background: rgba(255,255,255,0.05); padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.8rem;">Agendado</span>';
        }
        const mandoLabel = match.isHome ? 'Casa' : 'Fora';

        row.innerHTML = `
            <td>${match.date} às ${match.time}</td>
            <td><strong>${match.opponent}</strong></td>
            <td>${match.location} (${mandoLabel})</td>
            <td>${statusLabel}</td>
            <td>
                <button class="btn-secondary btn-edit-match" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; font-weight: 600; margin-right: 0.3rem;" data-id="${match.id}">Editar</button>
                <button class="btn-secondary btn-card-match" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; font-weight: 600; margin-right: 0.3rem; background: var(--color-gold-primary); color: #000; border-color: var(--color-gold-primary);" data-id="${match.id}">${cardBtnLabel}</button>
                <button class="btn-danger btn-delete-match" data-id="${match.id}">Remover</button>
            </td>
        `;

        // Evento de edição de jogo
        row.querySelector('.btn-edit-match').addEventListener('click', () => {
            startEditMatch(match.id);
        });

        // Evento de gerar card do jogo
        row.querySelector('.btn-card-match').addEventListener('click', () => {
            openCardGenerator(match);
        });

        // Evento de exclusão de jogo
        row.querySelector('.btn-delete-match').addEventListener('click', () => {
            deleteMatch(match.id, match.opponent);
        });

        tableBody.appendChild(row);
    });
}

function startEditMatch(id) {
    const match = matches.find(m => m.id === id);
    if (!match) return;

    editingMatchId = id;
    
    // Atualizar títulos e botões
    document.getElementById('admin-match-form-title').textContent = "Editar Confronto";
    document.getElementById('admin-match-form-title').style.color = "var(--color-gold)";
    document.getElementById('match-form-submit-btn').textContent = "Salvar Alterações";
    document.getElementById('cancel-match-edit-btn').style.display = "block";

    // Preencher campos
    document.getElementById('match-opponent-input').value = match.opponent;
    document.getElementById('match-date-input').value = match.date;
    document.getElementById('match-time-input').value = match.time;
    document.getElementById('match-location-input').value = match.location;
    document.getElementById('match-mando-select').value = match.isHome ? 'casa' : 'fora';
    
    let currentStatus = 'agendado';
    if (match.status === 'cancelado' || match.cancelled) {
        currentStatus = 'cancelado';
    } else if (match.played) {
        currentStatus = 'jogado';
    }
    document.getElementById('match-status-select').value = currentStatus;

    // Mostrar/ocultar campos de placar e cancelamento
    const matchScoreFields = document.getElementById('match-score-fields');
    const matchCancelFields = document.getElementById('match-cancel-fields');
    if (currentStatus === 'jogado') {
        if (matchScoreFields) matchScoreFields.style.display = 'block';
        if (matchCancelFields) matchCancelFields.style.display = 'none';
        document.getElementById('match-home-score').value = match.homeScore || 0;
        document.getElementById('match-away-score').value = match.awayScore || 0;
    } else if (currentStatus === 'cancelado') {
        if (matchScoreFields) matchScoreFields.style.display = 'none';
        if (matchCancelFields) matchCancelFields.style.display = 'block';
        const cancelInput = document.getElementById('match-cancel-note');
        if (cancelInput) cancelInput.value = match.cancelNote || '';
    } else {
        if (matchScoreFields) matchScoreFields.style.display = 'none';
        if (matchCancelFields) matchCancelFields.style.display = 'none';
        document.getElementById('match-home-score').value = 0;
        document.getElementById('match-away-score').value = 0;
        const cancelInput = document.getElementById('match-cancel-note');
        if (cancelInput) cancelInput.value = '';
    }

    // Rolagem suave até o formulário
    document.getElementById('admin-match-form-title').scrollIntoView({ behavior: 'smooth' });
}

function resetMatchForm() {
    editingMatchId = null;
    
    document.getElementById('admin-match-form-title').textContent = "Cadastrar Confronto";
    document.getElementById('admin-match-form-title').style.color = "var(--color-green-light)";
    document.getElementById('match-form-submit-btn').textContent = "Salvar Confronto";
    document.getElementById('cancel-match-edit-btn').style.display = "none";

    document.getElementById('add-match-form').reset();
    const matchScoreFields = document.getElementById('match-score-fields');
    if (matchScoreFields) matchScoreFields.style.display = 'none';
    const matchCancelFields = document.getElementById('match-cancel-fields');
    if (matchCancelFields) matchCancelFields.style.display = 'none';
}

async function deleteMatch(id, opponent) {
    const confirmed = await showCustomConfirm(
        `Tem certeza que deseja remover o confronto contra o "${opponent}"?`,
        {
            title: "Remover Confronto",
            confirmText: "Sim, Remover",
            cancelText: "Cancelar",
            isDanger: true
        }
    );
    if (confirmed) {
        if (editingMatchId === id) {
            resetMatchForm();
        }

        // Registrar nas partidas deletadas para evitar restaurações automáticas
        const matchToDelete = matches.find(m => String(m.id) === String(id)) || matches.find(m => m.opponent === opponent);
        if (matchToDelete) {
            const sig = `${(matchToDelete.opponent || '').toLowerCase().trim()}_${matchToDelete.date || ''}`;
            if (!deletedMatches.includes(sig)) {
                deletedMatches.push(sig);
            }
        }
        const oppSig = (opponent || '').toLowerCase().trim();
        if (!deletedMatches.includes(oppSig)) {
            deletedMatches.push(oppSig);
        }
        localStorage.setItem('vet_dona_catarina_deleted_matches', JSON.stringify(deletedMatches));
        if (useFirebase && db) {
            db.ref('deleted_matches').set(deletedMatches);
        }

        matches = matches.filter(m => {
            if (id !== undefined && id !== null && m.id !== undefined && m.id !== null) {
                return String(m.id) !== String(id);
            }
            return m.opponent !== opponent;
        });

        saveMatches();
        renderMatches();
        renderCalendar2027();
        renderHistory();
        renderScoreboard();
        renderAdminMatchesTable();
        showToast("Confronto removido!");
    }
}

function renderAdminPlayersTable() {
    const tableBody = document.querySelector('#admin-players-table tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    // Ordenar por número
    const sorted = [...players].sort((a, b) => a.number - b.number);

    sorted.forEach(player => {
        const row = document.createElement('tr');
        
        let positionLabel = '';
        switch(player.position) {
            case 'goleiro': positionLabel = 'Goleiro'; break;
            case 'defesa': positionLabel = 'Defensor'; break;
            case 'meio-campo': positionLabel = 'Meio-Campista'; break;
            case 'ataque': positionLabel = 'Atacante'; break;
        }

        const imgHtml = player.photo 
            ? `<img src="${player.photo}" class="admin-table-thumb" alt="${player.name}">`
            : `<div class="admin-table-thumb" style="display:inline-flex;align-items:center;justify-content:center;font-size:0.75rem;background:#1a201c;color:#a0aec0">👤</div>`;

        row.innerHTML = `
            <td>${player.number}</td>
            <td>
                ${imgHtml}
                <strong>${player.name}</strong>
            </td>
            <td>${positionLabel}</td>
            <td>
                <button class="btn-secondary btn-edit" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; font-weight: 600; margin-right: 0.5rem;" data-id="${player.id}">Editar</button>
                <button class="btn-danger btn-delete" data-id="${player.id}">Remover</button>
            </td>
        `;

        // Evento de edição
        row.querySelector('.btn-edit').addEventListener('click', () => {
            startEditPlayer(player.id);
        });

        // Evento de exclusão
        row.querySelector('.btn-delete').addEventListener('click', () => {
            deletePlayer(player.id, player.name);
        });

        tableBody.appendChild(row);
    });
}

function startEditPlayer(id) {
    const player = players.find(p => p.id === id);
    if (!player) return;

    editingPlayerId = player.id;

    // Preencher formulário
    document.getElementById('player-name-input').value = player.name;
    document.getElementById('player-number-input').value = player.number;
    document.getElementById('player-position-select').value = player.position;

    // Carregar foto no preview se houver
    const previewBox = document.getElementById('player-photo-preview');
    if (previewBox) {
        if (player.photo) {
            currentPlayerPhotoBase64 = player.photo;
            previewBox.innerHTML = `<img src="${player.photo}" alt="Preview">`;
        } else {
            currentPlayerPhotoBase64 = "";
            previewBox.innerHTML = `<span>Sem foto selecionada</span>`;
        }
    }

    // Mudar visual do formulário para Edição
    const formTitle = document.getElementById('admin-form-title');
    const submitBtn = document.getElementById('player-form-submit-btn');
    const cancelBtn = document.getElementById('cancel-edit-btn');

    if (formTitle) formTitle.textContent = "Editar Jogador";
    if (submitBtn) submitBtn.textContent = "Salvar Alterações";
    if (cancelBtn) cancelBtn.style.display = 'block';

    // Rolar suavemente até o formulário
    document.getElementById('admin-form-title').scrollIntoView({ behavior: 'smooth' });
}

function resetAdminForm() {
    const form = document.getElementById('add-player-form');
    if (form) form.reset();
    
    editingPlayerId = null;
    currentPlayerPhotoBase64 = "";

    const previewBox = document.getElementById('player-photo-preview');
    if (previewBox) {
        previewBox.innerHTML = `<span>Sem foto selecionada</span>`;
    }
    
    const formTitle = document.getElementById('admin-form-title');
    const submitBtn = document.getElementById('player-form-submit-btn');
    const cancelBtn = document.getElementById('cancel-edit-btn');
    
    if (formTitle) formTitle.textContent = "Cadastrar Jogador";
    if (submitBtn) submitBtn.textContent = "Salvar no Elenco";
    if (cancelBtn) cancelBtn.style.display = 'none';
}

async function deletePlayer(id, name) {
    const confirmed = await showCustomConfirm(
        `Deseja realmente remover o jogador "${name}" do elenco?`,
        {
            title: "Remover Jogador",
            confirmText: "Sim, Remover",
            cancelText: "Cancelar",
            isDanger: true
        }
    );
    if (confirmed) {
        // Se estivermos editando o jogador excluído, cancela a edição
        if (editingPlayerId === id) {
            resetAdminForm();
        }
        players = players.filter(p => {
            if (id !== undefined && id !== null && p.id !== undefined && p.id !== null) {
                return String(p.id) !== String(id);
            }
            return p.name !== name;
        });
        savePlayers();
        renderSquad('todos');
        renderAdminPlayersTable();
        showToast(`Jogador ${name} foi removido.`);
    }
}

/* ==========================================================================
   SISTEMA DE TOAST (AVISOS)
   ========================================================================== */

function showToast(message, isError = false) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${isError ? 'error' : ''}`;
    
    const icon = isError 
        ? `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`
        : `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    toast.innerHTML = `
        ${icon}
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Trigger reflow/animation
    setTimeout(() => toast.classList.add('show'), 10);

    // Remover após 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* ==========================================================================
   GERADOR DE CARDS PARA WHATSAPP
   ========================================================================== */

// Helper para carregar imagens assincronamente com promessas
function loadCardImage(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous"; // Evita "tainted canvas" com imagens externas
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

// Converte data DD/MM/YYYY para formato textual "DOMINGO 30/08"
function getDayOfWeekAndDateString(dateStr) {
    const parts = dateStr.split('/');
    if (parts.length === 3) {
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const year = parseInt(parts[2], 10);
        const dateObj = new Date(year, month, day);
        const daysOfWeek = ["DOMINGO", "SEGUNDA-FEIRA", "TERÇA-FEIRA", "QUARTA-FEIRA", "QUINTA-FEIRA", "SEXTA-FEIRA", "SÁBADO"];
        const dayName = daysOfWeek[isNaN(dateObj.getDay()) ? 0 : dateObj.getDay()];
        const formattedDate = `${parts[0]}/${parts[1]}`;
        return `${dayName} ${formattedDate}`;
    }
    return dateStr;
}

// Retorna a URL do brasão do adversário cadastrado
function getOpponentLogoUrl(opponentName) {
    if (!opponentName) return "";
    const name = opponentName.toLowerCase();
    if (name.includes("granja selecta")) {
        return "img/granja_selecta.png";
    } else if (name.includes("são joão") || name.includes("sao joao") || name.includes("sjfc")) {
        return "img/sao_joao.jpg?v=2";
    } else if (name.includes("são josé") || name.includes("sao jose") || name.includes("vsjfc")) {
        return "img/sao_jose.jpg?v=2";
    } else if (name.includes("inimigos do fim") || name.includes("inimigos")) {
        return "img/inimigos_do_fim.jpg?v=2";
    } else if (name.includes("gráfica fm") || name.includes("grafica fm") || name.includes("gráfica") || name.includes("grafica")) {
        return "img/grafica_fm.jpg?v=2";
    } else if (name.includes("canela de aço") || name.includes("canela de aco") || name.includes("canela")) {
        return "img/canela_de_aco.jpg";
    } else if (name.includes("beira rio") || name.includes("beira-rio") || name.includes("beirario")) {
        return "img/beira_rio.jpg";
    } else if (name.includes("paranazinho")) {
        return "img/paranazinho.jpg";
    } else if (name.includes("saboó") || name.includes("saboo") || name.includes("e.c. saboó") || name === "ecs") {
        return "img/saboo.jpg";
    } else if (name.includes("unidos")) {
        return "img/unidos_fc.jpg";
    } else if (name.includes("patrick") || name.includes("só a nata") || name.includes("so a nata")) {
        return "img/patricks.jpg";
    } else if (name.includes("barcelona") || name.includes("c.a.b") || name === "cab") {
        return "img/atletico_barcelona.jpg";
    } else if (name.includes("bem bolado") || name.includes("carumbé") || name.includes("carumbe")) {
        return "img/familia_bem_bolado.jpg";
    } else if (name.includes("villa allegro") || name.includes("allegro") || name.includes("c.a.v.a") || name === "cava") {
        return "img/villa_allegro.jpg";
    } else if (name.includes("futmax") || name.includes("ffca") || name.includes("aliados")) {
        return "img/futmax.jpg";
    } else if (name.includes("ronda")) {
        return "img/ronda_fc.jpg";
    } else if (name.includes("dragões") || name.includes("dragoes") || name.includes("eden")) {
        return "img/dragoes_do_eden.jpg";
    } else if (name.includes("pantera")) {
        return "img/pantera_negra.jpg";
    } else if (name.includes("jardim europa") || name.includes("europa")) {
        return "img/jardim_europa.jpg";
    } else if (name.includes("atlético extra") || name.includes("atletico extra") || name.includes("extra")) {
        return "img/atletico_extra.jpg";
    } else if (name.includes("papaléguas") || name.includes("papaleguas")) {
        return "img/papaleguas_city.jpg";
    } else if (name.includes("metralhas") || name.includes("metralha") || name.includes("irmãos") || name.includes("irmaos")) {
        return "img/irmaos_metralhas.jpg";
    } else if (name.includes("real madri") || name.includes("madri") || name.includes("sorocabano")) {
        return "img/real_madri_sorocabano.jpg";
    } else if (name.includes("paulistano") || name.includes("c.a.p") || name === "cap") {
        return "img/atletico_paulistano.jpg";
    } else if (name.includes("bm f") || name.includes("b.m") || name === "bm") {
        return "img/bm_fc.jpg";
    } else if (name.includes("papudinho") || name.includes("cabreúva") || name.includes("cabreuva")) {
        return "img/os_papudinhos.jpg";
    } else if (name.includes("mineirão") || name.includes("mineirao") || name.includes("união") || name.includes("uniao")) {
        return "img/uniao_mineirao.jpg";
    } else if (name.includes("resenha") || name.includes("boituva")) {
        return "img/resenha_boituva.jpg";
    }
    return "";
}

function getOpponentLogoUrlForCard(opponentName) {
    return getOpponentLogoUrl(opponentName);
}

// Desenha retângulos arredondados auxiliares no Canvas
function drawCanvasRoundedRect(ctx, x, y, width, height, radius, fillStyle, strokeStyle, strokeWidth) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
    }
    if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = strokeWidth || 1;
        ctx.stroke();
    }
}

// Desenha faixas com cantos arredondados e sombra realista premium
function drawPremiumRoundedRect(ctx, x, y, width, height, radius, fillColor, borderColor, shadowColor, shadowBlur, shadowOffsetY) {
    ctx.save();
    if (shadowColor) {
        ctx.shadowColor = shadowColor;
        ctx.shadowBlur = shadowBlur || 10;
        ctx.shadowOffsetY = shadowOffsetY || 3;
        ctx.shadowOffsetX = 0;
    }
    
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    
    if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
    }
    
    ctx.restore(); // Desativa sombra para desenhar a borda sem borrão

    if (borderColor) {
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1.5;
        ctx.stroke();
    }
}

// Desenha um pentágono para o padrão da bola de futebol
function drawCanvasPentagon(ctx, x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        const angle = -Math.PI/2 + (i * 2 * Math.PI) / 5;
        ctx.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r);
    }
    ctx.closePath();
    ctx.fillStyle = '#161d18';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#222d25';
    ctx.stroke();
}

// Desenha a bola de futebol no rodapé de forma sombreada e tridimensional
function drawCanvasSoccerBall(ctx, cx, cy, r) {
    ctx.save();
    
    // Gradiente esférico realista
    const ballGrad = ctx.createRadialGradient(cx - r*0.3, cy - r*0.3, 0, cx, cy, r);
    ballGrad.addColorStop(0, '#ffffff');
    ballGrad.addColorStop(0.75, '#cbd5e0');
    ballGrad.addColorStop(1, '#535d56');
    
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2*Math.PI);
    ctx.fillStyle = ballGrad;
    ctx.fill();
    
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#111613';
    ctx.stroke();
    ctx.clip();

    // Pentagono central
    drawCanvasPentagon(ctx, cx, cy, r * 0.35);

    // Linhas estendidas da bola
    const angleStep = (2 * Math.PI) / 5;
    const offsetAngle = -Math.PI / 2;
    for (let i = 0; i < 5; i++) {
        const angle = offsetAngle + i * angleStep;
        const px = cx + Math.cos(angle) * r * 0.35;
        const py = cy + Math.sin(angle) * r * 0.35;
        const ex = cx + Math.cos(angle) * r;
        const ey = cy + Math.sin(angle) * r;
        
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        // Gomos pretos nas bordas
        ctx.beginPath();
        ctx.arc(ex, ey, r * 0.28, 0, 2*Math.PI);
        ctx.fillStyle = '#161d18';
        ctx.fill();
        ctx.stroke();
    }
    
    ctx.restore();
}

// Desenha fumaça de estádio realista para o fundo
function drawSmokePuff(ctx, cx, cy, r) {
    ctx.save();
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, 'rgba(15, 30, 22, 0.45)');
    grad.addColorStop(0.5, 'rgba(8, 18, 12, 0.2)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2*Math.PI);
    ctx.fill();
    ctx.restore();
}

// Desenha feixes de refletores realistas e esfumados (Luz volumétrica)
function drawHazySpotlight(ctx, cx, cy, dirX) {
    ctx.save();
    
    // Halo luminoso do refletor
    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 180);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
    glow.addColorStop(0.3, 'rgba(255, 255, 255, 0.08)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 180, 0, 2*Math.PI);
    ctx.fill();

    // Feixe de luz volumétrico descendo
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + dirX - 120, 600);
    ctx.lineTo(cx + dirX + 120, 600);
    ctx.closePath();
    
    const beam = ctx.createLinearGradient(cx, cy, cx + dirX, 600);
    beam.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
    beam.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = beam;
    ctx.fill();
    
    // Pequeno brilho concentrado no ponto do refletor
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, 2*Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 15;
    ctx.fill();
    
    ctx.restore();
}

// Desenha o ícone do calendário programaticamente
function drawCalendarIcon(ctx, x, y, w, h) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    // Caixa principal
    ctx.strokeRect(x, y + 4, w, h - 4);
    // Linha do cabeçalho
    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x + w, y + 10);
    ctx.stroke();
    // Anéis de metal do espiral
    ctx.beginPath();
    ctx.moveTo(x + 5, y); ctx.lineTo(x + 5, y + 6);
    ctx.moveTo(x + w - 5, y); ctx.lineTo(x + w - 5, y + 6);
    ctx.stroke();
    // Dias representados por pequenos quadrados
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 5, y + 14, 3, 3);
    ctx.fillRect(x + 11, y + 14, 3, 3);
    ctx.fillRect(x + 17, y + 14, 3, 3);
    ctx.fillRect(x + 5, y + 20, 3, 3);
    ctx.fillRect(x + 11, y + 20, 3, 3);
    ctx.fillRect(x + 17, y + 20, 3, 3);
}

// Desenha o ícone de campo de futebol programaticamente
function drawPitchIcon(ctx, x, y, w, h) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    // Limite externo do campo
    ctx.strokeRect(x, y, w, h);
    // Linha do meio de campo
    ctx.beginPath();
    ctx.moveTo(x + w/2, y);
    ctx.lineTo(x + w/2, y + h);
    ctx.stroke();
    // Círculo central
    ctx.beginPath();
    ctx.arc(x + w/2, y + h/2, 5, 0, 2*Math.PI);
    ctx.stroke();
    // Grandes áreas
    ctx.strokeRect(x, y + h/4, 6, h/2);
    ctx.strokeRect(x + w - 6, y + h/4, 6, h/2);
}

// Desenha o "X" estilizado com efeito de pinceladas/brush-stroke
function drawBrushX(ctx, cx, cy, size) {
    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.lineCap = 'round';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    
    // Traço principal 1
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(cx - size/2, cy - size/2);
    ctx.lineTo(cx + size/2, cy + size/2);
    ctx.stroke();

    // Traço principal 2
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(cx + size/2, cy - size/2);
    ctx.lineTo(cx - size/2, cy + size/2);
    ctx.stroke();
    
    // Pequenos traços finos para efeito de textura
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
        const offset = (Math.random() - 0.5) * 16;
        ctx.beginPath();
        ctx.moveTo(cx - size/2 + offset, cy - size/2 + (Math.random() - 0.5) * 8);
        ctx.lineTo(cx + size/2 + offset, cy + size/2 + (Math.random() - 0.5) * 8);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.moveTo(cx + size/2 + offset, cy - size/2 + (Math.random() - 0.5) * 8);
        ctx.lineTo(cx - size/2 + offset, cy + size/2 + (Math.random() - 0.5) * 8);
        ctx.stroke();
    }
    
    ctx.restore();
}

// Desenha um fundo texturizado verde imitando uma pincelada
function drawGreenBrushBackground(ctx, x, y, width, height) {
    ctx.save();
    const grad = ctx.createLinearGradient(x, 0, x + width, 0);
    grad.addColorStop(0, 'rgba(19, 117, 71, 0)');
    grad.addColorStop(0.15, 'rgba(19, 117, 71, 0.9)');
    grad.addColorStop(0.5, 'rgba(12, 90, 52, 0.95)');
    grad.addColorStop(0.85, 'rgba(19, 117, 71, 0.9)');
    grad.addColorStop(1, 'rgba(19, 117, 71, 0)');
    ctx.fillStyle = grad;
    
    ctx.beginPath();
    ctx.moveTo(x, y + height/2);
    for (let currX = x; currX <= x + width; currX += 20) {
        const waveY = y + (Math.sin(currX * 0.1) * 3) + (Math.random() - 0.5) * 2;
        ctx.lineTo(currX, waveY);
    }
    ctx.lineTo(x + width, y + height);
    for (let currX = x + width; currX >= x; currX -= 20) {
        const waveY = y + height + (Math.sin(currX * 0.1) * 3) + (Math.random() - 0.5) * 2;
        ctx.lineTo(currX, waveY);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

// Utilitário para desenhar texto multi-colorido (destaca a data com cor verde no meio do texto)
function drawColoredText(ctx, text, x, y, font, defaultColor, highlightColor) {
    ctx.save();
    ctx.font = font;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    
    const words = text.split(' ');
    let currentX = x;
    
    words.forEach((word) => {
        const hasSlash = word.includes('/');
        ctx.fillStyle = hasSlash ? highlightColor : defaultColor;
        ctx.fillText(word, currentX, y);
        currentX += ctx.measureText(word + ' ').width;
    });
    ctx.restore();
}

// Algoritmo de Flood Fill aprimorado para remover fundo uniforme (branco, preto ou escuro) tornando-o transparente
function makeBackgroundTransparent(img) {
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    const w = canvas.width;
    const h = canvas.height;
    
    // Se o canto já for transparente, não precisa processar
    if (data[3] === 0) return canvas;

    // Detecta cor média dos cantos para identificar o fundo uniforme
    const corners = [
        0, // (0,0)
        (w - 1) * 4, // (w-1, 0)
        ((h - 1) * w) * 4, // (0, h-1)
        ((h - 1) * w + (w - 1)) * 4 // (w-1, h-1)
    ];
    
    let sumR = 0, sumG = 0, sumB = 0;
    corners.forEach(p => {
        sumR += data[p];
        sumG += data[p + 1];
        sumB += data[p + 2];
    });
    const bgR = Math.round(sumR / 4);
    const bgG = Math.round(sumG / 4);
    const bgB = Math.round(sumB / 4);

    const visited = new Uint8Array(w * h);
    const queue = [];
    const tolerance = 48; // Tolerância para compressão JPG nos cantos

    function isBackground(r, g, b) {
        // Verifica distância de cor euclidiana
        const dist = Math.sqrt((r - bgR)**2 + (g - bgG)**2 + (b - bgB)**2);
        return dist <= tolerance;
    }
    
    function enqueue(x, y) {
        if (x < 0 || x >= w || y < 0 || y >= h) return;
        const idx = y * w + x;
        if (visited[idx]) return;
        
        const pixelIdx = idx * 4;
        const r = data[pixelIdx];
        const g = data[pixelIdx + 1];
        const b = data[pixelIdx + 2];
        const a = data[pixelIdx + 3];
        
        if (a > 0 && isBackground(r, g, b)) {
            visited[idx] = 1;
            queue.push(idx);
        }
    }
    
    // Inicia a busca pelos cantos e bordas
    enqueue(0, 0);
    enqueue(w - 1, 0);
    enqueue(0, h - 1);
    enqueue(w - 1, h - 1);
    
    for (let x = 0; x < w; x += 5) {
        enqueue(x, 0);
        enqueue(x, h - 1);
    }
    for (let y = 0; y < h; y += 5) {
        enqueue(0, y);
        enqueue(w - 1, y);
    }
    
    let head = 0;
    while (head < queue.length) {
        const idx = queue[head++];
        const x = idx % w;
        const y = Math.floor(idx / w);
        
        data[idx * 4 + 3] = 0; // Torna transparente
        
        enqueue(x + 1, y);
        enqueue(x - 1, y);
        enqueue(x, y + 1);
        enqueue(x, y - 1);
    }
    
    ctx.putImageData(imgData, 0, 0);
    return canvas;
}

// Função auxiliar para desenhar o escudo do E.C. Vet. Dona Catarina
function drawDonaCatarinaShieldPath(ctx, x, y, w, h) {
    const left = x - w/2;
    const right = x + w/2;
    const top = y - h/2;
    const bottom = y + h/2;
    
    ctx.beginPath();
    ctx.moveTo(x, top + 15);
    ctx.quadraticCurveTo(x - w*0.25, top + 5, left, top + 15);
    ctx.bezierCurveTo(left - 5, y + 10, left + 15, bottom - 30, x, bottom);
    ctx.bezierCurveTo(right - 15, bottom - 30, right + 5, y + 10, right, top + 15);
    ctx.quadraticCurveTo(x + w*0.25, top + 5, x, top + 15);
    ctx.closePath();
}

// Função auxiliar para desenhar o escudo do Santos FC para Vila São José
function drawSantosShieldPath(ctx, x, y, w, h) {
    const left = x - w/2;
    const right = x + w/2;
    const top = y - h/2;
    const bottom = y + h/2;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(right, top);
    ctx.quadraticCurveTo(right + 2, y, right - 8, bottom - 18);
    ctx.lineTo(x, bottom);
    ctx.lineTo(left + 8, bottom - 18);
    ctx.quadraticCurveTo(left - 2, y, left, top);
    ctx.closePath();
}

// Subtrai 1 hora do horário do jogo para sugerir o horário de saída
function subtractOneHour(timeStr) {
    if (!timeStr) return '';
    const cleanTime = timeStr.replace('ÀS ', '').replace('AS ', '').trim();
    const parts = cleanTime.split(':');
    if (parts.length < 2) return '';
    let hour = parseInt(parts[0], 10);
    let min = parseInt(parts[1], 10);
    if (isNaN(hour) || isNaN(min)) return '';
    hour = (hour - 1 + 24) % 24;
    return `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
}

// Desenha o ícone de ônibus programaticamente
function drawBusIcon(ctx, x, y, w, h) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    // Corpo principal do ônibus
    ctx.strokeRect(x, y + 2, w, h - 6);
    // Janela do parabrisa (dividida ao meio por um pilar fino)
    ctx.strokeRect(x + 2, y + 4, w - 4, h/3 - 1);
    ctx.beginPath();
    ctx.moveTo(x + w/2, y + 4);
    ctx.lineTo(x + w/2, y + 4 + h/3 - 1);
    ctx.stroke();
    // Faróis dianteiros (pequenos retângulos ou círculos preenchidos)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 4, y + h - 8, 4, 3);
    ctx.fillRect(x + w - 8, y + h - 8, 4, 3);
    // Grade frontal ou para-choque
    ctx.strokeRect(x + 10, y + h - 7, w - 20, 2);
    // Rodas (círculos preenchidos cortados levemente)
    ctx.beginPath();
    ctx.arc(x + 5, y + h - 2, 3, 0, 2*Math.PI);
    ctx.arc(x + w - 5, y + h - 2, 3, 0, 2*Math.PI);
    ctx.fill();
}

// Desenha texto com efeito grunge/desgastado de estêncil
function drawGrungeText(ctx, text, x, y, font, fillColor, strokeColor, strokeWidth) {
    ctx.save();
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    
    // Contorno escuro
    if (strokeColor && strokeWidth) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth;
        ctx.strokeText(text, x, y);
    }
    
    // Preenchimento branco
    ctx.fillStyle = fillColor;
    ctx.fillText(text, x, y);
    
    // Efeito Grunge: Aplica cortes da cor de fundo (preto) dentro das letras
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = '#010503'; // Cor escura do topo do céu
    
    // Arranhões diagonais finos
    for (let i = 0; i < 25; i++) {
        const gx = x + (Math.random() - 0.5) * 380;
        const gy = y + Math.random() * 80;
        const w = 1.5 + Math.random() * 2;
        const h = 4 + Math.random() * 10;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(0.2 + Math.random() * 0.2);
        ctx.fillRect(-w/2, -h/2, w, h);
        ctx.restore();
    }
    
    // Pontos de desgaste
    for (let i = 0; i < 45; i++) {
        const gx = x + (Math.random() - 0.5) * 380;
        const gy = y + Math.random() * 80;
        const r = 0.5 + Math.random() * 1.5;
        ctx.beginPath();
        ctx.arc(gx, gy, r, 0, 2*Math.PI);
        ctx.fill();
    }
    
    ctx.restore();
    ctx.globalCompositeOperation = 'source-over'; // Reseta operação de composição
}

// Desenha o ícone de bola de futebol minimalista para a faixa de artilheiros/gols
function drawSoccerBallIcon(ctx, cx, cy, r) {
    ctx.save();
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = 1.8;

    // Círculo externo da bola
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.stroke();

    // Pentágono central preenchido
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const px = cx + Math.cos(angle) * (r * 0.42);
        const py = cy + Math.sin(angle) * (r * 0.42);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // Costuras ligando o pentágono central à borda
    for (let i = 0; i < 5; i++) {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * (r * 0.42), cy + Math.sin(angle) * (r * 0.42));
        ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
        ctx.stroke();
    }
    ctx.restore();
}

// Desenha pincelada de rodapé com suporte a temas (verde padrão ou vermelho para cancelado)
function drawCustomBrushBackground(ctx, x, y, width, height, isRed = false) {
    if (!isRed) {
        drawGreenBrushBackground(ctx, x, y, width, height);
        return;
    }
    ctx.save();
    const grad = ctx.createLinearGradient(x, 0, x + width, 0);
    grad.addColorStop(0, 'rgba(185, 28, 28, 0)');
    grad.addColorStop(0.15, 'rgba(185, 28, 28, 0.9)');
    grad.addColorStop(0.5, 'rgba(153, 27, 27, 0.95)');
    grad.addColorStop(0.85, 'rgba(185, 28, 28, 0.9)');
    grad.addColorStop(1, 'rgba(185, 28, 28, 0)');
    ctx.fillStyle = grad;

    ctx.beginPath();
    ctx.moveTo(x, y + height / 2);
    for (let currX = x; currX <= x + width; currX += 20) {
        const waveY = y + (Math.sin(currX * 0.1) * 3) + (Math.random() - 0.5) * 2;
        ctx.lineTo(currX, waveY);
    }
    ctx.lineTo(x + width, y + height);
    for (let currX = x + width; currX >= x; currX -= 20) {
        const waveY = y + height + (Math.sin(currX * 0.1) * 3) + (Math.random() - 0.5) * 2;
        ctx.lineTo(currX, waveY);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

// Desenha texto centralizado ajustando automaticamente a fonte para caber dentro de maxWidth
function drawFittedCenterText(ctx, text, cx, cy, maxWidth, initialSize, minSize, weightStyle, fontFamily, fillColor) {
    if (!text) return;
    ctx.save();
    let size = initialSize;
    ctx.font = `${weightStyle} ${size}px ${fontFamily}`;
    while (ctx.measureText(text).width > maxWidth && size > minSize) {
        size--;
        ctx.font = `${weightStyle} ${size}px ${fontFamily}`;
    }

    let displayText = text;
    if (ctx.measureText(displayText).width > maxWidth) {
        while (displayText.length > 3 && ctx.measureText(displayText + '...').width > maxWidth) {
            displayText = displayText.slice(0, -1);
        }
        displayText += '...';
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fillColor;
    ctx.fillText(displayText, cx, cy);
    ctx.restore();
}

// Desenha texto colorido dentro de uma faixa ajustando a fonte caso o texto seja longo
function drawFittedColoredBannerText(ctx, text, x, y, maxWidth, initialSize, minSize, defaultColor, highlightColor, highlightPrefix = '') {
    if (!text) return;
    ctx.save();
    let size = initialSize;
    ctx.font = `bold ${size}px Montserrat, Arial, sans-serif`;
    while (ctx.measureText(text).width > maxWidth && size > minSize) {
        size--;
        ctx.font = `bold ${size}px Montserrat, Arial, sans-serif`;
    }

    let displayText = text;
    if (ctx.measureText(displayText).width > maxWidth) {
        while (displayText.length > 3 && ctx.measureText(displayText + '...').width > maxWidth) {
            displayText = displayText.slice(0, -1);
        }
        displayText += '...';
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';

    const words = displayText.split(' ');
    let currentX = x;
    words.forEach((word, index) => {
        const isHighlighted = word.includes('/') || (highlightPrefix && index === 0 && word.toUpperCase() === highlightPrefix.toUpperCase());
        ctx.fillStyle = isHighlighted ? highlightColor : defaultColor;
        ctx.fillText(word, currentX, y);
        currentX += ctx.measureText(word + ' ').width;
    });
    ctx.restore();
}

// Retorna mensagem padrão de rodapé com base no placar do jogo
function getDefaultScoreFooter(homeScore, awayScore) {
    const h = parseInt(homeScore, 10) || 0;
    const a = parseInt(awayScore, 10) || 0;
    if (h > a) return "GRANDE VITÓRIA! PARABÉNS RAPAZIADA!";
    if (h === a) return "EMPATE DISPUTADO! PARABÉNS PELA ENTREGA!";
    return "VALEU PELA ENTREGA, RAPAZIADA!";
}

// Função principal de desenho do Card no Canvas (Confronto, Placar Final ou Cancelado)
async function generateMatchCardUrl(config) {
    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    const typeUpper = (config.type || 'AMISTOSO').toUpperCase();
    const isScoreCard = typeUpper === 'PLACAR';
    const isCardCancelled = typeUpper.includes('CANCELAD');

    const homeScore = parseInt(config.homeScore, 10) || 0;
    const awayScore = parseInt(config.awayScore, 10) || 0;
    const isWin = isScoreCard && homeScore > awayScore;
    const isDraw = isScoreCard && homeScore === awayScore;
    const scorersText = (config.scorers || '').trim();
    const hasScorers = isScoreCard && scorersText.length > 0;
    const hasDeparture = !isScoreCard && Boolean(config.departureLoc && config.departureTime);

    const yLogos = isScoreCard ? 226 : 235;
    const rLogos = isScoreCard ? 56 : 65;

    // 1. Fundo do Estádio (Céu escuro degradê com neblina)
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 600);
    skyGrad.addColorStop(0, '#010503'); // Topo preto
    skyGrad.addColorStop(0.5, '#041007'); // Verde escuro
    skyGrad.addColorStop(0.8, '#0a2313');
    skyGrad.addColorStop(1, '#0b2615');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 600, 600);

    // 2. Backlight dourado atrás dos escudos para impacto visual premium
    const logoGlow = ctx.createRadialGradient(300, yLogos, 10, 300, yLogos, 230);
    if (isWin) {
        logoGlow.addColorStop(0, 'rgba(241, 196, 15, 0.30)');
        logoGlow.addColorStop(0.5, 'rgba(19, 117, 71, 0.16)');
    } else if (isCardCancelled) {
        logoGlow.addColorStop(0, 'rgba(239, 68, 68, 0.22)');
        logoGlow.addColorStop(0.5, 'rgba(127, 29, 29, 0.12)');
    } else {
        logoGlow.addColorStop(0, 'rgba(212, 175, 55, 0.22)');
        logoGlow.addColorStop(0.5, 'rgba(19, 117, 71, 0.12)');
    }
    logoGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = logoGlow;
    ctx.beginPath();
    ctx.arc(300, yLogos, 230, 0, 2 * Math.PI);
    ctx.fill();

    // Faíscas brilhantes flutuantes na arena
    ctx.fillStyle = isWin ? 'rgba(241, 196, 15, 0.60)' : 'rgba(241, 196, 15, 0.45)';
    const sparkCount = isWin ? 28 : 20;
    for (let i = 0; i < sparkCount; i++) {
        const px = 300 + (Math.random() - 0.5) * 400;
        const py = yLogos + (Math.random() - 0.5) * 175;
        const r = 1 + Math.random() * 2.5;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, 2 * Math.PI);
        ctx.fill();
    }

    // 3. Gramado do Estádio (y=420 a 600)
    const pitchY = 420;
    const pitchHeight = 180;
    const grassGrad = ctx.createLinearGradient(0, pitchY, 0, 600);
    grassGrad.addColorStop(0, '#093118');
    grassGrad.addColorStop(1, '#03140a');
    ctx.fillStyle = grassGrad;
    ctx.fillRect(0, pitchY, 600, pitchHeight);

    // Listras em perspectiva do gramado
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, pitchY, 600, pitchHeight);
    ctx.clip();

    const vpX = 300;
    const vpY = 380;

    ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
    for (let i = -12; i <= 24; i += 2) {
        ctx.beginPath();
        ctx.moveTo(vpX, vpY);
        ctx.lineTo(i * 35 - 120, 600);
        ctx.lineTo((i + 1) * 35 - 120, 600);
        ctx.closePath();
        ctx.fill();
    }
    ctx.restore();

    // 4. Névoa e Fumaça de Estádio
    drawSmokePuff(ctx, 100, 480, 150);
    drawSmokePuff(ctx, 500, 480, 150);
    drawSmokePuff(ctx, 300, 520, 170);

    // 5. Refletores acesos (Luz volumétrica natural)
    drawHazySpotlight(ctx, 60, 50, 120);
    drawHazySpotlight(ctx, 540, 50, -120);

    // 6. Linha branca da grande área e Bola de Futebol no rodapé (com tamanho dinâmico)
    let ballRadius = hasDeparture ? 65 : 75;
    let ballY = hasDeparture ? 600 : 590;
    if (isScoreCard) {
        ballRadius = hasScorers ? 56 : 64;
        ballY = hasScorers ? 610 : 598;
    }

    ctx.beginPath();
    ctx.arc(300, ballY, 135, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    drawCanvasSoccerBall(ctx, 300, ballY, ballRadius);

    // Sujeira/Sombra na base da bola
    ctx.save();
    ctx.beginPath();
    ctx.arc(300, ballY, ballRadius, 0, 2 * Math.PI);
    ctx.clip();
    const dirtGrad = ctx.createRadialGradient(300, ballY + 30, 0, 300, ballY + 30, ballRadius * 1.2);
    dirtGrad.addColorStop(0, 'rgba(20, 35, 25, 0.65)');
    dirtGrad.addColorStop(0.6, 'rgba(10, 20, 15, 0.2)');
    dirtGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = dirtGrad;
    ctx.beginPath();
    ctx.arc(300, ballY, ballRadius, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();

    // 7. Carregar e Desenhar Brasão Dona Catarina (Esquerda - Círculo Verde e Ouro como no site)
    const logoDonaCatarinaRaw = await loadCardImage('img/brasao.jpg?v=2');
    const xDonaCatarina = isScoreCard ? 102 : 140;

    if (logoDonaCatarinaRaw) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 8;

        ctx.beginPath();
        ctx.arc(xDonaCatarina, yLogos, rLogos, 0, 2 * Math.PI);
        ctx.fillStyle = '#093b1f';
        ctx.fill();

        ctx.save();
        ctx.clip();
        ctx.drawImage(logoDonaCatarinaRaw, xDonaCatarina - rLogos, yLogos - rLogos, rLogos * 2, rLogos * 2);
        ctx.restore();

        ctx.strokeStyle = '#137547';
        ctx.lineWidth = 4.5;
        ctx.stroke();

        ctx.strokeStyle = '#f1c40f';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
    }

    // 8. Carregar e Desenhar Brasão do Adversário (Direita)
    const opponentLogoUrl = getOpponentLogoUrlForCard(config.opponent);
    const logoOpponentRaw = opponentLogoUrl ? await loadCardImage(opponentLogoUrl) : null;
    const xOpponent = isScoreCard ? 498 : 460;

    if (logoOpponentRaw) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 8;

        const nameUpper = (config.opponent || '').toUpperCase();
        const needsCircularClip = nameUpper.includes('GRÁFICA') || nameUpper.includes('GRAFICA') || nameUpper.includes('FM') || nameUpper.includes('SÃO JOSÉ') || nameUpper.includes('SAO JOSE') || nameUpper.includes('SÃO JOÃO') || nameUpper.includes('SAO JOAO') || nameUpper.includes('SABOÓ') || nameUpper.includes('SABOO') || nameUpper === 'ECS' || nameUpper.includes('BEM BOLADO') || nameUpper.includes('VILLA ALLEGRO') || nameUpper === 'CAVA' || nameUpper.includes('RONDA') || nameUpper.includes('PANTERA') || nameUpper.includes('JARDIM EUROPA') || nameUpper.includes('EUROPA') || nameUpper.includes('PAULISTANO') || nameUpper.includes('METRALHA') || nameUpper.includes('BM F') || nameUpper === 'BM' || nameUpper.includes('PAPUDINHO');

        if (needsCircularClip) {
            ctx.beginPath();
            ctx.arc(xOpponent, yLogos, rLogos, 0, 2 * Math.PI);
            ctx.fillStyle = '#ffffff';
            ctx.fill();

            ctx.save();
            ctx.clip();
            ctx.drawImage(logoOpponentRaw, xOpponent - rLogos, yLogos - rLogos, rLogos * 2, rLogos * 2);
            ctx.restore();

            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 4.5;
            ctx.stroke();
        } else {
            const logoOpponent = makeBackgroundTransparent(logoOpponentRaw);
            ctx.drawImage(logoOpponent, xOpponent - rLogos, yLogos - rLogos, rLogos * 2, rLogos * 2);
        }
        ctx.restore();
    } else {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
        ctx.beginPath();
        ctx.arc(xOpponent, yLogos, rLogos - 3, 0, 2 * Math.PI);
        ctx.fillStyle = '#1e293b';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${isScoreCard ? 28 : 32}px Montserrat, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const initials = (config.opponent || 'AD').substring(0, 2).toUpperCase();
        ctx.fillText(initials, xOpponent, yLogos);
        ctx.restore();
    }

    // 9. Elemento Central: Placar Final (modo PLACAR) OU "X" com efeito de pinceladas (demais modos)
    if (isScoreCard) {
        // Cápsula metálica premium do placar entre os dois brasões
        const capX = 178;
        const capY = yLogos - 48;
        const capW = 244;
        const capH = 96;
        const capBorder = isWin ? '#f1c40f' : '#21723c';

        drawPremiumRoundedRect(ctx, capX, capY, capW, capH, 14, 'rgba(6, 18, 11, 0.94)', capBorder, 'rgba(0,0,0,0.8)', 16, 6);

        // Brilho de vidro suave na metade superior da cápsula
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(capX + 14, capY + 2);
        ctx.lineTo(capX + capW - 14, capY + 2);
        ctx.quadraticCurveTo(capX + capW - 2, capY + 2, capX + capW - 2, capY + 14);
        ctx.lineTo(capX + capW - 2, capY + capH / 2);
        ctx.lineTo(capX + 2, capY + capH / 2);
        ctx.lineTo(capX + 2, capY + 14);
        ctx.quadraticCurveTo(capX + 2, capY + 2, capX + 14, capY + 2);
        ctx.closePath();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fill();
        ctx.restore();

        // Números do placar
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;

        const homeFontSize = homeScore >= 10 ? 50 : 62;
        const awayFontSize = awayScore >= 10 ? 50 : 62;

        // Gols Dona Catarina (esquerda)
        ctx.font = `bold ${homeFontSize}px Impact, Arial Black, sans-serif`;
        ctx.fillStyle = isWin ? '#f1c40f' : '#ffffff';
        ctx.fillText(String(homeScore), 236, yLogos + 3);

        // Separador "X" central
        ctx.font = 'bold 28px Montserrat, Arial, sans-serif';
        ctx.fillStyle = '#6cc04a';
        ctx.fillText('X', 300, yLogos + 2);

        // Gols Adversário (direita)
        ctx.font = `bold ${awayFontSize}px Impact, Arial Black, sans-serif`;
        ctx.fillStyle = isWin ? '#e2e8f0' : '#ffffff';
        ctx.fillText(String(awayScore), 364, yLogos + 3);
        ctx.restore();

        // Nomes dos times logo abaixo dos brasões
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.9)';
        ctx.shadowBlur = 6;
        drawFittedCenterText(ctx, 'DONA CATARINA', xDonaCatarina, yLogos + rLogos + 18, 158, 13, 10, 'bold', 'Montserrat, Arial, sans-serif', '#ffffff');
        drawFittedCenterText(ctx, (config.opponent || '').toUpperCase(), xOpponent, yLogos + rLogos + 18, 166, 13, 10, 'bold', 'Montserrat, Arial, sans-serif', '#ffffff');
        ctx.restore();
    } else {
        drawBrushX(ctx, 300, yLogos, 70);
    }

    // 10. Título da Partida ("FIM DE JOGO", "AMISTOSO", "CANCELADO", etc.)
    const headerTitle = isScoreCard ? 'FIM DE JOGO' : typeUpper;
    const titleColor = isCardCancelled ? '#ef4444' : '#ffffff';
    const lineColor = isCardCancelled ? '#dc2626' : (isWin ? '#f1c40f' : '#1b7843');
    const titleFont = isScoreCard
        ? 'italic bold 68px Impact, Arial Black, sans-serif'
        : (isCardCancelled ? 'italic bold 64px Impact, Arial Black, sans-serif' : 'italic bold 76px Impact, Arial Black, sans-serif');
    const titleY = isScoreCard ? 24 : 35;

    drawGrungeText(ctx, headerTitle, 300, titleY, titleFont, titleColor, '#111613', 8);

    // Linha horizontal abaixo do título
    const lineY = isScoreCard ? 104 : 122;
    ctx.fillStyle = lineColor;
    ctx.fillRect(100, lineY, 400, 4);

    // Faixa de status do resultado abaixo da linha (apenas no card de placar)
    if (isScoreCard) {
        let pillLabel = 'PLACAR FINAL';
        let pillW = 210;
        let pillBg = '#091810';
        let pillBorder = '#21723c';
        let pillTextColor = '#cbd5e0';

        if (isWin) {
            pillLabel = '★  VITÓRIA DO DONA CATARINA  ★';
            pillW = 326;
            pillBg = '#092413';
            pillBorder = '#f1c40f';
            pillTextColor = '#f1c40f';
        } else if (isDraw) {
            pillLabel = 'EMPATE';
            pillW = 160;
            pillBg = '#0f1c16';
            pillBorder = '#94a3b8';
            pillTextColor = '#f1f5f9';
        }

        const pillX = 300 - pillW / 2;
        const pillY = 118;
        drawPremiumRoundedRect(ctx, pillX, pillY, pillW, 26, 13, pillBg, pillBorder, 'rgba(0,0,0,0.6)', 8, 2);
        drawFittedCenterText(ctx, pillLabel, 300, pillY + 13, pillW - 20, 13, 10, 'bold', 'Montserrat, Arial, sans-serif', pillTextColor);
    }

    // Fonte e cor de destaque para as faixas de informação
    const textHighlightColor = '#f1c40f';
    const bannerBorderColor = isCardCancelled ? '#dc2626' : '#21723c';

    // Helper local para desenhar uma faixa padronizada
    const drawInfoBanner = (y, h, iconType, text, highlightPrefix = '') => {
        drawPremiumRoundedRect(ctx, 40, y, 520, h, 8, '#09120c', bannerBorderColor, 'rgba(0,0,0,0.5)', 8, 3);

        ctx.save();
        ctx.strokeStyle = bannerBorderColor;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(100, y);
        ctx.lineTo(100, y + h);
        ctx.stroke();
        ctx.restore();

        const iconCenterY = y + h / 2;
        if (iconType === 'calendar') {
            drawCalendarIcon(ctx, 58, iconCenterY - 12, 24, 24);
        } else if (iconType === 'pitch') {
            drawPitchIcon(ctx, 56, iconCenterY - 10, 28, 20);
        } else if (iconType === 'bus') {
            drawBusIcon(ctx, 58, iconCenterY - 12, 24, 24);
        } else if (iconType === 'ball') {
            drawSoccerBallIcon(ctx, 70, iconCenterY, 11);
        }

        drawFittedColoredBannerText(ctx, text, 115, iconCenterY, 432, h <= 44 ? 17 : 20, 12, '#ffffff', textHighlightColor, highlightPrefix);
    };

    const dateText = (config.date || '').toUpperCase();
    const localText = (config.location || '').toUpperCase();
    let footerY = 460;
    let footerH = 62;

    if (isScoreCard) {
        if (hasScorers) {
            drawInfoBanner(324, 44, 'ball', `GOLS: ${scorersText.toUpperCase()}`, 'GOLS:');
            drawInfoBanner(378, 44, 'calendar', dateText);
            drawInfoBanner(432, 44, 'pitch', localText);
            footerY = 488;
            footerH = 56;
        } else {
            drawInfoBanner(336, 48, 'calendar', dateText);
            drawInfoBanner(396, 48, 'pitch', localText);
            footerY = 462;
            footerH = 62;
        }
    } else {
        const yStart = hasDeparture ? 315 : 335;
        const bannerGap = 56;
        drawInfoBanner(yStart, 48, 'calendar', dateText);
        drawInfoBanner(yStart + bannerGap, 48, 'pitch', localText);

        if (hasDeparture) {
            const departureText = `SAÍDA: ${config.departureLoc.toUpperCase()} ÀS ${config.departureTime.toUpperCase()}`;
            drawInfoBanner(yStart + bannerGap * 2, 48, 'bus', departureText);
        }
        footerY = hasDeparture ? 485 : 460;
        footerH = 62;
    }

    // 14. Faixa de Rodapé sobre pincelada estilizada
    const rawFooter = (config.footer || '').trim().toUpperCase();
    drawCustomBrushBackground(ctx, 60, footerY, 480, footerH, isCardCancelled);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 4;

    if (!isScoreCard && !isCardCancelled && (!rawFooter || rawFooter === 'CONTAMOS COM A PRESENÇA DE TODOS')) {
        // Layout clássico em duas linhas para chamada de jogo
        ctx.font = 'bold 17px Montserrat, Arial, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText('CONTAMOS COM A', 300, footerY + 17);

        ctx.font = 'italic bold 26px Impact, Montserrat, sans-serif';
        ctx.fillStyle = '#6cc04a';
        ctx.fillText('PRESENÇA DE TODOS', 300, footerY + 43);
    } else {
        // Mensagem dinâmica/personalizada (Placar Final, Jogo Cancelado ou texto customizado)
        const footerDisplay = rawFooter || (isScoreCard ? getDefaultScoreFooter(homeScore, awayScore) : 'CONTAMOS COM A PRESENÇA DE TODOS');
        const mainTextColor = isCardCancelled ? '#ffffff' : (isWin ? '#f1c40f' : '#ffffff');

        // Se o texto tiver separador "!" ou "-" ou for longo, divide em duas linhas harmônicas
        if (footerDisplay.length > 26 && (footerDisplay.includes('!') || footerDisplay.includes(' - '))) {
            let line1 = '';
            let line2 = '';
            if (footerDisplay.includes(' - ')) {
                const parts = footerDisplay.split(' - ');
                line1 = parts[0].trim();
                line2 = parts.slice(1).join(' - ').trim();
            } else {
                const idx = footerDisplay.indexOf('!');
                line1 = footerDisplay.slice(0, idx + 1).trim();
                line2 = footerDisplay.slice(idx + 1).trim();
            }

            if (line1 && line2) {
                drawFittedCenterText(ctx, line1, 300, footerY + footerH * 0.30, 440, 17, 12, 'bold', 'Montserrat, Arial, sans-serif', '#ffffff');
                drawFittedCenterText(ctx, line2, 300, footerY + footerH * 0.70, 440, 23, 14, 'italic bold', 'Impact, Montserrat, sans-serif', isCardCancelled ? '#fecaca' : (isWin ? '#f1c40f' : '#6cc04a'));
            } else {
                drawFittedCenterText(ctx, footerDisplay, 300, footerY + footerH / 2, 440, 24, 14, 'italic bold', 'Impact, Montserrat, sans-serif', mainTextColor);
            }
        } else {
            drawFittedCenterText(ctx, footerDisplay, 300, footerY + footerH / 2, 440, 25, 14, 'italic bold', 'Impact, Montserrat, sans-serif', mainTextColor);
        }
    }
    ctx.restore();

    return canvas.toDataURL('image/png');
}

// Alterna visibilidade dos campos de placar e partida conforme o Tipo de Card selecionado
function toggleCardTypeFields() {
    const typeSelect = document.getElementById('card-type-input');
    const scoreSection = document.getElementById('card-score-section');
    const departureSection = document.getElementById('card-departure-section');
    if (!typeSelect) return;

    const isScore = typeSelect.value === 'PLACAR';
    if (scoreSection) {
        scoreSection.style.display = isScore ? 'block' : 'none';
    }
    if (departureSection) {
        departureSection.style.display = isScore ? 'none' : '';
    }
}

// Gerencia a abertura e dados do gerador de card
let currentCardMatchId = null;

function openCardGenerator(match) {
    currentCardMatchId = match.id;

    // Preenche os campos do formulário com os dados da partida
    document.getElementById('card-opponent-input').value = match.opponent;
    document.getElementById('card-date-input').value = getDayOfWeekAndDateString(match.date).toUpperCase();
    document.getElementById('card-time-input').value = match.time.toUpperCase().replace('ÀS ', '').replace('AS ', '');
    document.getElementById('card-location-input').value = match.location.replace(/ \((Nosso Campo|Fora)\)/g, '').toUpperCase();
    document.getElementById('card-footer-input').value = "CONTAMOS COM A PRESENÇA DE TODOS";

    // Preenche placar e limpa artilheiros
    const homeScoreInput = document.getElementById('card-home-score-input');
    const awayScoreInput = document.getElementById('card-away-score-input');
    const scorersInput = document.getElementById('card-scorers-input');
    if (homeScoreInput) homeScoreInput.value = match.homeScore !== undefined ? match.homeScore : 0;
    if (awayScoreInput) awayScoreInput.value = match.awayScore !== undefined ? match.awayScore : 0;
    if (scorersInput) scorersInput.value = '';

    // Exibe ou oculta campos de saída/partida com base no mando do jogo (Casa vs Fora)
    const departureLocInput = document.getElementById('card-departure-loc-input');
    const departureTimeInput = document.getElementById('card-departure-time-input');

    if (match.isHome || match.played) {
        if (departureLocInput) departureLocInput.value = '';
        if (departureTimeInput) departureTimeInput.value = '';
    } else {
        if (departureLocInput) departureLocInput.value = 'BAR DO DONA CATARINA';
        if (departureTimeInput) departureTimeInput.value = subtractOneHour(match.time);
    }

    // Seleciona automaticamente o tipo de card com base no status do jogo
    const typeSelect = document.getElementById('card-type-input');
    if (match.status === 'cancelado' || match.cancelled) {
        typeSelect.value = "CANCELADO";
        if (match.cancelNote) {
            document.getElementById('card-footer-input').value = `CANCELADO - ${match.cancelNote.toUpperCase()}`;
        } else {
            document.getElementById('card-footer-input').value = "JOGO CANCELADO - COMUNICADO OFICIAL";
        }
    } else if (match.played) {
        typeSelect.value = "PLACAR";
        document.getElementById('card-footer-input').value = getDefaultScoreFooter(match.homeScore, match.awayScore);
    } else {
        typeSelect.value = "AMISTOSO";
    }

    toggleCardTypeFields();

    // Exibe o modal
    const modal = document.getElementById('card-generator-modal');
    if (modal) {
        modal.classList.add('active');
        // Renderiza o card pela primeira vez
        generateAndPreviewCard();
    }
}

// Renderiza o card em tempo real e insere na tag img do preview
async function generateAndPreviewCard() {
    const previewImg = document.getElementById('card-preview-image');
    if (!previewImg) return;

    previewImg.src = ''; // Limpa enquanto gera

    const dateVal = document.getElementById('card-date-input').value.toUpperCase();
    const timeVal = document.getElementById('card-time-input').value.toUpperCase();
    const combinedDate = timeVal ? `${dateVal} ÀS ${timeVal}` : dateVal;

    const homeScoreInput = document.getElementById('card-home-score-input');
    const awayScoreInput = document.getElementById('card-away-score-input');
    const scorersInput = document.getElementById('card-scorers-input');

    const config = {
        type: document.getElementById('card-type-input').value,
        opponent: document.getElementById('card-opponent-input').value,
        date: combinedDate,
        location: document.getElementById('card-location-input').value,
        footer: document.getElementById('card-footer-input').value,
        departureLoc: document.getElementById('card-departure-loc-input').value.trim(),
        departureTime: document.getElementById('card-departure-time-input').value.trim(),
        homeScore: homeScoreInput ? homeScoreInput.value : 0,
        awayScore: awayScoreInput ? awayScoreInput.value : 0,
        scorers: scorersInput ? scorersInput.value.trim() : ''
    };

    try {
        const dataUrl = await generateMatchCardUrl(config);
        previewImg.src = dataUrl;
    } catch (err) {
        console.error('Erro ao gerar card:', err);
        showToast('Erro ao desenhar imagem do card', true);
    }
}

// Inicializa os escutadores de eventos do gerador de cards
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('card-generator-modal');
    const closeBtn = document.getElementById('card-modal-close');
    const form = document.getElementById('card-generator-form');
    const downloadBtn = document.getElementById('btn-download-card');
    const typeSelect = document.getElementById('card-type-input');
    const homeScoreInput = document.getElementById('card-home-score-input');
    const awayScoreInput = document.getElementById('card-away-score-input');
    const footerInput = document.getElementById('card-footer-input');

    const autoFooters = [
        "CONTAMOS COM A PRESENÇA DE TODOS",
        "GRANDE VITÓRIA! PARABÉNS RAPAZIADA!",
        "EMPATE DISPUTADO! PARABÉNS PELA ENTREGA!",
        "VALEU PELA ENTREGA, RAPAZIADA!",
        "JOGO CANCELADO - COMUNICADO OFICIAL"
    ];

    if (typeSelect) {
        typeSelect.addEventListener('change', () => {
            toggleCardTypeFields();
            if (footerInput && autoFooters.includes(footerInput.value.trim().toUpperCase())) {
                if (typeSelect.value === 'PLACAR') {
                    footerInput.value = getDefaultScoreFooter(homeScoreInput ? homeScoreInput.value : 0, awayScoreInput ? awayScoreInput.value : 0);
                } else if (typeSelect.value === 'CANCELADO') {
                    footerInput.value = "JOGO CANCELADO - COMUNICADO OFICIAL";
                } else {
                    footerInput.value = "CONTAMOS COM A PRESENÇA DE TODOS";
                }
            }
            generateAndPreviewCard();
        });
    }

    const onScoreChange = () => {
        if (typeSelect && typeSelect.value === 'PLACAR') {
            if (footerInput && autoFooters.includes(footerInput.value.trim().toUpperCase())) {
                footerInput.value = getDefaultScoreFooter(homeScoreInput ? homeScoreInput.value : 0, awayScoreInput ? awayScoreInput.value : 0);
            }
            generateAndPreviewCard();
        }
    };

    if (homeScoreInput) homeScoreInput.addEventListener('input', onScoreChange);
    if (awayScoreInput) awayScoreInput.addEventListener('input', onScoreChange);

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });

        // Fechar ao clicar fora do modal
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            generateAndPreviewCard();
        });
    }

    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const previewImg = document.getElementById('card-preview-image');
            if (previewImg && previewImg.src) {
                const link = document.createElement('a');
                const opponentName = document.getElementById('card-opponent-input').value.replace(/\s+/g, '_');
                if (typeSelect && typeSelect.value === 'PLACAR') {
                    const hs = homeScoreInput ? homeScoreInput.value : 0;
                    const as = awayScoreInput ? awayScoreInput.value : 0;
                    link.download = `placar_dona_catarina_${hs}x${as}_${opponentName}.png`;
                } else {
                    link.download = `confronto_dona_catarina_x_${opponentName}.png`;
                }
                link.href = previewImg.src;
                link.click();
                showToast('Card baixado com sucesso!');
            } else {
                showToast('Aguarde a imagem terminar de gerar.', true);
            }
        });
    }
});

/* ==========================================================================
   CALENDÁRIO 2027 (DOMINGOS COM E SEM JOGOS EM TEMPO REAL)
   ========================================================================== */

let currentCal2027StatusFilter = 'todos';
let currentCal2027MonthFilter = 'todos';

const CAL_MONTH_NAMES = [
    '',
    'Janeiro', 'Fevereiro', 'Março', 'Abril',
    'Maio', 'Junho', 'Julho', 'Agosto',
    'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

// Normaliza uma data DD/MM/AAAA para garantir comparação exata com zeros à esquerda
function normalizeDateString(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return '';
    const parts = dateStr.trim().split('/');
    if (parts.length !== 3) return dateStr.trim();
    const d = parts[0].padStart(2, '0');
    const m = parts[1].padStart(2, '0');
    const y = parts[2].trim();
    return `${d}/${m}/${y}`;
}

// Gera todos os 52 Domingos do ano de 2027 agrupados por mês (1 a 12)
function getSundaysOf2027ByMonth() {
    const byMonth = {};
    for (let m = 1; m <= 12; m++) {
        byMonth[m] = [];
    }

    const cursor = new Date(2027, 0, 1, 12, 0, 0);
    while (cursor.getFullYear() === 2027) {
        if (cursor.getDay() === 0) {
            const day = cursor.getDate();
            const month = cursor.getMonth() + 1;
            const dd = String(day).padStart(2, '0');
            const mm = String(month).padStart(2, '0');
            byMonth[month].push({
                day,
                month,
                dateStr: `${dd}/${mm}/2027`,
                shortDate: `${dd}/${mm}`,
                isoDate: `2027-${mm}-${dd}`,
                dayLabel: 'DOM',
                isExtraNonSunday: false
            });
        }
        cursor.setDate(cursor.getDate() + 1);
    }
    return byMonth;
}

// Inicializa os botões de filtro de status e meses do Calendário 2027
function initCalendar2027Controls() {
    const statusButtons = document.querySelectorAll('.cal2027-status-btn');
    statusButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCal2027StatusFilter = btn.getAttribute('data-cal-status') || 'todos';
            statusButtons.forEach(b => b.classList.toggle('active', b === btn));
            renderCalendar2027();
        });
    });

    const monthButtons = document.querySelectorAll('.cal2027-month-btn');
    monthButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCal2027MonthFilter = btn.getAttribute('data-cal-month') || 'todos';
            monthButtons.forEach(b => b.classList.toggle('active', b === btn));
            renderCalendar2027();
        });
    });
}

// Abre a aba Agendar Jogo com a data do Domingo livre já pré-preenchida
function scheduleMatchOnDate(isoDate, formattedDate) {
    const scheduleNavBtn = document.querySelector('.nav-btn[data-tab="agendamento"]');
    if (scheduleNavBtn) {
        scheduleNavBtn.click();
    }
    const dateInput = document.getElementById('contact-date');
    if (dateInput) {
        dateInput.value = isoDate;
        setTimeout(() => {
            dateInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 150);
    }
    showToast(`Domingo ${formattedDate} selecionado! Preencha os dados para propor o desafio.`);
}

// Renderiza o Calendário 2027 completo sincronizado com a lista atual de confrontos (matches)
function renderCalendar2027() {
    const container = document.getElementById('cal2027-months-container');
    if (!container) return;

    const sundaysByMonth = getSundaysOf2027ByMonth();

    // Mapeia todos os jogos cadastrados em 2027 por data normalizada DD/MM/2027
    const matchesByDate = {};
    const extraDates = [];

    (matches || []).forEach(m => {
        if (!m || !m.date) return;
        const normDate = normalizeDateString(m.date);
        if (!normDate.endsWith('/2027')) return;

        if (!matchesByDate[normDate]) {
            matchesByDate[normDate] = [];
        }
        matchesByDate[normDate].push(m);

        // Verifica se a data está entre os domingos; caso seja feriado/outro dia, registra também
        const parts = normDate.split('/');
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        if (month >= 1 && month <= 12) {
            const existsInSundays = sundaysByMonth[month].some(s => s.dateStr === normDate);
            if (!existsInSundays && !extraDates.includes(normDate)) {
                extraDates.push(normDate);
                const dt = new Date(2027, month - 1, day, 12, 0, 0);
                const shortDays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
                sundaysByMonth[month].push({
                    day,
                    month,
                    dateStr: normDate,
                    shortDate: `${parts[0]}/${parts[1]}`,
                    isoDate: `2027-${parts[1]}-${parts[0]}`,
                    dayLabel: shortDays[isNaN(dt.getDay()) ? 0 : dt.getDay()],
                    isExtraNonSunday: true
                });
                sundaysByMonth[month].sort((a, b) => a.day - b.day);
            }
        }
    });

    // Calcula estatísticas globais dos domingos de 2027
    let totalSundays = 0;
    let bookedSundays = 0;
    let freeSundays = 0;

    for (let m = 1; m <= 12; m++) {
        sundaysByMonth[m].forEach(slot => {
            if (slot.isExtraNonSunday) return;
            totalSundays++;
            const slotMatches = matchesByDate[slot.dateStr] || [];
            const hasActiveMatch = slotMatches.some(mt => mt.status !== 'cancelado' && !mt.cancelled);
            if (hasActiveMatch) {
                bookedSundays++;
            } else {
                freeSundays++;
            }
        });
    }

    const totalEl = document.getElementById('cal2027-total-count');
    const bookedEl = document.getElementById('cal2027-booked-count');
    const freeEl = document.getElementById('cal2027-free-count');
    if (totalEl) totalEl.textContent = totalSundays;
    if (bookedEl) bookedEl.textContent = bookedSundays;
    if (freeEl) freeEl.textContent = freeSundays;

    // Renderiza meses filtrados
    container.innerHTML = '';
    let renderedMonthsCount = 0;

    for (let month = 1; month <= 12; month++) {
        if (currentCal2027MonthFilter !== 'todos' && String(month) !== String(currentCal2027MonthFilter)) {
            continue;
        }

        const monthSlots = sundaysByMonth[month];
        let monthBooked = 0;
        let monthFree = 0;

        // Conta resumo do mês
        monthSlots.forEach(slot => {
            if (slot.isExtraNonSunday) return;
            const slotMatches = matchesByDate[slot.dateStr] || [];
            const hasActive = slotMatches.some(mt => mt.status !== 'cancelado' && !mt.cancelled);
            if (hasActive) monthBooked++;
            else monthFree++;
        });

        // Filtra slots conforme filtro de status ativo
        const visibleSlots = monthSlots.filter(slot => {
            const slotMatches = matchesByDate[slot.dateStr] || [];
            const hasMatch = slotMatches.length > 0;
            const hasActive = slotMatches.some(mt => mt.status !== 'cancelado' && !mt.cancelled);

            if (currentCal2027StatusFilter === 'livre') {
                return !slot.isExtraNonSunday && !hasActive;
            }
            if (currentCal2027StatusFilter === 'com_jogo') {
                return hasMatch;
            }
            return true;
        });

        // Quando visualizando o ano inteiro com filtro ativo, oculta meses vazios
        if (visibleSlots.length === 0 && currentCal2027MonthFilter === 'todos') {
            continue;
        }

        renderedMonthsCount++;

        const monthCard = document.createElement('div');
        monthCard.className = 'cal2027-month-card';

        const monthSummaryHtml = `
            <div class="cal2027-month-badges">
                ${monthBooked > 0 ? `<span class="cal2027-mini-badge booked">${monthBooked} ${monthBooked === 1 ? 'jogo' : 'jogos'}</span>` : ''}
                <span class="cal2027-mini-badge free">${monthFree} ${monthFree === 1 ? 'livre' : 'livres'}</span>
            </div>
        `;

        let rowsHtml = '';

        if (visibleSlots.length === 0) {
            rowsHtml = `
                <div class="cal2027-month-empty">
                    Nenhuma data neste mês corresponde ao filtro selecionado.
                </div>
            `;
        } else {
            visibleSlots.forEach(slot => {
                const slotMatches = matchesByDate[slot.dateStr] || [];

                if (slotMatches.length === 0) {
                    // Domingo LIVRE (sem jogo)
                    rowsHtml += `
                        <div class="cal2027-sunday-row status-free">
                            <div class="cal2027-date-pill free">
                                <span class="cal2027-day-tag">${slot.dayLabel}</span>
                                <span class="cal2027-day-num">${slot.shortDate}</span>
                            </div>
                            <div class="cal2027-slot-info">
                                <div class="cal2027-free-title">🟢 DATA LIVRE — SEM JOGO</div>
                                <div class="cal2027-slot-sub">Domingo disponível para agendar amistoso</div>
                            </div>
                            <div class="cal2027-slot-action">
                                <button type="button" class="cal2027-book-btn" onclick="scheduleMatchOnDate('${slot.isoDate}', '${slot.dateStr}')">
                                    + Agendar
                                </button>
                            </div>
                        </div>
                    `;
                } else {
                    // Domingo COM JOGO (Agendado, Jogado ou Cancelado)
                    slotMatches.forEach(match => {
                        const isCancelled = match.status === 'cancelado' || match.cancelled;
                        const isPlayed = !isCancelled && Boolean(match.played);
                        const logoSrc = getOpponentLogoUrl(match.opponent);
                        const logoHtml = logoSrc
                            ? `<img src="${logoSrc}" alt="${match.opponent}" class="cal2027-opp-logo">`
                            : `<div class="cal2027-opp-logo fallback">${(match.opponent || 'AD').substring(0, 2).toUpperCase()}</div>`;

                        const mandoClass = match.isHome ? 'home' : 'away';
                        const mandoText = match.isHome ? 'Casa' : 'Fora';

                        if (isCancelled) {
                            const reasonText = match.cancelNote ? `Motivo: ${match.cancelNote}` : match.location;
                            rowsHtml += `
                                <div class="cal2027-sunday-row status-cancelled">
                                    <div class="cal2027-date-pill cancelled">
                                        <span class="cal2027-day-tag">${slot.dayLabel}</span>
                                        <span class="cal2027-day-num">${slot.shortDate}</span>
                                    </div>
                                    <div class="cal2027-slot-info with-logo">
                                        ${logoHtml}
                                        <div class="cal2027-match-text">
                                            <div class="cal2027-opp-name">${match.opponent}</div>
                                            <div class="cal2027-slot-sub">${reasonText}</div>
                                        </div>
                                    </div>
                                    <div class="cal2027-slot-action">
                                        <span class="cal2027-status-tag cancelled">CANCELADO</span>
                                        <button type="button" class="cal2027-book-btn mini" onclick="scheduleMatchOnDate('${slot.isoDate}', '${slot.dateStr}')" title="Data liberada para novo confronto">
                                            + Reagendar
                                        </button>
                                    </div>
                                </div>
                            `;
                        } else if (isPlayed) {
                            rowsHtml += `
                                <div class="cal2027-sunday-row status-played">
                                    <div class="cal2027-date-pill played">
                                        <span class="cal2027-day-tag">${slot.dayLabel}</span>
                                        <span class="cal2027-day-num">${slot.shortDate}</span>
                                    </div>
                                    <div class="cal2027-slot-info with-logo">
                                        ${logoHtml}
                                        <div class="cal2027-match-text">
                                            <div class="cal2027-opp-name">Dona Catarina <span class="cal2027-score-inline">${match.homeScore} x ${match.awayScore}</span> ${match.opponent}</div>
                                            <div class="cal2027-slot-sub">📍 ${match.location}</div>
                                        </div>
                                    </div>
                                    <div class="cal2027-slot-action">
                                        <span class="cal2027-status-tag played">✅ JOGADO</span>
                                    </div>
                                </div>
                            `;
                        } else {
                            // Agendado
                            rowsHtml += `
                                <div class="cal2027-sunday-row status-booked">
                                    <div class="cal2027-date-pill booked">
                                        <span class="cal2027-day-tag">${slot.dayLabel}</span>
                                        <span class="cal2027-day-num">${slot.shortDate}</span>
                                    </div>
                                    <div class="cal2027-slot-info with-logo">
                                        ${logoHtml}
                                        <div class="cal2027-match-text">
                                            <div class="cal2027-opp-name">vs ${match.opponent}</div>
                                            <div class="cal2027-slot-sub">⏰ ${match.time}h • 📍 ${match.location}</div>
                                        </div>
                                    </div>
                                    <div class="cal2027-slot-action">
                                        <span class="cal2027-status-tag booked">🔒 MARCADO</span>
                                        <span class="cal2027-mando-tag ${mandoClass}">${mandoText}</span>
                                    </div>
                                </div>
                            `;
                        }
                    });
                }
            });
        }

        monthCard.innerHTML = `
            <div class="cal2027-month-header">
                <h3>${CAL_MONTH_NAMES[month]} <span>2027</span></h3>
                ${monthSummaryHtml}
            </div>
            <div class="cal2027-sundays-list">
                ${rowsHtml}
            </div>
        `;

        container.appendChild(monthCard);
    }

    if (renderedMonthsCount === 0) {
        container.innerHTML = `
            <div class="cal2027-global-empty">
                Nenhum domingo encontrado para o filtro selecionado em 2027.
            </div>
        `;
    }
}

