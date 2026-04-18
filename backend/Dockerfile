// write dockerfile for backend;

FROM node:18-alpine   // “Ek chhota sa Linux system lelo jisme Node.js 18 already installed ho”

// set working directory
WORKDIR /app   // “Ab hum apne code ko is directory mein copy karenge aur wahan se hi commands chalenge”

// copy package.json and package-lock.json
COPY package*.json ./   // “Pehle hum apne dependencies ke files ko copy karenge”

// install dependencies
RUN npm install --production  // “Ab hum apne dependencies ko install karenge”

// copy the rest of the application code
COPY . .   // “Ab hum apne baaki ke code ko bhi copy karenge”

// expose the port the app runs on
EXPOSE 5000   // “Ab hum apne application ke port ko expose karenge”

// start the application
CMD ["node", "src/server.js"]   // “Finally, hum apne application ko start karenge”