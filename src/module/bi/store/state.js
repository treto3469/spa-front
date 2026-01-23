import * as pbi from 'powerbi-client';

export default {
    config: {
        type: 'dashboard',
        tokenType: pbi.models.TokenType.Embed,
        pageView: 'fitToWidth',
        id: '',
        embedUrl: '',
        accessToken: ''
    }
}
