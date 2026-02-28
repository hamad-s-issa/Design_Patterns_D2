// Real Subject (Simulating an external API)
class CountryAPI {
    getCountry(countryCode) {
        console.log(`Fetching ${countryCode} from external API...`);
        const database = {
            'EG': 'Egypt',
            'US': 'United States',
            'JP': 'Japan'
        };
        return database[countryCode] || "Unknown";
    }
}

// Proxy
class CountryProxy {
    constructor() {
        this.api = new CountryAPI();
        this.cache = {}; // Our caching mechanism
    }

    getCountry(countryCode) {
        if (!this.cache[countryCode]) {
            // If not in cache, fetch from real API and store it
            this.cache[countryCode] = this.api.getCountry(countryCode);
        } else {
            console.log(`Fetching ${countryCode} from Cache...`);
        }
        return this.cache[countryCode];
    }
}

// Usage
const proxy = new CountryProxy();
console.log(proxy.getCountry('EG')); // Fetches from API
console.log(proxy.getCountry('EG')); // Fetches from Cache
console.log(proxy.getCountry('JP')); // Fetches from API
console.log("-----------------------------");
console.log("-----------------------------");