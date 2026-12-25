# Portfolio

Backend (Java 17, Maven):

    cd backend
    export GITHUB_TOKEN=your_token
    mvn spring-boot:run

Frontend: set API in index.html to http://localhost:8080, then

    cd frontend
    python3 -m http.server 5500

When deployed, set APP_ORIGIN to the frontend URL. Never commit the token.
Messages are stored in backend/data (add it to .gitignore).
