export const environment = {
  production: true,

  api: {
    productos: 'http://localhost:8081/productos',
    pedidos: 'http://localhost:8082/pedidos',
    usuarios: 'http://localhost:8083/usuarios'
  },

  auth: {
    domain: 'dev-nomnv0fhn3zpzt4t.us.auth0.com',

    // 👇 ESTE ES EL DEL FRONTEND (SPA)
    clientId: 't52W67XCqLRhDFVhqIiIcY4GFVRi491f',

    audience: 'https://smartlogix-api',

    // 👇 debe coincidir EXACTO con Auth0
    redirectUri: 'http://localhost:4200'
  }
};