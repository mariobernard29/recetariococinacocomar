document.addEventListener('DOMContentLoaded', () => {
    // Base de datos completa de recetas de COCINA
    const recetas = {
        "cocina-fria": {
            nombre: "Cocina Fría",
            lista: [
                {
                    id: "tostada-de-ceviche",
                    nombre: "Tostada de Ceviche",
                    imagen: "images/tostada-de-ceviche.png",
                    ingredientes: [
                        { nombre: "Pescado", cantidad: "80", umed: "GR" },
                        { nombre: "Pepino en Cubo", cantidad: "50", umed: "GR" },
                        { nombre: "Cebolla Morada", cantidad: "25", umed: "GR" },
                        { nombre: "Sal/Pimienta", cantidad: "5", umed: "GR" },
                        { nombre: "Limón", cantidad: "2", umed: "PZ" },
                        { nombre: "Clamato", cantidad: "60", umed: "ML" },
                        { nombre: "Tostadas", cantidad: "2", umed: "PZ" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" },
                        { nombre: "Chile Serrano", cantidad: "2", umed: "GR" },
                        { nombre: "Chile Quebrado", cantidad: "5", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter la proteína, el pepino y la cebolla en un bowl.",
                        "Agregar sal, pimienta, limón y clamato.",
                        "Rectificar sabor.",
                        "Colocar las 2 piezas de tostadas en el plato.",
                        "Montar el producto con las manos buscando darle altura y volumen.",
                        "Vaciar el líquido residual sobre la tostada.",
                        "Decorar con aguacate, chile serrano y chile quebrado."
                    ]
                },
                {
                    id: "tostada-perla-del-mar",
                    nombre: "Tostada Perla del Mar",
                    imagen: "images/tostada-perla-del-mar.png",
                    ingredientes: [
                        { nombre: "Callo de Lobina", cantidad: "30", umed: "GR" },
                        { nombre: "Camarón Cocido", cantidad: "60", umed: "GR" },
                        { nombre: "Camarón Crudo", cantidad: "60", umed: "GR" },
                        { nombre: "Cebolla Morada Juliana", cantidad: "25", umed: "GR" },
                        { nombre: "Pepino Juliana", cantidad: "30", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" },
                        { nombre: "Limón", cantidad: "3", umed: "PZ" },
                        { nombre: "Tostada", cantidad: "2", umed: "PZ" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter todos los ingredientes en un bowl.",
                        "Agregar 60 ml. de salsa de la casa.",
                        "Sazonar con sal, pimienta y limón.",
                        "Rectificar sabor.",
                        "Montar la tostada en el plato y verter los ingredientes sobre la tostada buscando altura y volumen.",
                        "Decorar con aguacate y verter el líquido residual sobre la tostada."
                    ]
                },
                {
                    id: "tostada-de-atun",
                    nombre: "Tostada de Atún",
                    imagen: "images/tostada-de-atun.png",
                    ingredientes: [
                        { nombre: "Medallón de Atún", cantidad: "100", umed: "GR" },
                        { nombre: "Pepino Juliana", cantidad: "60", umed: "GR" },
                        { nombre: "Cebolla Morada Juliana", cantidad: "30", umed: "GR" },
                        { nombre: "Limón", cantidad: "3", umed: "PZ" },
                        { nombre: "Salsa Tajin", cantidad: "90", umed: "ML" },
                        { nombre: "Tostadas", cantidad: "2", umed: "PZ" },
                        { nombre: "Aderezo Spicy", cantidad: "15", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter medallón de atún, pepino y cebolla morada en un bowl.",
                        "Agregar salsa tajin, sazonar con limón y sal/pimienta.",
                        "Montar la tostada sobre el plato y verter el producto buscando altura y volumen.",
                        "Decorar con aguacate y puntos de aderezo spicy."
                    ]
                },
                {
                    id: "tostada-honolulu",
                    nombre: "Tostada Honolulu",
                    imagen: "images/tostada-honolulu.png",
                    ingredientes: [
                        { nombre: "Salmón Cocido", cantidad: "100", umed: "GR" },
                        { nombre: "Pepino Juliana", cantidad: "60", umed: "GR" },
                        { nombre: "Cebolla Morada Juliana", cantidad: "30", umed: "GR" },
                        { nombre: "Limón", cantidad: "3", umed: "PZ" },
                        { nombre: "Salsa Tajin", cantidad: "90", umed: "ML" },
                        { nombre: "Tostadas", cantidad: "2", umed: "PZ" },
                        { nombre: "Aderezo Spicy", cantidad: "15", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter salmón cocido, pepino y cebolla morada en un bowl.",
                        "Agregar salsa tajin, sazonar con limón y sal/pimienta.",
                        "Montar la tostada sobre el plato y verter el producto buscando altura y volumen.",
                        "Decorar con aguacate y puntos de aderezo spicy."
                    ]
                },
                {
                    id: "tostada-de-jaiba",
                    nombre: "Tostada de Jaiba",
                    imagen: "images/tostada-de-jaiba.png",
                    ingredientes: [
                        { nombre: "Jaiba Desmenuzada", cantidad: "100", umed: "GR" },
                        { nombre: "Cebolla Morada Juliana", cantidad: "15", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" },
                        { nombre: "Clamato", cantidad: "90", umed: "ML" },
                        { nombre: "Limón", cantidad: "2", umed: "PZ" },
                        { nombre: "Tostada", cantidad: "2", umed: "PZ" },
                        { nombre: "Chile Quebrado", cantidad: "5", umed: "GR" }
                    ],
                    preparacion: [
                        "Montar la tostada sobre el plato.",
                        "Verter la jaiba sobre la tostada.",
                        "Decorar con aguacate y cebolla morada.",
                        "Sazonar con sal, pimienta y limón.",
                        "Verter el clamato y coronar con chile quebrado."
                    ]
                },
                {
                    id: "tostada-cocomar",
                    nombre: "Tostada Cocomar",
                    imagen: "images/tostada-cocomar.png",
                    ingredientes: [
                        { nombre: "Ceviche de Sierra", cantidad: "80", umed: "GR" },
                        { nombre: "Camarón Cocido", cantidad: "50", umed: "GR" },
                        { nombre: "Camarón Crudo", cantidad: "50", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "40", umed: "GR" },
                        { nombre: "Cebolla Morada", cantidad: "20", umed: "GR" },
                        { nombre: "Pepino", cantidad: "40", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" },
                        { nombre: "Tostada", cantidad: "2", umed: "PZ" }
                    ],
                    preparacion: [
                        "Verter camarón cocido, camarón crudo, pulpo, pepino y cebolla en un bowl.",
                        "Sazonar con sal, pimienta y limón.",
                        "Montar las 2 tostadas sobre el plato y agregar el ceviche de sierra formando una cama.",
                        "Montar el producto buscando altura y volumen.",
                        "Verter el líquido residual sobre el plato.",
                        "Decorar con aguacate y chile quebrado.",
                        "Colocar sobre el plato una cremera con salsa de la casa."
                    ]
                }
            ]
        },
        "botanas": {
            nombre: "Botanas",
            lista: [
                {
                    id: "botana-tulum",
                    nombre: "Botana Tulum",
                    imagen: "images/botana-tulum.png",
                    ingredientes: [
                        { nombre: "Burro", cantidad: "50", umed: "GR" },
                        { nombre: "Camarón Cocido", cantidad: "130", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "80", umed: "GR" },
                        { nombre: "Cebolla Morada Media Luna", cantidad: "35", umed: "GR" },
                        { nombre: "Pepino Juliana", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar de izquierda a derecha burro, camarón, y pulpo.",
                        "Decorar con cebolla media luna al centro y sazonar con sal, pimienta y limón.",
                        "Verter la salsa de la casa sobre el plato y decorar con chile quebrado."
                    ]
                },
                {
                    id: "botana-sayulita",
                    nombre: "Botana Sayulita",
                    imagen: "images/botana-sayulita.png",
                    ingredientes: [
                        { nombre: "Camarón Crudo", cantidad: "110", umed: "GR" },
                        { nombre: "Atún", cantidad: "100", umed: "GR" },
                        { nombre: "Callo de Lobina", cantidad: "140", umed: "GR" },
                        { nombre: "Cebolla Morada Media Luna", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino Juliana", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar de izquierda a derecha atún, camarón y callo.",
                        "Decorar con cebolla media luna al centro y sazonar con sal, pimienta y limón.",
                        "Verter la salsa de la casa sobre el plato y decorar con chile quebrado."
                    ]
                },
                {
                    id: "botana-cosumel-individual",
                    nombre: "Botana Cosumel Individual",
                    imagen: "images/botana-cosumel-individual.png",
                    ingredientes: [
                        { nombre: "Camarón Cocido", cantidad: "40", umed: "GR" },
                        { nombre: "Camarón Crudo", cantidad: "40", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "30", umed: "GR" },
                        { nombre: "Atún", cantidad: "40", umed: "GR" },
                        { nombre: "Callo de Lobina", cantidad: "60", umed: "GR" },
                        { nombre: "Pepino", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "30", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar de izquierda a derecha camarón cocido, crudo, pulpo, atún y callo de lobina.",
                        "Decorar con cebolla media luna al centro y sazonar con sal, pimienta y limón.",
                        "Verter la salsa de la casa sobre el plato y decorar con chile quebrado."
                    ]
                },
                {
                    id: "orden-de-burro",
                    nombre: "Orden de Burro",
                    imagen: "images/orden-de-burro.png",
                    ingredientes: [
                        { nombre: "Burro Cocido", cantidad: "140", umed: "GR" },
                        { nombre: "Cebolla Morada Media Luna", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "50", umed: "ML" },
                        { nombre: "Salsa 60/40", cantidad: "10", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar de izquierda a derecha burro cocido.",
                        "Decorar con cebolla media luna al centro y sazonar con sal, pimienta y limón.",
                        "Verter la salsa de la casa con salsa 60/40."
                    ]
                },
                {
                    id: "orden-de-callo-de-hacha",
                    nombre: "Orden de Callo de Hacha",
                    imagen: "images/orden-de-callo-de-hacha.png",
                    ingredientes: [
                        { nombre: "Callo de Hacha", cantidad: "200", umed: "GR" },
                        { nombre: "Cebolla Morada Media Luna", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" },
                        { nombre: "Chiltepín", cantidad: "2", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar en el centro del plato un ramekin con salsa de la casa.",
                        "Colocar el callo alrededor.",
                        "Decorar con cebolla morada media luna y chiltepín.",
                        "Sazonar con sal, pimienta y limón."
                    ]
                },
                {
                    id: "orden-de-callo-de-lobina",
                    nombre: "Orden de Callo de Lobina",
                    imagen: "images/orden-de-callo-de-lobina.png",
                    ingredientes: [
                        { nombre: "Callo de Lobina", cantidad: "160", umed: "GR" },
                        { nombre: "Cebolla Morada Juliana", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino", cantidad: "60", umed: "GR" },
                        { nombre: "Clamato", cantidad: "60", umed: "ML" },
                        { nombre: "Chile Quebrado", cantidad: "4", umed: "GR" },
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar sobre el plato el callo de lobina.",
                        "Decorar con cebolla juliana al centro y sazonar con sal, pimienta y limón.",
                        "Vertir el clamato y decorar con salsa 60/40 y chile quebrado."
                    ]
                },
                {
                    id: "orden-de-abulon",
                    nombre: "Orden de Abulón",
                    imagen: "images/orden-de-abulon.png",
                    ingredientes: [
                        { nombre: "Abulón", cantidad: "100", umed: "GR" },
                        { nombre: "Cebolla Morada Media Luna", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" },
                        { nombre: "Chiltepín", cantidad: "2", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Laminar y colocar el abulón sobre el plato.",
                        "Colocar ramekin con salsa de la casa al centro del plato.",
                        "Decorar con cebolla media luna al centro y sazonar con sal, pimienta y limón.",
                        "Decorar con salsa 60/40 y chile quebrado."
                    ]
                }
            ]
        },
        "ceviches": {
            nombre: "Ceviches",
            lista: [
                {
                    id: "sin-llorar",
                    nombre: "Sin Llorar",
                    imagen: "images/sin-llorar.png",
                    ingredientes: [
                        { nombre: "Camarón Cocido", cantidad: "60", umed: "GR" },
                        { nombre: "Camarón Crudo", cantidad: "60", umed: "GR" },
                        { nombre: "Callo Lobina", cantidad: "40", umed: "GR" },
                        { nombre: "Cebolla Morada Picada", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino Picado", cantidad: "60", umed: "GR" },
                        { nombre: "Clamato", cantidad: "180", umed: "ML" },
                        { nombre: "Serrano", cantidad: "4", umed: "GR" }
                    ],
                    preparacion: [
                        "Vertimos en un bowl las proteínas y los vegetales, sazonamos con sal, pimienta y limón.",
                        "Vertimos el clamato y la salsa, rectificamos sabor.",
                        "Vertimos todo en un plato hondo."
                    ]
                },
                {
                    id: "ceviche-de-camaron",
                    nombre: "Ceviche de Camarón",
                    imagen: "images/ceviche-de-camaron.png",
                    ingredientes: [
                        { nombre: "Camarón Crudo", cantidad: "160", umed: "GR" },
                        { nombre: "Pepino Cubos", cantidad: "100", umed: "GR" },
                        { nombre: "Cebolla Morada Cubos", cantidad: "60", umed: "GR" },
                        { nombre: "Clamato", cantidad: "90", umed: "ML" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" },
                        { nombre: "Serrano", cantidad: "4", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter la proteína, la cebolla y el pepino en un bowl.",
                        "Sazonar con sal, pimienta y limón y mezclar con una cuchara los ingredientes.",
                        "Agregar el clamato, mezclar y rectificar sabor.",
                        "Con la ayuda de ambas manos montar el producto buscando altura y volumen.",
                        "Verter el líquido residual y decorar con aguacate, chile serrano y chile quebrado."
                    ]
                },
                {
                    id: "ceviche-de-pescado",
                    nombre: "Ceviche de Pescado",
                    imagen: "images/ceviche-de-pescado.png",
                    ingredientes: [
                        { nombre: "Mojarra", cantidad: "180", umed: "GR" },
                        { nombre: "Pepino Cubo", cantidad: "100", umed: "GR" },
                        { nombre: "Cebolla Morada Cubo", cantidad: "60", umed: "GR" },
                        { nombre: "Clamato", cantidad: "90", umed: "ML" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" },
                        { nombre: "Serrano", cantidad: "4", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter la proteína, la cebolla y el pepino en un bowl.",
                        "Sazonar con sal, pimienta y limón y mezclar con una cuchara los ingredientes.",
                        "Agregar el clamato, mezclar y rectificar sabor.",
                        "Con la ayuda de ambas manos el producto buscando altura y volumen.",
                        "Verter el líquido residual y decorar con aguacate, chile serrano y chile quebrado."
                    ]
                },
                {
                    id: "ceviche-cancun",
                    nombre: "Ceviche Cancun",
                    imagen: "images/ceviche-cancun.png",
                    ingredientes: [
                        { nombre: "Camarón Crudo", cantidad: "130", umed: "GR" },
                        { nombre: "Callo Redondo", cantidad: "30", umed: "GR" },
                        { nombre: "Pepino Cubo", cantidad: "100", umed: "GR" },
                        { nombre: "Cebolla Morada", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" },
                        { nombre: "Clamato", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter la proteína, la cebolla y el pepino en un bowl.",
                        "Sazonar con sal, pimienta y limón y mezclar con una cuchara los ingredientes.",
                        "Agregar el clamato, salsa de la casa, mezclar y rectificar sabor.",
                        "Con la ayuda de ambas manos el producto buscando altura y volumen.",
                        "Verter el líquido residual y decorar con chile serrano."
                    ]
                },
                {
                    id: "ceviche-coco-mar",
                    nombre: "Ceviche Coco Mar",
                    imagen: "images/ceviche-coco-mar.png",
                    ingredientes: [
                        { nombre: "Callo Redondo", cantidad: "20", umed: "GR" },
                        { nombre: "Camarón Cocido", cantidad: "50", umed: "GR" },
                        { nombre: "Camarón Crudo", cantidad: "50", umed: "GR" },
                        { nombre: "Tilapia", cantidad: "30", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "30", umed: "GR" },
                        { nombre: "Pepino Cubo", cantidad: "100", umed: "GR" },
                        { nombre: "Cebolla Morada Cubo", cantidad: "60", umed: "GR" },
                        { nombre: "Clamato", cantidad: "90", umed: "ML" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter la proteína, la cebolla y el pepino en un bowl.",
                        "Sazonar con sal, pimienta y limón y mezclar con una cuchara los ingredientes.",
                        "Agregar el clamato, salsa de la casa, mezclar y rectificar sabor.",
                        "Con la ayuda de ambas manos colocar el producto buscando altura y volumen.",
                        "Verter el líquido residual y decorar con chile serrano y chile quebrado."
                    ]
                },
                {
                    id: "ceviche-punta-cana",
                    nombre: "Ceviche Punta Cana",
                    imagen: "images/ceviche-punta-cana.png",
                    ingredientes: [
                        { nombre: "Camarón Cocido", cantidad: "100", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "60", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "50", umed: "GR" },
                        { nombre: "Pepino Cubo", cantidad: "90", umed: "GR" },
                        { nombre: "Salsa Verde", cantidad: "60", umed: "ML" },
                        { nombre: "Aderezo Spicy", cantidad: "15", umed: "GR" },
                        { nombre: "Cebolla Morada Cubo", cantidad: "10", umed: "GR" }
                    ],
                    preparacion: [
                        "Verter la proteína, la cebolla y el pepino en un bowl.",
                        "Sazonar con sal, pimienta y limón y mezclar con una cuchara los ingredientes.",
                        "Agregar la salsa verde, mezclar y rectificar sabor.",
                        "Con la ayuda de ambas manos colocar el producto buscando altura y volumen.",
                        "Verter el líquido residual y decorar con chile serrano y chile quebrado."
                    ]
                },
                {
                    id: "aguachile-rojo",
                    nombre: "Aguachile Rojo",
                    imagen: "images/aguachile-rojo.png",
                    ingredientes: [
                        { nombre: "Camarón Crudo", cantidad: "180", umed: "GR" },
                        { nombre: "Cebolla Morada Julianas", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino Juliana", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Colocar el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar el camarón sobre el plato.",
                        "Sazonar con sal, pimienta, y limón.",
                        "Decorar con cebolla morada, aguacate y verter la salsa de la casa sobre el plato."
                    ]
                },
                {
                    id: "aguachile-verde",
                    nombre: "Aguachile Verde",
                    imagen: "images/aguachile-verde.png",
                    ingredientes: [
                        { nombre: "Camarón Crudo", cantidad: "180", umed: "GR" },
                        { nombre: "Cebolla Morada Julianas", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino", cantidad: "60", umed: "GR" },
                        { nombre: "Salsa Verde", cantidad: "60", umed: "ML" },
                        { nombre: "Aguacate", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Colocar el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar el camarón sobre el plato.",
                        "Sazonar con sal, pimienta, y limón.",
                        "Decorar con cebolla morada, aguacate y verter la salsa verde sobre el plato."
                    ]
                },
                {
                    id: "sashimi-de-atun",
                    nombre: "Sashimi de Atún",
                    imagen: "images/sashimi-de-atun.png",
                    ingredientes: [
                        { nombre: "Atún", cantidad: "200", umed: "GR" },
                        { nombre: "Ponzu", cantidad: "60", umed: "ML" },
                        { nombre: "Limón", cantidad: "15", umed: "ML" },
                        { nombre: "Togarashi", cantidad: "2", umed: "GR" },
                        { nombre: "Aceite de Ajonjolí", cantidad: "3", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter el pepino sobre el plato buscando que cubra la mayor superficie posible.",
                        "Colocar de izquierda a derecha burro, camarón, y pulpo.",
                        "Decorar con cebolla media luna al centro y sazonar con sal, pimienta y limón.",
                        "Verter la salsa de la casa sobre el plato y decorar con chile quebrado."
                    ]
                },
                {
                    id: "campechana",
                    nombre: "Campechana",
                    imagen: "images/campechana.png",
                    ingredientes: [
                        { nombre: "Burro", cantidad: "20", umed: "GR" },
                        { nombre: "Camarón Crudo", cantidad: "50", umed: "GR" },
                        { nombre: "Camarón Cocido", cantidad: "50", umed: "GR" },
                        { nombre: "Lobina", cantidad: "30", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "30", umed: "GR" },
                        { nombre: "Pepino Picado", cantidad: "70", umed: "GR" },
                        { nombre: "Cebolla Morada Picada", cantidad: "40", umed: "GR" },
                        { nombre: "Fondo Base", cantidad: "120", umed: "ML" },
                        { nombre: "Clamato", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter las proteínas sobre el bowl, sazonar con sal, pimienta y limón.",
                        "Agregar fondo base y clamato, mezclar y rectificar sabor.",
                        "Montar en el plato con ambas manos buscando altura y volumen.",
                        "Agregar líquido residual y decorar con aguacate y chile quebrado."
                    ]
                },
                {
                    id: "coctel-de-camaron",
                    nombre: "Coctel de Camarón",
                    imagen: "images/coctel-de-camaron.png",
                    ingredientes: [
                        { nombre: "Camarón Cocido", cantidad: "130", umed: "GR" },
                        { nombre: "Pepino Cubo", cantidad: "70", umed: "GR" },
                        { nombre: "Cebolla Morada en Cubo", cantidad: "40", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "30", umed: "GR" },
                        { nombre: "Fondo Base", cantidad: "120", umed: "ML" },
                        { nombre: "Clamato", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter las proteínas sobre el bowl, sazonar con sal, pimienta y limón.",
                        "Agregar fondo base y clamato, mezclar y rectificar sabor.",
                        "Montar en el plato con ambas manos buscando altura y volumen.",
                        "Agregar líquido residual y decorar con aguacate y chile quebrado."
                    ]
                },
                {
                    id: "coctel-de-camaron-con-pulpo",
                    nombre: "Coctel de Camarón con Pulpo",
                    imagen: "images/coctel-de-camaron-con-pulpo.png",
                    ingredientes: [
                        { nombre: "Camarón Cocido", cantidad: "100", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "40", umed: "GR" },
                        { nombre: "Pepino en Cubo", cantidad: "70", umed: "GR" },
                        { nombre: "Cebolla Morada en Cubo", cantidad: "40", umed: "GR" },
                        { nombre: "Aguacate", cantidad: "30", umed: "GR" },
                        { nombre: "Fondo Base", cantidad: "120", umed: "ML" },
                        { nombre: "Clamato", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Verter las proteínas sobre el bowl, sazonar con sal, pimienta y limón.",
                        "Agregar fondo base y clamato, mezclar y rectificar sabor.",
                        "Montar en el plato con ambas manos buscando altura y volumen.",
                        "Agregar líquido residual y decorar con aguacate y chile quebrado."
                    ]
                }
            ]
        },
        "en-su-concha": {
            nombre: "En su Concha",
            lista: [
                {
                    id: "media-docena-chocolata",
                    nombre: "Media Docena Chocolata",
                    imagen: "images/media-docena-chocolata.png",
                    ingredientes: [
                        { nombre: "Chocolata", cantidad: "6", umed: "PZ" },
                        { nombre: "Hielo", cantidad: "300", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "ML" }
                    ],
                    preparacion: [
                        "Colocar hielo sobre el plato.",
                        "Con la ayuda de un cuchillo abrir la ostra, retirar sus víseras, picar el residuo y montar sobre la concha.",
                        "Sazonar con sal, pimienta y limón.",
                        "Decorar con ramikin con salsa de la casa y tercias de limón."
                    ]
                },
                {
                    id: "conchas-xcaret",
                    nombre: "Conchas Xcaret",
                    imagen: "images/conchas-xcaret.png",
                    ingredientes: [
                        { nombre: "Ostión", cantidad: "3", umed: "PZ" },
                        { nombre: "Almeja", cantidad: "3", umed: "PZ" },
                        { nombre: "Ceviche de Camarón", cantidad: "70", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "30", umed: "ML" }
                    ],
                    preparacion: [
                        "En un bowl preparamos 1/4 de porción de ceviche de camarón.",
                        "Montamos el hielo sobre el plato.",
                        "Con la ayuda de una cuchara, colocamos 3 ostiones previamente abiertos sobre las conchas y procedemos a montar 3 piezas de chocolata.",
                        "Sazonamos con sal, pimienta y limón y agregamos en partes iguales una porción de ceviche.",
                        "Decoramos con salsa de la casa y limón."
                    ]
                },
                {
                    id: "conchas-bali",
                    nombre: "Conchas Bali",
                    imagen: "images/conchas-bali.png",
                    ingredientes: [
                        { nombre: "Ostión", cantidad: "3", umed: "PZ" },
                        { nombre: "Chocolata", cantidad: "3", umed: "PZ" },
                        { nombre: "Ponsu", cantidad: "90", umed: "ML" },
                        { nombre: "Hielo", cantidad: "300", umed: "GR" },
                        { nombre: "Aceite de Ajonjolí", cantidad: "2", umed: "GOTAS" }
                    ],
                    preparacion: [
                        "Montamos hielo sobre el plato.",
                        "En un bowl vertimos ponsu, agregamos limón y aceite de ajonjolí, mezclamos y rectificamos sabor.",
                        "Decoramos con cebolla morada en julianas y serrano.",
                        "Vertimos equitativamente el líquido residual."
                    ]
                },
                {
                    id: "media-docena-de-ostion",
                    nombre: "Media Docena de Ostión",
                    imagen: "images/media-docena-de-ostion.png",
                    ingredientes: [
                        { nombre: "Ostión", cantidad: "6", umed: "PZ" },
                        { nombre: "Hielo", cantidad: "300", umed: "GR" },
                        { nombre: "Salsa de la Casa", cantidad: "60", umed: "GR" }
                    ],
                    preparacion: [
                        "Montamos hielo sobre el plato.",
                        "Colamos las conchas en el plato, con la ayuda de una cuchara vertimos ostión.",
                        "Sazonamos con sal, pimienta y limón.",
                        "Decoramos con tercias de limón."
                    ]
                }
            ]
        },
        "cocina-caliente": {
            nombre: "Cocina Caliente",
            lista: [
                {
                    id: "ostiones-zarandeados",
                    nombre: "Ostiones Zarandeados",
                    imagen: "images/ostiones-zarandeados.png",
                    ingredientes: [
                        { nombre: "Ostión", cantidad: "6", umed: "PZ" },
                        { nombre: "Marinado Zarandeado", cantidad: "30", umed: "KG" },
                        { nombre: "Limón", cantidad: "3", umed: "PZ" }
                    ],
                    preparacion: [
                        "Con la ayuda de una cuchara montamos la pieza de ostión sobre la concha y vertimos la mezcla de marinado apoyándote con una brocha.",
                        "Dejamos sobre el fuego hasta que el ostión reduzca su tamaño y verificamos que tome una textura firme.",
                        "Montamos sobre un plato chillón caliente y pasamos a la mesa de montaje."
                    ]
                },
                {
                    id: "arroz-costa-del-mar",
                    nombre: "Arroz Costa del Mar",
                    imagen: "images/arroz-costa-del-mar.png",
                    ingredientes: [
                        { nombre: "Arroz Blanco", cantidad: "250", umed: "GR" },
                        { nombre: "Aceite", cantidad: "30", umed: "ML" },
                        { nombre: "Mantequilla", cantidad: "15", umed: "GR" },
                        { nombre: "Puré de Ajo", cantidad: "15", umed: "GR" },
                        { nombre: "Camarón 31-35 Crudo", cantidad: "60", umed: "GR" },
                        { nombre: "Pulpo", cantidad: "60", umed: "GR" }
                    ],
                    preparacion: [
                        "Calentar el wok, agregar aceite y mantequilla.",
                        "Vertir las proteínas y agregar puré de ajo.",
                        "Una vez el camarón empieza a cambiar su color agregar los vegetales y saltear durante 30s.",
                        "Agregar la porción de arroz (frío) y con la ayuda de una cuchara integrarlo con el resto del guiso.",
                        "Sazonar con knorr de pollo y soya virgen."
                    ]
                },
                {
                    id: "chicharrones-de-calamar",
                    nombre: "Chicharrones de Calamar",
                    imagen: "images/chicharrones-de-calamar.png",
                    ingredientes: [
                        { nombre: "Calamar", cantidad: "200", umed: "GR" },
                        { nombre: "Fécula de Maíz", cantidad: "40", umed: "GR" },
                        { nombre: "Guacamole de la Casa", cantidad: "150", umed: "GR" },
                        { nombre: "Tortillas de Maíz", cantidad: "3", umed: "PZ" }
                    ],
                    preparacion: [
                        "En un bowl vertimos la proteína y agregamos la fécula de maíz, llevamos a la freidora a 180 g. y freímos durante 7 minutos.",
                        "Calentamos una sartén a fuego alto y vertimos aceite de chiles, puré de ajo, puré de jengibre e integramos perfectamente hasta lograr una mezcla homogénea.",
                        "Vertimos el atún frito en la sartén y bajamos el fuego a una temperatura media y salteamos durante 30s. En este mismo proceso (salteado) agregamos soya virgen y limón.",
                        "Vertimos el producto final en un bowl y pasamos a la mesa de montaje."
                    ]
                },
                {
                    id: "chicharrones-de-atun",
                    nombre: "Chicharrones de Atún",
                    imagen: "images/chicharrones-de-atun.png",
                    ingredientes: [
                        { nombre: "Atún Medallón", cantidad: "200", umed: "GR" },
                        { nombre: "Fécula de Maíz", cantidad: "40", umed: "GR" },
                        { nombre: "Guacamole de la Casa", cantidad: "150", umed: "GR" },
                        { nombre: "Tortillas de Maíz", cantidad: "3", umed: "PZ" }
                    ],
                    preparacion: [
                        "En un bowl vertimos la proteína y agregamos la fécula de maíz, llevamos a la freidora a 180 g. y freímos durante 7 minutos.",
                        "Calentamos una sartén a fuego alto y vertimos aceite de chiles, puré de ajo, puré de jengibre e integramos perfectamente hasta lograr una mezcla homogénea.",
                        "Vertimos el atún frito en la sartén y bajamos el fuego a una temperatura media y salteamos durante 30s. En este mismo proceso (salteado) agregamos soya virgen y limón.",
                        "Vertimos el producto final en un bowl y pasamos a la mesa de montaje."
                    ]
                },
                {
                    id: "pescado-zarandeado",
                    nombre: "Pescado Zarandeado",
                    imagen: "images/pescado-zarandeado.png",
                    ingredientes: [
                        { nombre: "Pescado del Día", cantidad: "500", umed: "GR" },
                        { nombre: "Marinado Zarandeado", cantidad: "60", umed: "ML" },
                        { nombre: "Cebolla Caramelizada", cantidad: "40", umed: "GR" },
                        { nombre: "Salsa Tatemada", cantidad: "50", umed: "GR" },
                        { nombre: "Tortillas de Maíz", cantidad: "3", umed: "PZ" }
                    ],
                    preparacion: [
                        "Colocamos el pescado previamente sazonado y marinado sobre la parrilla, previamente envuelta con papel aluminio montado con la carne hacia arriba.",
                        "Llevamos al fuego con la carne hacia abajo y cocinamos durante 7 minutos, damos una vuelta y cocinamos durante 5 minutos más.",
                        "Con la ayuda de una lanceta, verificamos la cocción del pescado, en caso de estar crudo damos una vuelta más y verificamos de nueva cuenta.",
                        "Una vez cocido, calentamos una sartén y agregamos aceite y mantequilla, salteamos hasta caramelizarla y agregamos soya virgen.",
                        "Montamos sobre una tabla y vertimos la cebolla sobre el pescado."
                    ]
                },
                {
                    id: "camarones-roca",
                    nombre: "Camarones Roca",
                    imagen: "images/camarones-roca.png",
                    ingredientes: [
                        { nombre: "Camarón 31-35", cantidad: "180", umed: "GR" },
                        { nombre: "Tempura", cantidad: "100", umed: "GR" },
                        { nombre: "Aderezo Spicy", cantidad: "80", umed: "GR" },
                        { nombre: "Mix de Lechuga", cantidad: "20", umed: "GR" },
                        { nombre: "Ponsu", cantidad: "30", umed: "ML" }
                    ],
                    preparacion: [
                        "Freír el camarón con tempura durante 5 minutos hasta lograr una textura crocante.",
                        "Pasamos a la mesa de montaje."
                    ]
                },
                {
                    id: "taco-gobernador",
                    nombre: "Taco Gobernador",
                    imagen: "images/taco-gobernador.png",
                    ingredientes: [
                        { nombre: "Guiso Gobernador", cantidad: "90", umed: "GR" },
                        { nombre: "Queso", cantidad: "30", umed: "GR" },
                        { nombre: "Tortilla", cantidad: "1", umed: "PZ" },
                        { nombre: "Aderezo para Tacos", cantidad: "30", umed: "GR" },
                        { nombre: "Cebolla Asada", cantidad: "40", umed: "GR" }
                    ],
                    preparacion: [
                        "Calentamos el gobernador.",
                        "Llevamos una tortilla con queso manchego a la plancha.",
                        "Vertimos el gobernador sobre las tortillas.",
                        "Esperamos a que el queso se gratine.",
                        "Y llevamos al grill durante dos minutos.",
                        "Pasamos a la mesa de montaje."
                    ]
                },
                {
                    id: "hamburguesa-clasica",
                    nombre: "Hamburgesa Clásica",
                    imagen: "images/hamburguesa-clasica.png",
                    ingredientes: [
                        { nombre: "Carne para Hamburguesa", cantidad: "180", umed: "GR" },
                        { nombre: "Queso Manchego", cantidad: "25", umed: "GR" },
                        { nombre: "Tocino", cantidad: "40", umed: "GR" },
                        { nombre: "Pan", cantidad: "1", umed: "PZ" },
                        { nombre: "Mix de Lechugas", cantidad: "20", umed: "GR" },
                        { nombre: "Tomate", cantidad: "30", umed: "GR" },
                        { nombre: "Guacamole de la Casa", cantidad: "25", umed: "GR" }
                    ],
                    preparacion: [
                        "Asar la carne en la parrilla durante 5 minutos por lado.",
                        "Agregar el queso.",
                        "Calentar el pan y freír las papas.",
                        "Montar la carne sobre el pan.",
                        "Agregar costra de queso, tocino y guacamole.",
                        "Llevar a la mesa de montaje."
                    ]
                },
                {
                    id: "ocean-burguer",
                    nombre: "Ocean Burger",
                    imagen: "images/ocean-burguer.png",
                    ingredientes: [
                        { nombre: "Carne para Hamburguesa", cantidad: "180", umed: "GR" },
                        { nombre: "Queso Manchego", cantidad: "25", umed: "GR" },
                        { nombre: "Tocino", cantidad: "40", umed: "GR" },
                        { nombre: "Camarón Empanizado", cantidad: "25", umed: "GR" },
                        { nombre: "Aderezo Ocean", cantidad: "40", umed: "GR" }
                    ],
                    preparacion: [
                        "Asar la carne en la parrilla durante 5 minutos por lado.",
                        "Agregar el queso.",
                        "Calentar el pan y freír las papas.",
                        "Montar la carne sobre el pan.",
                        "Agregar costra de queso, tocino y camarones empanizados fritos.",
                        "Verter aderezo oceáno sobre la tapa.",
                        "Llevar a la mesa de montaje."
                    ]
                }
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const categoriaId = params.get('categoria');
    const recetaId = params.get('receta');

    // Lógica para la página de lista de recetas (recetas-cocina.html)
    if (document.getElementById('recipe-list')) {
        const categoria = recetas[categoriaId];
        if (categoria) {
            document.getElementById('category-title').textContent = categoria.nombre;
            const recipeList = document.getElementById('recipe-list');
            categoria.lista.forEach(receta => {
                const link = document.createElement('a');
                link.href = `receta-individual-cocina.html?categoria=${categoriaId}&receta=${receta.id}`;
                link.className = 'recipe-card';
                link.textContent = receta.nombre;
                recipeList.appendChild(link);
            });
        }
    }

    // Lógica para la página de receta individual (receta-individual-cocina.html)
    if (document.getElementById('recipe-name')) {
        const categoria = recetas[categoriaId];
        const receta = categoria ? categoria.lista.find(r => r.id === recetaId) : null;
        
        const recipeImageEl = document.getElementById('recipe-image-placeholder');

        if (receta && recipeImageEl) {
            recipeImageEl.src = receta.imagen;
            recipeImageEl.alt = receta.nombre;

            document.getElementById('back-to-recipes').href = `recetas-cocina.html?categoria=${categoriaId}`;
            document.getElementById('recipe-name').textContent = receta.nombre;

            const ingredientsBody = document.getElementById('ingredients-body');
            receta.ingredientes.forEach(ing => {
                const row = ingredientsBody.insertRow();
                row.innerHTML = `<td>${ing.nombre}</td><td>${ing.cantidad}</td><td>${ing.umed}</td>`;
            });

            const methodSteps = document.getElementById('method-steps');
            receta.preparacion.forEach(paso => {
                const li = document.createElement('li');
                li.textContent = paso;
                methodSteps.appendChild(li);
            });
        }
    }
});