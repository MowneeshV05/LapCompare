const laptops = [
  // Apple (5)
  { id: 1, brand: "Apple", name: "MacBook Air M2", cpu: "Apple M2", ram: 8, storage: 256, gpu: "8-core GPU", display: "13.6\" Liquid Retina", battery: 18, weight: 1.24, price: 89900, type: "Ultrabook" },
  { id: 2, brand: "Apple", name: "MacBook Air M3", cpu: "Apple M3", ram: 16, storage: 512, gpu: "10-core GPU", display: "13.6\" Liquid Retina", battery: 18, weight: 1.24, price: 114900, type: "Student" },
  { id: 3, brand: "Apple", name: "MacBook Air M4", cpu: "Apple M4", ram: 16, storage: 512, gpu: "10-core GPU", display: "13.6\" Liquid Retina", battery: 18, weight: 1.24, price: 119900, type: "Ultrabook" },
  { id: 4, brand: "Apple", name: "MacBook Pro 14", cpu: "Apple M3 Pro", ram: 18, storage: 512, gpu: "14-core GPU", display: "14.2\" Liquid Retina XDR", battery: 17, weight: 1.61, price: 169900, type: "Creator" },
  { id: 5, brand: "Apple", name: "MacBook Pro 16", cpu: "Apple M3 Pro", ram: 36, storage: 1024, gpu: "18-core GPU", display: "16.2\" Liquid Retina XDR", battery: 22, weight: 2.14, price: 249900, type: "Creator" },

  // ASUS (5)
  { id: 6, brand: "ASUS", name: "VivoBook 15", cpu: "Intel Core i5-1235U", ram: 16, storage: 512, gpu: "Intel Iris Xe", display: "15.6\" FHD", battery: 8, weight: 1.70, price: 52990, type: "Student" },
  { id: 7, brand: "ASUS", name: "Zenbook 14 OLED", cpu: "Intel Core Ultra 5 125H", ram: 16, storage: 512, gpu: "Intel Arc", display: "14\" FHD+ OLED", battery: 14, weight: 1.20, price: 96990, type: "Ultrabook" },
  { id: 8, brand: "ASUS", name: "ROG Strix G16", cpu: "Intel Core i7-13650HX", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "16\" FHD+ 165Hz", battery: 6, weight: 2.50, price: 134990, type: "Gaming" },
  { id: 9, brand: "ASUS", name: "TUF Gaming F15", cpu: "Intel Core i7-12700H", ram: 16, storage: 512, gpu: "RTX 4050 6GB", display: "15.6\" FHD 144Hz", battery: 7, weight: 2.20, price: 94990, type: "Gaming" },
  { id: 10, brand: "ASUS", name: "ROG Zephyrus G14", cpu: "AMD Ryzen 9 8945HS", ram: 32, storage: 1024, gpu: "RTX 4070 8GB", display: "14\" 3K OLED 120Hz", battery: 9, weight: 1.50, price: 184990, type: "Creator" },

  // HP (5)
  { id: 11, brand: "HP", name: "Pavilion 15", cpu: "Intel Core i5-1335U", ram: 16, storage: 512, gpu: "Intel Iris Xe", display: "15.6\" FHD", battery: 8, weight: 1.75, price: 62990, type: "Student" },
  { id: 12, brand: "HP", name: "Victus 15", cpu: "AMD Ryzen 5 8645HS", ram: 16, storage: 512, gpu: "RTX 4050 6GB", display: "15.6\" FHD 144Hz", battery: 7, weight: 2.29, price: 82990, type: "Gaming" },
  { id: 13, brand: "HP", name: "Omen 16", cpu: "Intel Core i7-14700HX", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "16.1\" QHD 165Hz", battery: 6, weight: 2.35, price: 139990, type: "Gaming" },
  { id: 14, brand: "HP", name: "Spectre x360", cpu: "Intel Core Ultra 7 155H", ram: 16, storage: 1024, gpu: "Intel Arc", display: "14\" 2.8K OLED", battery: 13, weight: 1.44, price: 149990, type: "Ultrabook" },
  { id: 15, brand: "HP", name: "EliteBook 840", cpu: "Intel Core Ultra 5 135U", ram: 16, storage: 512, gpu: "Intel Graphics", display: "14\" WUXGA", battery: 12, weight: 1.39, price: 112990, type: "Business" },

  // Dell (5)
  { id: 16, brand: "Dell", name: "Inspiron 15", cpu: "Intel Core i5-1335U", ram: 16, storage: 512, gpu: "Intel Iris Xe", display: "15.6\" FHD", battery: 8, weight: 1.65, price: 56990, type: "Student" },
  { id: 17, brand: "Dell", name: "XPS 13", cpu: "Intel Core Ultra 7 155H", ram: 16, storage: 512, gpu: "Intel Arc", display: "13.4\" FHD+", battery: 12, weight: 1.19, price: 134990, type: "Ultrabook" },
  { id: 18, brand: "Dell", name: "G15 Gaming", cpu: "Intel Core i7-13650HX", ram: 16, storage: 512, gpu: "RTX 4050 6GB", display: "15.6\" FHD 165Hz", battery: 6, weight: 2.81, price: 104990, type: "Gaming" },
  { id: 19, brand: "Dell", name: "Alienware M16", cpu: "Intel Core i9-13900HX", ram: 32, storage: 1024, gpu: "RTX 4070 8GB", display: "16\" QHD+ 240Hz", battery: 5, weight: 3.25, price: 194990, type: "Gaming" },
  { id: 20, brand: "Dell", name: "Latitude 5450", cpu: "Intel Core Ultra 5 125U", ram: 16, storage: 512, gpu: "Intel Graphics", display: "14\" FHD", battery: 11, weight: 1.40, price: 98990, type: "Business" },

  // Lenovo (5)
  { id: 21, brand: "Lenovo", name: "IdeaPad Slim 3", cpu: "AMD Ryzen 5 7520U", ram: 8, storage: 512, gpu: "AMD Radeon 610M", display: "15.6\" FHD", battery: 8, weight: 1.62, price: 41990, type: "Student" },
  { id: 22, brand: "Lenovo", name: "IdeaPad Slim 5", cpu: "Intel Core i5-13420H", ram: 16, storage: 512, gpu: "Intel UHD", display: "14\" WUXGA", battery: 10, weight: 1.46, price: 67990, type: "Student" },
  { id: 23, brand: "Lenovo", name: "Legion 5", cpu: "AMD Ryzen 7 8845HS", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "16\" WQXGA 165Hz", battery: 7, weight: 2.30, price: 134990, type: "Gaming" },
  { id: 24, brand: "Lenovo", name: "Legion Pro 7", cpu: "Intel Core i9-14900HX", ram: 32, storage: 1024, gpu: "RTX 4080 12GB", display: "16\" WQXGA 240Hz", battery: 6, weight: 2.62, price: 249990, type: "Gaming" },
  { id: 25, brand: "Lenovo", name: "ThinkPad X1 Carbon", cpu: "Intel Core Ultra 7 155U", ram: 16, storage: 512, gpu: "Intel Graphics", display: "14\" WUXGA", battery: 14, weight: 1.09, price: 159990, type: "Business" },

  // Acer (5)
  { id: 26, brand: "Acer", name: "Aspire 5", cpu: "Intel Core i5-12450H", ram: 16, storage: 512, gpu: "Intel UHD", display: "15.6\" FHD", battery: 7, weight: 1.80, price: 49990, type: "Student" },
  { id: 27, brand: "Acer", name: "Swift Go 14", cpu: "Intel Core Ultra 5 125H", ram: 16, storage: 512, gpu: "Intel Arc", display: "14\" 2.8K OLED", battery: 12, weight: 1.32, price: 79990, type: "Ultrabook" },
  { id: 28, brand: "Acer", name: "Nitro V 15", cpu: "Intel Core i5-13420H", ram: 16, storage: 512, gpu: "RTX 4050 6GB", display: "15.6\" FHD 144Hz", battery: 6, weight: 2.10, price: 79990, type: "Gaming" },
  { id: 29, brand: "Acer", name: "Predator Helios Neo", cpu: "Intel Core i7-14700HX", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "16\" WUXGA 165Hz", battery: 5, weight: 2.60, price: 134990, type: "Gaming" },
  { id: 30, brand: "Acer", name: "Predator Triton", cpu: "Intel Core i9-13900H", ram: 32, storage: 1024, gpu: "RTX 4070 8GB", display: "14\" WQXGA+ 165Hz", battery: 6, weight: 1.70, price: 179990, type: "Creator" },

  // MSI (4)
  { id: 31, brand: "MSI", name: "Modern 14", cpu: "Intel Core i5-1235U", ram: 16, storage: 512, gpu: "Intel Iris Xe", display: "14\" FHD", battery: 7, weight: 1.40, price: 54990, type: "Student" },
  { id: 32, brand: "MSI", name: "Thin 15", cpu: "Intel Core i7-13620H", ram: 16, storage: 512, gpu: "RTX 4050 6GB", display: "15.6\" FHD 144Hz", battery: 5, weight: 1.86, price: 84990, type: "Gaming" },
  { id: 33, brand: "MSI", name: "Katana 17", cpu: "Intel Core i7-13620H", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "17.3\" FHD 144Hz", battery: 5, weight: 2.60, price: 114990, type: "Gaming" },
  { id: 34, brand: "MSI", name: "Stealth 16", cpu: "Intel Core Ultra 7 155H", ram: 32, storage: 1024, gpu: "RTX 4070 8GB", display: "16\" QHD+ 240Hz", battery: 8, weight: 1.99, price: 189990, type: "Creator" },

  // Samsung (3)
  { id: 35, brand: "Samsung", name: "Galaxy Book4", cpu: "Intel Core 5 120U", ram: 16, storage: 512, gpu: "Intel Graphics", display: "15.6\" FHD", battery: 12, weight: 1.55, price: 69990, type: "Business" },
  { id: 36, brand: "Samsung", name: "Galaxy Book4 Pro", cpu: "Intel Core Ultra 7 155H", ram: 16, storage: 512, gpu: "Intel Arc", display: "14\" 3K AMOLED", battery: 16, weight: 1.23, price: 139990, type: "Ultrabook" },
  { id: 37, brand: "Samsung", name: "Galaxy Book4 Ultra", cpu: "Intel Core Ultra 9 185H", ram: 32, storage: 1024, gpu: "RTX 4070 8GB", display: "16\" 3K AMOLED", battery: 14, weight: 1.86, price: 229990, type: "Creator" },

  // Microsoft (3)
  { id: 38, brand: "Microsoft", name: "Surface Laptop 6", cpu: "Intel Core Ultra 5 135H", ram: 16, storage: 512, gpu: "Intel Arc", display: "13.5\" PixelSense", battery: 13, weight: 1.38, price: 129990, type: "Business" },
  { id: 39, brand: "Microsoft", name: "Surface Laptop 7", cpu: "Snapdragon X Elite", ram: 16, storage: 512, gpu: "Qualcomm Adreno", display: "13.8\" PixelSense", battery: 20, weight: 1.34, price: 139990, type: "Ultrabook" },
  { id: 40, brand: "Microsoft", name: "Surface Pro 11", cpu: "Snapdragon X Plus", ram: 16, storage: 512, gpu: "Qualcomm Adreno", display: "13\" PixelSense OLED", battery: 14, weight: 0.89, price: 119990, type: "Business" },

  // Gigabyte (5)
  { id: 41, brand: "Gigabyte", name: "G5 Gaming", cpu: "Intel Core i5-12500H", ram: 16, storage: 512, gpu: "RTX 3050 4GB", display: "15.6\" FHD 144Hz", battery: 5, weight: 1.99, price: 69990, type: "Gaming" },
  { id: 42, brand: "Gigabyte", name: "AORUS 15", cpu: "Intel Core i7-13700H", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "15.6\" QHD 165Hz", battery: 6, weight: 2.25, price: 129990, type: "Gaming" },
  { id: 43, brand: "Gigabyte", name: "AERO 16 OLED", cpu: "Intel Core i9-13900H", ram: 32, storage: 1024, gpu: "RTX 4070 8GB", display: "16\" 4K+ OLED", battery: 7, weight: 1.90, price: 194990, type: "Creator" },
  { id: 44, brand: "Gigabyte", name: "G6X Gaming", cpu: "Intel Core i7-13650HX", ram: 16, storage: 1024, gpu: "RTX 4060 8GB", display: "16\" FHD+ 165Hz", battery: 6, weight: 2.50, price: 119990, type: "Gaming" },
  { id: 45, brand: "Gigabyte", name: "AORUS Master", cpu: "Intel Core Ultra 9 275HX", ram: 32, storage: 2048, gpu: "RTX 4080 12GB", display: "16\" OLED 240Hz", battery: 6, weight: 2.50, price: 249990, type: "Gaming" }
];
