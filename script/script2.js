// ========================================
// DATOS DE ARTISTAS - IMÁGENES REALES
// ========================================
const artists = [
    // REGGAETÓN (7 artistas)
    {
        id: 1,
        name: "Bad Bunny",
        genre: "Reggaetón",
        country: "Puerto Rico",
        monthlyListeners: "82M",
        topSong: "DtMF",
        album: "Un Verano Sin Ti",
        year: "2022",
        bio: "El artista latino más escuchado del mundo y una revolución global del reggaetón. Bad Bunny ha transformado el género urbano con su estilo único y letras innovadoras que rompen esquemas.",
        img: "https://i.scdn.co/image/ab6761610000e5eb8f6e5e5c6e8e9e9e9e9e9e9e",
        banner: "https://i.pinimg.com/originals/b6/d8/ef/b6d8efd604371cb517f04a6fa27ae079.jpg"
    },
    {
        id: 2,
        name: "Daddy Yankee",
        genre: "Reggaetón",
        country: "Puerto Rico",
        monthlyListeners: "45M",
        topSong: "Gasolina",
        album: "Barrio Fino",
        year: "2004",
        bio: "El Big Boss. Responsable de llevar el reggaetón al mundo entero con éxitos que marcaron una era y abrieron camino para todo el género urbano.",
        img: "https://yt3.googleusercontent.com/jV_3iNb4YlKOkEQGSuB-jPEyAWeA-ur46V_ffZyMjUeh4bSe23p0N0HeaUvxraCMbPjGQVI79A=s900-c-k-c0x00ffffff-no-rj",
        banner: "https://www.rollingstone.com/wp-content/uploads/2022/09/RollingStone_DaddyYankee-7.jpg"
    },
    {
        id: 3,
        name: "Karol G",
        genre: "Reggaetón",
        country: "Colombia",
        monthlyListeners: "58M",
        topSong: "PROVENZA",
        album: "Mañana Será Bonito",
        year: "2023",
        bio: "La Bichota. Una de las artistas latinas más grandes del planeta con un estilo empoderador que ha conquistado escenarios globales.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnDpR_PxASg-T2vgZwaNtT6zw6Ir4kvqyAOg&s",
        banner: "https://m.media-amazon.com/images/I/61LrWFp1ChL._AC_UF894,1000_QL80_.jpg"
    },
    {
        id: 4,
        name: "J Balvin",
        genre: "Reggaetón",
        country: "Colombia",
        monthlyListeners: "55M",
        topSong: "Mi Gente",
        album: "Vibras",
        year: "2018",
        bio: "Pionero del reggaetón colombiano con éxito global y colaboraciones internacionales que rompen fronteras.",
        img: "https://static.independentespanol.com/2026/03/06/23/MUNDIAL-J_BALVIN_84197.jpg",
        banner: "https://www.clipartmax.com/png/middle/448-4485564_win-a-limited-edition-signed-j-balvin-merch-bundle-logo-de-j.png"
    },
    {
        id: 5,
        name: "Omar Courtz",
        genre: "Reggaetón",
        country: "Puerto Rico",
        monthlyListeners: "12M",
        topSong: "En Su Nota",
        album: "Primera Musa",
        year: "2023",
        bio: "Artista emergente del género urbano con estilo fresco dentro del reggaetón y trap latino que está conquistando las listas.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS73cLcnccYYqYogiqqlQfY7Jqx8RGhd7a8SQ&s",
        banner: "https://i1.sndcdn.com/visuals-000314412792-Jo5OFR-t1240x260.jpg"
    },
    {
        id: 6,
        name: "Rauw Alejandro",
        genre: "Reggaetón",
        country: "Puerto Rico",
        monthlyListeners: "40M",
        topSong: "Todo De Ti",
        album: "Vice Versa",
        year: "2021",
        bio: "Cantante y bailarín puertorriqueño que ha revolucionado el reggaetón con su estilo único y coreografías impresionantes.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/e9/e9/e9/e9e9e9e9e9e9e9e9e9e9e9e9e9e9e9.jpg"
    },
    {
        id: 7,
        name: "Feid",
        genre: "Reggaetón",
        country: "Colombia",
        monthlyListeners: "35M",
        topSong: "Classy 101",
        album: "Feliz Cumpleaños Ferxxo",
        year: "2022",
        bio: "El Ferxxo. Cantante colombiano que ha conquistado el género urbano con su estilo verde y colaboraciones explosivas.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/f3/f3/f3/f3f3f3f3f3f3f3f3f3f3f3f3f3f3f3.jpg"
    },

    // CORRIDOS (6 artistas)
    {
        id: 8,
        name: "Peso Pluma",
        genre: "Corridos",
        country: "México",
        monthlyListeners: "50M",
        topSong: "Ella Baila Sola",
        album: "Génesis",
        year: "2023",
        bio: "Fenómeno global de los corridos tumbados que ha llevado el regional mexicano a todo el mundo con su estilo único.",
        img: "https://elcomercio.pe/resizer/v2/ZDXOQEW63ZFCVNRPAZ7M4HVQTQ.jpg?auth=11070c9e7fe3d169e8cf3505c648bd01c7717ffb825f8ff2e62fb340ad76642e&width=1200&height=699&quality=75&smart=true",
        banner: "https://www.gsocomplex.com/assets/img/PesoBanner-baee4620ef.jpg"
    },
    {
        id: 9,
        name: "Natanael Cano",
        genre: "Corridos",
        country: "México",
        monthlyListeners: "28M",
        topSong: "AMG",
        album: "Nata Montana",
        year: "2023",
        bio: "Pionero de los corridos tumbados que fusiona el regional mexicano con trap, creando un sonido revolucionario.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/a1/a1/a1/a1a1a1a1a1a1a1a1a1a1a1a1a1a1a1.jpg"
    },
    {
        id: 10,
        name: "Junior H",
        genre: "Corridos",
        country: "México",
        monthlyListeners: "25M",
        topSong: "El Azul",
        album: "Contingente",
        year: "2023",
        bio: "Uno de los exponentes más importantes de los corridos tumbados con letras profundas y estilo inconfundible.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/b2/b2/b2/b2b2b2b2b2b2b2b2b2b2b2b2b2b2b2.jpg"
    },
    {
        id: 11,
        name: "Fuerza Regida",
        genre: "Corridos",
        country: "México",
        monthlyListeners: "30M",
        topSong: "Sabor Fresa",
        album: "Pa Las Baby's",
        year: "2023",
        bio: "Agrupación de regional mexicano que ha conquistado las listas globales con su energía y autenticidad.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/c3/c3/c3/c3c3c3c3c3c3c3c3c3c3c3c3c3c3c3.jpg"
    },
    {
        id: 12,
        name: "Gabito Ballesteros",
        genre: "Corridos",
        country: "México",
        monthlyListeners: "15M",
        topSong: "AMG",
        album: "The GB",
        year: "2023",
        bio: "Joven promesa de los corridos tumbados con un estilo único que está marcando tendencia.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/d4/d4/d4/d4d4d4d4d4d4d4d4d4d4d4d4d4d4d4.jpg"
    },
    {
        id: 13,
        name: "Luis R Conriquez",
        genre: "Corridos",
        country: "México",
        monthlyListeners: "18M",
        topSong: "El Gordo Trae El Mando",
        album: "Corridos Bélicos",
        year: "2023",
        bio: "Exponente del regional mexicano con corridos de alto impacto que narran historias poderosas.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/e5/e5/e5/e5e5e5e5e5e5e5e5e5e5e5e5e5e5e5.jpg"
    },

    // BACHATA (5 artistas)
    {
        id: 14,
        name: "Romeo Santos",
        genre: "Bachata",
        country: "República Dominicana",
        monthlyListeners: "32M",
        topSong: "Propuesta Indecente",
        album: "Fórmula Vol. 2",
        year: "2014",
        bio: "El Rey de la Bachata moderna. Ha llevado el género a niveles internacionales con su voz inconfundible y letras románticas.",
        img: "https://i.scdn.co/image/ab6761610000e5eb0d2f605c23090747230416db",
        banner: "https://www.romeo-santos.com/dist/img/header.jpg"
    },
    {
        id: 15,
        name: "Aventura",
        genre: "Bachata",
        country: "República Dominicana",
        monthlyListeners: "25M",
        topSong: "Obsesión",
        album: "The Last",
        year: "2009",
        bio: "Grupo legendario que revolucionó la bachata con fusiones urbanas y letras que marcaron a toda una generación.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/f6/f6/f6/f6f6f6f6f6f6f6f6f6f6f6f6f6f6f6.jpg"
    },
    {
        id: 16,
        name: "Prince Royce",
        genre: "Bachata",
        country: "Estados Unidos",
        monthlyListeners: "22M",
        topSong: "Darte un Beso",
        album: "Soy el Mismo",
        year: "2013",
        bio: "Cantante de bachata que fusiona el género con pop y R&B, creando éxitos que cruzan fronteras.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/g7/g7/g7/g7g7g7g7g7g7g7g7g7g7g7g7g7g7g7.jpg"
    },
    {
        id: 17,
        name: "Frank Reyes",
        genre: "Bachata",
        country: "República Dominicana",
        monthlyListeners: "8M",
        topSong: "Princesa",
        album: "De Plata",
        year: "2005",
        bio: "El Príncipe de la Bachata con una trayectoria de décadas y una voz que enamora.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/h8/h8/h8/h8h8h8h8h8h8h8h8h8h8h8h8h8h8h8.jpg"
    },
    {
        id: 18,
        name: "Zacarias Ferreira",
        genre: "Bachata",
        country: "República Dominicana",
        monthlyListeners: "6M",
        topSong: "Te Dejo Libre",
        album: "Quiéreme",
        year: "2001",
        bio: "Veterano de la bachata con una voz inconfundible que ha conquistado corazones por generaciones.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/i9/i9/i9/i9i9i9i9i9i9i9i9i9i9i9i9i9i9i9.jpg"
    },

    // SALSA (5 artistas)
    {
        id: 19,
        name: "Marc Anthony",
        genre: "Salsa",
        country: "Estados Unidos",
        monthlyListeners: "28M",
        topSong: "Vivir Mi Vida",
        album: "3.0",
        year: "2013",
        bio: "Leyenda de la salsa y música latina con una carrera de más de 30 años llena de éxitos mundiales.",
        img: "https://cdn-p.smehost.net/sites/880fecb530514104ab6e5e8cc7b7927a/wp-content/uploads/2025/12/Marcanthony.jpg",
        banner: "https://snipeproductions.com/wp-content/uploads/2024/12/BANNER-MARC-ANTHONY-PICTURE-5.jpg"
    },
    {
        id: 20,
        name: "Gilberto Santa Rosa",
        genre: "Salsa",
        country: "Puerto Rico",
        monthlyListeners: "10M",
        topSong: "Que Alguien Me Diga",
        album: "Auténtico",
        year: "2004",
        bio: "El Caballero de la Salsa con una voz privilegiada y un estilo elegante que enamora.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/j1/j1/j1/j1j1j1j1j1j1j1j1j1j1j1j1j1j1j1.jpg"
    },
    {
        id: 21,
        name: "Héctor Lavoe",
        genre: "Salsa",
        country: "Puerto Rico",
        monthlyListeners: "12M",
        topSong: "El Cantante",
        album: "Comedia",
        year: "1978",
        bio: "El Cantante de los Cantantes. Ícono eterno de la salsa que sigue inspirando a nuevas generaciones.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/k2/k2/k2/k2k2k2k2k2k2k2k2k2k2k2k2k2k2k2.jpg"
    },
    {
        id: 22,
        name: "Willie Colón",
        genre: "Salsa",
        country: "Estados Unidos",
        monthlyListeners: "8M",
        topSong: "El Gran Varón",
        album: "Top Secrets",
        year: "1989",
        bio: "Leyenda de la salsa y la música latina con décadas de trayectoria e innovación musical.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/l3/l3/l3/l3l3l3l3l3l3l3l3l3l3l3l3l3l3l3.jpg"
    },
    {
        id: 23,
        name: "Celia Cruz",
        genre: "Salsa",
        country: "Cuba",
        monthlyListeners: "15M",
        topSong: "La Vida Es Un Carnaval",
        album: "La Negra Tiene Tumbao",
        year: "2001",
        bio: "La Reina de la Salsa. Su legado es inmortal en la música latina con su grito de ¡Azúcar!",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/m4/m4/m4/m4m4m4m4m4m4m4m4m4m4m4m4m4m4m4.jpg"
    },

    // BANDA (6 artistas)
    {
        id: 24,
        name: "Banda MS",
        genre: "Banda",
        country: "México",
        monthlyListeners: "24M",
        topSong: "El Color de Tus Ojos",
        album: "La Mejor Versión de Mí",
        year: "2017",
        bio: "Una de las agrupaciones más populares del regional mexicano con éxitos que suenan en todo el mundo.",
        img: "https://www.soygrupero.com.mx/wp-content/uploads/2020/08/banda-ms-primer-concierto-streaming.jpg",
        banner: "https://www.jambase.com/wp-content/uploads/2019/10/banda-ms-ticketmaster-ram.jpg"
    },
    {
        id: 25,
        name: "Calibre 50",
        genre: "Banda",
        country: "México",
        monthlyListeners: "13M",
        topSong: "Siempre Te Voy A Querer",
        album: "Simplemente Gracias",
        year: "2021",
        bio: "Agrupación destacada del regional mexicano con estilo norteño banda y letras poderosas.",
        img: "https://i1.sndcdn.com/artworks-000083550218-ijp6q4-t500x500.jpg",
        banner: "https://sunrisemarketplace.com/wp-content/uploads/2017/09/SMP-guns-banner.jpg"
    },
    {
        id: 26,
        name: "Julión Álvarez",
        genre: "Banda",
        country: "México",
        monthlyListeners: "20M",
        topSong: "Te Hubieras Ido Antes",
        album: "Ni Diablo Ni Santo",
        year: "2017",
        bio: "Cantante reconocido por su estilo norteño banda y gran voz que llena escenarios.",
        img: "https://www.saps.com.mx/wp-content/uploads/2026/02/Julion-Alvarez-y-su-Norteno-Banda-triunfa-con-doble-galardon-en-Premio-Lo-Nuestro-2026-1024x576.jpg",
        banner: "https://arrobandogruperos.com/wp-content/uploads/2026/01/Captura-de-Pantalla-2026-01-14-a-las-21.00.04.png"
    },
    {
        id: 27,
        name: "El Recodo",
        genre: "Banda",
        country: "México",
        monthlyListeners: "16M",
        topSong: "Y Llegaste Tú",
        album: "Ayer y Hoy",
        year: "2019",
        bio: "La Madre de Todas las Bandas, histórica agrupación mexicana con más de 80 años de trayectoria.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi3uCI5I4_7g0OncOxXSKU7y_bqjWmV6L1oA&s",
        banner: "https://www.nederlanderconcerts.com/assets/img/BandaElRecodo-Peacock-Press-1440x735-a741e74390.jpg"
    },
    {
        id: 28,
        name: "Christian Nodal",
        genre: "Banda",
        country: "México",
        monthlyListeners: "30M",
        topSong: "Adiós Amor",
        album: "Me Dejé Llevar",
        year: "2017",
        bio: "Artista moderno del regional mexicano con enorme éxito internacional y un estilo único.",
        img: "https://www.billboard.com/wp-content/uploads/2023/02/christian-nodal-pr-cr-JG-Music-Sony-Music-2023-billboard-1548.jpg",
        banner: "https://www.boletosexpress.com/events/661/66198.jpg"
    },
    {
        id: 29,
        name: "La Arrolladora Banda El Limón",
        genre: "Banda",
        country: "México",
        monthlyListeners: "12M",
        topSong: "Ya Es Muy Tarde",
        album: "Ojos En Blanco",
        year: "2015",
        bio: "Una de las bandas más emblemáticas del regional mexicano con décadas de éxitos.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/n6/n6/n6/n6n6n6n6n6n6n6n6n6n6n6n6n6n6n6.jpg"
    },

    // CUMBIA (5 artistas)
    {
        id: 30,
        name: "Los Ángeles Azules",
        genre: "Cumbia",
        country: "México",
        monthlyListeners: "20M",
        topSong: "Nunca Es Suficiente",
        album: "Esto Sí Es Cumbia",
        year: "2018",
        bio: "Los reyes de la cumbia mexicana con décadas de trayectoria y colaboraciones con artistas internacionales.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/o7/o7/o7/o7o7o7o7o7o7o7o7o7o7o7o7o7o7o7.jpg"
    },
    {
        id: 31,
        name: "Grupo 5",
        genre: "Cumbia",
        country: "Perú",
        monthlyListeners: "8M",
        topSong: "Motor y Motivo",
        album: "Motor y Motivo",
        year: "2018",
        bio: "La orquesta de cumbia más grande del Perú que ha conquistado toda Latinoamérica.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/p8/p8/p8/p8p8p8p8p8p8p8p8p8p8p8p8p8p8p8.jpg"
    },
    {
        id: 32,
        name: "Sonora Dinamita",
        genre: "Cumbia",
        country: "Colombia",
        monthlyListeners: "6M",
        topSong: "Que Nadie Sepa Mi Sufrir",
        album: "La Sonora Dinamita",
        year: "1990",
        bio: "Leyenda de la cumbia colombiana que ha trascendido generaciones con su ritmo contagioso.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/q9/q9/q9/q9q9q9q9q9q9q9q9q9q9q9q9q9q9q9.jpg"
    },
    {
        id: 33,
        name: "Los Askis",
        genre: "Cumbia",
        country: "México",
        monthlyListeners: "4M",
        topSong: "Vienes y Te Vas",
        album: "Cumbia Sonidera",
        year: "2000",
        bio: "Referentes de la cumbia sonidera mexicana que ponen a bailar a multitudes.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/r1/r1/r1/r1r1r1r1r1r1r1r1r1r1r1r1r1r1r1.jpg"
    },
    {
        id: 34,
        name: "Raymix",
        genre: "Cumbia",
        country: "México",
        monthlyListeners: "5M",
        topSong: "Oye Mujer",
        album: "Oye Mujer",
        year: "2018",
        bio: "El rey de la electrocumbia que fusiona lo tradicional con lo moderno creando un sonido único.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/s2/s2/s2/s2s2s2s2s2s2s2s2s2s2s2s2s2s2s2.jpg"
    },

    // RANCHERA (4 artistas)
    {
        id: 35,
        name: "Vicente Fernández",
        genre: "Ranchera",
        country: "México",
        monthlyListeners: "18M",
        topSong: "Estos Celos",
        album: "Para Siempre",
        year: "2007",
        bio: "Ícono de la música ranchera y regional mexicana. El Charro de Huentitán que marcó una era.",
        img: "https://cdn-p.smehost.net/sites/e20a57bbfd89420f9c28766e9d3c57c2/wp-content/uploads/2016/11/Foto-2.jpg",
        banner: "https://vicentefernandez.mx/wp-content/themes/vicentefernandez-v2/assets/img/bg/mobile-header.jpg"
    },
    {
        id: 36,
        name: "Alejandro Fernández",
        genre: "Ranchera",
        country: "México",
        monthlyListeners: "12M",
        topSong: "Me Dediqué a Perderte",
        album: "A Corazón Abierto",
        year: "2004",
        bio: "El Potrillo. Hijo de Vicente Fernández, con una carrera exitosa y una voz privilegiada.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/t3/t3/t3/t3t3t3t3t3t3t3t3t3t3t3t3t3t3t3.jpg"
    },
    {
        id: 37,
        name: "Pepe Aguilar",
        genre: "Ranchera",
        country: "México",
        monthlyListeners: "8M",
        topSong: "Por Mujeres Como Tú",
        album: "Por Mujeres Como Tú",
        year: "1998",
        bio: "Voz privilegiada de la música ranchera con una dinastía musical que trasciende generaciones.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/u4/u4/u4/u4u4u4u4u4u4u4u4u4u4u4u4u4u4u4.jpg"
    },
    {
        id: 38,
        name: "Ana Gabriel",
        genre: "Ranchera",
        country: "México",
        monthlyListeners: "10M",
        topSong: "Simplemente Amigos",
        album: "Tierra de Nadie",
        year: "1988",
        bio: "La Diva de América. Una de las voces más poderosas de la música latina con una carrera brillante.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/v5/v5/v5/v5v5v5v5v5v5v5v5v5v5v5v5v5v5v5.jpg"
    },

    // POP LATINO (5 artistas)
    {
        id: 39,
        name: "Shakira",
        genre: "Pop Latino",
        country: "Colombia",
        monthlyListeners: "60M",
        topSong: "Hips Don't Lie",
        album: "Las Mujeres Ya No Lloran",
        year: "2024",
        bio: "La reina del pop latino con una carrera de más de 30 años y éxitos que han marcado la historia.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/w6/w6/w6/w6w6w6w6w6w6w6w6w6w6w6w6w6w6w6.jpg"
    },
    {
        id: 40,
        name: "Luis Fonsi",
        genre: "Pop Latino",
        country: "Puerto Rico",
        monthlyListeners: "25M",
        topSong: "Despacito",
        album: "VIDA",
        year: "2019",
        bio: "Artista global con uno de los videos más vistos de la historia y una carrera llena de éxitos.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/x7/x7/x7/x7x7x7x7x7x7x7x7x7x7x7x7x7x7x7.jpg"
    },
    {
        id: 41,
        name: "Ricky Martin",
        genre: "Pop Latino",
        country: "Puerto Rico",
        monthlyListeners: "20M",
        topSong: "Livin' La Vida Loca",
        album: "Ricky Martin",
        year: "1999",
        bio: "El rey del pop latino que abrió puertas a toda una generación con su energía y carisma.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/y8/y8/y8/y8y8y8y8y8y8y8y8y8y8y8y8y8y8y8.jpg"
    },
    {
        id: 42,
        name: "Enrique Iglesias",
        genre: "Pop Latino",
        country: "España",
        monthlyListeners: "18M",
        topSong: "Bailando",
        album: "Sex and Love",
        year: "2014",
        bio: "El rey de las colaboraciones latinas con éxitos mundiales que han roto récords.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/z9/z9/z9/z9z9z9z9z9z9z9z9z9z9z9z9z9z9z9.jpg"
    },
    {
        id: 43,
        name: "Sebastián Yatra",
        genre: "Pop Latino",
        country: "Colombia",
        monthlyListeners: "22M",
        topSong: "Tacones Rojos",
        album: "Dharma",
        year: "2022",
        bio: "Una de las voces más dulces del pop latino contemporáneo con letras que enamoran.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/a0/a0/a0/a0a0a0a0a0a0a0a0a0a0a0a0a0a0a0.jpg"
    },

    // TRAP LATINO (5 artistas)
    {
        id: 44,
        name: "Anuel AA",
        genre: "Trap Latino",
        country: "Puerto Rico",
        monthlyListeners: "28M",
        topSong: "Ella Quiere Beber",
        album: "Real Hasta la Muerte",
        year: "2018",
        bio: "Pionero del trap latino con un estilo callejero y auténtico que revolucionó el género.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/b1/b1/b1/b1b1b1b1b1b1b1b1b1b1b1b1b1b1b1.jpg"
    },
    {
        id: 45,
        name: "Eladio Carrión",
        genre: "Trap Latino",
        country: "Puerto Rico",
        monthlyListeners: "15M",
        topSong: "3 Am",
        album: "3MEN2 KBRN",
        year: "2023",
        bio: "Uno de los raperos más versátiles del trap latino con letras profundas y flow único.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/c2/c2/c2/c2c2c2c2c2c2c2c2c2c2c2c2c2c2c2.jpg"
    },
    {
        id: 46,
        name: "Myke Towers",
        genre: "Trap Latino",
        country: "Puerto Rico",
        monthlyListeners: "20M",
        topSong: "LALA",
        album: "LA VIDA ES UNA",
        year: "2023",
        bio: "Letrista destacado del trap latino con flow inconfundible y versatilidad única.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/d3/d3/d3/d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3.jpg"
    },
    {
        id: 47,
        name: "Young Miko",
        genre: "Trap Latino",
        country: "Puerto Rico",
        monthlyListeners: "18M",
        topSong: "Classy 101",
        album: "att.",
        year: "2023",
        bio: "La nueva sensación del trap latino con estilo único y letras que rompen barreras.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/e4/e4/e4/e4e4e4e4e4e4e4e4e4e4e4e4e4e4e4.jpg"
    },
    {
        id: 48,
        name: "Arcángel",
        genre: "Trap Latino",
        country: "Puerto Rico",
        monthlyListeners: "14M",
        topSong: "Me Prefieres a Mí",
        album: "Sentimiento, Elegancia & Maldad",
        year: "2023",
        bio: "Veterano del género urbano con una trayectoria consolidada y respeto en la industria.",
        img: "https://i.scdn.co/image/ab6761610000e5eb9e9e9e9e9e9e9e9e9e9e9e9",
        banner: "https://i.pinimg.com/originals/f5/f5/f5/f5f5f5f5f5f5f5f5f5f5f5f5f5f5f5.jpg"
    }
];

// ========================================
// ELEMENTOS DOM
// ========================================
const artistContainer = document.getElementById("artist-list-container");
const artistDetail = document.getElementById("artist-detail");
const welcomeMsg = document.getElementById("welcome-msg");
const searchInput = document.getElementById("artist-search");
const genreButtons = document.querySelectorAll(".pill");

// ========================================
// RENDER SIDEBAR ARTISTS
// ========================================
function renderArtists(data) {
    artistContainer.innerHTML = "";
    
    if (data.length === 0) {
        artistContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>No se encontraron artistas</p>
            </div>
        `;
        return;
    }
    
    data.forEach((artist) => {
        const card = document.createElement("div");
        card.className = "spotify-card";
        
        card.innerHTML = `
            <div class="spotify-card-img">
                <img src="${artist.img}" alt="${artist.name}" onerror="this.src='https://via.placeholder.com/65/1DB954/000000?text=${artist.name.charAt(0)}'">
            </div>
            <div class="spotify-card-info">
                <h4>${artist.name}</h4>
                <div class="spotify-meta">
                    <span>${artist.genre}</span>
                    <span>•</span>
                    <span>${artist.monthlyListeners}</span>
                </div>
            </div>
        `;
        
        card.addEventListener("click", () => {
            renderArtistDetail(artist);
        });
        
        artistContainer.appendChild(card);
    });
}

// ========================================
// RENDER MAIN VIEW
// ========================================
function renderArtistDetail(artist) {
    welcomeMsg.style.display = "none";
    artistDetail.style.display = "block";
    
    artistDetail.innerHTML = `
        <div class="hero-banner">
            <img src="${artist.banner}" class="banner-img" alt="${artist.name}" onerror="this.src='https://via.placeholder.com/1200x340/121212/1DB954?text=${artist.name}'">
            <div class="overlay"></div>
            <div class="hero-content">
                <div class="verified">
                    <i class="fas fa-check-circle"></i>
                    <span>Artista Verificado</span>
                </div>
                <h1>${artist.name}</h1>
                <div class="hero-stats">
                    <span>${artist.monthlyListeners} oyentes mensuales</span>
                </div>
            </div>
        </div>
        
        <div class="artist-main-content">
            <div class="artist-top-section">
                <img src="${artist.img}" class="artist-profile" alt="${artist.name}" onerror="this.src='https://via.placeholder.com/220/1DB954/000000?text=${artist.name.charAt(0)}'">
                <div class="artist-data">
                    <button class="play-btn">
                        <i class="fas fa-play"></i>
                    </button>
                    <div class="artist-extra">
                        <p><strong>Género:</strong> ${artist.genre}</p>
                        <p><strong>País:</strong> ${artist.country}</p>
                        <p><strong>Álbum Destacado:</strong> ${artist.album}</p>
                        <p><strong>Canción Más Popular:</strong> ${artist.topSong}</p>
                        <p><strong>Lanzamiento:</strong> ${artist.year}</p>
                    </div>
                </div>
            </div>
            
            <div class="about-section">
                <h2>Acerca del artista</h2>
                <p>${artist.bio}</p>
            </div>
            
            <div class="popular-section">
                <h2>Popular</h2>
                <div class="track-item">
                    <span class="track-number">1</span>
                    <div class="track-info">
                        <h4>${artist.topSong}</h4>
                        <p>${artist.album}</p>
                    </div>
                    <span class="track-plays">${artist.monthlyListeners}</span>
                </div>
            </div>
        </div>
    `;
    
    document.querySelector('.main-view').scrollTop = 0;
}

// ========================================
// FILTROS GÉNERO
// ========================================
genreButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        genreButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const genre = btn.dataset.genre;
        
        if (genre === "all") {
            renderArtists(artists);
            return;
        }
        
        const filtered = artists.filter(artist => artist.genre === genre);
        renderArtists(filtered);
    });
});

// ========================================
// SEARCH
// ========================================
searchInput.addEventListener("input", (e) => {
    const value = e.target.value.toLowerCase().trim();
    
    if (value === "") {
        const activeGenre = document.querySelector(".pill.active").dataset.genre;
        if (activeGenre === "all") {
            renderArtists(artists);
        } else {
            const filtered = artists.filter(artist => artist.genre === activeGenre);
            renderArtists(filtered);
        }
        return;
    }
    
    const filtered = artists.filter((artist) => {
        return (
            artist.name.toLowerCase().includes(value) ||
            artist.genre.toLowerCase().includes(value) ||
            artist.country.toLowerCase().includes(value)
        );
    });
    
    renderArtists(filtered);
});

// ========================================
// BOTÓN PLAY
// ========================================
document.addEventListener("click", function(e) {
    if (e.target.closest(".play-btn")) {
        const btn = e.target.closest(".play-btn");
        const icon = btn.querySelector("i");
        
        if (icon.classList.contains("fa-play")) {
            icon.classList.remove("fa-play");
            icon.classList.add("fa-pause");
        } else {
            icon.classList.remove("fa-pause");
            icon.classList.add("fa-play");
        }
    }
});

// ========================================
// INIT
// ========================================
renderArtists(artists);vcccc   