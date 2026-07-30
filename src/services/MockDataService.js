class MockDataService {
  static async analyzePestImage(imageUri) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const pestData = [
      { pest_name: 'Aphids', severity: 'Medium', confidence: 92, treatment: 'Apply neem oil spray. Use insecticidal soap for severe cases.', prevention: 'Introduce ladybugs and maintain crop diversity.' },
      { pest_name: 'Fall Armyworm', severity: 'High', confidence: 88, treatment: 'Use Bacillus thuringiensis (Bt) spray. Remove infected plants.', prevention: 'Monitor fields regularly. Use pheromone traps.' },
      { pest_name: 'Leaf Miner', severity: 'Low', confidence: 85, treatment: 'Remove affected leaves. Apply neem-based pesticides.', prevention: 'Use yellow sticky traps. Maintain proper spacing.' },
      { pest_name: 'Whitefly', severity: 'Medium', confidence: 90, treatment: 'Apply insecticidal soap. Use yellow sticky traps.', prevention: 'Plant marigold as companion crop. Use reflective mulch.' },
      { pest_name: 'Powdery Mildew', severity: 'Medium', confidence: 87, treatment: 'Apply sulfur-based fungicide. Improve air circulation.', prevention: 'Avoid overhead watering. Plant resistant varieties.' },
    ];
    return pestData[Math.floor(Math.random() * pestData.length)];
  }

  static async getWeatherData(location) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [
      { temperature_min: 22, temperature_max: 34, weather_condition: 'Partly Cloudy', humidity: 65, rainfall: 0.2, wind_speed: 12, alert: 'No weather alerts', location: location || 'Ludhiana' }
    ];
  }

  static async getMarketPrices() {
    await new Promise(resolve => setTimeout(resolve, 800));
    return [
      { crop: 'Wheat', current_price: 2150, currency: 'INR/quintal', price_change: '+50', trend: 'upward', market: 'Ludhiana Mandi' },
      { crop: 'Rice', current_price: 3200, currency: 'INR/quintal', price_change: '-80', trend: 'downward', market: 'Amritsar Mandi' },
      { crop: 'Maize', current_price: 1850, currency: 'INR/quintal', price_change: '+25', trend: 'upward', market: 'Jalandhar Mandi' },
      { crop: 'Cotton', current_price: 5800, currency: 'INR/quintal', price_change: '+120', trend: 'upward', market: 'Bathinda Mandi' },
      { crop: 'Sugarcane', current_price: 350, currency: 'INR/quintal', price_change: '0', trend: 'stable', market: 'Patiala Mandi' },
    ];
  }

  static async getCommunityPosts() {
    await new Promise(resolve => setTimeout(resolve, 600));
    return [
      { id: 1, author: 'Farmer Kumar', content: 'Has anyone tried the new pest control method?', time: '2h ago', likes: 5, comments: [] },
      { id: 2, author: 'Agri Expert', content: 'Tips for managing water during summer...', time: '5h ago', likes: 12, comments: [] },
      { id: 3, author: 'Gurpreet Singh', content: 'Wheat prices are rising this season!', time: '1d ago', likes: 8, comments: [] },
    ];
  }

  static async addCommunityPost(post) {
    const newPost = {
      id: Date.now(),
      ...post,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: []
    };
    return newPost;
  }

  static async analyzeSoil(soilInput) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      ph: 7.2,
      nitrogen: 45,
      phosphorus: 22,
      potassium: 180,
      organicMatter: 1.5,
      overallScore: 78,
      recommendations: [
        'Maintain current pH levels. Soil is in good range.',
        'Add nitrogen-rich fertilizers for better crop growth.',
        'Consider organic compost to improve organic matter.',
      ]
    };
  }

  static getChatbotResponse(query) {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi')) {
      return 'Hello! I am FarmBuddy, your farming assistant. How can I help you today?';
    }
    if (lowerQuery.includes('pest') || lowerQuery.includes('insect')) {
      return 'For pest control, I recommend regular field monitoring, using neem-based organic pesticides, and maintaining crop diversity. What specific pest issue are you facing?';
    }
    if (lowerQuery.includes('weather') || lowerQuery.includes('rain')) {
      return 'The weather forecast shows partly cloudy conditions with temperatures between 22-34°C. No major weather alerts in your region.';
    }
    if (lowerQuery.includes('wheat') || lowerQuery.includes('price')) {
      return 'Current wheat price is ₹2,150 per quintal in Ludhiana Mandi with an upward trend.';
    }
    return "I'm here to help with farming questions. You can ask about pests, weather, soil, or market prices!";
  }
}

export default MockDataService;
