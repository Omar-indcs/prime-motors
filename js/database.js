// AutoShowroom Database - New Cars Only
// Contact: 01550744700

const showroomDatabase = {
    // User Management
    users: [],

    // New Cars Database - Selected Brands Only
    newCars: {
        mercedes: {
            brand: 'Mercedes-Benz',
            logo: '⭐',
            models: [
                {
                    id: 'mercedes-cclass-2024',
                    name: 'Mercedes C-Class 2024',
                    year: 2024,
                    price: 950000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'Black',
                    engine: '2.0L Turbo',
                    features: ['Luxury Interior', 'MBUX System', 'LED Lights', 'Panoramic Roof', 'Premium Sound', 'Safety Package', 'Leather Seats', 'Navigation'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                },
                {
                    id: 'mercedes-eclass-2024',
                    name: 'Mercedes E-Class 2024',
                    year: 2024,
                    price: 1350000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'Silver',
                    engine: '3.0L',
                    features: ['Executive Interior', 'Air Suspension', 'Burmester Sound', '360 Camera', 'Massage Seats', 'Head-Up Display', 'MBUX AR', 'Full LED'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                }
            ]
        },
        volkswagen: {
            brand: 'Volkswagen',
            logo: '🔵',
            models: [
                {
                    id: 'volkswagen-passat-2024',
                    name: 'Volkswagen Passat 2024',
                    year: 2024,
                    price: 550000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'White',
                    engine: '2.0L TSI',
                    features: ['German Engineering', 'Digital Cockpit', 'App-Connect', 'Adaptive Cruise', 'LED Lights', 'Premium Interior', 'Safety Assist', 'Comfort Access'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                },
                {
                    id: 'volkswagen-tiguan-2024',
                    name: 'Volkswagen Tiguan 2024',
                    year: 2024,
                    price: 750000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'Silver',
                    engine: '2.0L TSI',
                    features: ['Versatile SUV', 'Digital Cockpit Pro', 'IQ.DRIVE', 'Panoramic Roof', 'Fender Audio', '4MOTION AWD', 'Travel Assist', 'LED Matrix'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                }
            ]
        },
        audi: {
            brand: 'Audi',
            logo: '💎',
            models: [
                {
                    id: 'audi-a4-2024',
                    name: 'Audi A4 2024',
                    year: 2024,
                    price: 920000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'Black',
                    engine: '2.0L TFSI',
                    features: ['Premium Plus', 'Virtual Cockpit', 'MMI Touch', 'LED Lights', 'Leather Interior', 'Quattro AWD', 'Pre Sense', 'Bang & Olufsen'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                },
                {
                    id: 'audi-q5-2024',
                    name: 'Audi Q5 2024',
                    year: 2024,
                    price: 1280000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'Gray',
                    engine: '2.0L TFSI',
                    features: ['S-Line Package', 'Virtual Cockpit Plus', 'MMI Navigation', 'Matrix LED', 'Panoramic Roof', 'Quattro Ultra', 'Driver Assist', 'Premium Audio'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                }
            ]
        },
        bmw: {
            brand: 'BMW',
            logo: '🏎️',
            models: [
                {
                    id: 'bmw-x5-2024',
                    name: 'BMW X5 2024',
                    year: 2024,
                    price: 1850000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'Black',
                    engine: '3.0L Turbo',
                    features: ['M Sport Package', 'Panoramic Roof', 'Harman Kardon', 'Head-Up Display', 'Leather Seats', 'xDrive AWD', 'Driving Assistant', 'Ambient Lighting'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                },
                {
                    id: 'bmw-series3-2024',
                    name: 'BMW 3 Series 2024',
                    year: 2024,
                    price: 980000,
                    condition: 'Brand New',
                    mileage: 0,
                    transmission: 'Automatic',
                    fuel: 'Gasoline',
                    color: 'White',
                    engine: '2.0L Turbo',
                    features: ['Sport Line', 'iDrive System', 'LED Headlights', 'Sport Seats', 'Navigation', 'Parking Assist', 'Cruise Control', 'Premium Sound'],
                    warranty: '5 years / 100,000 km',
                    stock: true
                }
            ]
        }
    },

    // Helper Methods
    getAllNewCars() {
        const allCars = [];
        for (const brandKey in this.newCars) {
            const brand = this.newCars[brandKey];
            brand.models.forEach(car => {
                allCars.push({
                    ...car,
                    brandKey: brandKey,
                    brandName: brand.brand,
                    logo: brand.logo
                });
            });
        }
        return allCars;
    },

    getCarById(carId) {
        for (const brandKey in this.newCars) {
            const brand = this.newCars[brandKey];
            const car = brand.models.find(c => c.id === carId);
            if (car) {
                return {
                    ...car,
                    brandKey: brandKey,
                    brandName: brand.brand,
                    logo: brand.logo
                };
            }
        }
        return null;
    },

    getCarsByBrand(brandKey) {
        const brand = this.newCars[brandKey];
        if (!brand) return [];
        return brand.models.map(car => ({
            ...car,
            brandKey: brandKey,
            brandName: brand.brand,
            logo: brand.logo
        }));
    },

    searchCars(query) {
        const allCars = this.getAllNewCars();
        const lowerQuery = query.toLowerCase();
        return allCars.filter(car =>
            car.name.toLowerCase().includes(lowerQuery) ||
            car.brandName.toLowerCase().includes(lowerQuery)
        );
    }
};
