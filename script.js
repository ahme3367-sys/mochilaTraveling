// --- BASE DE DATOS DE VIAJES (MUNDIAL) ---
const travelData = {
    // --- EUROPA ---
    "paris": {
        vuelos: [{ titulo: "Iberia IB300", desc: "Madrid ➝ París. Salida 08:00.", tag: "live", tagText: "🔴 Embarcando" }, { titulo: "Air France", desc: "Clase Turista. Directo.", tag: "", tagText: "" }],
        hoteles: [{ titulo: "Hotel Le Meurice", desc: "Lujo frente a Tullerías.", tag: "top", tagText: "💎 Top Lujo" }, { titulo: "ibis Styles", desc: "Económico, centro.", tag: "", tagText: "" }],
        transporte: [{ titulo: "Metro", desc: "Pase Navigo Zonas 1-3.", tag: "", tagText: "" }, { titulo: "Taxi G7", desc: "App disponible.", tag: "live", tagText: "🚖 5 cerca" }],
        restaurantes: [{ titulo: "L'Entrecôte", desc: "Filete con salsa secreta.", tag: "tipico", tagText: "🍽️ Clásico" }, { titulo: "Pierre Hermé", desc: "Macarons famosos.", tag: "tipico", tagText: "🥐 Dulce" }],
        excursiones: [{ titulo: "Museo Louvre", desc: "Entrada VIP Mona Lisa.", tag: "top", tagText: "🏆 #1" }, { titulo: "Torre Eiffel", desc: "Subida nocturna.", tag: "", tagText: "" }]
    },
    "londres": {
        vuelos: [{titulo: "British Airways", desc: "Directo a Heathrow.", tag: "live", tagText: "🔴 En puerta"}, {titulo: "EasyJet", desc: "Económico a Gatwick.", tag: "", tagText: ""}],
        hoteles: [{titulo: "The Ritz", desc: "Lujo británico.", tag: "top", tagText: "💎 Real"}, {titulo: "Generator Hostel", desc: "Moderno y céntrico.", tag: "", tagText: ""}],
        transporte: [{titulo: "The Tube", desc: "Oyster Card zonas 1-6.", tag: "", tagText: ""}, {titulo: "Black Cab", desc: "Taxi icónico.", tag: "tipico", tagText: "🚖 Clásico"}],
        restaurantes: [{titulo: "Dishoom", desc: "Comida india Bombay.", tag: "top", tagText: "⭐ Popular"}, {titulo: "Poppie's", desc: "Fish & Chips.", tag: "tipico", tagText: "🐟 Local"}],
        excursiones: [{titulo: "London Eye", desc: "Noria con vistas.", tag: "top", tagText: "🎡 Vistas"}, {titulo: "Harry Potter", desc: "Tour de estudios.", tag: "", tagText: ""}]
    },
    "roma": {
        vuelos: [{ titulo: "ITA Airways", desc: "Directo a Fiumicino.", tag: "", tagText: "" }, { titulo: "Ryanair", desc: "Low cost a Ciampino.", tag: "live", tagText: "🔴 Últimos" }],
        hoteles: [{ titulo: "Hotel Artemide", desc: "Cerca de Fontana di Trevi.", tag: "top", tagText: "❤️ Romántico" }, { titulo: "YellowSquare", desc: "Hostel joven.", tag: "", tagText: "" }],
        transporte: [{ titulo: "Vespa", desc: "Alquiler de moto.", tag: "tipico", tagText: "🛵 Aventura" }, { titulo: "Metro", desc: "Líneas A y B.", tag: "", tagText: "" }],
        restaurantes: [{ titulo: "Da Enzo", desc: "Carbonara auténtica.", tag: "top", tagText: "🍝 Top" }, { titulo: "Giolitti", desc: "Heladería histórica.", tag: "tipico", tagText: "🍦 Gelato" }],
        excursiones: [{ titulo: "Coliseo", desc: "Tour gladiadores.", tag: "top", tagText: "🏛️ Historia" }, { titulo: "Vaticano", desc: "Capilla Sixtina.", tag: "", tagText: "" }]
    },
    "berlin": {
        vuelos: [{titulo: "Lufthansa", desc: "Vía Múnich.", tag: "", tagText: ""}, {titulo: "Ryanair", desc: "Directo Brandeburgo.", tag: "live", tagText: "🔴 Aterrizado"}],
        hoteles: [{titulo: "Hotel Adlon", desc: "Puerta de Brandeburgo.", tag: "top", tagText: "💎 Histórico"}, {titulo: "Circus Hostel", desc: "Barrio Mitte.", tag: "", tagText: ""}],
        transporte: [{titulo: "U-Bahn", desc: "Tren eficiente.", tag: "", tagText: ""}, {titulo: "Bicicleta", desc: "Ciudad plana.", tag: "tipico", tagText: "🚲 Eco"}],
        restaurantes: [{titulo: "Mustafa's", desc: "Kebab famoso.", tag: "top", tagText: "🥙 Fila"}, {titulo: "Curry 36", desc: "Currywurst.", tag: "tipico", tagText: "🌭 Típico"}],
        excursiones: [{titulo: "Muro de Berlín", desc: "East Side Gallery.", tag: "top", tagText: "🎨 Arte"}, {titulo: "Isla Museos", desc: "Patrimonio UNESCO.", tag: "", tagText: ""}]
    },
    "amsterdam": {
        vuelos: [{titulo: "KLM", desc: "Directo Schiphol.", tag: "top", tagText: "👑 Real"}, {titulo: "Transavia", desc: "Low cost.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Pulitzer", desc: "Casas en canales.", tag: "top", tagText: "💎 Encanto"}, {titulo: "Flying Pig", desc: "Mochileros.", tag: "", tagText: ""}],
        transporte: [{titulo: "Tranvía", desc: "Conecta todo.", tag: "", tagText: ""}, {titulo: "Bici", desc: "Estilo local.", tag: "tipico", tagText: "🚲 #1"}],
        restaurantes: [{titulo: "Pancakes", desc: "Tortitas gigantes.", tag: "tipico", tagText: "🥞 Dulce"}, {titulo: "Moeders", desc: "Comida casera.", tag: "", tagText: ""}],
        excursiones: [{titulo: "Van Gogh", desc: "Museo de arte.", tag: "top", tagText: "🌻 Arte"}, {titulo: "Barco", desc: "Paseo canales.", tag: "", tagText: ""}]
    },
    "barcelona": {
        vuelos: [{titulo: "Vueling", desc: "Muchas frecuencias.", tag: "live", tagText: "🔴 Retrasado"}, {titulo: "Iberia", desc: "Puente aéreo.", tag: "", tagText: ""}],
        hoteles: [{titulo: "W Barcelona", desc: "Hotel Vela.", tag: "top", tagText: "💎 Lujo"}, {titulo: "Hotel Jazz", desc: "Céntrico.", tag: "", tagText: ""}],
        transporte: [{titulo: "Metro", desc: "T-Casual.", tag: "", tagText: ""}, {titulo: "Aerobús", desc: "Directo aeropuerto.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Can Culleretes", desc: "El más antiguo.", tag: "tipico", tagText: "🥘 Historia"}, {titulo: "Tickets", desc: "Tapas modernas.", tag: "top", tagText: "⭐ Michelin"}],
        excursiones: [{titulo: "Sagrada Familia", desc: "Gaudí.", tag: "top", tagText: "🏗️ Único"}, {titulo: "Park Güell", desc: "Jardines.", tag: "", tagText: ""}]
    },
    "lisboa": {
        vuelos: [{titulo: "TAP", desc: "Hub principal.", tag: "live", tagText: "🔴 Retrasado"}, {titulo: "EasyJet", desc: "Terminal 2.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Pestana", desc: "Palacio.", tag: "top", tagText: "💎 Lujo"}, {titulo: "Destination", desc: "Hostel en estación.", tag: "", tagText: ""}],
        transporte: [{titulo: "Tranvía 28", desc: "Turístico.", tag: "tipico", tagText: "🚃 Icono"}, {titulo: "Tuk-Tuk", desc: "Subir colinas.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Belém", desc: "Pasteis de nata.", tag: "top", tagText: "🥧 Dulce"}, {titulo: "Time Out", desc: "Mercado.", tag: "", tagText: ""}],
        excursiones: [{titulo: "Sintra", desc: "Palacios.", tag: "top", tagText: "🏰 Cuento"}, {titulo: "Torre Belém", desc: "Fortaleza.", tag: "", tagText: ""}]
    },
    "viena": {
        vuelos: [{titulo: "Austrian", desc: "Elegante.", tag: "", tagText: ""}, {titulo: "Ryanair", desc: "Terminal 1.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Sacher", desc: "Tarta famosa.", tag: "top", tagText: "💎 Imperial"}, {titulo: "Motel One", desc: "Diseño.", tag: "", tagText: ""}],
        transporte: [{titulo: "U-Bahn", desc: "Metro.", tag: "", tagText: ""}, {titulo: "Fiaker", desc: "Carruaje.", tag: "tipico", tagText: "🐴 Romántico"}],
        restaurantes: [{titulo: "Figlmüller", desc: "Schnitzel gigante.", tag: "tipico", tagText: "🥩 Carne"}, {titulo: "Café Central", desc: "Histórico.", tag: "top", tagText: "☕ Café"}],
        excursiones: [{titulo: "Schönbrunn", desc: "Palacio.", tag: "top", tagText: "👑 Sisi"}, {titulo: "Ópera", desc: "Música.", tag: "", tagText: ""}]
    },
    "praga": {
        vuelos: [{titulo: "Czech Air", desc: "Directo.", tag: "", tagText: ""}, {titulo: "Smartwings", desc: "Vacacional.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Four Seasons", desc: "Vistas castillo.", tag: "top", tagText: "💎 Lujo"}, {titulo: "Sophie's", desc: "Hostel.", tag: "", tagText: ""}],
        transporte: [{titulo: "Tranvía", desc: "Panorámico.", tag: "", tagText: ""}, {titulo: "Metro", desc: "Profundo.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "U Fleků", desc: "Cervecería 1499.", tag: "tipico", tagText: "🍺 Birra"}, {titulo: "Field", desc: "Moderno.", tag: "top", tagText: "⭐ Michelin"}],
        excursiones: [{titulo: "Puente Carlos", desc: "Amanecer.", tag: "top", tagText: "🌉 Icono"}, {titulo: "Castillo", desc: "Enorme.", tag: "", tagText: ""}]
    },
    "atenas": {
        vuelos: [{titulo: "Aegean", desc: "Regional.", tag: "", tagText: ""}, {titulo: "Sky Express", desc: "Islas.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Grande Bretagne", desc: "Lujo.", tag: "top", tagText: "💎 Plaza"}, {titulo: "Backpackers", desc: "Vistas.", tag: "", tagText: ""}],
        transporte: [{titulo: "Metro", desc: "Museo dentro.", tag: "", tagText: ""}, {titulo: "Taxi Beat", desc: "App.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "O Thanasis", desc: "Kebab.", tag: "tipico", tagText: "🥙 Rápido"}, {titulo: "Dionysos", desc: "Vistas Partenón.", tag: "top", tagText: "🏛️ Cena"}],
        excursiones: [{titulo: "Acrópolis", desc: "Historia.", tag: "top", tagText: "🏛️ Mundial"}, {titulo: "Plaka", desc: "Barrio antiguo.", tag: "tipico", tagText: "🚶‍♂️ Paseo"}]
    },
    "santorini": {
        vuelos: [{titulo: "Volotea", desc: "Verano.", tag: "live", tagText: "🔴 Estacional"}, {titulo: "Olympic", desc: "Desde Atenas.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Katikies", desc: "Cueva Oia.", tag: "top", tagText: "💎 Luna Miel"}, {titulo: "Camping", desc: "Económico.", tag: "", tagText: ""}],
        transporte: [{titulo: "Quad", desc: "Aventura.", tag: "tipico", tagText: "🚜 Fun"}, {titulo: "Bus", desc: "KTEL.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Metaxi Mas", desc: "El mejor.", tag: "top", tagText: "🥘 Oculto"}, {titulo: "Lucky's", desc: "Souvlaki.", tag: "tipico", tagText: "🌯 Snack"}],
        excursiones: [{titulo: "Oia Sunset", desc: "Famoso.", tag: "top", tagText: "🌅 Foto"}, {titulo: "Volcán", desc: "Barco.", tag: "", tagText: ""}]
    },
    "reykjavik": {
        vuelos: [{titulo: "Icelandair", desc: "Stopover.", tag: "top", tagText: "🇮🇸 Azul"}, {titulo: "Play", desc: "Low cost.", tag: "", tagText: ""}],
        hoteles: [{titulo: "The Retreat", desc: "Laguna Azul.", tag: "top", tagText: "💎 Spa"}, {titulo: "Kex Hostel", desc: "Fábrica.", tag: "", tagText: ""}],
        transporte: [{titulo: "Coche 4x4", desc: "Ruta.", tag: "tipico", tagText: "🚙 Roadtrip"}, {titulo: "Flybus", desc: "Aeropuerto.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Dill", desc: "Nórdico.", tag: "top", tagText: "🌿 Michelin"}, {titulo: "Hot Dog", desc: "Puesto famoso.", tag: "tipico", tagText: "🌭 Rico"}],
        excursiones: [{titulo: "Blue Lagoon", desc: "Termas.", tag: "top", tagText: "💧 Relax"}, {titulo: "Auroras", desc: "Invierno.", tag: "tipico", tagText: "✨ Magia"}]
    },

    // --- AMÉRICA ---
    "cancun": {
        vuelos: [{ titulo: "Aeroméxico", desc: "Desde CDMX.", tag: "live", tagText: "🔴 Aterrizando" }, { titulo: "Volaris", desc: "Low cost.", tag: "", tagText: "" }],
        hoteles: [{ titulo: "Xcaret", desc: "All-Inclusive.", tag: "top", tagText: "🏆 Resort" }, { titulo: "Selina", desc: "Zona Hotelera.", tag: "", tagText: "" }],
        transporte: [{ titulo: "ADO", desc: "Bus cómodo.", tag: "", tagText: "" }, { titulo: "Colectivo", desc: "Económico.", tag: "tipico", tagText: "🚌 Local" }],
        restaurantes: [{ titulo: "La Habichuela", desc: "Maya.", tag: "tipico", tagText: "🌮 Maya" }, { titulo: "Mercado 28", desc: "Antojitos.", tag: "tipico", tagText: "🌶️ Street" }],
        excursiones: [{ titulo: "Chichén Itzá", desc: "Maravilla.", tag: "top", tagText: "🏛️ Historia" }, { titulo: "Cenote", desc: "Snorkel.", tag: "top", tagText: "💧 Agua" }]
    },
    "nueva york": {
        vuelos: [{ titulo: "American AA", desc: "Directo JFK.", tag: "live", tagText: "🔴 Retrasado" }, { titulo: "Delta", desc: "LaGuardia.", tag: "", tagText: "" }],
        hoteles: [{ titulo: "The Plaza", desc: "Central Park.", tag: "top", tagText: "💎 Película" }, { titulo: "Pod 51", desc: "Midtown.", tag: "", tagText: "" }],
        transporte: [{ titulo: "MetroCard", desc: "24/7.", tag: "", tagText: "" }, { titulo: "Yellow Cab", desc: "Taxi.", tag: "tipico", tagText: "🚖 Icono" }],
        restaurantes: [{ titulo: "Joe's Pizza", desc: "Slice.", tag: "tipico", tagText: "🍕 Pizza" }, { titulo: "Katz's", desc: "Pastrami.", tag: "top", tagText: "🍖 Histórico" }],
        excursiones: [{ titulo: "Estatua Libertad", desc: "Ferry.", tag: "top", tagText: "🗽 Icono" }, { titulo: "Broadway", desc: "Teatro.", tag: "", tagText: "" }]
    },
    "las vegas": {
        vuelos: [{titulo: "Delta", desc: "Nacional.", tag: "", tagText: ""}, {titulo: "Jet Privado", desc: "Ejecutivo.", tag: "top", tagText: "💎 VIP"}],
        hoteles: [{titulo: "Bellagio", desc: "Fuentes.", tag: "top", tagText: "⛲ Clásico"}, {titulo: "Circus", desc: "Familiar.", tag: "", tagText: ""}],
        transporte: [{titulo: "The Deuce", desc: "Bus Strip.", tag: "", tagText: ""}, {titulo: "Monorraíl", desc: "Hoteles.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Hell's Kitchen", desc: "Ramsay.", tag: "top", tagText: "🔥 TV"}, {titulo: "Buffet", desc: "Infinito.", tag: "tipico", tagText: "🍽️ Gula"}],
        excursiones: [{titulo: "Gran Cañón", desc: "Helicóptero.", tag: "top", tagText: "🚁 Naturaleza"}, {titulo: "Casinos", desc: "Blackjack.", tag: "tipico", tagText: "🎲 Juego"}]
    },
    "miami": {
        vuelos: [{titulo: "American", desc: "Hub MIA.", tag: "live", tagText: "🔴 En puerta"}, {titulo: "Latam", desc: "Suramérica.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Fontainebleau", desc: "Fiesta.", tag: "top", tagText: "💎 Famosos"}, {titulo: "Art Deco", desc: "Ocean Drive.", tag: "tipico", tagText: "🎨 Estilo"}],
        transporte: [{titulo: "Uber", desc: "Necesario.", tag: "", tagText: ""}, {titulo: "Metromover", desc: "Gratis centro.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Versailles", desc: "Cubano.", tag: "tipico", tagText: "🇨🇺 Cubano"}, {titulo: "Joe's Crab", desc: "Cangrejo.", tag: "top", tagText: "🦀 Exclusivo"}],
        excursiones: [{titulo: "Wynwood", desc: "Grafitis.", tag: "", tagText: ""}, {titulo: "Everglades", desc: "Cocodrilos.", tag: "tipico", tagText: "🐊 Aventura"}]
    },
    "toronto": {
        vuelos: [{titulo: "Air Canada", desc: "Directo.", tag: "live", tagText: "🔴 Embarcando"}, {titulo: "WestJet", desc: "Local.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Fairmont", desc: "Histórico.", tag: "top", tagText: "💎 Elegante"}, {titulo: "Drake", desc: "Boutique.", tag: "", tagText: ""}],
        transporte: [{titulo: "TTC", desc: "Metro/Bus.", tag: "", tagText: ""}, {titulo: "UP Express", desc: "Aeropuerto.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "CN Tower", desc: "Giratorio.", tag: "top", tagText: "🍽️ Vistas"}, {titulo: "Market", desc: "Bacon.", tag: "tipico", tagText: "🥓 Local"}],
        excursiones: [{titulo: "Niágara", desc: "Cataratas.", tag: "top", tagText: "💧 Maravilla"}, {titulo: "Islas", desc: "Ferry.", tag: "", tagText: ""}]
    },
    "rio de janeiro": {
        vuelos: [{titulo: "LATAM", desc: "Galeão.", tag: "", tagText: ""}, {titulo: "Gol", desc: "Doméstico.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Copacabana", desc: "Palace.", tag: "top", tagText: "💎 Lujo"}, {titulo: "Selina", desc: "Lapa.", tag: "", tagText: ""}],
        transporte: [{titulo: "Metro", desc: "Seguro.", tag: "", tagText: ""}, {titulo: "Uber", desc: "Noche.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Colombo", desc: "Café.", tag: "top", tagText: "☕ Historia"}, {titulo: "Garota", desc: "Churrasco.", tag: "tipico", tagText: "🥩 Carne"}],
        excursiones: [{titulo: "Cristo", desc: "Corcovado.", tag: "top", tagText: "✝️ Maravilla"}, {titulo: "Pan Azúcar", desc: "Teleférico.", tag: "", tagText: ""}]
    },
    "buenos aires": {
        vuelos: [{titulo: "Aerolíneas", desc: "Ezeiza.", tag: "live", tagText: "🔴 Retrasado"}, {titulo: "Iberia", desc: "Directo.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Alvear", desc: "Recoleta.", tag: "top", tagText: "💎 Clásico"}, {titulo: "Palermo", desc: "Loft.", tag: "", tagText: ""}],
        transporte: [{titulo: "Subte", desc: "Metro.", tag: "", tagText: ""}, {titulo: "Colectivo", desc: "Bus.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Don Julio", desc: "Parrilla.", tag: "top", tagText: "🥩 #1 Carne"}, {titulo: "Sanjuanino", desc: "Empanadas.", tag: "tipico", tagText: "🥟 Local"}],
        excursiones: [{titulo: "Caminito", desc: "La Boca.", tag: "tipico", tagText: "🎨 Foto"}, {titulo: "Colón", desc: "Teatro.", tag: "", tagText: ""}]
    },
    "cusco": {
        vuelos: [{titulo: "Latam", desc: "Desde Lima.", tag: "", tagText: ""}, {titulo: "Sky", desc: "Low cost.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Monasterio", desc: "Belmond.", tag: "top", tagText: "💎 Único"}, {titulo: "Pariwana", desc: "Hostel.", tag: "", tagText: ""}],
        transporte: [{titulo: "Taxi", desc: "Pactar.", tag: "", tagText: ""}, {titulo: "Tren", desc: "A Machu Picchu.", tag: "top", tagText: "🚂 Vistas"}],
        restaurantes: [{titulo: "Chicha", desc: "Gastón.", tag: "top", tagText: "🍽️ Andino"}, {titulo: "Mercado", desc: "Jugos.", tag: "tipico", tagText: "🌽 Local"}],
        excursiones: [{titulo: "Machu Picchu", desc: "Incas.", tag: "top", tagText: "⛰️ Maravilla"}, {titulo: "7 Colores", desc: "Montaña.", tag: "", tagText: ""}]
    },
    "cartagena": {
        vuelos: [{titulo: "Avianca", desc: "Directo.", tag: "live", tagText: "🔴 A tiempo"}, {titulo: "Copa", desc: "Vía Panamá.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Santa Clara", desc: "Colonial.", tag: "top", tagText: "💎 Leyenda"}, {titulo: "Getsemaní", desc: "Casa.", tag: "", tagText: ""}],
        transporte: [{titulo: "Taxi", desc: "Fijo.", tag: "", tagText: ""}, {titulo: "Caminar", desc: "Ciudad vieja.", tag: "tipico", tagText: "🚶‍♂️ Mejor"}],
        restaurantes: [{titulo: "Vitrola", desc: "Música.", tag: "top", tagText: "🎶 Ambiente"}, {titulo: "Arepa", desc: "Calle.", tag: "tipico", tagText: "🌽 Snack"}],
        excursiones: [{titulo: "Rosario", desc: "Islas.", tag: "top", tagText: "🏝️ Caribe"}, {titulo: "Castillo", desc: "Fuerte.", tag: "", tagText: ""}]
    },
    "la habana": {
        vuelos: [{titulo: "Air Europa", desc: "Madrid.", tag: "", tagText: ""}, {titulo: "Copa", desc: "Panamá.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Nacional", desc: "Historia.", tag: "top", tagText: "💎 Clásico"}, {titulo: "Casa", desc: "Familia.", tag: "tipico", tagText: "🏠 Local"}],
        transporte: [{titulo: "Almendrón", desc: "Coche antiguo.", tag: "tipico", tagText: "🚗 Clásico"}, {titulo: "Coco Taxi", desc: "Moto.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Guarida", desc: "Paladar.", tag: "top", tagText: "🍽️ Cine"}, {titulo: "Floridita", desc: "Daiquirí.", tag: "tipico", tagText: "🍸 Bar"}],
        excursiones: [{titulo: "Habana Vieja", desc: "Centro.", tag: "top", tagText: "🏛️ UNESCO"}, {titulo: "Malecón", desc: "Muro mar.", tag: "", tagText: ""}]
    },
    "punta cana": {
        vuelos: [{titulo: "Caraibes", desc: "Chárter.", tag: "", tagText: ""}, {titulo: "American", desc: "Miami.", tag: "live", tagText: "🔴 A tiempo"}],
        hoteles: [{titulo: "Hard Rock", desc: "All inclusive.", tag: "top", tagText: "🎸 Fiesta"}, {titulo: "Tortuga", desc: "Exclusivo.", tag: "", tagText: ""}],
        transporte: [{titulo: "Transfer", desc: "Privado.", tag: "", tagText: ""}, {titulo: "Moto", desc: "Concho.", tag: "tipico", tagText: "🛵 Rápido"}],
        restaurantes: [{titulo: "Passion", desc: "Berasategui.", tag: "top", tagText: "⭐ Michelin"}, {titulo: "Playa", desc: "Pescado.", tag: "tipico", tagText: "🐟 Arena"}],
        excursiones: [{titulo: "Saona", desc: "Isla.", tag: "top", tagText: "🏝️ Paraíso"}, {titulo: "Hoyo Azul", desc: "Cenote.", tag: "", tagText: ""}]
    },

    // --- ASIA / OCEANIA / AFRICA ---
    "tokio": {
        vuelos: [{ titulo: "JAL JL400", desc: "Salida 23:00.", tag: "live", tagText: "🔴 En Ruta" }, { titulo: "ANA NH205", desc: "Escala Frankfurt.", tag: "", tagText: "" }],
        hoteles: [{ titulo: "Park Hyatt", desc: "Vistas épicas.", tag: "top", tagText: "💎 Icono" }, { titulo: "Nine Hours", desc: "Cápsula.", tag: "tipico", tagText: "🇯🇵 Local" }],
        transporte: [{ titulo: "Shinkansen", desc: "Tren Bala.", tag: "top", tagText: "🚅 Veloz" }, { titulo: "Yamanote", desc: "Circular.", tag: "", tagText: "" }],
        restaurantes: [{ titulo: "Sushi Dai", desc: "Mercado Toyosu.", tag: "tipico", tagText: "🍣 Sushi" }, { titulo: "Ichiran", desc: "Ramen cubículo.", tag: "tipico", tagText: "🍜 Ramen" }],
        excursiones: [{ titulo: "Shibuya", desc: "Cruce.", tag: "", tagText: "" }, { titulo: "TeamLab", desc: "Arte digital.", tag: "top", tagText: "⭐ Wow" }]
    },
    "sidney": {
        vuelos: [{ titulo: "Qantas", desc: "Ruta canguro.", tag: "top", tagText: "🦘 Nacional" }, { titulo: "Emirates", desc: "Vía Dubái.", tag: "live", tagText: "🔴 Aterrizando" }],
        hoteles: [{ titulo: "Shangri-La", desc: "Vistas Ópera.", tag: "top", tagText: "💎 Vistas" }, { titulo: "Bondi", desc: "Playa.", tag: "", tagText: "" }],
        transporte: [{ titulo: "Opal", desc: "Tarjeta bus/tren.", tag: "", tagText: "" }, { titulo: "Ferry", desc: "Bahía.", tag: "tipico", tagText: "⛴️ Foto" }],
        restaurantes: [{ titulo: "Icebergs", desc: "Piscina mar.", tag: "top", tagText: "🌊 Lujo" }, { titulo: "Fish Market", desc: "Marisco.", tag: "tipico", tagText: "🦐 Fresco" }],
        excursiones: [{ titulo: "Opera House", desc: "Tour.", tag: "top", tagText: "🎭 Icono" }, { titulo: "Blue Mtns", desc: "Canguros.", tag: "", tagText: "" }]
    },
    "dubai": {
        vuelos: [{titulo: "Emirates", desc: "A380.", tag: "top", tagText: "💎 Lujo"}, {titulo: "FlyDubai", desc: "Regional.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Burj Al Arab", desc: "7 estrellas.", tag: "top", tagText: "🏆 Icono"}, {titulo: "Rove", desc: "Downtown.", tag: "", tagText: ""}],
        transporte: [{titulo: "Metro", desc: "Gold Class.", tag: "", tagText: ""}, {titulo: "Uber Copter", desc: "Helicóptero.", tag: "live", tagText: "🚁 Top"}],
        restaurantes: [{titulo: "Nusr-Et", desc: "Salt Bae.", tag: "", tagText: ""}, {titulo: "Al Mallah", desc: "Shawarma.", tag: "tipico", tagText: "🌯 Local"}],
        excursiones: [{titulo: "Burj Khalifa", desc: "Piso 148.", tag: "top", tagText: "☁️ Alto"}, {titulo: "Desierto", desc: "Safari 4x4.", tag: "tipico", tagText: "🚙 Acción"}]
    },
    "estambul": {
        vuelos: [{titulo: "Turkish", desc: "Calidad.", tag: "top", tagText: "⭐ Top"}, {titulo: "Pegasus", desc: "Sabiha.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Pera Palace", desc: "Histórico.", tag: "top", tagText: "💎 Historia"}, {titulo: "Cueva", desc: "Capadocia.", tag: "", tagText: ""}],
        transporte: [{titulo: "Ferry", desc: "Bósforo.", tag: "tipico", tagText: "⛴️ Magia"}, {titulo: "Tranvía", desc: "Turístico.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Hafiz", desc: "Baklava.", tag: "tipico", tagText: "🍬 Dulce"}, {titulo: "Nusr-Et", desc: "Burger.", tag: "", tagText: ""}],
        excursiones: [{titulo: "Santa Sofía", desc: "Mezquita.", tag: "top", tagText: "🕌 Icono"}, {titulo: "Gran Bazar", desc: "Compras.", tag: "tipico", tagText: "🛍️ Caos"}]
    },
    "bangkok": {
        vuelos: [{titulo: "Thai", desc: "Directo.", tag: "", tagText: ""}, {titulo: "Qatar", desc: "Doha.", tag: "live", tagText: "🔴 Vuelo"}],
        hoteles: [{titulo: "Lebua", desc: "Skybar.", tag: "top", tagText: "🍸 Hangover"}, {titulo: "Khao San", desc: "Mochilero.", tag: "", tagText: ""}],
        transporte: [{titulo: "Tuk-Tuk", desc: "Moto.", tag: "tipico", tagText: "🛺 Aventura"}, {titulo: "BTS", desc: "Tren aire.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Jay Fai", desc: "Cangrejo.", tag: "top", tagText: "🦀 Michelin"}, {titulo: "Pad Thai", desc: "Thip Samai.", tag: "tipico", tagText: "🍜 Clásico"}],
        excursiones: [{titulo: "Palacio", desc: "Templos.", tag: "top", tagText: "👑 Real"}, {titulo: "Mercado", desc: "Flotante.", tag: "", tagText: ""}]
    },
    "singapur": {
        vuelos: [{titulo: "Singapore Air", desc: "La mejor.", tag: "top", tagText: "🏆 #1"}, {titulo: "Scoot", desc: "Low cost.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Marina Bay", desc: "Piscina.", tag: "top", tagText: "💎 Icono"}, {titulo: "Cápsula", desc: "Futuro.", tag: "", tagText: ""}],
        transporte: [{titulo: "MRT", desc: "Limpio.", tag: "", tagText: ""}, {titulo: "Grab", desc: "App.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Hawker", desc: "Callejero.", tag: "tipico", tagText: "🍲 UNESCO"}, {titulo: "Jumbo", desc: "Cangrejo.", tag: "top", tagText: "🦀 Picante"}],
        excursiones: [{titulo: "Gardens", desc: "Árboles.", tag: "top", tagText: "🌳 Futuro"}, {titulo: "Sentosa", desc: "Playa.", tag: "", tagText: ""}]
    },
    "bali": {
        vuelos: [{titulo: "Garuda", desc: "Yakarta.", tag: "", tagText: ""}, {titulo: "Emirates", desc: "Denpasar.", tag: "live", tagText: "🔴 Aterrizando"}],
        hoteles: [{titulo: "Hanging", desc: "Selva.", tag: "top", tagText: "💎 Selva"}, {titulo: "Surf", desc: "Canggu.", tag: "", tagText: ""}],
        transporte: [{titulo: "Scooter", desc: "Alquiler.", tag: "tipico", tagText: "🛵 Libertad"}, {titulo: "Gojek", desc: "Moto-taxi.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Nuri's", desc: "Costillas.", tag: "top", tagText: "🍖 BBQ"}, {titulo: "Warung", desc: "Arroz.", tag: "tipico", tagText: "🍚 Local"}],
        excursiones: [{titulo: "Monos", desc: "Bosque.", tag: "tipico", tagText: "🐒 Natura"}, {titulo: "Tanah Lot", desc: "Templo.", tag: "top", tagText: "🌅 Foto"}]
    },
    "seul": {
        vuelos: [{titulo: "Korean Air", desc: "Impecable.", tag: "top", tagText: "🇰🇷 Azul"}, {titulo: "Asiana", desc: "Opción.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Signiel", desc: "Torre.", tag: "top", tagText: "💎 Altura"}, {titulo: "Hanok", desc: "Tradicional.", tag: "tipico", tagText: "🏠 Casa"}],
        transporte: [{titulo: "Metro", desc: "Wifi.", tag: "", tagText: ""}, {titulo: "Taxi", desc: "Naranja.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Gwangjang", desc: "Mercado.", tag: "tipico", tagText: "🥟 Street"}, {titulo: "Jungsik", desc: "Molecular.", tag: "top", tagText: "⭐ Innovador"}],
        excursiones: [{titulo: "Palacio", desc: "Guardia.", tag: "top", tagText: "👑 Historia"}, {titulo: "Bukchon", desc: "Aldea.", tag: "", tagText: ""}]
    },
    "el cairo": {
        vuelos: [{titulo: "EgyptAir", desc: "Directo.", tag: "", tagText: ""}, {titulo: "Lufthansa", desc: "Frankfurt.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Mena House", desc: "Pirámides.", tag: "top", tagText: "💎 Vistas"}, {titulo: "Hostel", desc: "Centro.", tag: "", tagText: ""}],
        transporte: [{titulo: "Uber", desc: "Fijo.", tag: "top", tagText: "🚗 Seguro"}, {titulo: "Metro", desc: "Barato.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Abou Tarek", desc: "Koshary.", tag: "tipico", tagText: "🍛 Nacional"}, {titulo: "Naguib", desc: "Café.", tag: "", tagText: ""}],
        excursiones: [{titulo: "Pirámides", desc: "Giza.", tag: "top", tagText: "🔺 Eterna"}, {titulo: "Museo", desc: "Momias.", tag: "", tagText: ""}]
    },
    "ciudad del cabo": {
        vuelos: [{titulo: "South African", desc: "JNB.", tag: "", tagText: ""}, {titulo: "British", desc: "Nocturno.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Silo", desc: "Puerto.", tag: "top", tagText: "💎 Arte"}, {titulo: "Long St", desc: "Fiesta.", tag: "", tagText: ""}],
        transporte: [{titulo: "MyCiTi", desc: "Bus.", tag: "", tagText: ""}, {titulo: "Coche", desc: "Alquiler.", tag: "tipico", tagText: "🚗 Ruta"}],
        restaurantes: [{titulo: "Gold", desc: "Tambores.", tag: "top", tagText: "🥁 Show"}, {titulo: "Market", desc: "Puerto.", tag: "", tagText: ""}],
        excursiones: [{titulo: "Table Mtn", desc: "Teleférico.", tag: "top", tagText: "⛰️ Natura"}, {titulo: "Pingüinos", desc: "Playa.", tag: "tipico", tagText: "🐧 Único"}]
    },
    "marrakech": {
        vuelos: [{titulo: "Royal Maroc", desc: "Corto.", tag: "live", tagText: "🔴 Llegando"}, {titulo: "Ryanair", desc: "Menara.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Mamounia", desc: "Palacio.", tag: "top", tagText: "💎 Lujo"}, {titulo: "Riad", desc: "Patio.", tag: "tipico", tagText: "🇲🇦 Local"}],
        transporte: [{titulo: "Taxi", desc: "Regatear.", tag: "", tagText: ""}, {titulo: "Calesa", desc: "Caballo.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Nomad", desc: "Terraza.", tag: "top", tagText: "🌅 Sunset"}, {titulo: "Plaza", desc: "Puestos.", tag: "tipico", tagText: "🍢 Caos"}],
        excursiones: [{titulo: "Jardín", desc: "Majorelle.", tag: "", tagText: ""}, {titulo: "Desierto", desc: "Agafay.", tag: "top", tagText: "🌌 Noche"}]
    },
    "auckland": {
        vuelos: [{titulo: "Air NZ", desc: "Largo.", tag: "top", tagText: "🥝 Kiwi"}, {titulo: "Qantas", desc: "Australia.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Park Hyatt", desc: "Puerto.", tag: "top", tagText: "💎 Lujo"}, {titulo: "Haka", desc: "Hostel.", tag: "", tagText: ""}],
        transporte: [{titulo: "Ferry", desc: "Islas.", tag: "tipico", tagText: "⛴️ Diario"}, {titulo: "Bus", desc: "Urbano.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Sugar Club", desc: "Torre.", tag: "", tagText: ""}, {titulo: "Giapo", desc: "Helado.", tag: "tipico", tagText: "🍦 Arte"}],
        excursiones: [{titulo: "Hobbiton", desc: "Cine.", tag: "top", tagText: "💍 Cine"}, {titulo: "Waiheke", desc: "Vino.", tag: "", tagText: ""}]
    },
    "bora bora": {
        vuelos: [{titulo: "Air Tahiti", desc: "Hélice.", tag: "live", tagText: "🔴 Vuelo"}, {titulo: "Papeete", desc: "Conexión.", tag: "", tagText: ""}],
        hoteles: [{titulo: "Four Seasons", desc: "Agua.", tag: "top", tagText: "💎 Sueño"}, {titulo: "Pensión", desc: "Local.", tag: "", tagText: ""}],
        transporte: [{titulo: "Lancha", desc: "Hotel.", tag: "tipico", tagText: "🛥️ Transfer"}, {titulo: "Bici", desc: "Isla.", tag: "", tagText: ""}],
        restaurantes: [{titulo: "Bloody Mary", desc: "Famoso.", tag: "top", tagText: "🍹 Icono"}, {titulo: "Roulottes", desc: "Food truck.", tag: "tipico", tagText: "🚚 Cena"}],
        excursiones: [{titulo: "Tiburones", desc: "Snorkel.", tag: "top", tagText: "🦈 Wow"}, {titulo: "Monte", desc: "Vistas.", tag: "", tagText: ""}]
    }
};

// --- VARIABLES GLOBALES ---
let currentDestination = null;
let currentCategory = 'vuelos'; // Categoría por defecto

// --- ELEMENTOS DEL DOM ---
const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsArea = document.getElementById('resultsArea');
const navButtons = document.querySelectorAll('.nav-btn');

// --- FUNCIONES ---

// 1. Función principal de búsqueda
function searchDestination() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (travelData[query]) {
        currentDestination = travelData[query];
        renderResults(); // Mostrar resultados
        // Mensaje genérico porque hay muchos destinos
        alert(`✅ ¡Destino encontrado: ${query.toUpperCase()}! \nExplora las pestañas para ver toda la información.`);
    } else {
        alert("❌ Destino no encontrado. \nIntenta con ciudades como: 'Londres', 'Tokio', 'Dubai', 'Bali', 'Roma', 'Nueva York'...");
    }
}

// 2. Renderizar (Dibujar) las tarjetas en la pantalla
function renderResults() {
    if (!currentDestination) return;

    // Protección por si falta una categoría en los datos
    const items = currentDestination[currentCategory] || [];
    
    resultsArea.innerHTML = ''; // Limpiar área anterior

    if (items.length === 0) {
        resultsArea.innerHTML = '<p style="text-align:center; margin-top:20px; color:#666;">No hay información disponible en esta categoría 😢</p>';
        return;
    }

    items.forEach(item => {
        // Crear tarjeta HTML
        const card = document.createElement('div');
        card.className = 'card';
        
        // Verificar si tiene etiqueta especial
        const tagHtml = item.tag ? `<span class="tag ${item.tag}">${item.tagText}</span>` : '';

        card.innerHTML = `
            <div>
                <div class="card-tags">${tagHtml}</div>
                <h3>${item.titulo}</h3>
                <p>${item.desc}</p>
            </div>
            <button class="add-btn" onclick="addToItinerary('${item.titulo}')">➕ Agregar al Plan</button>
        `;
        
        resultsArea.appendChild(card);
    });
}

// 3. Simular agregar al itinerario
window.addToItinerary = function(itemName) {
    alert(`📝 ¡Guardado! \nHas agregado "${itemName}" a tu plan de viaje.`);
};

// --- EVENT LISTENERS (ESCUCHADORES DE EVENTOS) ---

// Botón Buscar
searchButton.addEventListener('click', searchDestination);

// Tecla Enter en el buscador
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchDestination();
});

// Cambio de Pestañas (Categorías)
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Quitar clase active de todos
        navButtons.forEach(b => b.classList.remove('active'));
        // Poner clase active al clickeado
        btn.classList.add('active');
        
        // Actualizar categoría actual
        currentCategory = btn.getAttribute('data-category');
        
        // Si ya hay un destino buscado, actualizar las tarjetas
        if (currentDestination) {
            renderResults();
        } else {
            alert("👆 Primero busca una ciudad (ej: Londres o Bali) en el buscador.");
        }
    });
});