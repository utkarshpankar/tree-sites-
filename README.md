## Run the Project

To run the Tree Planting Sites application, you need to start both the JSON API server and the Angular application in separate terminals.

### 1. Start the JSON API Server

Open the first terminal in VS Code and run:

bash
cd tree-sites
npm install
npm run api


The API server will start on port 3000.

### 2. Start the Angular Application

Open a second terminal in VS Code and run:

bash
cd tree-sites
npm start


The Angular application will start on port 4200.

### 3. Open the Application

Open your browser and visit:

*http://localhost:4200/sites*

The application will fetch and display tree planting site data from the JSON API.