# Installation Steps

---

In order to install this web application you do the following:

- Clone the [chef-claude repository](https://github.com/DralenFritz/chef-claude)
- After cloning the repository to your local machine, go to the client directory by typing in the command: `cd client`. Then you install all the dependencies with the command `npm install`.
- You then run the client using `npm run dev`.
- You do the same with the server directory. (NOTE: If you have already navigated to the client directory to navigate to the server directory do: `cd ../server`). And install all the dependencies using `npm install`.
- Before running the server using `npm run dev`, copy your groq API key into a .env file in the server folder.

---

## A little introduction to the application

This application is themed "Chef Claude" (even though I didn't use Claude ironic 😂). It's a little web application I made following a tutorial on freecodecamp on a beginner's introduction to React.

In the tutorial, you could never deploy this application as it was done using only React(vite), therefore the API keys would be visible to anyone who has the knowledge to check your key 💀. So I decided to learn how to use express as a server to serve the key. This however is for your local machine because I intend to use vercel for deployment and vercel has a serverless architecture.

I might decide to add more to the application in the future who knows, but for now I am pretty happy with what I have done so far. Still room for improvement though ✨
