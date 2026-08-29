module.exports = {
 apps: [
  {
   name: 'alin-ui',
   cwd: 'D:\\Alin\\UISource\\Main\\alin-ui-Copy',
   script: 'node',
   args: 'start-npm.js',
   autorestart: true,
   watch: false,
   env_production: {
    NODE_ENV: 'production',
   },
  },
 ],
};
