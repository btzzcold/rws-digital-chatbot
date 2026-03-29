module.exports = {
  db: {
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'rws_chatbot',
  },
  lmStudio: {
    baseUrl: process.env.LM_STUDIO_BASE_URL || 'http://localhost:1234/v1',
    apiKey: process.env.LM_STUDIO_API_KEY || 'lm-studio',
    model: process.env.LM_STUDIO_MODEL || 'deepseek/deepseek-r1-0528-qwen3-8b',
  },
  port: process.env.PORT || 5000,
  env: process.env.NODE_ENV || 'development',
};
