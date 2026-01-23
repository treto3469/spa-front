import AbstractCrudService from '@/services/AbstractCrudService';

class WeatherAnalysisService extends AbstractCrudService {

    constructor() {
        super('/api/agriculture/analysis/weather_analysis');
    }
}

export default new WeatherAnalysisService()
