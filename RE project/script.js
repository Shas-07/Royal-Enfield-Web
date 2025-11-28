// Models Data
const modelsData = [
    {
        id: 1,
        name: "Classic 350",
        description: "The timeless classic with modern features. A perfect blend of heritage and contemporary engineering.",
        basePrice: "₹1,93,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/183389/classic-350-right-side-view-44.jpeg?isig=0&q=100",
        variants: [
            {
                name: "Heritage",
                price: "₹1,93,000",
                colors: [
                    { name: "Madras Red", code: "#C8102E" },
                    { name: "Jodhpur Blue", code: "#1E3A8A" }
                ]
            },
            {
                name: "Heritage Premium",
                price: "₹2,15,000",
                colors: [
                    { name: "Medallion Bronze", code: "#8B4513" }
                ]
            },
            {
                name: "Signals",
                price: "₹2,10,000",
                colors: [
                    { name: "Commando Sand", code: "#D2B48C" }
                ]
            },
            {
                name: "Dark",
                price: "₹2,05,000",
                colors: [
                    { name: "Gun Grey", code: "#4A4A4A" },
                    { name: "Stealth Black", code: "#1a1a1a" }
                ]
            },
            {
                name: "Chrome",
                price: "₹2,20,000",
                colors: [
                    { name: "Emerald", code: "#50C878" }
                ]
            }
        ],
        specifications: {
            engine: "349cc Single Cylinder",
            displacement: "349cc",
            power: "20.2 bhp @ 6100 rpm",
            torque: "27 Nm @ 4000 rpm",
            transmission: "5 Speed",
            fuelCapacity: "13 L",
            mileage: "35-40 kmpl"
        }
    },
    {
        id: 2,
        name: "Himalayan",
        description: "Built for adventure. The Himalayan is designed to take you anywhere, from city streets to mountain trails.",
        basePrice: "₹2,16,000",
        image: "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/himalayan/colors/studio-shots/webp/slate-salt/slate_salt_000.webp",
        variants: [
            {
                name: "Standard",
                price: "₹2,16,000",
                colors: [
                    { name: "Rock Red", code: "#8B0000" },
                    { name: "Lake Blue", code: "#0066CC" },
                    { name: "Gravel Grey", code: "#708090" },
                    { name: "Pine Green", code: "#2F4F2F" },
                    { name: "Mirage Silver", code: "#C0C0C0" },
                    { name: "Granite Black", code: "#1a1a1a" }
                ]
            }
        ],
        specifications: {
            engine: "411cc Single Cylinder",
            displacement: "411cc",
            power: "24.3 bhp @ 6500 rpm",
            torque: "32 Nm @ 4000-4500 rpm",
            transmission: "5 Speed",
            fuelCapacity: "15 L",
            mileage: "30-35 kmpl"
        }
    },
    {
        id: 3,
        name: "INT 650",
        description: "A versatile twin-cylinder roadster with classic styling and modern performance.",
        basePrice: "₹3,05,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/49657/interceptor-right-side-view-14.png?isig=0",
        variants: [
            {
                name: "Standard",
                price: "₹3,05,000",
                colors: [
                    { name: "Canyon Red", code: "#8B0000" },
                    { name: "Black Ray", code: "#1a1a1a" },
                    { name: "Cali Green", code: "#228B22" },
                    { name: "Black Pearl", code: "#0A0A0A" },
                    { name: "Sunset Strip", code: "#FF4500" },
                    { name: "Barcelona Blue", code: "#0047AB" }
                ]
            }
        ],
        specifications: {
            engine: "648cc Parallel Twin",
            displacement: "648cc",
            power: "47 bhp @ 7250 rpm",
            torque: "52 Nm @ 5250 rpm",
            transmission: "6 Speed",
            fuelCapacity: "13.7 L",
            mileage: "25-30 kmpl"
        }
    },
    {
        id: 4,
        name: "Classic 650",
        description: "Combines classic aesthetics with modern performance. The perfect cruiser for long rides.",
        basePrice: "₹3,37,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/138841/classic-650-right-side-view-35.png?isig=0",
        variants: [
            {
                name: "Hotrod",
                price: "₹3,37,000",
                colors: [
                    { name: "Vallam Red", code: "#C8102E" },
                    { name: "Bruntingthorpe Blue", code: "#1E3A8A" }
                ]
            },
            {
                name: "Classic",
                price: "₹3,40,000",
                colors: [
                    { name: "Teal Green", code: "#008080" }
                ]
            },
            {
                name: "Chrome",
                price: "₹3,55,000",
                colors: [
                    { name: "Black Chrome", code: "#2C2C2C" }
                ]
            }
        ],
        specifications: {
            engine: "648cc Parallel Twin",
            displacement: "648cc",
            power: "47 bhp @ 7250 rpm",
            torque: "52 Nm @ 5250 rpm",
            transmission: "6 Speed",
            fuelCapacity: "13.7 L",
            mileage: "25-30 kmpl"
        }
    },
    {
        id: 5,
        name: "Bullet 350",
        description: "The iconic model with a legacy of durability and simplicity. A true classic.",
        basePrice: "₹1,93,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/127499/bullet-right-side-view-14.png?isig=0",
        variants: [
            {
                name: "Standard",
                price: "₹1,93,000",
                colors: [
                    { name: "Standard Black", code: "#1a1a1a" },
                    { name: "Royal Red", code: "#C8102E" },
                    { name: "Military Silver", code: "#C0C0C0" },
                    { name: "Forest Green", code: "#228B22" }
                ]
            }
        ],
        specifications: {
            engine: "346cc Single Cylinder",
            displacement: "346cc",
            power: "19.8 bhp @ 5250 rpm",
            torque: "28 Nm @ 4000 rpm",
            transmission: "5 Speed",
            fuelCapacity: "13.5 L",
            mileage: "35-40 kmpl"
        }
    },
    {
        id: 6,
        name: "Meteor 350",
        description: "A cruiser designed for comfortable long rides. Experience luxury on two wheels.",
        basePrice: "₹2,05,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/1/versions/royalenfield-meteor-350-fireball1757944044825.jpg",
        variants: [
            {
                name: "Fireball",
                price: "₹2,05,000",
                colors: [
                    { name: "Fireball Yellow", code: "#FFD700" },
                    { name: "Aurora Black", code: "#1a1a1a" }
                ]
            },
            {
                name: "Stellar",
                price: "₹2,10,000",
                colors: [
                    { name: "Stellar Blue", code: "#0066CC" },
                    { name: "Supernova Red", code: "#C8102E" }
                ]
            },
            {
                name: "Supernova",
                price: "₹2,15,000",
                colors: [
                    { name: "Celestial Brown", code: "#8B4513" }
                ]
            }
        ],
        specifications: {
            engine: "349cc Single Cylinder",
            displacement: "349cc",
            power: "20.2 bhp @ 6100 rpm",
            torque: "27 Nm @ 4000 rpm",
            transmission: "5 Speed",
            fuelCapacity: "15 L",
            mileage: "35-40 kmpl"
        }
    },
    {
        id: 7,
        name: "Hunter 350",
        description: "Urban adventure meets classic design. Perfect for city commuting and weekend rides.",
        basePrice: "₹1,50,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/201293/hunter-350-2025-right-side-view-5.jpeg?isig=0",
        variants: [
            {
                name: "Rebel",
                price: "₹1,50,000",
                colors: [
                    { name: "Dapper White", code: "#FFFFFF" },
                    { name: "Dapper Grey", code: "#808080" }
                ]
            },
            {
                name: "Rebel Black",
                price: "₹1,55,000",
                colors: [
                    { name: "Rebel Black", code: "#1a1a1a" },
                    { name: "Rebel Red", code: "#C8102E" }
                ]
            },
            {
                name: "Rebel Blue",
                price: "₹1,55,000",
                colors: [
                    { name: "Rebel Blue", code: "#0066CC" }
                ]
            }
        ],
        specifications: {
            engine: "349cc Single Cylinder",
            displacement: "349cc",
            power: "20.2 bhp @ 6100 rpm",
            torque: "27 Nm @ 4000 rpm",
            transmission: "5 Speed",
            fuelCapacity: "13 L",
            mileage: "35-40 kmpl"
        }
    },
    {
        id: 8,
        name: "Scram 411",
        description: "Urban scrambler with off-road capabilities. Style meets adventure.",
        basePrice: "₹2,03,000",
        image: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/99489/scram-411-right-side-view-11.jpeg?isig=0",
        variants: [
            {
                name: "Standard",
                price: "₹2,03,000",
                colors: [
                    { name: "Graphite Yellow", code: "#FFD700" },
                    { name: "Graphite Red", code: "#C8102E" },
                    { name: "Graphite Blue", code: "#0066CC" },
                    { name: "Graphite Black", code: "#1a1a1a" }
                ]
            }
        ],
        specifications: {
            engine: "411cc Single Cylinder",
            displacement: "411cc",
            power: "24.3 bhp @ 6500 rpm",
            torque: "32 Nm @ 4000-4500 rpm",
            transmission: "5 Speed",
            fuelCapacity: "15 L",
            mileage: "30-35 kmpl"
        }
    }
];

// Accessories Data
const accessoriesData = [
    // Riding Gear
    {
        id: 1,
        name: "Royal Enfield Classic Helmet",
        category: "riding-gear",
        price: "₹3,500",
        description: "Premium full-face helmet with Royal Enfield branding",
        image: "https://img.tatacliq.com/images/i7/437Wx649H/MP000000009517542_437Wx649H_202105082113331.jpeg"
    },
    {
        id: 2,
        name: "Leather Riding Jacket",
        category: "riding-gear",
        price: "₹8,500",
        description: "Genuine leather jacket with armor protection",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=80"
    },
    {
        id: 3,
        name: "Riding Gloves",
        category: "riding-gear",
        price: "₹2,500",
        description: "Premium leather riding gloves with knuckle protection",
        image: "https://m.media-amazon.com/images/I/51X1m7UJ5DL._AC_UF894,1000_QL80_.jpg"
    },
    {
        id: 4,
        name: "Riding Boots",
        category: "riding-gear",
        price: "₹6,500",
        description: "Waterproof riding boots with ankle protection",
        image: "https://imgd.aeplcdn.com/642x361/n/cw/ec/106677/boots3.jpeg?isig=0&wm=2&q=75"
    },
    {
        id: 5,
        name: "Knee Guards",
        category: "riding-gear",
        price: "₹1,800",
        description: "Adjustable knee guards for protection",
        image: "https://store.royalenfield.com/media/catalog/product/3/0/308_3_m.jpg"
    },
    // Luggage
    {
        id: 6,
        name: "Tank Bag",
        category: "luggage",
        price: "₹4,500",
        description: "Waterproof tank bag with magnetic mount",
        image: "https://www.royalenfield.com/content/dam/royal-enfield/india/accessories/product-images/kxa00413/kxa00413_1280x1000.jpg"
    },
  
   
    
    {
        id: 10,
        name: "Backpack",
        category: "luggage",
        price: "₹4,000",
        description: "Riding backpack with hydration pack",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80"
    },
    // Parts & Accessories
    {
        id: 11,
        name: "Engine Guard",
        category: "parts",
        price: "₹3,500",
        description: "Heavy-duty engine guard for protection",
        image: "https://www.royalenfield.com/content/dam/royal-enfield/india/accessories/product-images/KXA00001/KXA00001-air-fly-engine-guard-black-1280x1000.jpg"
    },

  
    
  
    
    // Apparel
    {
        id: 19,
        name: "Royal Enfield T-Shirt",
        category: "apparel",
        price: "₹1,200",
        description: "Official Royal Enfield branded t-shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=80"
    },
   
    
   
  
   
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderModels();
    renderAccessories();
    setupEventListeners();
});

// Render Models
function renderModels() {
    const modelsGrid = document.getElementById('modelsGrid');
    modelsGrid.innerHTML = '';

    modelsData.forEach(model => {
        const modelCard = document.createElement('div');
        modelCard.className = 'model-card';
        modelCard.innerHTML = `
            <div class="model-image">
                <img src="${model.image}" alt="${model.name}" loading="lazy">
            </div>
            <div class="model-info">
                <h3 class="model-name">${model.name}</h3>
                <p class="model-price">Starting from ${model.basePrice}</p>
                <p class="model-description">${model.description}</p>
                <a href="#" class="view-details" data-model-id="${model.id}">View Details</a>
            </div>
        `;
        modelsGrid.appendChild(modelCard);
    });

    // Add click event listeners to view details buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const modelId = parseInt(this.getAttribute('data-model-id'));
            openModelModal(modelId);
        });
    });
}

// Open Model Modal
function openModelModal(modelId) {
    const model = modelsData.find(m => m.id === modelId);
    if (!model) return;

    const modal = document.getElementById('modelModal');
    const modalBody = document.getElementById('modalBody');

    let variantsHTML = '';
    model.variants.forEach(variant => {
        let colorsHTML = '';
        variant.colors.forEach(color => {
            colorsHTML += `
                <div class="color-option">
                    <div class="color-circle" style="background-color: ${color.code};" title="${color.name}"></div>
                    <span class="color-name">${color.name}</span>
                </div>
            `;
        });

        variantsHTML += `
            <div class="variant-item">
                <div class="variant-name">${variant.name}</div>
                <div class="colors-grid">${colorsHTML}</div>
                <div class="variant-price">Price: ${variant.price}</div>
            </div>
        `;
    });

    let specsHTML = '';
    Object.entries(model.specifications).forEach(([key, value]) => {
        const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1').trim();
        specsHTML += `
            <div class="spec-item">
                <div class="spec-label">${label}</div>
                <div class="spec-value">${value}</div>
            </div>
        `;
    });

    modalBody.innerHTML = `
        <div class="modal-header">
            <div class="modal-image-container">
                <img src="${model.image}" alt="${model.name}" class="modal-main-image">
            </div>
            <h2>${model.name}</h2>
            <p class="price">Starting from ${model.basePrice}</p>
            <p style="color: var(--re-gray); margin-top: 1rem;">${model.description}</p>
        </div>
        <div class="variants-section">
            <h3>Variants & Colors</h3>
            ${variantsHTML}
        </div>
        <div class="specifications">
            <h3>Specifications</h3>
            <div class="spec-grid">${specsHTML}</div>
        </div>
    `;

    modal.style.display = 'block';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('modelModal');
    modal.style.display = 'none';
}

// Render Accessories
function renderAccessories(category = 'all') {
    const accessoriesGrid = document.getElementById('accessoriesGrid');
    accessoriesGrid.innerHTML = '';

    const filteredAccessories = category === 'all' 
        ? accessoriesData 
        : accessoriesData.filter(acc => acc.category === category);

    filteredAccessories.forEach(accessory => {
        const accessoryCard = document.createElement('div');
        accessoryCard.className = 'accessory-card';
        const imageUrl = accessory.image || "https://images.pexels.com/photos/163210/motorcycle-bike-royal-enfield-classic-163210.jpeg?auto=compress&cs=tinysrgb&w=1200";
        accessoryCard.innerHTML = `
            <div class="accessory-image">
                <img src="${imageUrl}" alt="${accessory.name}" loading="lazy">
            </div>
            <div class="accessory-info">
                <h3 class="accessory-name">${accessory.name}</h3>
                <p class="accessory-category">${accessory.category.replace('-', ' ')}</p>
                <p style="color: var(--re-gray); font-size: 0.9rem; margin: 0.5rem 0;">${accessory.description}</p>
                <p class="accessory-price">${accessory.price}</p>
            </div>
        `;
        accessoriesGrid.appendChild(accessoryCard);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('modelModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close modal button
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                navMenu.classList.remove('active');
            }
        });
    });

    // Accessories category filter
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');
            renderAccessories(category);
        });
    });

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

