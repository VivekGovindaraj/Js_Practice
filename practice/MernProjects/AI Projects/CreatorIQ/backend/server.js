
import dotenv from "dotenv";
import connectDB, {disconnectDB} from "./config/db.js";

dotenv.config();

const {default:app} = await import ("./app.js");
const PORT = process.env.PORT || 5000;

const startServer = async() => {
    try{
        connectDB();

        const server = app.listen(PORT, () => {
            console.log(`Server is running on PORT ${PORT}`)
        })

        server.on("error", (error) => {
            console.error( ` Server startup error : ${error.message} ` )
            process.exit(1);
        1})

        const shutdown = async (signal) => {
            console.log(`${signal} received. shutttinf donw server`)

            server.close(async  () => {
                try{
                    await disconnectDB()
                    process.exit(0);

                }catch (error){
                    console.error(`Error while disconnecting DB : ${error.message}`)
                    process.exit(1);
                }
                
            })

        }

        process.on("SIGINT", () => shutdown("SIGINT"))
        process.on("SIGTERM", () => shutdown("SIGTERM"))

    }catch(error){
        console.error(`Error starting server : ${error.message}`)
        process.exit(1);
    }
}

startServer()