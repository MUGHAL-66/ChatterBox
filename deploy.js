const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 1. Build the application
console.log('🚀 Building the application...');
execSync('npm run build', { stdio: 'inherit' });

// 2. Create a CNAME file for GitHub Pages
const cnamePath = path.join(__dirname, 'dist', 'CNAME');
fs.writeFileSync(cnamePath, 'mughal-66.github.io/ChatterBox');

// 3. Create a .nojekyll file to prevent Jekyll processing
const noJekyllPath = path.join(__dirname, 'dist', '.nojekyll');
fs.writeFileSync(noJekyllPath, '');

// 4. Deploy to GitHub Pages
console.log('🚀 Deploying to GitHub Pages...');
execSync('npx gh-pages -d dist', { stdio: 'inherit' });

console.log('🎉 Deployment successful!');
console.log('Your app should be live at: https://mughal-66.github.io/ChatterBox/');
