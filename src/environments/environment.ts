export const environment = {
    production: false,
    domain: 'http://localhost:4200',
    tracking: {
        // Désactivé tant que la configuration Firebase ci-dessous n'est pas renseignée
        enabled: true,
        // Active aussi le suivi en développement (les visites locales polluent sinon les chiffres)
        enabledInDev: true,
        appCheckSiteKey: '',
        firebase: {
            apiKey: 'AIzaSyDEW_uccZ5EFdbGow1wkyDoGDH9qzStyjY',
            authDomain: 'my-portfolio-d1230.firebaseapp.com',
            projectId: 'my-portfolio-d1230',
            appId: '1:677385160234:web:4ed74410d792f67ea72553',
        },
    },
};
